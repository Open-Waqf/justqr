import {readCode} from './support/qr';
import {expect, openApp, test} from './support/test';

// Android closes apps in the background. What the user was typing comes back on the next start.

test('what was typed comes back after the app is closed and reopened', async ({page}) => {
    await openApp(page);
    await page.getByTestId('type-wifi').click();
    await page.getByTestId('f-ssid').fill('Home');
    await page.getByTestId('f-password').fill('p4ss');
    await page.getByTestId('style-toggle').click();
    await page.getByTestId('style-fg').fill('#0b3d3a');
    // Leaving the page writes the draft at once (pagehide), no need to wait.
    await page.reload();
    await expect(page.getByTestId('draft-restored')).toBeVisible();
    await expect(page.getByTestId('type-wifi')).toHaveAttribute('aria-checked', 'true');
    await expect(page.getByTestId('f-ssid')).toHaveValue('Home');
    await expect(page.getByTestId('f-password')).toHaveValue('p4ss');
    await expect(page.getByTestId('style-toggle')).toContainText('Custom');
    expect(await readCode(page.getByTestId('preview-img'))).toBe('WIFI:T:WPA;S:Home;P:p4ss;;');
});

test('the draft is also written a moment after typing, in case of a crash', async ({page}) => {
    await openApp(page);
    await page.getByTestId('f-url').fill('open-waqf.org');
    await page.waitForTimeout(1200);
    // Read the storage directly, without leaving the page (a crash fires no unload events).
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('justqr.draft') ?? '{}'));
    expect(saved.fields?.link?.url).toBe('open-waqf.org');
});

test('Start fresh forgets the draft', async ({page}) => {
    await openApp(page);
    await page.getByTestId('f-url').fill('open-waqf.org');
    await page.reload();
    await page.getByTestId('draft-fresh').click();
    await expect(page.getByTestId('draft-restored')).toHaveCount(0);
    await expect(page.getByTestId('f-url')).toHaveValue('');
    await page.reload();
    await expect(page.getByTestId('draft-restored')).toHaveCount(0);
    await expect(page.getByTestId('f-url')).toHaveValue('');
});

test('an empty form leaves no draft to restore', async ({page}) => {
    await openApp(page);
    await page.getByTestId('type-text').click();
    await page.reload();
    await expect(page.getByTestId('draft-restored')).toHaveCount(0);
});

test('opening a saved code replaces the draft notice', async ({page}) => {
    await openApp(page);
    await page.getByTestId('f-url').fill('a.org');
    await Promise.all([page.waitForEvent('download'), page.getByTestId('btn-save').click()]);
    await page.getByTestId('f-url').fill('b.org');
    await page.reload();
    await expect(page.getByTestId('draft-restored')).toBeVisible();
    await page.getByTestId('btn-history').click();
    await page.getByTestId('history-open').click();
    await expect(page.getByTestId('draft-restored')).toHaveCount(0);
    await expect(page.getByTestId('f-url')).toHaveValue('a.org');
});

test('the restored notice reads right to left @rtl-only', async ({page}) => {
    await openApp(page);
    await page.getByTestId('f-url').fill('a.org');
    await page.reload();
    await expect(page.getByTestId('draft-restored')).toContainText('توقفت');
});

test('the caption comes back with the draft', async ({page}) => {
    await openApp(page);
    await page.getByTestId('f-url').fill('open-waqf.org');
    await page.getByTestId('caption-add').click();
    await page.getByTestId('f-caption').fill('Scan for the menu');
    await page.reload();
    await expect(page.getByTestId('f-caption')).toHaveValue('Scan for the menu');
});

test('a draft saved by the previous version (no WhatsApp, no caption) comes back', async ({page}) => {
    // Written before the app starts, as the previous version left it.
    await page.addInitScript(() => {
        const look = {fg: '#000000', bg: '#ffffff', margin: 4, ec: 'M', px: 1024, logo: null};
        const fields = {
            link: {url: 'open-waqf.org/old'},
            text: {text: ''},
            wifi: {ssid: '', password: '', security: 'WPA', hidden: false},
            contact: {firstName: '', lastName: '', phone: '', email: '', org: '', title: '', url: ''},
            phone: {number: ''},
            sms: {number: '', message: ''},
            email: {to: '', subject: '', body: ''},
        };
        localStorage.setItem(
            'justqr.draft',
            JSON.stringify({schema: 1, savedAt: Date.now(), type: 'link', fields, look}),
        );
    });
    await openApp(page);
    await expect(page.getByTestId('draft-restored')).toBeVisible();
    await expect(page.getByTestId('f-url')).toHaveValue('open-waqf.org/old');
    await expect(page.getByTestId('caption-add')).toBeVisible();
});

test('opening a saved code over half typed text can be undone', async ({page}) => {
    await openApp(page);
    await page.getByTestId('f-url').fill('a.org');
    await Promise.all([page.waitForEvent('download'), page.getByTestId('btn-save').click()]);
    await page.getByTestId('f-url').fill('half-typed.org');
    await page.getByTestId('caption-add').click();
    await page.getByTestId('f-caption').fill('Not saved yet');
    await page.getByTestId('btn-history').click();
    await page.getByTestId('history-open').click();
    await expect(page.getByTestId('f-url')).toHaveValue('a.org');
    await page.getByTestId('replaced-undo').click();
    await expect(page.getByTestId('f-url')).toHaveValue('half-typed.org');
    await expect(page.getByTestId('f-caption')).toHaveValue('Not saved yet');
    await expect(page.getByTestId('replaced')).toHaveCount(0);
});

test('New empties the text, the caption and the style, and can be undone', async ({page}) => {
    await openApp(page);
    await expect(page.getByTestId('btn-new')).toHaveCount(0); // nothing to clear yet
    await page.getByTestId('f-url').fill('a.org');
    await page.getByTestId('caption-add').click();
    await page.getByTestId('f-caption').fill('Menu');
    await page.getByTestId('style-toggle').click();
    await page.getByTestId('style-fg').fill('#0b3d3a');
    await page.getByTestId('btn-new').click();
    await expect(page.getByTestId('f-url')).toHaveValue('');
    await expect(page.getByTestId('f-caption')).toHaveCount(0);
    await expect(page.getByTestId('style-toggle')).toContainText('Default');
    await expect(page.getByTestId('btn-new')).toHaveCount(0);
    await page.getByTestId('replaced-undo').click();
    await expect(page.getByTestId('f-url')).toHaveValue('a.org');
    await expect(page.getByTestId('f-caption')).toHaveValue('Menu');
    await expect(page.getByTestId('style-toggle')).toContainText('Custom');
});

test('the title lines up with the content below it @rtl', async ({page}) => {
    await openApp(page);
    const edge = async (id: string) => {
        const box = (await page.getByTestId(id).boundingBox())!;
        const rtl = (await page.locator('html').getAttribute('dir')) === 'rtl';
        return rtl ? box.x + box.width : box.x;
    };
    const title = (await page.locator('jq-app h1').boundingBox())!;
    const rtl = (await page.locator('html').getAttribute('dir')) === 'rtl';
    expect(Math.abs((rtl ? title.x + title.width : title.x) - (await edge('type-link')))).toBeLessThan(1);
});
