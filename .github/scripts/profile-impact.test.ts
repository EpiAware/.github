import assert from "node:assert/strict";
import {
  impactBlock,
  replaceBlock,
  type Summary,
  updateTables,
} from "./profile-impact.ts";

const summary: Summary = {
  updated_display: "15 Dec 2026",
  packages: 15,
  stars: 1234,
  installs: 477,
  releases: 58,
  dependents: 0,
  people: 21,
  package_stats: [
    { name: "A.jl", stars: 15, installs: 204 },
    { name: "B.jl", stars: 0, installs: null },
  ],
};

Deno.test("impactBlock lists the non-zero totals", () => {
  const block = impactBlock(summary);
  assert.match(block, /^\*\*1,234\*\* GitHub stars · \*\*477\*\* Julia installs/);
  assert.doesNotMatch(block, /depend on ours/);
  assert.match(block, /Updated 15 Dec 2026/);
});

Deno.test("replaceBlock only rewrites between the markers", () => {
  const text = "before\n<!-- impact:start (note) -->\nold\n<!-- impact:end -->\nafter";
  assert.equal(
    replaceBlock(text, "new"),
    "before\n<!-- impact:start (note) -->\nnew\n<!-- impact:end -->\nafter",
  );
  assert.throws(() => replaceBlock("no markers", "x"));
});

Deno.test("updateTables fills the star and install cells by package", () => {
  const text = [
    "| | Package | What it does | ★ | Installs | Links |",
    "|---|---|---|--:|--:|---|",
    "| | [A.jl](https://a) | Does a. | – | – | [Docs](https://a) |",
    "| | [B.jl](https://b) | Does b. | 9 | 9 | [Docs](https://b) |",
    "",
    "| Repo | Description |",
    "|---|---|",
    "| [A.jl](https://a) | untouched |",
  ].join("\n");
  const out = updateTables(text, summary.package_stats).split("\n");
  assert.equal(out[2], "| | [A.jl](https://a) | Does a. | 15 | 204 | [Docs](https://a) |");
  assert.equal(out[3], "| | [B.jl](https://b) | Does b. | – | – | [Docs](https://b) |");
  assert.equal(out[7], "| [A.jl](https://a) | untouched |");
});
