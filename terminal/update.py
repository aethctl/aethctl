import argparse
import calendar
import concurrent.futures
import datetime as dt
import json
import subprocess
from pathlib import Path
from xml.sax.saxutils import escape
from source_stats import collect_source

ROOT = Path(__file__).resolve().parent
LOGIN = "aethctl"
BIRTHDAY = dt.date(2005, 7, 25)
KINDS = ("commit", "pullRequest", "issue", "pullRequestReview")


def graphql(query, **variables):
    args = ["gh", "api", "graphql", "-f", "query=" + query]
    for key, value in variables.items():
        if value is not None:
            args += ["-f", key + "=" + value]
    response = json.loads(subprocess.check_output(args, timeout=120))
    if response.get("errors") or not response.get("data"):
        raise RuntimeError(response.get("errors", "Missing GraphQL data"))
    return response["data"]


def scan(name, author):
    owner, repo = name.split("/")
    cursor = None
    commits = {}
    while True:
        result = graphql("""query($owner:String!,$name:String!,$id:ID!,$cursor:String) {
          repository(owner:$owner,name:$name) {
            nameWithOwner isFork isPrivate stargazerCount forkCount
            defaultBranchRef { target { ... on Commit {
              history(first:100,after:$cursor,author:{id:$id}) {
                nodes { oid additions deletions messageHeadline parents(first:2) { totalCount } changedFilesIfAvailable } pageInfo { hasNextPage endCursor }
              }
            } } }
          }
        }""", owner=owner, name=repo, id=author, cursor=cursor)["repository"]
        if not result or result["isPrivate"]:
            raise RuntimeError(f"Public repository not accessible: {name}")
        history = (result["defaultBranchRef"] or {}).get("target", {}).get("history")
        if not history:
            break
        for commit in history["nodes"]:
            commits[commit["oid"]] = dict(commit, repo=result["nameWithOwner"])
        if not history["pageInfo"]["hasNextPage"]:
            break
        cursor = history["pageInfo"]["endCursor"]
    return result, commits


def collect():
    cursor = None
    owned = set()
    while True:
        user = graphql("""query($login:String!,$cursor:String) {
          user(login:$login) {
            id createdAt followers { totalCount }
            repositories(first:100,after:$cursor,privacy:PUBLIC,ownerAffiliations:[OWNER]) {
              nodes { nameWithOwner } pageInfo { hasNextPage endCursor }
            }
          }
        }""", login=LOGIN, cursor=cursor)["user"]
        page = user["repositories"]
        owned.update(repo["nameWithOwner"] for repo in page["nodes"])
        if not page["pageInfo"]["hasNextPage"]:
            break
        cursor = page["pageInfo"]["endCursor"]
    now = dt.datetime.now(dt.timezone.utc)
    repos, code = set(owned), set(owned)
    totals = {kind: 0 for kind in KINDS}
    contributions = 0
    fields = "\n".join(kind + """ContributionsByRepository(maxRepositories:100) {
      repository { nameWithOwner isPrivate } contributions { totalCount }
    }""" for kind in KINDS)
    for year in range(int(user["createdAt"][:4]), now.year + 1):
        start = f"{year}-01-01T00:00:00Z"
        end = min(now.strftime("%Y-%m-%dT%H:%M:%SZ"), f"{year}-12-31T23:59:59Z")
        data = graphql("""query($login:String!,$start:DateTime!,$end:DateTime!) {
          user(login:$login) { contributionsCollection(from:$start,to:$end) {
            contributionCalendar { totalContributions }
        """ + fields + "} } }", login=LOGIN, start=start, end=end)["user"]["contributionsCollection"]
        contributions += data["contributionCalendar"]["totalContributions"]
        for kind in KINDS:
            entries = data[kind + "ContributionsByRepository"]
            if len(entries) == 100:
                raise RuntimeError("Contribution repository cap reached; split query into smaller periods.")
            for item in entries:
                repo = item["repository"]
                if repo["isPrivate"]:
                    continue
                name = repo["nameWithOwner"]
                repos.add(name)
                totals[kind] += item["contributions"]["totalCount"]
                if kind in ("commit", "pullRequest"):
                    code.add(name)
    unique = {}
    stars = forks = 0
    details = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        for name, (repo, commits) in zip(sorted(repos), pool.map(lambda n: scan(n, user["id"]), sorted(repos))):
            unique.update(commits)
            if not repo["isFork"] and name in code:
                stars += repo["stargazerCount"]
                forks += repo["forkCount"]
            details.append({"repo": repo["nameWithOwner"], "commits": len(commits),
                            "stars": repo["stargazerCount"], "fork": repo["isFork"]})
    filtered = collect_source(unique)
    return {
        **filtered,
        "owned": len(owned), "contributed": len(repos), "stars": stars, "forks": forks,
        "followers": user["followers"]["totalCount"], "commit_contributions": totals["commit"],
        "pull_requests": totals["pullRequest"], "issues": totals["issue"],
        "reviews": totals["pullRequestReview"], "contributions": contributions,
        "unique_default_branch_commits": len(unique),
        "additions": sum(x["additions"] for x in unique.values()),
        "deletions": sum(x["deletions"] for x in unique.values()), "repositories": details,
    }


