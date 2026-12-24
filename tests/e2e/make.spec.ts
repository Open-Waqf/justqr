import {readCode} from './support/qr';
import {expect, openApp, type Page, pickType, test} from './support/test';

const preview = (page: Page) => page.getByTestId('preview-img');

test('opens on Link, empty, with no code until something is typed', async ({page}) => {
    await openApp(page);
    await expect(page.getByTestId('type-link')).toHaveAttribute('aria-checked', 'true');
    await expect(preview(page)).toHaveCount(0);
    await expect(page.getByTestId('preview')).toContainText('appears here');
});

test('the code appears while typing and holds exactly the link', async ({page}) => {
    await openApp(page);
    await page.getByTestId('f-url').fill('open-waqf.org/menu?t=4');
    expect(await readCode(preview(page))).toBe('https://open-waqf.org/menu?t=4');
    await page.getByTestId('f-url').fill('');
    await expect(preview(page)).toHaveCount(0);
});

test('Wi-Fi with special characters is escaped', async ({page}) => {
    await openApp(page);
    await page.getByTestId('type-wifi').click();
    await page.getByTestId('f-ssid').fill('Café;5G');
    await page.getByTestId('f-password').fill('p:a,s"s\\');
    await page.getByTestId('f-hidden').check();
    expect(await readCode(preview(page))).toBe('WIFI:T:WPA;S:Café\\;5G;P:p\\:a\\,s\\"s\\\\;H:true;;');
    await page.getByTestId('f-security').selectOption('nopass');
    expect(await readCode(preview(page))).toBe('WIFI:T:nopass;S:Café\\;5G;H:true;;');
});

test('every type makes a code that reads back', async ({page}) => {
    await openApp(page);
    const cases: [string, Record<string, string>, string][] = [
        ['text', {'f-text': 'سلام 👋\nhello'}, 'سلام 👋\nhello'],
        [
            'contact',
            {'f-firstName': 'Ahmed', 'f-lastName': 'Benali', 'f-phone': '+33 6 12'},
            'BEGIN:VCARD\r\nVERSION:3.0\r\nN:Benali;Ahmed;;;\r\nFN:Ahmed Benali\r\nTEL;TYPE=CELL:+33612\r\nEND:VCARD',
        ],
        ['phone', {'f-number': '+33 1 23'}, 'tel:+33123'],
        ['sms', {'f-number': '0600', 'f-message': 'Table 4'}, 'SMSTO:0600:Table 4'],
        ['email', {'f-to': 'a@b.org', 'f-subject': 'Hi'}, 'mailto:a@b.org?subject=Hi'],
        [
            'event',
            {
                'f-title': 'حلقة قرآن',
                'f-start': '2027-01-09T18:00',
                'f-end': '2027-01-09T19:30',
            },
            'BEGIN:VEVENT\r\nSUMMARY:حلقة قرآن\r\nDTSTART:20270109T180000\r\nDTEND:20270109T193000\r\nEND:VEVENT',
        ],
        ['place', {'f-map': '33.5731, -7.5898'}, 'geo:33.5731,-7.5898'],
    ];
    for (const [type, fields, expected] of cases) {
        await pickType(page, type);
        for (const [id, value] of Object.entries(fields)) await page.getByTestId(id).fill(value);
        expect(await readCode(preview(page)), type).toBe(expected);
    }
});

test('switching type keeps what was typed in each type', async ({page}) => {
    await openApp(page);
    await page.getByTestId('f-url').fill('example.org');
    await page.getByTestId('type-text').click();
    await page.getByTestId('f-text').fill('note');
    await page.getByTestId('type-link').click();
    await expect(page.getByTestId('f-url')).toHaveValue('example.org');
    await expect(page.getByTestId('honest-line')).toContainText('link');
});

test('text too long for one code shows a clear message and no code', async ({page}) => {
    await openApp(page);
    await page.getByTestId('type-text').click();
    await page.getByTestId('f-text').fill('a'.repeat(2000));
    await expect(page.getByTestId('almost-full')).toBeVisible();
    await page.getByTestId('f-text').fill('a'.repeat(4000));
    await expect(page.getByTestId('too-long')).toBeVisible();
    await expect(preview(page)).toHaveCount(0);
});

