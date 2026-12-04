import { execFileSync } from "node:child_process";
import { Buffer } from "node:buffer";

const action = process.argv[2];
if (!["--once", "--watch", "--off", "--probe"].includes(action)) {
  console.log("Usage: node profile/publish.mjs --probe | --once | --watch | --off");
  process.exit(0);
}

const watch = action === "--watch";
const off = action === "--off";
const repo = "repos/aethctl/aethctl/contents/profile/now.json";
const branch = "listening-status";
const watched = new Set(["valen", "spotify"]);

function run(command, args, timeout = 25000) {
  return execFileSync(command, args, {
    encoding: "utf8",
    timeout,
    stdio: ["ignore", "pipe", "pipe"]
  }).trim();
}

function players() {
  try {
    return run("playerctl", ["--list-all"]).split("\n").map(s => s.trim()).filter(Boolean);
  } catch {
    return [];
  }
}

function kindOf(playerName) {
  const parts = playerName.toLowerCase().split(/[.:/_-]/).filter(Boolean);
  return [...watched].find(kind => parts.includes(kind)) ?? null;
}

function trim(value, limit = 120) {
  return Array.from(String(value ?? "").trim()).slice(0, limit).join("");
}

function playerData(name) {
  const kind = kindOf(name);
  if (!kind) return null;

  try {
    const rawStatus = run("playerctl", ["--player", name, "status"]);
    if (rawStatus !== "Playing" && rawStatus !== "Paused") return null;

    const [title, artist, album, trackId] = run("playerctl", [
      "--player", name, "metadata", "--format",
      "{{title}}\u001f{{artist}}\u001f{{album}}\u001f{{mpris:trackid}}"
    ]).split("\u001f");

    if (!title?.trim() || !artist?.trim()) return null;

    const provider = kind === "spotify" ? "" :
      /\/SPOTIFY_/i.test(trackId) ? "Spotify" :
      /\/YOUTUBE_MUSIC_/i.test(trackId) ? "YouTube Music" :
      /\/SOUNDCLOUD_/i.test(trackId) ? "SoundCloud" :
      /\/LOCAL_/i.test(trackId) ? "Local" : "";

    return {
      status: rawStatus.toLowerCase(),
      title: trim(title),
      artist: trim(artist),
      album: trim(album),
      source: kind === "valen" ? "Valen" : "Spotify",
      ...(provider ? { provider } : {})
    };
  } catch {
    return null;
  }
}

function snapshot() {
  if (off) return { status: "idle" };
  const found = players()
    .filter(name => kindOf(name))
    .map(playerData)
    .filter(Boolean);

  return found.find(item => item.status === "playing" && item.source === "Valen")
    ?? found.find(item => item.status === "playing")
    ?? found.find(item => item.source === "Valen")
    ?? found[0]
    ?? { status: "idle" };
}

function sameState(a, b) {
  return ["status", "title", "artist", "album", "source", "provider"]
    .every(key => (a[key] ?? "") === (b[key] ?? ""));
}

function publish(data) {
  const item = JSON.parse(run("gh", ["api", repo + "?ref=" + branch]));
  const existing = JSON.parse(
    Buffer.from(item.content.replace(/\s/g, ""), "base64").toString("utf8")
  );

  if (sameState(data, existing)) return false;

  const next = {
    ...data,
    updatedAt: new Date().toISOString()
  };

  run("gh", [
    "api", "--method", "PUT", repo,
    "-f", "branch=" + branch,
    "-f", "sha=" + item.sha,
    "-f", "message=chore: update listening status",
    "-f", "content=" + Buffer.from(JSON.stringify(next, null, 2) + "\n").toString("base64")
  ]);

  return true;
}

if (!off) {
  try {
    run("playerctl", ["--version"]);
  } catch {
    console.error("playerctl is required to read Valen or Spotify.");
    process.exit(1);
  }
}

if (action === "--probe") {
  console.log(JSON.stringify({
    availablePlayers: players(),
    selected: snapshot()
  }, null, 2));
  process.exit(0);
}

let busy = false;
function tick() {
  if (busy) return;
  busy = true;
  try {
    const state = snapshot();
    const changed = publish(state);
    if (changed) console.log(state.status === "idle" ? "Not playing" : state.artist + " - " + state.title);
  } catch (error) {
    console.error("Listening update failed:", error.message);
    if (!watch) process.exitCode = 1;
  } finally {
    busy = false;
  }
}

tick();

if (watch) {
  const loop = setInterval(tick, 20000);
  process.on("SIGINT", () => {
    clearInterval(loop);
    process.exit(0);
  });
  process.on("SIGTERM", () => {
    clearInterval(loop);
    process.exit(0);
  });
}
