import {describe, expect, it} from 'vitest';
import {
    buildPayload,
    CODE_TYPES,
    cleanPhone,
    emptyFields,
    escapeVcard,
    escapeWifi,
    fieldHints,
    isOpenableLink,
    normalizeUrl,
    waNumber,
} from '../../src/lib/payload';

describe('link', () => {
    it('keeps a full address as typed', () => {
        expect(normalizeUrl('https://open-waqf.org/a?b=1#c')).toBe('https://open-waqf.org/a?b=1#c');
        expect(normalizeUrl('http://example.com')).toBe('http://example.com');
    });
    it('adds https:// to a bare domain, with or without a path', () => {
        expect(normalizeUrl('example.com')).toBe('https://example.com');
        expect(normalizeUrl('  menu.example.co.uk/table/4 ')).toBe('https://menu.example.co.uk/table/4');
        expect(normalizeUrl('example.org:8080/x')).toBe('https://example.org:8080/x');
    });
    it('leaves other schemes and plain words alone', () => {
        expect(normalizeUrl('geo:48.85,2.35')).toBe('geo:48.85,2.35');
        expect(normalizeUrl('hello world')).toBe('hello world');
        expect(normalizeUrl('version 1.5')).toBe('version 1.5');
    });
    it('is empty when nothing was typed', () => {
        expect(buildPayload('link', {url: '   '})).toBe('');
    });
    it('adds https:// to domains in any script and in punycode', () => {
        expect(normalizeUrl('مثال.مصر')).toBe('https://مثال.مصر');
        expect(normalizeUrl('пример.рф/меню')).toBe('https://пример.рф/меню');
        expect(normalizeUrl('example.xn--p1ai')).toBe('https://example.xn--p1ai');
    });
    it('knows which links a phone will open', () => {
        expect(isOpenableLink('https://example.com')).toBe(true);
        expect(isOpenableLink('mailto:a@b.c')).toBe(true);
        expect(isOpenableLink('www.example.com/my menu')).toBe(false);
        expect(isOpenableLink('192.168.1.1')).toBe(false);
        expect(isOpenableLink('hello')).toBe(false);
        expect(isOpenableLink('https://example.com/a b')).toBe(false);
    });
});

describe('hints', () => {
    it('a link that phones will show as text', () => {
        expect(fieldHints('link', {url: 'www.example.com/my menu'})).toEqual(['link-not-web']);
        expect(fieldHints('link', {url: '192.168.1.1'})).toEqual(['link-not-web']);
        expect(fieldHints('link', {url: 'example.com/menu'})).toEqual([]);
        expect(fieldHints('link', {url: ''})).toEqual([]);
    });
    it('Wi-Fi with a security type and no password', () => {
        const wifi = {ssid: 'Cafe', password: '', security: 'WPA' as const, hidden: false};
        expect(fieldHints('wifi', wifi)).toEqual(['wifi-no-password']);
        expect(fieldHints('wifi', {...wifi, security: 'WEP'})).toEqual(['wifi-no-password']);
        expect(fieldHints('wifi', {...wifi, security: 'nopass'})).toEqual([]);
        expect(fieldHints('wifi', {...wifi, password: 'x'})).toEqual([]);
        expect(fieldHints('wifi', {...wifi, ssid: ''})).toEqual([]);
    });
    it('Wi-Fi name with a space at the start or end', () => {
        const wifi = {ssid: 'Cafe ', password: 'x', security: 'WPA' as const, hidden: false};
        expect(fieldHints('wifi', wifi)).toEqual(['wifi-name-spaces']);
        expect(fieldHints('wifi', {...wifi, ssid: ' Cafe'})).toEqual(['wifi-name-spaces']);
        expect(fieldHints('wifi', {...wifi, ssid: 'Cafe Guests'})).toEqual([]);
    });
    it('other types have no hints', () => {
        expect(fieldHints('text', {text: 'www.example.com/my menu'})).toEqual([]);
    });
});

describe('wifi', () => {
    it('matches the ZXing example', () => {
        expect(
            buildPayload('wifi', {ssid: 'mynetwork', password: 'mypass', security: 'WPA', hidden: false}),
        ).toBe('WIFI:T:WPA;S:mynetwork;P:mypass;;');
    });
    it('escapes \\ ; , : and " in the name and the password', () => {
        expect(escapeWifi('a\\b;c,d:e"f')).toBe('a\\\\b\\;c\\,d\\:e\\"f');
        expect(
            buildPayload('wifi', {ssid: 'Café;5G', password: 'p:a,s"s\\', security: 'WPA', hidden: false}),
        ).toBe('WIFI:T:WPA;S:Café\\;5G;P:p\\:a\\,s\\"s\\\\;;');
    });
    it('marks a hidden network and leaves out the password of an open one', () => {
        expect(
            buildPayload('wifi', {ssid: 'Guest', password: 'ignored', security: 'nopass', hidden: true}),
        ).toBe('WIFI:T:nopass;S:Guest;H:true;;');
    });
    it('needs a network name', () => {
        expect(buildPayload('wifi', {ssid: '', password: 'x', security: 'WPA', hidden: false})).toBe('');
    });
});

