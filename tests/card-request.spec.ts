import { test, expect } from '@playwright/test';

const design = {
  name: 'design.png',
  mimeType: 'image/png',
  buffer: Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
    'base64'
  ),
};

test.describe('Card request', () => {
  test('sends a request with the design chosen on the product page', async ({ page }) => {
    let sent: Record<string, unknown> | undefined;
    await page.route('**/upload-logo-zip', (route) =>
      route.fulfill({ json: { success: true, zipUrl: 'https://files.example.com/design.zip' } })
    );
    await page.route('**/api/card-request', (route) => {
      sent = route.request().postDataJSON();
      return route.fulfill({ json: { success: true } });
    });

    await page.goto('/shop');
    await page.locator('a[href="/shop/tag-core-card"]').last().click();
    await page.locator('input[type="file"]').setInputFiles(design);
    await expect(page.getByAltText('Card design preview')).toBeVisible();
    await page.getByRole('link', { name: 'Request your card' }).click();

    await expect(page.getByLabel('Card Type')).toHaveValue('core');
    await expect(page.getByLabel('Quantity')).toHaveValue('1');
    await expect(page.getByAltText('Card design preview')).toBeVisible();
    await page.getByLabel('Full Name').fill('John Doe');
    await page.getByLabel('Email').fill('john@example.com');
    await page.getByRole('button', { name: 'Send Request' }).click();

    await expect(page.getByRole('status')).toContainText('Thanks! We received your request.');
    expect(sent).toMatchObject({
      name: 'John Doe',
      email: 'john@example.com',
      cardType: 'core',
      quantity: '1',
      designUrl: 'https://files.example.com/design.zip',
    });
  });

  test('shows the contact address when sending fails', async ({ page }) => {
    await page.route('**/api/card-request', (route) => route.fulfill({ status: 502, json: { error: 'x' } }));
    await page.goto('/shop/tag-basic-card/request');
    await page.getByLabel('Full Name').fill('John Doe');
    await page.getByLabel('Email').fill('john@example.com');
    await page.getByRole('button', { name: 'Send Request' }).click();
    await expect(page.getByRole('alert')).toContainText('contact@tagmeconnections.com');
    await expect(page.getByLabel('Full Name')).toHaveValue('John Doe');
  });

  for (const [from, to] of [
    ['/cart', '/shop/tag-basic-card/request'],
    ['/checkout', '/shop/tag-basic-card/request'],
    ['/shop/tag-core-card/configure', '/shop/tag-core-card/request'],
  ]) {
    test(`${from} redirects to the request form`, async ({ page }) => {
      await page.goto(from);
      await expect(page).toHaveURL(to);
      await expect(page.getByRole('heading', { name: 'Request your card' })).toBeVisible();
    });
  }
});
