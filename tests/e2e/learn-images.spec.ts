import { expect, test } from "@playwright/test";

test("Learn page displays all four expert duck images", async ({ page }) => {
  await page.goto("/learn");

  const cards = page.locator(".duck-card");
  await expect(cards).toHaveCount(4);

  const expectedImages = [
    "/Ducks/agents/interviewer.png",
    "/Ducks/agents/salary.png",
    "/Ducks/agents/contract.png",
    "/Ducks/agents/contract.png",
  ];

  for (const [index, src] of expectedImages.entries()) {
    const image = cards.nth(index).locator(".duck-card-art img");
    await expect(image).toHaveAttribute("src", src);
    await expect.poll(async () =>
      image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0),
    ).toBe(true);
  }
});
