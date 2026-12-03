import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const representativeRoutes = ['', 'villas/', 'villas/azure-cliff-residence/', 'compare/', 'availability/', 'contact/', 'gallery/'];
const locales = ['az', 'ru', 'en'];

test('representative pages fit all nine briefed viewport widths in every locale', async ({ page, isMobile }) => {
  test.skip(isMobile, 'This test explicitly sets all viewport widths.');
  test.setTimeout(120_000);
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const locale of locales) {
      for (const route of representativeRoutes) {
        await page.goto(`/${locale}/${route}`, { waitUntil: 'domcontentloaded' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `/${locale}/${route} at ${width}px`).toBeLessThanOrEqual(1);
      }
    }
  }
});

test('automated accessibility checks cover localized templates', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop scans are supplemented by mobile interaction tests.');
  test.setTimeout(120_000);
  for (const [locale, route] of [['az', ''], ['ru', 'villas/'], ['en', 'villas/azure-cliff-residence/'], ['ru', 'contact/'], ['az', 'availability/'], ['en', 'gallery/']]) {
    await page.goto(`/${locale}/${route}`);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations.map(item => ({ id: item.id, nodes: item.nodes.map(node => node.target) })), `/${locale}/${route}`).toEqual([]);
  }
});

test('localized catalog prices and date labels hydrate without console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  for (const locale of locales) {
    await page.goto(`/${locale}/villas/`);
    await expect(page.locator('.villa-card')).toHaveCount(12);
    await page.locator('.language-trigger').click();
    await expect(page.locator('#language-options')).toBeVisible();
    await page.goto(`/${locale}/availability/`);
    await expect(page.locator('.calendar-day[data-date]').first()).toBeVisible();
  }
  expect(errors).toEqual([]);
});
