import { expect, test } from "@playwright/test";

const locales = [
  { code: "es", welcome: "TU LISTA INICIAL", roadmap: "TU LISTA" },
  { code: "en", welcome: "YOUR STARTING CHECKLIST", roadmap: "YOUR CHECKLIST" },
  { code: "fr", welcome: "VOTRE LISTE DE DÉPART", roadmap: "VOTRE LISTE" },
  { code: "it", welcome: "LA TUA CHECKLIST INIZIALE", roadmap: "LA TUA CHECKLIST" },
  { code: "de", welcome: "DEINE START-CHECKLISTE", roadmap: "DEINE CHECKLISTE" },
];

test("locale selection translates shared UI and multiple routes in all five languages", async ({ page }) => {
  for (const locale of locales) {
    await page.goto("/welcome");
    await page.evaluate((code) => localStorage.setItem("onlyducks-locale", code), locale.code);
    await page.reload();
    await expect(page.getByText(locale.welcome, { exact: true })).toBeVisible();

    await page.goto("/roadmap");
    await expect(page.getByText(locale.roadmap, { exact: true })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", locale.code);
  }
});