describe('contact (vCard 3.0)', () => {
    const base = emptyFields('contact');
    it('never leaves the name empty: email, then phone, stand in for it', () => {
        expect(buildPayload('contact', {...base, email: 'a@b.org'})).toContain('\r\nFN:a@b.org\r\n');
        expect(buildPayload('contact', {...base, phone: '+33 6 12'})).toContain('\r\nFN:+33612\r\n');
        expect(buildPayload('contact', {...base, phone: 'abc'})).toBe('');
    });
    it('writes a known good card with CR LF line ends', () => {
        const card = buildPayload('contact', {
            ...base,
            firstName: 'Ahmed',
            lastName: 'Benali',
            phone: '+33 6 12 34 56 78',
            email: 'ahmed@example.org',
            org: 'Open Waqf',
            title: 'Imam',
            url: 'open-waqf.org',
        });
        expect(card).toBe(
            [
                'BEGIN:VCARD',
                'VERSION:3.0',
                'N:Benali;Ahmed;;;',
                'FN:Ahmed Benali',
                'ORG:Open Waqf',
                'TITLE:Imam',
                'TEL;TYPE=CELL:+33612345678',
                'EMAIL:ahmed@example.org',
                'URL:https://open-waqf.org',
                'END:VCARD',
            ].join('\r\n'),
        );
    });
    it('escapes commas, semicolons, backslashes and line breaks', () => {
        expect(escapeVcard('a,b;c\\d\ne')).toBe('a\\,b\\;c\\\\d\\ne');
        const card = buildPayload('contact', {...base, firstName: 'Smith, Jr;', org: 'A\\B'});
        expect(card).toContain('N:;Smith\\, Jr\\;;;;');
        expect(card).toContain('FN:Smith\\, Jr\\;');
        expect(card).toContain('ORG:A\\\\B');
    });
    it('uses the organisation as the name when there is no person', () => {
        expect(buildPayload('contact', {...base, org: 'Al Andalus Restaurant'})).toContain(
            'FN:Al Andalus Restaurant',
        );
    });
    it('keeps Arabic names as they are', () => {
        expect(buildPayload('contact', {...base, firstName: 'أحمد', lastName: 'بن علي'})).toContain(
            'FN:أحمد بن علي',
        );
    });
    it('is empty when there is nothing to save', () => {
        expect(buildPayload('contact', base)).toBe('');
    });
});

describe('phone, SMS, email', () => {
    it('phone', () => {
        expect(cleanPhone(' +1 (555) 010-9999 ')).toBe('+15550109999');
        expect(buildPayload('phone', {number: '+33 1 23 45 67 89'})).toBe('tel:+33123456789');
        expect(buildPayload('phone', {number: 'abc'})).toBe('');
    });
    it('SMS', () => {
        expect(buildPayload('sms', {number: '+33 6 00', message: 'Table 4: ready'})).toBe(
            'SMSTO:+33600:Table 4: ready',
        );
        expect(buildPayload('sms', {number: '0600', message: ''})).toBe('SMSTO:0600');
        expect(buildPayload('sms', {number: '', message: 'hi'})).toBe('');
    });
    it('email', () => {
        expect(buildPayload('email', {to: 'a@b.org', subject: '', body: ''})).toBe('mailto:a@b.org');
        expect(buildPayload('email', {to: 'a@b.org', subject: 'Hello & bye', body: 'Line 1\nسلام'})).toBe(
            'mailto:a@b.org?subject=Hello%20%26%20bye&body=Line%201%0A%D8%B3%D9%84%D8%A7%D9%85',
        );
        expect(buildPayload('email', {to: ' ', subject: 'x', body: ''})).toBe('');
    });
    it('text is kept exactly, spaces and line breaks included', () => {
        expect(buildPayload('text', {text: '  two\nlines  '})).toBe('  two\nlines  ');
    });
});

describe('every type', () => {
    it('starts empty, so no code is shown before the user types', () => {
        for (const type of CODE_TYPES) expect(buildPayload(type, emptyFields(type))).toBe('');
    });
    it('an unknown type gives nothing', () => {
        expect(buildPayload('nope' as never, {} as never)).toBe('');
    });
});

describe('WhatsApp', () => {
    it('makes a wa.me link with the number as digits only', () => {
        expect(buildPayload('whatsapp', {number: '+33 6 12 34 56 78', message: ''})).toBe(
            'https://wa.me/33612345678',
        );
        expect(buildPayload('whatsapp', {number: '0033 (6) 12-34', message: ''})).toBe(
            'https://wa.me/3361234',
        );
        expect(waNumber('+966 50 123 4567')).toBe('966501234567');
    });
    it('puts the message in the link, encoded', () => {
        expect(buildPayload('whatsapp', {number: '+33612', message: 'Salam & hello?\nسلام'})).toBe(
            `https://wa.me/33612?text=${encodeURIComponent('Salam & hello?\nسلام')}`,
        );
    });
    it('is empty without a number', () => {
        expect(buildPayload('whatsapp', {number: ' + ', message: 'hi'})).toBe('');
    });
    it('hints when the number has no country code', () => {
        expect(fieldHints('whatsapp', {number: '06 12 34 56 78', message: ''})).toEqual([
            'whatsapp-no-country',
        ]);
        expect(fieldHints('whatsapp', {number: '+33 6 12', message: ''})).toEqual([]);
        expect(fieldHints('whatsapp', {number: '0033 6 12', message: ''})).toEqual([]);
        expect(fieldHints('whatsapp', {number: '', message: ''})).toEqual([]);
    });
    it('phones open it: it is a link', () => {
        expect(isOpenableLink(buildPayload('whatsapp', {number: '+33612', message: 'a b'}))).toBe(true);
    });
});
