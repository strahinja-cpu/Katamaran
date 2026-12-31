import { expect, test } from "@playwright/test";
import { stories } from "../content/stories";
import { answerStep, noStorage, watch } from "./helpers";

const PHONE = { width: 390, height: 844 };

test("links reach every page and mark where you are", async ({ page }) => {
  const clean = watch(page);
  await page.goto("/concept-b");
  const menu = page.getByRole("navigation", { name: "Main menu" });
  for (const [name, path, heading] of [
    ["The journey", "journey", "The journey"],
    ["Life on board", "life-on-board", "Three weeks at the same table"],
    ["Stories", "stories", "Stories from the route"],
    ["Contact", "contact", "Get in touch"],
  ]) {
    await menu.getByRole("link", { name }).click();
    await expect(page).toHaveURL(new RegExp(`/concept-b/${path}$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect(menu.getByRole("link", { name })).toHaveAttribute("aria-current", "page");
  }
  await page.getByRole("link", { name: "What happens to your data" }).click();
  await expect(page).toHaveURL(/preview-data$/);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Get in touch");
  clean();
});

test("the map and the survey are one click from home", async ({ page }) => {
  await page.goto("/concept-b");
  await page.getByRole("link", { name: "See the route" }).click();
  await expect(page).toHaveURL(/journey$/);
  await page.goBack();
  await page.locator("main").getByRole("link", { name: "Take the survey" }).first().click();
  await expect(page).toHaveURL(/survey$/);
});

test("the mobile menu works by keyboard and leads to the survey", async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto("/concept-b");
  const toggle = page.getByRole("button", { name: "Menu" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  const menu = page.locator("#menu");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(menu.getByRole("link", { name: "The journey" })).toBeFocused();
  await menu.getByRole("link", { name: "Take the survey" }).click();
  await expect(page).toHaveURL(/survey$/);
  await expect(page.getByRole("link", { name: "Exit survey" })).toBeVisible();
});

test("a place has its own address and Back closes it", async ({ page }) => {
  const clean = watch(page);
  await page.goto("/concept-b/journey?place=hilandar");
  const panel = page.getByTestId("place-panel");
  await expect(panel).toContainText("Hilandar");
  await expect(panel).toContainText("Film subject only");
  await page.getByLabel("Find a place").fill("Djer");
  await page
    .getByRole("button", { name: /Đerdap Gorge/ })
    .last()
    .click();
  await expect(page).toHaveURL(/place=iron-gates/);
  await expect(panel).toContainText("Đerdap");
  await page.goBack();
  await expect(panel).toContainText("Hilandar");
  await page.getByRole("button", { name: "Greece to Belgrade" }).click();
  await page.getByTestId("language").click();
  await expect(page).toHaveURL(/place=hilandar/);
  await expect(page).toHaveURL(/dir=gr-bg/);
  await expect(panel).toContainText("Manastir Hilandar");
  await expect(panel).toContainText("Samo tema za film");
  clean();
});

test("nine numbered places answer at once, in travel order both ways", async ({ page }) => {
  await page.goto("/concept-b/journey");
  const map = page.locator("#map");
  await map.getByRole("button", { name: /^1\D/ }).click();
  await expect(page.getByTestId("place-panel")).toContainText("Belgrade");
  const back = page.getByRole("button", { name: "Greece to Belgrade" });
  await back.click();
  await expect(back).toHaveAttribute("aria-pressed", "true");
  await map.getByRole("button", { name: /^1\D/ }).click();
  await expect(page.getByTestId("place-panel")).toContainText("Greek islands");
});

test("a search with no result says what to do", async ({ page }) => {
  await page.goto("/concept-b/journey");
  await page.getByLabel("Find a place").fill("Venice");
  await expect(page.getByText("Nothing on the route matches that.")).toBeVisible();
  await page.getByRole("button", { name: "Clear" }).click();
  await expect(page.getByText("38 of 38 places")).toBeVisible();
});

test("stories open, link to the map and never fake a player", async ({ page }) => {
  await page.goto("/concept-b/stories");
  await page.getByRole("link", { name: /Read the story.*Golubac/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(stories[0].title.en);
  await page.getByRole("link", { name: "Golubac Fortress" }).first().click();
  await expect(page).toHaveURL(/journey\?place=golubac/);
  for (const story of stories) {
    const response = await page.goto(`/concept-b/stories/${story.slug}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("video")).toHaveCount(0);
    await expect(page.getByText("The film has not been made yet.")).toBeVisible();
  }
  expect((await page.goto("/concept-b/stories/atlantis"))?.status()).toBe(404);
});

test("survey: required answers, branches, going back and changing language", async ({
  page,
  context,
}) => {
  const clean = watch(page);
  await page.goto("/concept-b/survey");
  await expect(page.getByText("Preview only. Nothing will be sent or saved.")).toBeVisible();
  await page.getByRole("button", { name: "Take the survey" }).click();
  await page.locator('button[type="submit"]').click();
  await expect(page.getByRole("alert").first()).toBeVisible();
  await expect(page.locator('[data-question="country"] :is(input, select)').first()).toBeFocused();
  await answerStep(page);
  await page.locator('button[type="submit"]').click();

  const cabin = page.locator('[data-question="cabin"]');
  await expect(cabin).toHaveCount(0);
  await page.locator('[data-question="party"] input[value="solo"]').check();
  await expect(cabin).toBeVisible();
  await cabin.locator('input[value="conditional"]').check();
  await expect(page.locator('[data-question="cabin_terms"]')).toBeVisible();

  await page.getByTestId("language").click();
  await expect(cabin.locator('input[value="conditional"]')).toBeChecked();
  await expect(page.getByText("Korak 2 od 5")).toBeVisible();
  await page.getByTestId("language").click();

  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.getByText("Step 1 of 5")).toBeVisible();
  await page.locator('button[type="submit"]').click();
  await expect(cabin.locator('input[value="conditional"]')).toBeChecked();
  await page.locator('[data-question="party"] input[value="partner"]').check();
  await expect(cabin).toHaveCount(0);

  // leaving and coming back keeps the answers for this visit
  await page.getByRole("link", { name: "Exit survey" }).click();
  await page.locator("main").getByRole("link", { name: "Take the survey" }).first().click();
  await expect(page.locator('[data-question="party"] input[value="partner"]')).toBeChecked();

  for (let step = 2; step <= 5; step++) {
    await expect(page.getByText(`Step ${step} of 5`)).toBeVisible();
    await answerStep(page);
    if (step === 4) {
      const visits = page.locator('[data-question="visits"] input');
      await visits.nth(1).check();
      await visits.nth(2).check();
      await visits.nth(3).click({ force: true });
      await expect(visits.nth(3)).not.toBeChecked();
      await page.locator('[data-question="visits"] input[value="none"]').check();
      await expect(page.locator('[data-question="visits"] input:checked')).toHaveCount(1);
    }
    await page.locator('button[type="submit"]').click();
  }
  await expect(page.getByText("Preview only. Nothing was sent or saved.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to the guide" })).toBeVisible();
  await noStorage(page, context);
  clean();
});

test("email form: checks the address, asks for consent, sends nothing", async ({ page }) => {
  const clean = watch(page);
  await page.goto("/concept-b/contact");
  const email = page.getByLabel("Email address");
  const consent = page.getByRole("checkbox", { name: /I agree/ });
  const send = page.getByRole("button", { name: "Send me updates" });
  await expect(consent).not.toBeChecked();
  await email.fill("name@");
  await send.click();
  await expect(page.getByText("Enter an email address such as")).toBeVisible();
  await expect(email).toBeFocused();
  await email.fill("name@example.com");
  await send.click();
  await expect(page.getByText("Tick the box if you want us to write to you.")).toBeVisible();
  await consent.check();
  await send.click();
  await expect(page.getByText("Preview only. Nothing was sent or saved.")).toBeVisible();
  expect(page.url()).not.toContain("example.com");
  await expect(page.locator('a[href^="mailto:"], a[href^="tel:"], a[href="#"]')).toHaveCount(0);
  clean();
});
