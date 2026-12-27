// Rebuilds the package tables in profile/README.md between the packages
// markers. Which section a repository appears in comes from its GitHub
// topics, so a new repository shows up once it is tagged:
//
//   epiaware-stable        Supported, Stable
//   epiaware-maturing      Supported, Maturing
//   epiaware-tooling       Supported, Tooling
//   epiaware-experimental  Experimental
//
// For each package it fills in the logo (with its dark version where the
// repository has one), the name and link, the repository description, the
// stars, the installs (unique users without CI, from the epiaware.org stats, or
// "–" for a package not there) and the Docs and Source links. Only public,
// unarchived EpiAware repositories are listed.
//
// If GitHub or the stats cannot be read, or no repository has a section topic yet, the
// README is left as it is.
//
//   deno run --allow-net --allow-env=GITHUB_TOKEN --allow-read=profile \
//     --allow-write=profile .github/scripts/profile-packages.ts

export const ORG = "EpiAware";
const PATH = "profile/README.md";
const STATS_URL = "https://epiaware.org/packages/stats.yml";
const START = "<!-- packages:start";
const END = "<!-- packages:end -->";
const TIMEOUT_MS = 15000;

// `tier` is the GOVERNANCE.md tier a section is part of, when it has its own
// heading. Experimental is a tier in itself.
export const SECTIONS = [
  { topic: "epiaware-stable", title: "Stable", tier: "Supported" },
  { topic: "epiaware-maturing", title: "Maturing", tier: "Supported" },
  { topic: "epiaware-tooling", title: "Tooling", tier: "Supported" },
  { topic: "epiaware-experimental", title: "Experimental", tier: null },
];

// The fields used from the GitHub repositories API.
export interface Repo {
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  stargazers_count: number;
  topics?: string[];
  archived: boolean;
  fork: boolean;
  private: boolean;
  default_branch: string;
}

export interface Row {
  repo: Repo;
  logo: string | null;
  logoDark: string | null;
  installs: number | null;
}

const fmt = (n: number) => n.toLocaleString("en-GB");
const cell = (n: number | null | undefined) => (n ? fmt(n) : "–");
// Keep table cells on one line and free of column breaks.
const clean = (s: string) =>
  s.replace(/\s+/g, " ").replace(/\|/g, "\\|").trim();

// The section a repository belongs in, or null. A repository with more than
// one section topic goes in the first listed in SECTIONS.
export function sectionOf(repo: Repo): string | null {
  if (repo.archived || repo.fork || repo.private) return null;
  const topics = repo.topics ?? [];
  return SECTIONS.find((s) => topics.includes(s.topic))?.title ?? null;
}

export const logoUrl = (repo: Repo, file: string) =>
  `https://raw.githubusercontent.com/${ORG}/${repo.name}/` +
  `${repo.default_branch}/docs/src/assets/${file}`;

function logoCell(row: Row): string {
  if (!row.logo) return "";
  const img = `<img src="${row.logo}" width="28" alt="">`;
  if (!row.logoDark) return img;
  return `<picture><source media="(prefers-color-scheme: dark)" ` +
    `srcset="${row.logoDark}">${img}</picture>`;
}

export function tableRow(row: Row): string {
  const { repo } = row;
  const docs = repo.homepage?.trim() || null;
  const links = [
    ...(docs ? [`[Docs](${docs})`] : []),
    `[Source](${repo.html_url})`,
  ].join(" · ");
  const cells = [
    logoCell(row),
    `[${repo.name}](${docs ?? repo.html_url})`,
    clean(repo.description ?? ""),
    cell(repo.stargazers_count),
    cell(row.installs),
    links,
  ];
  return "|" + cells.map((c) => (c ? ` ${c} ` : " ")).join("|") + "|";
}

