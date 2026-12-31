import { test, expect } from "@playwright/test";

test("Changing the card count keeps the total slider in place", async ({ page }) => {
  await page.goto("/card-catalog");
  const slider = page.getByRole("slider", { name: /Total cards/ });
  await slider.scrollIntoViewIfNeeded();
  await slider.focus();
  const top = () => slider.evaluate((input) => input.getBoundingClientRect().top);
  const initialTop = await top();

  await slider.press("Home");
  await expect(page.locator(".usa-card-group > li")).toHaveCount(6);
  await expect(slider).toBeFocused();
  expect(Math.abs((await top()) - initialTop)).toBeLessThanOrEqual(1);

  await slider.press("End");
  await expect(page.getByRole("button", { name: "Show all" })).toBeVisible();
  expect(Math.abs((await top()) - initialTop)).toBeLessThanOrEqual(1);
});
