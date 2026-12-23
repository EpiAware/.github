// Shared by the scripts that rewrite parts of profile/README.md.

export const fmt = (n: number) => n.toLocaleString("en-GB");

// Replace the text between two markers, keeping the markers.
export function replaceBlock(
  text: string,
  start: string,
  end: string,
  block: string,
): string {
  const from = text.indexOf(start);
  const to = text.indexOf(end);
  if (from < 0 || to < from) throw new Error(`markers not found: ${start}`);
  const open = text.indexOf("\n", from) + 1;
  return text.slice(0, open) + block + "\n" + text.slice(to);
}
