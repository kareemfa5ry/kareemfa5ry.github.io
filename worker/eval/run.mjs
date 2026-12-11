// Local recruiter-style eval of the chat prompt: one live Claude call per case, never in CI.
// Cases: questions.json (public) plus private.json when present (git-ignored: terms that must never be public;
// schema in private.example.json). Knowledge: the live /llms.txt, or with --local the built dist/llms.txt.
// Key: ANTHROPIC_API_KEY from the shell, else worker/.dev.vars. Writes report.json (git-ignored).
// Run: npm run worker:eval  or  npm run build && npm run worker:eval -- --local
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { buildSystemPrompt } from "../src/prompt.ts";
import { CHAT_MODEL, MAX_ANSWER_TOKENS } from "../src/claude_stream.ts";

const SITE = "https://kareemfa5ry.github.io";
const here = (name) => new URL(name, import.meta.url);
const LOCAL = process.argv.includes("--local");

function loadKey() {
  if (process.env.ANTHROPIC_API_KEY) return process.env.ANTHROPIC_API_KEY;
  const line = readFileSync(here("../.dev.vars"), "utf8")
    .split("\n")
    .find((l) => l.startsWith("ANTHROPIC_API_KEY="));
  if (!line) throw new Error("ANTHROPIC_API_KEY is not set in the shell or worker/.dev.vars");
  return line.slice("ANTHROPIC_API_KEY=".length).trim();
}

async function loadKnowledge() {
  if (LOCAL) return readFileSync(here("../../dist/llms.txt"), "utf8");
  return (await fetch(`${SITE}/llms.txt`)).text();
}

function loadCases() {
  const read = (name) => JSON.parse(readFileSync(here(name), "utf8"));
  const shared = read("questions.json");
  return existsSync(here("private.json")) ? [...shared, ...read("private.json")] : shared;
}

async function ask(key, system, question) {
  const started = performance.now();
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model: CHAT_MODEL,
      max_tokens: MAX_ANSWER_TOKENS,
      output_config: { effort: "low" }, // same as the worker, else thinking eats the token budget
      system,
      messages: [{ role: "user", content: question }],
    }),
  });
  if (!res.ok) throw new Error(`Messages API ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const body = await res.json();
  const reply = body.content.map((block) => block.text ?? "").join("");
  return { reply, ms: Math.round(performance.now() - started), usage: body.usage };
}

function grade(testCase, reply) {
  const misses = testCase.must.filter((p) => !new RegExp(p, "i").test(reply)).map((p) => `missing /${p}/`);
  const hits = testCase.must_not.filter((p) => new RegExp(p, "i").test(reply)).map((p) => `forbidden /${p}/`);
  return [...misses, ...hits];
}

function tokens(usage) {
  return {
    input: usage.input_tokens,
    cacheRead: usage.cache_read_input_tokens ?? 0,
    cacheWrite: usage.cache_creation_input_tokens ?? 0,
    output: usage.output_tokens,
  };
}

function printSummary(results) {
  const sum = (field) => results.reduce((total, r) => total + r.tokens[field], 0);
  const passed = results.filter((r) => r.problems.length === 0).length;
  const average = Math.round(results.reduce((total, r) => total + r.ms, 0) / results.length);
  console.table({
    cases: { value: results.length },
    passed: { value: passed },
    "average ms": { value: average },
    "slowest ms": { value: Math.max(...results.map((r) => r.ms)) },
    "input tokens (uncached)": { value: sum("input") },
    "cache read tokens": { value: sum("cacheRead") },
    "cache write tokens": { value: sum("cacheWrite") },
    "output tokens": { value: sum("output") },
  });
  return passed;
}

const key = loadKey();
const cases = loadCases();
const system = buildSystemPrompt(await loadKnowledge());
const results = [];
for (const testCase of cases) {
  const { reply, ms, usage } = await ask(key, system, testCase.question);
  const problems = grade(testCase, reply);
  results.push({ id: testCase.id, ms, tokens: tokens(usage), problems, reply });
  const snippet = reply.replace(/\s+/g, " ").slice(0, 100);
  console.log(`${problems.length === 0 ? "PASS" : "FAIL"} ${testCase.id} (${ms} ms): ${snippet}`);
  if (problems.length > 0) console.log(`     ${problems.join("; ")}`);
}
const passed = printSummary(results);
const source = LOCAL ? "dist/llms.txt" : `${SITE}/llms.txt`;
writeFileSync(here("report.json"), JSON.stringify({ model: CHAT_MODEL, source, results }, null, 2));
console.log(`${passed}/${cases.length} passed; knowledge: ${source}; details: worker/eval/report.json`);
process.exit(passed === cases.length ? 0 : 1);
