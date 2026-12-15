// Refreshes the impact figures in profile/README.md from the totals the
// epiaware.org build publishes at packages/stats.yml (written there by
// packages/fetch-releases.ts). Only the block between the impact markers and
// the star and install cells of the package tables change. If the stats
// cannot be read the README is left as it is.
//
//   deno run --allow-net --allow-read --allow-write .github/scripts/profile-impact.ts

export interface PackageStats {
  name: string;
  stars: number | null;
  installs: number | null;
}

export interface Summary {
  updated_display: string;
  packages: number;
  stars: number;
  installs: number;
  releases: number;
  dependents: number;
  people: number;
  package_stats: PackageStats[];
}

const START = "<!-- impact:start";
const END = "<!-- impact:end -->";
const fmt = (n: number) => n.toLocaleString("en-GB");

// The totals line and its note, as markdown.
export function impactBlock(s: Summary): string {
  const parts = [
    [s.stars, "GitHub stars"],
    [s.installs, "Julia installs"],
    [s.releases, "releases"],
    [s.dependents, "packages depend on ours"],
    [s.people, "people opened issues or pull requests"],
  ].filter(([n]) => Number(n) > 0)
    .map(([n, label]) => `**${fmt(Number(n))}** ${label}`);
  return [
    parts.join(" · "),
    "",
    `<sub>Across the ${s.packages} packages on the ` +
    "[packages page](https://epiaware.org/packages/). " +
    "Installs are unique users of the Julia package server, leaving out CI. " +
    `Updated ${s.updated_display} from GitHub, the Julia package server ` +
    "and the General registry.</sub>",
  ].join("\n");
}

// Replace the text between the impact markers, keeping the markers.
export function replaceBlock(text: string, block: string): string {
  const from = text.indexOf(START);
  const to = text.indexOf(END);
  if (from < 0 || to < from) throw new Error("impact markers not found");
  const open = text.indexOf("\n", from) + 1;
  return text.slice(0, open) + block + "\n" + text.slice(to);
}

// Fill the star and install cells of every package table whose header has
// them, matching rows by the package name in their Package column.
export function updateTables(text: string, stats: PackageStats[]): string {
  const byName = new Map(stats.map((p) => [p.name, p]));
  const cell = (n: number | null | undefined) => (n ? fmt(n) : "–");
  let stars = -1;
  let installs = -1;
  return text.split("\n").map((line) => {
    if (!line.startsWith("|")) {
      stars = installs = -1;
      return line;
    }
    const cells = line.split("|");
    const header = cells.map((c) => c.trim());
    if (header.includes("★") && header.includes("Installs")) {
      stars = header.indexOf("★");
      installs = header.indexOf("Installs");
      return line;
    }
    if (stars < 0) return line;
    const name = line.match(/\[([^\]]+)\]\(/)?.[1];
    if (!name || cells.length <= Math.max(stars, installs)) return line;
    const p = byName.get(name);
    cells[stars] = ` ${cell(p?.stars)} `;
    cells[installs] = ` ${cell(p?.installs)} `;
    return cells.join("|");
  }).join("\n");
}

async function main() {
  const url = Deno.env.get("STATS_URL") ??
    "https://epiaware.org/packages/stats.yml";
  const path = "profile/README.md";
  let summary: Summary;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    summary = (await res.json())[0];
  } catch (err) {
    console.warn(`Impact stats not refreshed: ${(err as Error).message}`);
    return;
  }
  const old = await Deno.readTextFile(path);
  const text = updateTables(
    replaceBlock(old, impactBlock(summary)),
    summary.package_stats,
  );
  if (text !== old) {
    await Deno.writeTextFile(path, text);
    console.log("Impact stats refreshed.");
  } else {
    console.log("Impact stats unchanged.");
  }
}

if (import.meta.main) await main();
