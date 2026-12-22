import {expect, openApp, test} from './support/test';

test('opens straight on the app, with the honest line', async ({page}) => {
    await openApp(page);
    await expect(page.getByRole('heading', {name: 'Just QR'})).toBeVisible();
    await expect(page.getByTestId('honest-line')).toContainText('works forever');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
});

test('a phone in Arabic opens the app in Arabic, right to left @rtl-only', async ({page}) => {
    await openApp(page);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByTestId('honest-line')).toContainText('إلى الأبد');
});

test('a saved language wins over the phone language', async ({page}) => {
    await page.addInitScript(() => localStorage.setItem('justqr.locale', 'fr'));
    await openApp(page);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.getByTestId('honest-line')).toContainText('pour toujours');
});

test('robots.txt points to the sitemap, which lists one page per language', async ({request}) => {
    const robots = await request.get('/robots.txt');
    expect(robots.ok()).toBe(true);
    expect(await robots.text()).toContain('Sitemap: https://qr.open-waqf.org/sitemap.xml');
    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.ok()).toBe(true);
    const xml = await sitemap.text();
    for (const page of ['', '?lang=ar', '?lang=fr', '?lang=es', '?lang=it'])
        expect(xml).toContain(`<loc>https://qr.open-waqf.org/${page}</loc>`);
});

// What a search engine reads: the title says what the app does, and each language is a page
// of its own, with its own address.
test('the home page says what the app does and is its own canonical page', async ({page}) => {
    await openApp(page);
    await expect(page).toHaveTitle('Just QR: free QR code generator, no expiry, no account');
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://qr.open-waqf.org/');
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /never expire/);
});

test('a link with ?lang=fr opens in French as a page of its own, and saves nothing', async ({page}) => {
    await page.goto('/?lang=fr');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page).toHaveTitle(/générateur de QR code gratuit/);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
        'href',
        'https://qr.open-waqf.org/?lang=fr',
    );
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /n’expirent jamais/);
    expect(await page.evaluate(() => localStorage.getItem('justqr.locale'))).toBeNull();
});

test('a link with ?lang= wins over the saved language, an unknown one does not', async ({page}) => {
    await page.addInitScript(() => localStorage.setItem('justqr.locale', 'fr'));
    await page.goto('/?lang=ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
        'href',
        'https://qr.open-waqf.org/?lang=ar',
    );
    await page.goto('/?lang=xx');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://qr.open-waqf.org/');
});

test('the link preview picture is on the site but not kept for offline use', async ({request}) => {
    expect((await request.get('/og-image.png')).ok()).toBe(true);
    expect(await (await request.get('/sw.js')).text()).not.toContain('og-image');
});
