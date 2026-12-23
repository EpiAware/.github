import assert from "node:assert/strict";
import { replaceBlock } from "./readme.ts";

Deno.test("replaceBlock only rewrites between the markers", () => {
  const start = "<!-- x:start";
  const end = "<!-- x:end -->";
  assert.equal(
    replaceBlock(
      `before\n${start} (note) -->\nold\n${end}\nafter`,
      start,
      end,
      "new",
    ),
    `before\n${start} (note) -->\nnew\n${end}\nafter`,
  );
  assert.throws(() => replaceBlock("no markers", start, end, "x"));
});
