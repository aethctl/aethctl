import { readFileSync, writeFileSync } from "node:fs";
import { starsAndForks } from "./artwork.mjs";

const root = new URL("./", import.meta.url);
const sources = [
  { login: "Ryoku-dev", endpoint: "https://api.github.com/orgs/Ryoku-dev/repos?type=public" },
  { login: "aethctl", endpoint: "https://api.github.com/users/aethctl/repos?type=owner" }
];

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "aethctl-profile-stats",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(process.env.GITHUB_TOKEN ? { Authorization: "Bearer " + process.env.GITHUB_TOKEN } : {})
};

async function listRepositories(source) {
  const repositories = [];

  for (let page = 1; page <= 50; page++) {
    const response = await fetch(source.endpoint + "&per_page=100&page=" + page, { headers });

    if (!response.ok) {
      throw new Error(source.login + " repositories: HTTP " + response.status);
    }

    const batch = await response.json();
    if (!Array.isArray(batch)) {
      throw new Error("Unexpected GitHub response for " + source.login);
    }

    for (const repository of batch) {
      if (repository.owner?.login?.toLowerCase() !== source.login.toLowerCase()) {
        continue;
      }
      if (repository.private || repository.fork) {
        continue;
      }
      if (!Number.isSafeInteger(repository.stargazers_count) ||
          !Number.isSafeInteger(repository.forks_count)) {
        throw new Error("Missing repository statistics for " + repository.full_name);
      }

      repositories.push(repository);
    }

    if (batch.length < 100) return repositories;
  }

  throw new Error("Repository pagination limit reached for " + source.login);
}

const results = await Promise.all(sources.map(listRepositories));
const unique = new Map();

for (const repository of results.flat()) {
  unique.set(repository.id, repository);
}

if (unique.size === 0) {
  throw new Error("No original public repositories found. Refusing to publish empty totals.");
}

const repositories = [...unique.values()];
const summary = {
  stars: repositories.reduce((total, item) => total + item.stargazers_count, 0),
  forks: repositories.reduce((total, item) => total + item.forks_count, 0),
  repositories: repositories.length,
  owners: sources.map(source => source.login)
};

const outputFile = new URL("stats.json", root);
let previous = null;

try {
  previous = JSON.parse(readFileSync(outputFile, "utf8"));
} catch {
  previous = null;
}

const unchanged = previous &&
  ["stars", "forks", "repositories"].every(key => previous[key] === summary[key]);

const data = {
  ...summary,
  updatedAt: unchanged ? previous.updatedAt : new Date().toISOString()
};

writeFileSync(outputFile, JSON.stringify(data, null, 2) + "\n");

for (const theme of ["dark", "light"]) {
  writeFileSync(new URL("stats-" + theme + ".svg", root), starsAndForks(theme, data));
}

console.log(JSON.stringify(summary));
