import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { allTopics } from "../src/data.js";

const mobileSample = [allTopics[0], allTopics[18], allTopics[31], allTopics[41], allTopics[46], allTopics[50]];

test("keyboard navigation exposes the skip link and main landmark", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("curriculum lessons render mathematics, runnable code, visual playgrounds and scored practice", async ({ page }, testInfo) => {
  test.setTimeout(180_000);
  await page.goto("/");
  const topics = testInfo.project.name === "chromium-desktop" ? allTopics : mobileSample;
  for (const topic of topics) {
    await page.locator(".search").fill(topic.name);
    await page.locator(".topic-card").filter({ hasText: topic.name }).first().click();
    await expect(page.locator(".topic-hero h1")).toHaveText(topic.name);
    await page.getByRole("button", { name: "Mathematics", exact: true }).click();
    await expect(page.locator(".math-walkthrough")).toBeVisible();
    await page.getByRole("button", { name: "Python Code", exact: true }).click();
    await expect(page.locator("main pre").first()).toBeVisible();
    await page.getByRole("button", { name: "Visualize", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Interactive playground" })).toBeVisible();
    await expect(page.locator(".placeholder")).toHaveCount(0);
    await page.getByRole("button", { name: "Practice", exact: true }).click();
    await expect(page.locator(".quiz-question")).toHaveCount(3);
    for (let index = 0; index < 3; index += 1) {
      await page.locator(".quiz-question").nth(index).locator("input[type=radio]").first().check();
    }
    await page.getByRole("button", { name: "Submit assessment" }).click();
    await expect(page.locator(".quiz-score")).toBeVisible();
    await page.getByRole("button", { name: /Back to curriculum/ }).click();
  }
});

test("home and a lesson have no serious or critical automated accessibility violations", async ({ page }) => {
  await page.goto("/");
  const home = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(home.violations.filter((item) => ["serious", "critical"].includes(item.impact))).toEqual([]);
  await page.locator(".topic-card").filter({ hasText: "Linear Regression" }).first().click();
  const lesson = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(lesson.violations.filter((item) => ["serious", "critical"].includes(item.impact))).toEqual([]);
});