test('arrow keys move between types', async ({page}) => {
    await openApp(page);
    await page.getByTestId('type-link').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByTestId('type-text')).toHaveAttribute('aria-checked', 'true');
    await expect(page.getByTestId('type-text')).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await expect(page.getByTestId('type-event')).toHaveAttribute('aria-checked', 'true');
});

test('Arabic: right to left, nothing cut off, links stay left to right @rtl', async ({page}) => {
    await openApp(page);
    for (const type of ['link', 'wifi', 'contact', 'email']) {
        await pickType(page, type);
        const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${type}: page wider than the screen`).toBeLessThanOrEqual(0);
    }
    await page.getByTestId('type-link').click();
    await expect(page.getByTestId('f-url')).toHaveAttribute('dir', 'ltr');
});

test('Arabic text in a code reads back exactly @rtl', async ({page}) => {
    await openApp(page);
    await page.getByTestId('type-text').click();
    await page.getByTestId('f-text').fill('بسم الله الرحمن الرحيم');
    expect(await readCode(preview(page))).toBe('بسم الله الرحمن الرحيم');
});

test('Contact shows the common fields, the rest on request, and the code stays on screen', async ({page}) => {
    await openApp(page);
    await page.getByTestId('type-contact').click();
    await expect(page.getByTestId('f-org')).toHaveCount(0);
    await page.getByTestId('f-firstName').fill('Ahmed');
    // The top of the code is on screen without scrolling.
    const box = await page.getByTestId('preview').boundingBox();
    const height = page.viewportSize()!.height;
    expect(box!.y + box!.height / 3, 'code below the screen').toBeLessThan(height);
    await page.getByTestId('contact-more').click();
    await expect(page.getByTestId('f-org')).toBeFocused();
    await page.getByTestId('f-org').fill('Open Waqf');
    expect(await readCode(preview(page))).toContain('ORG:Open Waqf');
    // Coming back later, a filled field is never hidden.
    await page.getByTestId('type-link').click();
    await page.getByTestId('type-contact').click();
    await expect(page.getByTestId('f-org')).toHaveValue('Open Waqf');
});

test('tapping a field or a button draws no extra box; the keyboard still gets a ring @phone', async ({
    page,
}) => {
    await openApp(page);
    const outline = (id: string) =>
        page.getByTestId(id).evaluate((el) => {
            const s = getComputedStyle(el);
            return {style: s.outlineStyle, border: s.borderColor};
        });
    const accent = await page.evaluate(() => {
        const probe = document.createElement('div');
        probe.style.color = 'var(--accent)';
        document.body.append(probe);
        const c = getComputedStyle(probe).color;
        probe.remove();
        return c;
    });
    // A tapped text field shows focus on its own border, with no ring around it.
    await page.getByTestId('f-url').tap();
    expect(await outline('f-url')).toEqual({style: 'none', border: accent});
    // No square tap flash from Android over anything (it inherits into every screen).
    const flash = await page
        .getByTestId('type-text')
        .evaluate((el) => getComputedStyle(el).getPropertyValue('-webkit-tap-highlight-color'));
    expect(flash).toBe('rgba(0, 0, 0, 0)');
    // A tapped button: nothing.
    await page.getByTestId('type-text').tap();
    expect((await outline('type-text')).style).toBe('none');
    await page.getByTestId('type-link').tap();
    // The keyboard: a ring, so keyboard users see where they are.
    await page.getByTestId('f-url').focus();
    await page.keyboard.press('Shift+Tab');
    const ring = await page.evaluate(() => {
        let el: Element | null = document.activeElement;
        while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
        return el ? getComputedStyle(el).outlineStyle : null;
    });
    expect(ring).toBe('solid');
});

test('hints: a link phones would show as text, Wi-Fi without password, spaces in the name', async ({
    page,
}) => {
    await openApp(page);
    await page.getByTestId('f-url').fill('www.example.com/my menu');
    await expect(page.getByTestId('hint-link-not-web')).toBeVisible();
    await page.getByTestId('f-url').fill('example.com/menu');
    await expect(page.getByTestId('hint-link-not-web')).toHaveCount(0);
    await page.getByTestId('type-wifi').click();
    await page.getByTestId('f-ssid').fill('Cafe ');
    await expect(page.getByTestId('hint-wifi-no-password')).toBeVisible();
    await expect(page.getByTestId('hint-wifi-name-spaces')).toBeVisible();
    await page.getByTestId('f-security').selectOption('nopass');
    await expect(page.getByTestId('hint-wifi-no-password')).toHaveCount(0);
    // A hint never blocks: the code is still there.
    await expect(preview(page)).toBeVisible();
});

test('the Wi-Fi name is typed exactly: no capitals or corrections by the keyboard', async ({page}) => {
    await openApp(page);
    await page.getByTestId('type-wifi').click();
    const ssid = page.getByTestId('f-ssid');
    await expect(ssid).toHaveAttribute('autocapitalize', 'off');
    await expect(ssid).toHaveAttribute('autocorrect', 'off');
    await expect(ssid).toHaveAttribute('spellcheck', 'false');
    // Arabic names still work: the direction follows the text.
    await expect(ssid).toHaveAttribute('dir', 'auto');
});

test('Wi-Fi on a narrow phone: password and security use the full width', async ({page}) => {
    await page.setViewportSize({width: 320, height: 700});
    await openApp(page);
    await page.getByTestId('type-wifi').click();
    const full = (await page.getByTestId('f-ssid').boundingBox())?.width ?? 0;
    for (const id of ['f-password', 'f-security']) {
        const w = (await page.getByTestId(id).boundingBox())?.width ?? 0;
        expect(w, id).toBeGreaterThanOrEqual(full - 1);
    }
});

test('WhatsApp: the code opens a chat with the number and the message', async ({page}) => {
    await openApp(page);
    await page.getByTestId('type-whatsapp').click();
    await page.getByTestId('f-number').fill('06 12 34 56 78');
    await expect(page.getByTestId('hint-whatsapp-no-country')).toBeVisible();
    await page.getByTestId('f-number').fill('+33 6 12 34 56 78');
    await expect(page.getByTestId('hint-whatsapp-no-country')).toHaveCount(0);
    await page.getByTestId('f-message').fill('Salam');
    expect(await readCode(preview(page))).toBe('https://wa.me/33612345678?text=Salam');
});

test('a caption shows under the code in the preview, and the code still reads', async ({page}) => {
    await openApp(page);
    await page.getByTestId('f-url').fill('open-waqf.org/menu');
    await page.getByTestId('caption-add').click();
    await page.getByTestId('f-caption').fill('Scan for the menu');
    await expect(preview(page)).toHaveAttribute('src', /Scan%20for%20the%20menu/);
    // The whole image is on screen, caption included: taller than wide, and not cut by its box.
    const img = (await preview(page).boundingBox())!;
    const box = (await page.getByTestId('preview').boundingBox())!;
    expect(img.height).toBeGreaterThan(img.width * 1.1);
    expect(box.height).toBeGreaterThanOrEqual(img.height);
    expect(await readCode(preview(page))).toBe('https://open-waqf.org/menu');
    await expect(page.getByTestId('f-caption')).toHaveAttribute('maxlength', '80');
});

test('for every type, the code area is on screen without scrolling; the caption waits for a tap', async ({
    page,
}) => {
    await openApp(page);
    // At least the top half of the code shows above the Save bar, with nothing typed yet.
    const bar = (await page.getByTestId('btn-save').boundingBox())!.y;
    for (const type of [
        'link',
        'text',
        'wifi',
        'contact',
        'whatsapp',
        'event',
        'place',
        'phone',
        'sms',
        'email',
    ]) {
        await pickType(page, type);
        const box = (await page.getByTestId('preview').boundingBox())!;
        expect(box.y + box.width / 2, `${type}: code hidden behind the Save bar`).toBeLessThan(bar);
    }
    await expect(page.getByTestId('f-caption')).toHaveCount(0);
    await page.getByTestId('caption-add').click();
    await expect(page.getByTestId('f-caption')).toBeFocused();
});

test('More holds the other types, says which one is picked, and closes with Escape @rtl', async ({page}) => {
    await openApp(page);
    await page.getByTestId('type-more').click();
    const menu = (await page.getByTestId('types-menu').boundingBox())!;
    const width = page.viewportSize()!.width;
    expect(menu.x, 'menu inside the screen').toBeGreaterThanOrEqual(0);
    expect(menu.x + menu.width, 'menu inside the screen').toBeLessThanOrEqual(width);
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('types-menu')).toHaveCount(0);
    await expect(page.getByTestId('type-more')).toBeFocused();
    const before = await page.getByTestId('type-more').innerText();
    await pickType(page, 'place');
    await expect(page.getByTestId('types-menu')).toHaveCount(0);
    expect(await page.getByTestId('type-more').innerText()).not.toBe(before);
    await expect(page.getByTestId('f-map')).toBeVisible();
    await page.getByTestId('type-link').click();
    await expect(page.getByTestId('type-more')).toHaveText(before.replace(/\s+/g, ' '));
});

test('the type buttons take at most three rows on a 320 px screen, in every language', async ({page}) => {
    await page.setViewportSize({width: 320, height: 640});
    for (const lang of ['en', 'ar', 'fr', 'es', 'it']) {
        await page.goto(`/?lang=${lang}`);
        for (const type of ['link', 'phone']) {
            await pickType(page, type);
            const first = (await page.getByTestId('type-link').boundingBox())!;
            const last = (await page.getByTestId('type-more').boundingBox())!;
            expect(last.y - first.y, `${lang}, ${type}`).toBeLessThan(first.height * 2 + 20);
            const over = await page.evaluate(
                () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
            );
            expect(over, `${lang}, ${type}`).toBeLessThanOrEqual(0);
        }
    }
});

test('Event: all day keeps the times typed before, and an end before the start gives a hint', async ({
    page,
}) => {
    await openApp(page);
    await pickType(page, 'event');
    await page.getByTestId('f-title').fill('Class');
    await expect(preview(page)).toHaveCount(0); // no date yet
    await page.getByTestId('f-start').fill('2027-01-09T18:00');
    await page.getByTestId('f-end').fill('2027-01-08T18:00');
    await expect(page.getByTestId('hint-event-end')).toBeVisible();
    await page.getByTestId('f-end').fill('2027-01-10T20:00');
    await expect(page.getByTestId('hint-event-end')).toHaveCount(0);
    await page.getByTestId('f-allDay').check();
    await expect(page.getByTestId('f-start')).toHaveValue('2027-01-09');
    expect(await readCode(preview(page))).toBe(
        'BEGIN:VEVENT\r\nSUMMARY:Class\r\nDTSTART;VALUE=DATE:20270109\r\nDTEND;VALUE=DATE:20270111\r\nEND:VEVENT',
    );
    await page.getByTestId('f-allDay').uncheck();
    await expect(page.getByTestId('f-start')).toHaveValue('2027-01-09T18:00');
    await page.getByTestId('event-more').click();
    await expect(page.getByTestId('f-place')).toBeFocused();
    await page.getByTestId('f-place').fill('Noor');
    expect(await readCode(preview(page))).toContain('LOCATION:Noor');
});

test('Place: plain words give a hint and no code', async ({page}) => {
    await openApp(page);
    await pickType(page, 'place');
    await page.getByTestId('f-map').fill('Casablanca');
    await expect(page.getByTestId('hint-place-unknown')).toBeVisible();
    await expect(preview(page)).toHaveCount(0);
    await page.getByTestId('f-map').fill('https://maps.app.goo.gl/abc');
    expect(await readCode(preview(page))).toBe('https://maps.app.goo.gl/abc');
});
