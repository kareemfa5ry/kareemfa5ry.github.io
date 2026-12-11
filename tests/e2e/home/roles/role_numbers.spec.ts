// Each role leads with headline-number chips under its title: two each, three for the Nesma Revenue Manager.
import { expect, test } from "@playwright/test";

test("roles show 2 metric chips each, the Revenue Manager 3 with USD 1.5M and 1,305", async ({ page }) => {
  await page.goto("/");
  const roles = page.locator("#experience ol.timeline > li");
  await expect(roles).toHaveCount(4);
  const chipCounts = [2, 3, 2, 2];
  for (const [i, count] of chipCounts.entries()) {
    await expect(roles.nth(i).locator(".metric-chips li")).toHaveCount(count);
  }
  const nesma = roles.filter({ hasText: "Revenue Manager · Nesma" });
  await expect(nesma).toContainText("USD 1.5M");
  await expect(nesma).toContainText("1,305");
  await expect(nesma.locator("details.more li")).not.toHaveCount(0);
});
