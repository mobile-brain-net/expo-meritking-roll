import { presentCountLine } from "./presentCountLine";
import type { RollName } from "./rollNames";
import { rollTheme } from "./theme";

function escapeRollPage(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderRollPage(names: readonly RollName[], presentIds: readonly string[]): string {
  const present = new Set(presentIds);
  const rows = names
    .map((name) => {
      const state = present.has(name.id) ? "Present" : "Not marked";
      return `<li><span>${escapeRollPage(name.label)}</span><em>${state}</em></li>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${rollTheme.field}; color: ${rollTheme.white}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { color: ${rollTheme.gold}; font-size: 16px; margin: 0; }
  ul { list-style: none; padding: 0; margin: 16px 0 0; }
  li { padding: 12px 0; border-top: 1px solid rgba(220,161,54,0.35); font-size: 18px; font-weight: 700; }
  em { font-style: normal; display: block; margin-top: 2px; color: ${rollTheme.gold}; font-size: 14px; font-weight: 600; }
</style>
</head>
<body>
  <h1>The roll</h1>
  <p class="lead">${escapeRollPage(presentCountLine(presentIds.length))}</p>
  <ul>${rows}</ul>
</body>
</html>`;
}
