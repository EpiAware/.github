// Refreshes the impact figures in profile/README.md from the totals the
// epiaware.org build publishes at packages/stats.yml (written there by
// packages/fetch-releases.ts). Only the block between the impact markers
// changes; the package tables are rebuilt by profile-packages.ts. If the
// stats cannot be read the README is left as it is.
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
  const text = replaceBlock(old, impactBlock(summary));
  if (text !== old) {
    await Deno.writeTextFile(path, text);
    console.log("Impact stats refreshed.");
  } else {
    console.log("Impact stats unchanged.");
  }
}

if (import.meta.main) await main();
