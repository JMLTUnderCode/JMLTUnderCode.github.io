import { expect, test } from '@playwright/test';

test('muestra el placeholder Por desarrollar', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await expect(page.getByText('Por desarrollar')).toBeVisible();
    expect(errors).toEqual([]);
});
