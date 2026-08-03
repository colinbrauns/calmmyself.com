import { expect, test } from "@playwright/test";

test.describe("private relief loop hero journeys", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("I need help now opens and starts emergency grounding", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "I need help now" }).click();
    await expect(page).toHaveURL(/tool=emergency-grounding/);

    await page
      .getByRole("button", { name: "Start Emergency Grounding" })
      .click();
    await expect(page.getByText("STOP", { exact: true })).toBeVisible();
  });

  test("Just breathe opens and starts the physiological sigh", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Just breathe" }).click();
    await expect(page).toHaveURL(/tool=physiological-sigh/);

    await page.getByRole("button", { name: "Start" }).click();
    await expect(page.getByRole("button", { name: "Pause" })).toBeVisible();
    await expect(page.getByText("Cycle 1", { exact: true })).toBeVisible();
  });

  test("Quick mode opens and starts the 60-second practice", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Quick mode" }).click();
    await expect(page).toHaveURL(/tool=quick-access/);

    await page
      .getByRole("button", { name: "Start 60-Second Quick Access" })
      .click();
    await expect(
      page.getByText("Double Inhale", { exact: true }),
    ).toBeVisible();
  });
});

test("physiological sigh completes and saves one private outcome", async ({
  page,
}) => {
  test.setTimeout(45_000);
  await page.goto("/?tool=physiological-sigh");
  await page.getByRole("button", { name: "Start" }).click();

  await expect(
    page.getByRole("heading", { name: "Three calming cycles complete" }),
  ).toBeVisible({ timeout: 32_000 });
  await page.getByRole("button", { name: "Better" }).click();
  await page.getByRole("button", { name: "Better" }).click();

  const sessions = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("calmmyself-usage") || "[]"),
  );
  expect(sessions).toHaveLength(1);
  expect(sessions[0]).toMatchObject({
    toolId: "physiological-sigh",
    completed: true,
    outcome: "better",
  });
});
