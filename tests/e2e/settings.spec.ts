import fs from 'node:fs';
import {expect, openApp, type Page, test} from './support/test';

const version = JSON.parse(fs.readFileSync('package.json', 'utf8')).version;

async function openSettings(page: Page) {
    await openApp(page);
    await page.getByTestId('btn-settings').click();
    await expect(page.getByTestId('privacy')).toBeVisible();
}

test('Settings shows the privacy promise, the version and the licences', async ({page}) => {
    await openSettings(page);
    await expect(page.getByTestId('privacy')).toContainText('Nothing is collected');
    await expect(page.getByTestId('version')).toHaveText(`Version ${version}`);
    await expect(page.getByTestId('licences')).toContainText('qrcode: MIT');
    await expect(page.getByTestId('f-url')).toBeHidden();
    await page.getByTestId('btn-back').click();
    await expect(page.getByTestId('f-url')).toBeVisible();
});

test('changing the language applies at once and is kept', async ({page}) => {
    await openSettings(page);
    await page.getByTestId('language').selectOption('ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByTestId('privacy')).toContainText('لا يُجمع');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await page.getByTestId('language').selectOption('fr');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.getByTestId('privacy')).toContainText('Rien n’est collecté');
});

test('the theme applies at once, is kept, and Phone follows the phone again', async ({page}) => {
    await openSettings(page);
    await page.getByTestId('theme-oled').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'oled');
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe('rgb(0, 0, 0)');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'oled');
    await expect(page.getByTestId('theme-oled')).toHaveAttribute('aria-checked', 'true');
    await page.getByTestId('theme-system').click();
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.+/);
});

test('the phone dark mode is followed when the theme is Phone', async ({page}) => {
    await page.emulateMedia({colorScheme: 'dark'});
    await openApp(page);
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe('rgb(21, 24, 28)');
});

test('the Back button of the browser leaves Settings', async ({page}) => {
    await openSettings(page);
    await expect(page).toHaveURL(/#settings$/);
    await page.goBack();
    await expect(page.getByTestId('f-url')).toBeVisible();
});

test('a new version shows a quiet Update banner; nothing reloads by itself', async ({page}) => {
    await openApp(page);
    await page.getByTestId('f-url').fill('a.org');
    await page.evaluate(() => {
        (window as unknown as {applied: number}).applied = 0;
        window.dispatchEvent(
            new CustomEvent('jq-update-ready', {
                detail: {
                    apply: () => {
                        (window as unknown as {applied: number}).applied++;
                    },
                },
            }),
        );
    });
    await expect(page.getByTestId('update-ready')).toBeVisible();
    await expect(page.getByTestId('f-url')).toHaveValue('a.org');
    await page.getByTestId('update-apply').click();
    expect(await page.evaluate(() => (window as unknown as {applied: number}).applied)).toBe(1);
});

test('Settings in Arabic fits the screen @rtl', async ({page}) => {
    await openSettings(page);
    const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
});

test('Settings links to the app on Google Play on the website', async ({page}) => {
    await openSettings(page);
    await expect(page.getByTestId('play-link')).toHaveAttribute(
        'href',
        'https://play.google.com/store/apps/details?id=org.openwaqf.justqr',
    );
});

test('every saved code moves to another phone through a file, once', async ({page, browser}) => {
    await openApp(page);
    for (const url of ['a.org', 'b.org']) {
        await page.getByTestId('f-url').fill(url);
        await Promise.all([page.waitForEvent('download'), page.getByTestId('btn-save').click()]);
        await expect(page.getByTestId('toast')).toBeVisible();
    }
    await page.getByTestId('btn-history').click();
    await page.getByTestId('history-options').first().click();
    await page.getByTestId('history-rename').click();
    await page.getByTestId('rename').fill('Shop B');
    await page.getByTestId('rename-save').click();
    await expect(page.getByTestId('history-label').first()).toHaveText('Shop B');
    await page.getByTestId('btn-back').click();
    await page.getByTestId('btn-settings').click();
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByTestId('export-all').click(),
    ]);
    expect(download.suggestedFilename()).toMatch(/^just-qr-history-.*\.json$/);
    const buffer = fs.readFileSync(await download.path());
    const file = {name: 'codes.json', mimeType: 'application/json', buffer};

    const other = await browser.newContext({locale: 'en'});
    const phone = await other.newPage();
    await openSettings(phone);
    await phone.getByTestId('export-all').click();
    await expect(phone.getByTestId('codes-result')).toContainText('no saved codes');
    await phone.getByTestId('import-file').setInputFiles(file);
    await expect(phone.getByTestId('codes-result')).toHaveText('Added: 2. Already here: 0.');
    await phone.getByTestId('import-file').setInputFiles(file);
    await expect(phone.getByTestId('codes-result')).toHaveText('Added: 0. Already here: 2.');
    // A damaged file changes nothing.
    await phone.getByTestId('import-file').setInputFiles({...file, buffer: buffer.subarray(0, 200)});
    await expect(phone.getByTestId('codes-result')).toContainText('Nothing was changed');
    await phone.getByTestId('btn-back').click();
    await phone.getByTestId('btn-history').click();
    await expect(phone.getByTestId('history-item')).toHaveCount(2);
    await expect(phone.getByTestId('history-label').first()).toHaveText('Shop B');
    await other.close();
});
