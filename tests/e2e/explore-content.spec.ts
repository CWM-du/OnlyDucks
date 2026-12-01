import { expect, test } from '@playwright/test';

test('explore filters articles by Marketing, IT and Fullstack', async ({ page }) => {
  await page.goto('/explore');
  const cards = page.locator('.content-article-card');

  await expect(page.getByRole('heading', { name: 'Marketing de contenidos: cómo construir una estrategia útil' })).toBeVisible();

  await page.getByRole('button', { name: 'Marketing' }).click();
  await expect(cards).toContainText('Marketing de contenidos: cómo construir una estrategia útil');
  await expect(cards).not.toContainText('Ciberseguridad: principios básicos para proteger aplicaciones web');
  await expect(cards).not.toContainText('Fullstack moderno: cómo separar responsabilidades entre frontend y backend');

  await page.getByRole('button', { name: 'IT', exact: true }).click();
  await expect(cards).toContainText('Ciberseguridad: principios básicos para proteger aplicaciones web');
  await expect(cards).not.toContainText('Marketing de contenidos: cómo construir una estrategia útil');
  await expect(cards).not.toContainText('Fullstack moderno: cómo separar responsabilidades entre frontend y backend');

  await page.getByRole('button', { name: 'Fullstack' }).click();
  await expect(cards).toContainText('Fullstack moderno: cómo separar responsabilidades entre frontend y backend');
  await expect(cards).not.toContainText('Marketing de contenidos: cómo construir una estrategia útil');
  await expect(cards).not.toContainText('Ciberseguridad: principios básicos para proteger aplicaciones web');
});

test('explore keeps mock articles visible when RSS sources fail', async ({ page }) => {
  await page.route('**/api/preview-content**', async (route) => {
    const url = new URL(route.request().url());
    const sector = url.searchParams.get('sector');
    const all = [
      { id: 'demo-marketing-01', title: 'Marketing de contenidos: cómo construir una estrategia útil', summary: 'Fallback sample', destinationUrl: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content', source: 'OnlyDucks · Ejemplo de Marketing', publishedAt: '2026-11-18T09:00:00.000Z', sector: 'MARKETING', isDemo: true },
      { id: 'demo-marketing-02', title: 'SEO técnico: fundamentos para mejorar la experiencia de búsqueda', summary: 'Fallback sample', destinationUrl: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', source: 'OnlyDucks · Ejemplo de Marketing', publishedAt: '2026-11-12T09:00:00.000Z', sector: 'MARKETING', isDemo: true },
      { id: 'demo-it-01', title: 'Ciberseguridad: principios básicos para proteger aplicaciones web', summary: 'Fallback sample', destinationUrl: 'https://owasp.org/www-project-top-ten/', source: 'OnlyDucks · Ejemplo de IT', publishedAt: '2026-11-20T09:00:00.000Z', sector: 'IT', isDemo: true },
      { id: 'demo-it-02', title: 'Cloud computing: conceptos para diseñar servicios resilientes', summary: 'Fallback sample', destinationUrl: 'https://learn.microsoft.com/en-us/azure/reliability/', source: 'OnlyDucks · Ejemplo de IT', publishedAt: '2026-11-14T09:00:00.000Z', sector: 'IT', isDemo: true },
      { id: 'demo-fullstack-01', title: 'Fullstack moderno: cómo separar responsabilidades entre frontend y backend', summary: 'Fallback sample', destinationUrl: 'https://nextjs.org/docs/app/building-your-application', source: 'OnlyDucks · Ejemplo de Fullstack', publishedAt: '2026-11-21T09:00:00.000Z', sector: 'FULLSTACK', isDemo: true },
      { id: 'demo-fullstack-02', title: 'APIs web: diseño de contratos claros y mantenibles', summary: 'Fallback sample', destinationUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTTP', source: 'OnlyDucks · Ejemplo de Fullstack', publishedAt: '2026-11-10T09:00:00.000Z', sector: 'FULLSTACK', isDemo: true },
    ];
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ items: all.filter((item) => !sector || item.sector === sector), mode: 'mock+rss', persistence: 'none', onlineAvailable: false }),
    });
  });

  await page.goto('/explore');
  await expect(page.getByRole('heading', { name: 'Marketing de contenidos: cómo construir una estrategia útil' })).toBeVisible();
  await expect(page.getByText('OnlyDucks · Ejemplo de Marketing').first()).toBeVisible();
});
