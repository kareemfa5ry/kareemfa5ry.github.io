// Home page: title, nav links and sections, the hero stats, the project links in order, no console errors.
import { expect, test } from "@playwright/test";

// Display order: projects with screenshots first, so recruiters see the visuals before the text-only ones.
const PROJECTS = [
  "customer-route-analytics-power-bi",
  "competitor-price-tracker",
  "aerotrace-revenue-management",
  "daily-revenue-pipeline",
  "operational-log-parser",
  "revenue-audit-engine",
  "grounded-ai-assistant",
];

test("home page has its title, nav links and no stat tiles below the hero", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Kareem Fakhry/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Kareem Fakhry");
  for (const id of ["projects", "experience", "skills", "download"]) {
    await expect(page.locator(`nav a[href="#${id}"]`)).toBeVisible();
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await expect(page.locator(".stats")).toHaveCount(0);
});

test("projects come before experience, in the page and in the nav", async ({ page }) => {
  await page.goto("/");
  const sections = await page.locator("main > section").evaluateAll((els) => els.map((el) => el.id));
  expect(sections.indexOf("projects")).toBeGreaterThan(-1);
  expect(sections.indexOf("projects")).toBeLessThan(sections.indexOf("experience"));
  const links = await page.locator('nav a[href^="#"]').evaluateAll((els) => els.map((el) => el.getAttribute("href")));
  expect(links.indexOf("#projects")).toBeLessThan(links.indexOf("#experience"));
});

test("home project posters follow the active theme", async ({ page }) => {
  await page.goto("/");
  const first = page.locator("#projects .poster").first();
  await expect(first.locator("img.only-light")).toBeVisible();
  await expect(first.locator("img.only-light")).toHaveAttribute("src", /\/poster\.jpg$/);
  await expect(first.locator("img.only-dark")).toBeHidden();
  await page.locator(".plane-switch").click();
  await expect(first.locator("img.only-dark")).toBeVisible();
  await expect(first.locator("img.only-dark")).toHaveAttribute("src", /\/poster-dark\.jpg$/);
  await expect(first.locator("img.only-light")).toBeHidden();
});

test("hero has a CV button per role, three proof numbers and availability", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("header").first();
  for (const role of ["Senior Data Analyst CV", "Revenue and Pricing Manager CV"]) {
    await expect(hero.getByRole("link", { name: role })).toHaveAttribute("href", /\.pdf$/);
  }
  await expect(hero.locator(".proof li")).toHaveCount(3);
  await expect(hero).toContainText("Open to relocation");
  expect(((await hero.innerText()).match(/relocation/gi) ?? []).length).toBe(1);
  await expect(hero.getByRole("link", { name: "LinkedIn" })).toBeVisible();
});

test("hero Ask about Kareem opens the chat with the question box focused", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(500); // client:idle hydration
  await page.locator("header .cta [data-chat-open]").click();
  await expect(page.getByRole("textbox", { name: "Your question" })).toBeFocused();
});

test("hero ask button toggles the chat and its label", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(500); // client:idle hydration
  const button = page.locator("header .cta [data-chat-open]");
  const dialog = page.getByRole("dialog", { name: "Ask about Kareem" });
  await expect(button).toHaveText("Ask about Kareem", { useInnerText: true });
  await button.click();
  await expect(dialog).toBeVisible();
  await expect(button).toHaveText("Minimize the chat", { useInnerText: true });
  await expect(button).toHaveAttribute("aria-expanded", "true");
  // Opened from the hero it docks at the side, so the button is not under the card.
  await expect
    .poll(async () => (await button.boundingBox())!.x + (await button.boundingBox())!.width)
    .toBeLessThanOrEqual((await dialog.boundingBox())!.x);
  await button.click();
  await expect(dialog).toBeHidden();
  await expect(button).toHaveText("Ask about Kareem", { useInnerText: true });
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(button).toBeFocused();
  await button.click();
  await dialog.getByRole("button", { name: "Minimize", exact: true }).click();
  await expect(button).toHaveText("Ask about Kareem", { useInnerText: true });
});

test("home page links every project page, screenshot projects first", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#projects [data-project]")).toHaveCount(PROJECTS.length);
  const order = await page
    .locator("#projects [data-project]")
    .evaluateAll((items) => items.map((item) => item.getAttribute("data-project")));
  expect(order).toEqual(PROJECTS);
  for (const slug of PROJECTS) {
    await expect(page.locator(`#projects a[href="/projects/${slug}/"]`)).toHaveCount(1);
  }
});

test("home page logs no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  expect(errors).toEqual([]);
});

// Projects with no public/demos/<slug>/ yet, so their cards show no demo badge.
const NO_DEMO = ["grounded-ai-assistant"];

test("each project card with a demo has a badge ending in seconds", async ({ page }) => {
  await page.goto("/");
  const badges = page.locator(".badge");
  await expect(badges).toHaveCount(PROJECTS.length - NO_DEMO.length);
  for (const text of await badges.allTextContents()) expect(text).toMatch(/^Watch the demo · \d+ s$/);
});
