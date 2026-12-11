---
title: Grounded AI portfolio assistant
org: Independent
period: "2026"
order: 7
summary: >-
  A live chat assistant on this site that answers questions about Kareem's work only from a build-generated /llms.txt
  file, so it quotes the same numbers as the pages and the CVs.
stack: [TypeScript, Astro, Cloudflare Workers, Claude API, llms.txt, JSON Resume, Playwright]
skills: [ai, programming]
metrics:
  - value: "64 KB"
    label: hard cap on the assistant's knowledge file
screenshots: []
bullets:
  - "Built and deployed a live chat assistant (Cloudflare Worker, Claude API) on kareemfa5ry.github.io that answers only from a build-generated /llms.txt file (llmstxt.org format) and is instructed never to invent figures, dates, employers or results."
  - "One typed content source generates the pages, /llms.txt, /resume.json and both PDF CVs, so the assistant quotes the same numbers as the CV. The Worker refuses a knowledge file of 64 KB or more, and every pull request runs Playwright smoke tests and a Lighthouse budget."
  - text: "The problem was a CV that recruiters skim in seconds. The aim was a way to ask about any role or number and get an answer grounded in the same facts as the CV."
    cv: []
  - text: "A Cloudflare Turnstile human check guards the chat. The knowledge file is cached for one hour, and the fixed instructions and knowledge go to the model as one cached prompt block to cut the cost per question."
    cv: []
  - text: "When the knowledge covers only part of a question, the assistant answers that part and points to the CV PDF or email instead of guessing."
    cv: []
---