def uptime(today):
    months = (today.year - BIRTHDAY.year) * 12 + today.month - BIRTHDAY.month
    def shifted(count):
        year, month = divmod(BIRTHDAY.year * 12 + BIRTHDAY.month - 1 + count, 12)
        return dt.date(year, month + 1, min(BIRTHDAY.day, calendar.monthrange(year, month + 1)[1]))
    if shifted(months) > today:
        months -= 1
    years, months_left = divmod(months, 12)
    days = (today - shifted(months)).days
    return ", ".join(f"{number} {unit}{'' if number == 1 else 's'}"
                     for number, unit in ((years, "year"), (months_left, "month"), (days, "day")))


def render(stats, theme, today):
    dark = theme == "dark"
    bg, fg, key, value, muted, add, delete = (
        ("#191b1e", "#f2f2f2", "#a4b9cf", "#c3d6c5", "#818991", "#a6c69b", "#d49b9b")
        if dark else
        ("#f5f6f7", "#24282d", "#435f7a", "#3e6750", "#68717c", "#467047", "#a54d50")
    )
    width, height = 1050, 490
    x, step, start = 365, 20, 35
    rows = []
    def span(t, cls=""):
        return f'<tspan class="{cls}">{escape(str(t))}</tspan>'
    def line(i, text):
        rows.append(f'<text x="{x}" y="{start+i*step}">{text}</text>')
    def field(label, val, columns=25):
        return span(". ", "muted") + span(label, "key") + ":" + span(
            " " + "." * max(1, columns-len(label)) + " ", "muted") + span(val, "value")
    def header(i, label):
        line(i, span(label, "heading") + span(" " + "─" * max(1, 70-len(label)), "muted"))
    header(0, "aethctl@ryoku-dev")
    for i, (label, val) in enumerate((
        ("OS", "NixOS"), ("Uptime", uptime(today)), ("Host", "Ryoku-dev"),
        ("Kernel", "7.3.2-zen"), ("IDE", "LazyVim, Zed"),
    ), 1):
        line(i, field(label, val))
    line(7, field("Languages.Programming", "Python, Nix, Lua, Go, JavaScript", 22))
    line(8, field("Languages.Computer", "HTML, CSS, JSON, QML, YAML, TOML, Markdown", 22))
    line(9, field("Languages.Real", "English", 22))
    line(11, field("Hobbies.Hardware", "PC Building, Hardware Tuning", 22))
    line(12, field("Hobbies.Software", "Linux Ricing, Open Source Development", 22))
    header(14, "Contact")
    line(15, field("Discord", "aethctl"))
    header(17, "GitHub Stats")
    f = lambda k: f"{stats[k]:,}"
    line(18, field("Repos", f("owned"), 10) + span("  {", "muted") +
         span("Contributed", "key") + ": " + span(f("contributed"), "value") + span("}  |  ", "muted") +
         span("Project stars", "key") + ": " + span(f("stars"), "value"))
    line(19, field("Commits", f("unique_default_branch_commits"), 10) + span("  |  ", "muted") +
         span("Pull requests", "key") + ": " + span(f("pull_requests"), "value") + span("  |  ", "muted") +
         span("Followers", "key") + ": " + span(f("followers"), "value"))
    line(20, field("Project forks", f("forks"), 18) + span("  |  ", "muted") +
         span("Contributions", "key") + ": " + span(f("contributions"), "value"))
    net = f"{stats['source_additions']-stats['source_deletions']:,}"
    line(21, field("Net source lines", net, 18) + span("  (", "muted") +
         span("+" + f("source_additions"), "add") + span(", ", "muted") +
         span("-" + f("source_deletions"), "delete") + span(")", "muted"))
    ascii_rows = []
    portrait = (ROOT / "avatar.txt").read_text().splitlines()
    portrait_step = 420 / max(1, len(portrait) - 1)
    for i, text in enumerate(portrait):
        ascii_rows.append(f'<text x="25" y="{start+i*portrait_step:.2f}" class="avatar">{escape(text)}</text>')
    style = f"""text {{font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace; font-size: 15px; white-space: pre; fill:{fg};}}
    .key {{fill:{key};}} .value {{fill:{value};}} .muted {{fill:{muted};}}
    .heading {{font-weight:bold;fill:{fg};}} .add {{fill:{add};}} .delete {{fill:{delete};}}
    .avatar {{font-size:14.5px;fill:{fg};}}"""
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc">
  <title id="title">aethctl terminal profile</title>
  <desc id="desc">NixOS, Ryoku-dev, {uptime(today)}. {stats["owned"]} public repositories, {stats["contributed"]} contributed repositories, {stats["unique_default_branch_commits"]} unique authored default-branch commits and {stats["stars"]} project stars.</desc>
  <style>{style}</style>
  <rect width="{width}" height="{height}" rx="15" fill="{bg}"/>
  <g xml:space="preserve">{''.join(ascii_rows)}{''.join(rows)}</g>
</svg>
'''


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--offline", action="store_true")
    args = parser.parse_args()
    path = ROOT / "stats.json"
    stats = json.loads(path.read_text()) if args.offline else collect()
    today = dt.datetime.now(dt.timezone.utc).date()
    for theme in ("dark", "light"):
        (ROOT / f"profile-{theme}.svg").write_text(render(stats, theme, today))
    path.write_text(json.dumps(stats, indent=2, sort_keys=True) + "\n")


if __name__ == "__main__":
    main()
