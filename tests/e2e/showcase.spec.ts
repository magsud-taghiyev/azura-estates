import { expect, test } from '@playwright/test';

const firstVilla = 'azure-cliff-residence';

test('homepage renders hero photography, sections, navigation and attribution', async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/en/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Homes shaped');
  await expect(page.locator('.home-hero img')).toHaveJSProperty('complete', true);
  expect(await page.locator('.home-hero img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(500);
  await expect(page.getByRole('heading', { name: 'Signature Collection' })).toBeVisible();
  const link = page.locator('footer').getByRole('link', { name: 'Tagiyev Dev' });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute('href', 'https://tagiyevdev.site/');
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  expect(await link.evaluate(node => node.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
  if (isMobile) {
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await page.locator('.mobile-nav').getByRole('link', { name: 'Villas', exact: true }).click();
  } else {
    await page.locator('.desktop-nav').getByRole('link', { name: 'Villas', exact: true }).click();
  }
  await expect(page).toHaveURL(/\/en\/villas\/$/);
  expect(errors).toEqual([]);
});

test('language menu flags, keyboard focus, route preservation and remembered language', async ({ page }) => {
  await page.goto(`/en/villas/${firstVilla}/?source=collection`);
  const trigger = page.getByRole('button', { name: /Choose language/ });
  await trigger.focus();
  await trigger.press('ArrowDown');
  await expect(page.getByRole('link', { name: 'English' })).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(page.getByRole('link', { name: 'Русский' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(page.getByRole('link', { name: 'Русский' })).toBeHidden();
  await trigger.click();
  await expect(page.locator('.language-options img')).toHaveCount(3);
  await page.getByRole('heading', { level: 1 }).click();
  await expect(page.getByRole('link', { name: 'Русский' })).toBeHidden();
  await trigger.click();
  await page.getByRole('link', { name: 'Русский' }).click();
  await expect(page).toHaveURL(new RegExp(`/ru/villas/${firstVilla}/\\?source=collection$`));
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('footer').getByRole('link', { name: 'Tagiyev Dev' })).toBeVisible();
  await page.getByRole('button', { name: /Выберите язык/ }).click();
  await page.getByRole('link', { name: 'Azərbaycanca' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'az');
  await expect(page.locator('footer').getByRole('link', { name: 'Tagiyev Dev' })).toBeVisible();
  await page.goto('/');
  await expect(page).toHaveURL(/\/az\/$/);
  await page.getByRole('button', { name: /Dili seçin/ }).click();
  await page.getByRole('link', { name: 'English' }).click();
  await page.goto('/');
  await expect(page).toHaveURL(/\/en\/$/);
});

test('catalog search, combined filtering, sorting and clearing update results', async ({ page }) => {
  await page.goto('/en/villas/');
  await expect(page.locator('.villa-card')).toHaveCount(12);
  await page.getByRole('searchbox').fill('Cliff');
  await expect(page.locator('.villa-card')).toHaveCount(1);
  await expect(page.locator('.villa-card h3')).toHaveText('Azure Cliff Residence');
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.getByText('Filters', { exact: true }).click();
  await page.getByLabel('Villa type').selectOption('coastal');
  await page.getByLabel('Guests', { exact: true }).fill('8');
  await page.getByLabel('Private pool').check();
  await page.getByLabel('Sort').selectOption('high');
  await expect(page.locator('.villa-card')).toHaveCount(4);
  await expect(page.locator('.villa-card h3').first()).toHaveText('Ivory Cove Estate');
  await expect(page).toHaveURL(/type=coastal.*guests=8.*amenity=pool.*sort=high/);
  await page.reload();
  await expect(page.locator('.villa-card')).toHaveCount(4);
  await page.getByRole('searchbox').fill('unmatched villa');
  await expect(page.getByText('No villas match your filters.')).toBeVisible();
});

test('villa details, availability and inquiry links preserve the selected property', async ({ page }) => {
  await page.goto(`/en/villas/${firstVilla}/`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Azure Cliff Residence');
  await expect(page.getByRole('heading', { name: 'Architectural story' })).toBeVisible();
  await expect(page.locator('.gallery-thumb')).toHaveCount(3);
  await expect(page.locator('.property-aside').getByRole('link', { name: 'Availability', exact: true })).toHaveAttribute('href', `/en/availability/?villa=${firstVilla}`);
  await page.getByRole('link', { name: 'Open inquiry form' }).click();
  await expect(page.getByLabel('Villa (optional)')).toHaveValue(firstVilla);
});

test('favorites persist after reload and across locale changes and can be removed', async ({ page }) => {
  await page.goto('/en/villas/');
  await page.getByRole('button', { name: 'Save to favorites · Azure Cliff Residence' }).click();
  await page.goto('/ru/favorites/');
  await expect(page.locator('.villa-card h3')).toHaveText('Azure Cliff Residence');
  await page.reload();
  await expect(page.locator('.villa-card')).toHaveCount(1);
  await page.getByRole('button', { name: /Удалить из избранного/ }).click();
  await expect(page.getByText('Вы пока не сохранили виллы.')).toBeVisible();
});

test('comparison persists and enforces the three-villa limit', async ({ page }) => {
  await page.goto('/en/villas/');
  for (const name of ['Azure Cliff Residence', 'Caspian Horizon Villa', 'Solstice Retreat', 'The Stone Pavilion']) {
    await page.getByRole('button', { name: `Add to comparison · ${name}` }).click();
  }
  await expect(page.getByText('You can compare up to three villas.')).toBeVisible();
  await page.goto('/en/compare/');
  await expect(page.locator('th[scope=col]')).toHaveCount(3);
  await page.getByRole('button', { name: 'Remove from comparison · Solstice Retreat' }).click();
  await expect(page.locator('th[scope=col]')).toHaveCount(2);
});

test('gallery categories filter and the lightbox restores keyboard focus', async ({ page }) => {
  await page.goto('/en/gallery/');
  await page.getByRole('button', { name: 'Interiors', exact: true }).click();
  await expect(page.locator('.gallery-thumb')).toHaveCount(2);
  const first = page.locator('.gallery-thumb').first();
  await first.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByText('1 / 2')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByText('2 / 2')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(first).toBeFocused();
});

test('availability calculates a stay, changes guest count and navigates months', async ({ page }) => {
  await page.goto('/en/availability/');
  const title = page.locator('.calendar-top h2');
  await expect(title).not.toHaveText(' ');
  const startMonth = await title.textContent();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(title).not.toHaveText(startMonth ?? '');
  const start = page.locator('.calendar-day:not(:disabled):not(.blocked)').first();
  const startDate = await start.getAttribute('data-date');
  expect(startDate).toBeTruthy();
  const endDate = new Date(Date.parse(`${startDate}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
  await start.click();
  await page.locator(`[data-date="${endDate}"]`).click();
  await page.getByLabel('Guests', { exact: true }).selectOption('3');
  await expect(page.getByText('Indicative total')).toBeVisible();
  await expect(page.locator('.stay-total')).toContainText('980');
  await page.getByRole('button', { name: 'Clear dates' }).click();
  await expect(page.getByText('Indicative total')).toBeHidden();
});

test('contact form validates locally and FAQ expands', async ({ page }) => {
  await page.goto('/en/contact/');
  await page.getByRole('button', { name: 'Validate form' }).click();
  await expect(page.getByLabel('Name', { exact: false })).toBeFocused();
  await expect(page.locator('#error-name')).toBeVisible();
  await page.locator('#contact-name').fill('Demo Visitor');
  await page.locator('#contact-email').fill('visitor@example.invalid');
  await page.locator('#contact-type').selectOption('design');
  await page.locator('#contact-message').fill('Example design inquiry for local verification.');
  await page.locator('#contact-consent').check();
  await page.getByRole('button', { name: 'Validate form' }).click();
  await expect(page.getByRole('status')).toHaveText('Form validated. No message was sent.');
  expect(new URL(page.url()).search).toBe('');
  await page.goto('/en/faq/');
  await page.getByText('Are the villas real?', { exact: true }).click();
  await expect(page.getByText('The villas are fictional.', { exact: false })).toBeVisible();
});

test('unknown localized and root routes have real 404 responses', async ({ page }) => {
  const localized = await page.goto('/ru/villas/missing-villa/');
  expect(localized?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Страница не найдена');
  await expect(page.locator('footer').getByRole('link', { name: 'Tagiyev Dev' })).toBeVisible();
  const global = await page.goto('/missing/');
  expect(global?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
});
