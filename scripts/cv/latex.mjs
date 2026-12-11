// LaTeX text for the CV .tex files: escaping, highlight marks and the section writers. Pure functions, no file
// access. Every command written here is defined, and styled, in cv/preamble.tex.
const SPECIAL = {
  "\\": "\\textbackslash{}",
  "~": "\\textasciitilde{}",
  "^": "\\textasciicircum{}",
};
// markHighlights wraps a phrase in these two control characters; escapeTex turns them into \cvhighlight{...}.
const HL_OPEN = "\u0002";
const HL_CLOSE = "\u0003";
const UNICODE = {
  "–": "--",
  "—": "---",
  "·": "\\textperiodcentered{}",
  "×": "\\texttimes{}",
  é: "\\'e",
  [HL_OPEN]: "\\cvhighlight{",
  [HL_CLOSE]: "}",
};

// One regex pass over the special characters, so nothing is escaped twice; the Unicode map runs after it
// (its output holds backslashes). Any other non-ASCII character stops the run, naming where it came from.
export function escapeTex(text, where = "text") {
  const escaped = text.replace(/[\\&%$#_{}~^]/g, (c) => SPECIAL[c] ?? `\\${c}`);
  const mapped = escaped.replace(/[–—·×é\u0002\u0003]/g, (c) => UNICODE[c]);
  const bad = mapped.match(/[^\t\n -~]/u);
  if (bad) {
    const code = bad[0].codePointAt(0).toString(16);
    throw new Error(`cv: ${where}: character ${JSON.stringify(bad[0])} (U+${code}) has no LaTeX mapping`);
  }
  return mapped;
}

const regexLiteral = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Marks every occurrence of each phrase for \cvhighlight. Longest phrase first, so a shorter one never splits it.
export function markHighlights(text, phrases) {
  if (!phrases.length) return text;
  const pattern = [...phrases]
    .sort((a, b) => b.length - a.length)
    .map(regexLiteral)
    .join("|");
  return text.replace(new RegExp(pattern, "g"), (found) => `${HL_OPEN}${found}${HL_CLOSE}`);
}

// What a highlighted phrase looks like in the .tex, so the generator can tell which phrases matched nothing.
export const highlightTex = (phrase) => escapeTex(`${HL_OPEN}${phrase}${HL_CLOSE}`, "highlights");

const DOT = "\\textperiodcentered{}";
const items = (lines, where) => [
  "\\begin{itemize}",
  ...lines.map((line) => `  \\item ${escapeTex(line, where)}`),
  "\\end{itemize}",
];
const section = (title) => `\\cvsection{${escapeTex(title, "section title")}}`;

export function headerBlock(person, where) {
  const { name, headline, location, email, siteUrl, siteLabel, linkedinLabel, linkedinUrl } = person;
  const e = (t) => escapeTex(t, where);
  const phone = "\\ifx\\cvphone\\empty\\else\\cvdot\\href{tel:\\cvphone}{\\cvphone}\\fi";
  const contact = `${e(location)}${phone}\\cvdot\\href{mailto:${email}}{${e(email)}}`;
  const links = `\\cvlink{${siteUrl}}{${e(siteLabel)}}\\cvdot\\cvlink{${linkedinUrl}}{${e(linkedinLabel)}}`;
  return `\\cvheader{${e(name)}}{${e(headline)}}\n  {${contact}}\n  {${links}}`;
}

export const profileBlock = (summary, where) =>
  `${section("Professional summary")}\n\\cvsummary{${escapeTex(summary, where)}}`;

export function skillsBlock(groups, title) {
  const rows = groups.map(
    ({ data, id }) => `\\cvrow{${escapeTex(data.label, id)}}{${escapeTex(data.items.join(" · "), id)}}`,
  );
  return [section(title), ...rows].join("\n");
}

export function roleBlock({ id, data }, bullets, monthLabel) {
  const { title, org, location, start, end, note } = data;
  const e = (t) => escapeTex(t, id);
  const dates = `${monthLabel(start)} -- ${end ? monthLabel(end) : "Present"}`;
  const head = `\\cventry{${e(org)}}{${title ? e(title) : ""}}{${e(location)} ${DOT} ${dates}}`;
  return [head, ...(note ? [`\\rolenote{${e(note)}}`] : []), ...items(bullets, id)].join("\n");
}

export function projectBlock({ id, data }, bullets) {
  const { title, org, period, stack } = data;
  const e = (t) => escapeTex(t, id);
  return [
    `\\cventry{${e(title)}}{${e(org)}}{${period ? e(period) : ""}}`,
    ...items(bullets, id),
    `\\stack{${e(stack.join(" · "))}}`,
  ].join("\n");
}

// Degrees as entry rows, then the training and language rows of the two-column table.
export function educationBlock(degrees, training, languages) {
  const e = (t) => escapeTex(t, "education.ts");
  return [
    section("Education, training & languages"),
    ...degrees.map((d) => `\\cventry[\\cvdegreefont]{${e(d.degree)}}{${e(d.school)}}{${e(d.year)}}`),
    ...(training.length ? [`\\cvrow{Specialized training}{${e(training.join(" · "))}}`] : []),
    `\\cvrow{Languages}{${e(languages)}}`,
  ].join("\n");
}
