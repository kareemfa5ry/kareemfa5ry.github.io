// "(see Projects)" in a CV bullet: kept only when that CV's Projects section shows every project the bullet
// names in `see` (src/site/bullets.ts), dropped otherwise, so no CV points at a project it leaves out.
// The website shows every project, so its pages keep the words.
import { bulletText } from "../../src/site/bullets.ts";

const SEE = " (see Projects)";

export function resolveSeeProjects(item, shownIds, knownIds, where) {
  const text = bulletText(item);
  if (!text.includes(SEE)) return text;
  const see = typeof item === "string" ? [] : (item.see ?? []);
  if (!see.length) throw new Error(`cv: ${where}: a bullet says "(see Projects)" but lists no see: [project ids]`);
  const unknown = see.filter((id) => !knownIds.includes(id));
  if (unknown.length) throw new Error(`cv: ${where}: see: unknown project id ${unknown.join(", ")}`);
  return see.every((id) => shownIds.includes(id)) ? text : text.replace(SEE, "");
}
