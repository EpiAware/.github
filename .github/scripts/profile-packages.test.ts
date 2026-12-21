import assert from "node:assert/strict";
import {
  buildRows,
  exists,
  installs,
  orgRepos,
  packagesBlock,
  replaceBlock,
  type Repo,
  sectionOf,
  tableRow,
} from "./profile-packages.ts";

const repo = (name: string, topics: string[], extra: Partial<Repo> = {}) => ({
  name,
  html_url: `https://github.com/EpiAware/${name}`,
  description: `Does ${name}.`,
  homepage: null,
  stargazers_count: 0,
  topics,
  archived: false,
  fork: false,
  private: false,
  default_branch: "main",
  ...extra,
});

Deno.test("sectionOf reads the topics and skips archived repos", () => {
  assert.equal(sectionOf(repo("A.jl", ["epiaware-stable"])), "Stable");
  assert.equal(sectionOf(repo("B.jl", ["epiaware-tooling"])), "Tooling");
  assert.equal(sectionOf(repo("M.jl", ["epiaware-maturing"])), "Maturing");
  assert.equal(
    sectionOf(repo("C.jl", ["julia", "epiaware-experimental"])),
    "Experimental",
  );
  assert.equal(sectionOf(repo("D.jl", ["julia"])), null);
  assert.equal(sectionOf(repo("E.jl", [], { topics: undefined })), null);
  assert.equal(
    sectionOf(repo("F.jl", ["epiaware-stable"], { archived: true })),
    null,
  );
  // The first section listed wins.
  assert.equal(
    sectionOf(repo("G.jl", ["epiaware-experimental", "epiaware-stable"])),
    "Stable",
  );
});

Deno.test("tableRow fills logo, links, stars and installs", () => {
  const r = repo("A.jl", ["epiaware-stable"], {
    homepage: "https://a.epiaware.org/dev/",
    stargazers_count: 1234,
    description: "Does a | b\nand c.",
  });
  assert.equal(
    tableRow({ repo: r, logo: "L", logoDark: null, installs: 56 }),
    '| <img src="L" width="28" alt=""> | [A.jl](https://a.epiaware.org/dev/) ' +
      "| Does a \\| b and c. | 1,234 | 56 | " +
      "[Docs](https://a.epiaware.org/dev/) · " +
      "[Source](https://github.com/EpiAware/A.jl) |",
  );
  assert.equal(
    tableRow({
      repo: repo("B", []),
      logo: null,
      logoDark: null,
      installs: null,
    }),
    "| | [B](https://github.com/EpiAware/B) | Does B. | – | – | " +
      "[Source](https://github.com/EpiAware/B) |",
  );
  assert.match(
    tableRow({ repo: r, logo: "L", logoDark: "D", installs: null }),
    /^\| <picture><source media="\(prefers-color-scheme: dark\)" srcset="D"><img src="L"/,
  );
});

Deno.test("packagesBlock groups by section, sorted by name", () => {
  const row = (r: Repo) => ({
    repo: r,
    logo: null,
    logoDark: null,
    installs: null,
  });
  const block = packagesBlock([
    row(repo("Z.jl", ["epiaware-stable"])),
    row(repo("E.jl", ["epiaware-experimental"])),
    row(repo("A.jl", ["epiaware-stable"])),
  ]);
  const lines = block.split("\n");
  assert.equal(lines[0], "### Stable");
  assert.match(lines[4], /\[A\.jl\]/);
  assert.match(lines[5], /\[Z\.jl\]/);
  assert.ok(!block.includes("### Tooling"));
  assert.equal(lines[7], "### Experimental");
});

Deno.test("replaceBlock only rewrites between the markers", () => {
  const text =
    "before\n<!-- packages:start (note) -->\nold\n<!-- packages:end -->\nafter";
  assert.equal(
    replaceBlock(text, "new"),
    "before\n<!-- packages:start (note) -->\n\nnew\n\n<!-- packages:end -->\nafter",
  );
  assert.throws(() => replaceBlock("no markers", "x"));
});

Deno.test("orgRepos pages through the org and fails on an error", async () => {
  const urls: string[] = [];
  const full = Array.from({ length: 100 }, (_, i) => repo(`R${i}`, []));
  const get = (url: string) => {
    urls.push(url);
    return Promise.resolve(
      Response.json(url.endsWith("page=1") ? full : [repo("Last", [])]),
    );
  };
  assert.equal((await orgRepos(get, "t")).length, 101);
  assert.equal(urls.length, 2);
  await assert.rejects(
    () => orgRepos(() => Promise.resolve(new Response("", { status: 403 }))),
    /HTTP 403/,
  );
});

Deno.test("installs and exists fall back quietly", async () => {
  const ok = (body: unknown) => () => Promise.resolve(Response.json(body));
  assert.equal(await installs(ok({ total_requests: "506" }), "A"), 506);
  assert.equal(await installs(ok({ total_requests: "0" }), "A"), null);
  assert.equal(
    await installs(() => Promise.reject(new Error("down")), "A"),
    null,
  );
  assert.equal(
    await installs(
      () => Promise.resolve(new Response("", { status: 500 })),
      "A",
    ),
    null,
  );
  assert.equal(await exists(ok({}), "u"), true);
  assert.equal(
    await exists(() => Promise.resolve(new Response("", { status: 404 })), "u"),
    false,
  );
  assert.equal(await exists(() => Promise.reject(new Error("x")), "u"), false);
});

Deno.test("buildRows keeps tagged repos and finds logos", async () => {
  const get = (url: string) =>
    Promise.resolve(
      url.includes("juliapkgstats")
        ? Response.json({ total_requests: "7" })
        : new Response("", {
          status: url.includes("A.jl") && url.endsWith("logo.svg") ? 200 : 404,
        }),
    );
  const rows = await buildRows(get, [
    repo("A.jl", ["epiaware-stable"]),
    repo("B", ["epiaware-tooling"]),
    repo("C.jl", []),
  ]);
  assert.equal(rows.length, 2);
  assert.match(rows[0].logo!, /A\.jl\/main\/docs\/src\/assets\/logo\.svg$/);
  assert.equal(rows[0].logoDark, null);
  assert.equal(rows[0].installs, 7);
  assert.equal(rows[1].logo, null);
  // Not a Julia package, so no installs are looked up.
  assert.equal(rows[1].installs, null);
});