// The markdown between the markers: one heading and table per section that
// has packages, each sorted by name so the order does not churn.
export function packagesBlock(rows: Row[]): string {
  const parts: string[] = [];
  let open: string | null = null;
  for (const { title, tier } of SECTIONS) {
    const inSection = rows
      .filter((r) => sectionOf(r.repo) === title)
      .sort((a, b) => a.repo.name.localeCompare(b.repo.name));
    if (!inSection.length) continue;
    if (tier && tier !== open) parts.push(`### ${tier}`, "");
    open = tier;
    parts.push(
      `${tier ? "####" : "###"} ${title}`,
      "",
      "| | Package | What it does | ★ | Installs | Links |",
      "|---|---|---|--:|--:|---|",
      ...inSection.map(tableRow),
      "",
    );
  }
  return parts.join("\n").trimEnd();
}

// Replace the text between the packages markers, keeping the markers.
export function replaceBlock(text: string, block: string): string {
  const from = text.indexOf(START);
  const to = text.indexOf(END);
  if (from < 0 || to < from) throw new Error("packages markers not found");
  const open = text.indexOf("\n", from) + 1;
  return text.slice(0, open) + "\n" + block + "\n\n" + text.slice(to);
}

type Get = (url: string, init?: RequestInit) => Promise<Response>;

// Every public repository in the org, a page at a time.
export async function orgRepos(get: Get, token?: string): Promise<Repo[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "epiaware-profile",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const repos: Repo[] = [];
  for (let page = 1;; page++) {
    const res = await get(
      `https://api.github.com/orgs/${ORG}/repos?type=public&per_page=100` +
        `&page=${page}`,
      { headers },
    );
    if (!res.ok) {
      await res.body?.cancel();
      throw new Error(`GitHub repos: HTTP ${res.status}`);
    }
    const batch = await res.json() as Repo[];
    repos.push(...batch);
    if (batch.length < 100) return repos;
  }
}

// Whether a URL exists, without keeping the body.
export async function exists(get: Get, url: string): Promise<boolean> {
  try {
    const res = await get(url, { method: "HEAD" });
    await res.body?.cancel();
    return res.ok;
  } catch {
    return false;
  }
}

// Installs for each package from the epiaware.org stats: unique users of the
// Julia package server, leaving out CI. This is the count the impact figures
// add up. Fails if the stats cannot be read, so the README keeps its figures.
export async function siteInstalls(
  get: Get,
): Promise<Map<string, number | null>> {
  const res = await get(STATS_URL);
  if (!res.ok) {
    await res.body?.cancel();
    throw new Error(`package stats: HTTP ${res.status}`);
  }
  const [summary] = await res.json() as {
    package_stats: { name: string; installs: number | null }[];
  }[];
  return new Map(summary.package_stats.map((p) => [p.name, p.installs]));
}

export async function buildRows(
  get: Get,
  repos: Repo[],
  installs: Map<string, number | null>,
): Promise<Row[]> {
  return await Promise.all(
    repos.filter((r) => sectionOf(r) !== null).map(async (repo) => {
      const [logo, logoDark] = await Promise.all(
        ["logo.svg", "logo-dark.svg"].map(async (f) => {
          const url = logoUrl(repo, f);
          return await exists(get, url) ? url : null;
        }),
      );
      return {
        repo,
        logo,
        logoDark: logo ? logoDark : null,
        installs: installs.get(repo.name) ?? null,
      };
    }),
  );
}

async function main() {
  const get: Get = (url, init) =>
    fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
  let rows: Row[];
  try {
    const repos = await orgRepos(get, Deno.env.get("GITHUB_TOKEN"));
    rows = await buildRows(get, repos, await siteInstalls(get));
  } catch (err) {
    console.warn(`Package tables not refreshed: ${(err as Error).message}`);
    return;
  }
  if (!rows.length) {
    console.warn(
      "Package tables not refreshed: no repository has a section topic " +
        `(${SECTIONS.map((s) => s.topic).join(", ")}).`,
    );
    return;
  }
  const old = await Deno.readTextFile(PATH);
  const text = replaceBlock(old, packagesBlock(rows));
  if (text !== old) {
    await Deno.writeTextFile(PATH, text);
    console.log(`Package tables refreshed: ${rows.length} packages.`);
  } else {
    console.log("Package tables unchanged.");
  }
}

if (import.meta.main) await main();
