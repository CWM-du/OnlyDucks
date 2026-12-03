import { expect, test } from "@playwright/test";

const locales = [
  { code: "es", welcome: "TU LISTA INICIAL", roadmap: "TU LISTA" },
  { code: "en", welcome: "YOUR STARTING CHECKLIST", roadmap: "YOUR CHECKLIST" },
  { code: "fr", welcome: "VOTRE LISTE DE DÉPART", roadmap: "VOTRE LISTE" },
  { code: "it", welcome: "LA TUA CHECKLIST INIZIALE", roadmap: "LA TUA CHECKLIST" },
  { code: "de", welcome: "DEINE START-CHECKLISTE", roadmap: "DEINE CHECKLISTE" },
];

test("Spanish remains the default locale", async ({ page }) => {
  await page.goto("/welcome");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("combobox", { name: "Cambiar idioma" })).toHaveValue("es");
});

test("language selection persists and stays consistent across welcome and roadmap", async ({ page }) => {
  await page.goto("/welcome");

  for (const locale of locales) {
    const picker = page.getByRole("combobox", { name: "Cambiar idioma" });
    await picker.selectOption(locale.code);
    await expect(page.locator("html")).toHaveAttribute("lang", locale.code);
    await expect(page.getByText(locale.welcome, { exact: true })).toBeVisible();
    await expect.poll(() => page.evaluate(() => localStorage.getItem("onlyducks-locale"))).toBe(locale.code);

    await page.goto("/roadmap");
    await expect(page.locator("html")).toHaveAttribute("lang", locale.code);
    await expect(page.getByText(locale.roadmap, { exact: true })).toBeVisible();

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", locale.code);
    await expect(page.getByText(locale.roadmap, { exact: true })).toBeVisible();

    await page.goto("/welcome");
    await expect(page.locator("html")).toHaveAttribute("lang", locale.code);
    await expect(page.getByText(locale.welcome, { exact: true })).toBeVisible();
  }
});
