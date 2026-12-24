// payload.ts: turns what the user typed into the text stored inside the QR code.
//
// Each type follows the format phone cameras understand:
//   link     the address itself (https:// added when the user typed only "example.com")
//   text     the text as typed
//   wifi     WIFI:T:WPA;S:name;P:password;H:true;;   (ZXing format, read by Android and iOS)
//   contact  vCard 3.0
//   whatsapp https://wa.me/33612345678?text=...   (WhatsApp's own link)
//   phone    tel:+33123456789
//   sms      SMSTO:+33123456789:message
//   email    mailto:someone@example.org?subject=...&body=...
//   event    BEGIN:VEVENT ... END:VEVENT   (iCalendar, times as on the clock at the place)
//   place    geo:33.5731,-7.5898, or the map link itself
// An empty string means "nothing to put in a code yet" (a required field is empty).

export type CodeType =
    'link' | 'text' | 'wifi' | 'contact' | 'whatsapp' | 'event' | 'place' | 'phone' | 'sms' | 'email';
export const CODE_TYPES: readonly CodeType[] = [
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
];
/** Always on screen, in two rows on a phone. The others are under "More". */
export const MAIN_TYPES: readonly CodeType[] = CODE_TYPES.slice(0, 6);
export const MORE_TYPES: readonly CodeType[] = CODE_TYPES.slice(6);

export type WifiSecurity = 'WPA' | 'WEP' | 'nopass';

export interface FieldsByType {
    link: {url: string};
    text: {text: string};
    wifi: {ssid: string; password: string; security: WifiSecurity; hidden: boolean};
    contact: {
        firstName: string;
        lastName: string;
        phone: string;
        email: string;
        org: string;
        title: string;
        url: string;
    };
    whatsapp: {number: string; message: string};
    phone: {number: string};
    sms: {number: string; message: string};
    email: {to: string; subject: string; body: string};
    /** start and end as the date field gives them: "2027-01-09T18:00", or '' for none. */
    event: {title: string; start: string; end: string; allDay: boolean; place: string; note: string};
    place: {map: string};
}

export type Fields<T extends CodeType = CodeType> = FieldsByType[T];

export function emptyFields<T extends CodeType>(type: T): FieldsByType[T] {
    const all: FieldsByType = {
        link: {url: ''},
        text: {text: ''},
        wifi: {ssid: '', password: '', security: 'WPA', hidden: false},
        contact: {firstName: '', lastName: '', phone: '', email: '', org: '', title: '', url: ''},
        whatsapp: {number: '', message: ''},
        phone: {number: ''},
        sms: {number: '', message: ''},
        email: {to: '', subject: '', body: ''},
        event: {title: '', start: '', end: '', allDay: false, place: '', note: ''},
        place: {map: ''},
    };
    return all[type];
}

/** True when nothing was typed or changed in these fields. */
export function isEmptyFields<T extends CodeType>(type: T, fields: FieldsByType[T]): boolean {
    return Object.entries(emptyFields(type)).every(
        ([key, empty]) => (fields as unknown as Record<string, unknown>)[key] === empty,
    );
}

/** "example.com/menu" becomes "https://example.com/menu". Anything with a scheme stays as typed. */
export function normalizeUrl(value: string): string {
    const url = value.trim();
    if (!url) return '';
    // A web address without a scheme: "example.com", "menu.example.co.uk/4", "example.org:8080".
    // Checked first, because "example.org:8080" also looks like a scheme followed by ":".
    // The ending may be in any script ("مثال.مصر", "example.рф") or in punycode ("xn--...").
    if (/^[^\s/:]+\.(\p{L}{2,}|xn--[a-z\d-]+)(:\d+)?([/?#]\S*)?$/iu.test(url)) return `https://${url}`;
    return url;
}

/** True when phones will offer to open the link: a scheme ("https:", "mailto:"...) and no spaces. */
export function isOpenableLink(payload: string): boolean {
    return /^[a-z][a-z\d+.-]*:\S+$/i.test(payload);
}

/** Things worth telling the user about the fields. Hints only: the code is still made. */
export type FieldHint =
    | 'link-not-web'
    | 'wifi-no-password'
    | 'wifi-name-spaces'
    | 'whatsapp-no-country'
    | 'event-end'
    | 'place-unknown';

export function fieldHints<T extends CodeType>(type: T, fields: FieldsByType[T]): FieldHint[] {
    const out: FieldHint[] = [];
    if (type === 'link') {
        const payload = buildPayload('link', fields as Fields<'link'>);
        if (payload && !isOpenableLink(payload)) out.push('link-not-web');
    }
    if (type === 'wifi') {
        const f = fields as Fields<'wifi'>;
        if (f.ssid && f.security !== 'nopass' && !f.password) out.push('wifi-no-password');
        if (f.ssid && f.ssid !== f.ssid.trim()) out.push('wifi-name-spaces');
    }
    if (type === 'whatsapp') {
        const f = fields as Fields<'whatsapp'>;
        if (waNumber(f.number) && !hasCountryCode(f.number)) out.push('whatsapp-no-country');
    }
    if (type === 'event') {
        const f = fields as Fields<'event'>;
        if (f.start && f.end && !eventEnd(f)) out.push('event-end');
    }
    if (type === 'place') {
        const {map} = fields as Fields<'place'>;
        if (map.trim() && !placePayload(map)) out.push('place-unknown');
    }
    return out;
}

/** Wi-Fi fields escape \ ; , : and " with a backslash. */
export function escapeWifi(value: string): string {
    return value.replace(/([\\;,:"])/g, '\\$1');
}

/** vCard text values escape \ , ; and turn line breaks into \n. */
export function escapeVcard(value: string): string {
    return value
        .replace(/\\/g, '\\\\')
        .replace(/([,;])/g, '\\$1')
        .replace(/\r\n|\r|\n/g, '\\n');
}

/** Keeps what a phone dialer understands: digits, +, * and #. */
export function cleanPhone(value: string): string {
    return value.replace(/[^\d+*#]/g, '');
}

/** WhatsApp wants the international number as digits only: "+33 6 12" and "0033 6 12" become "33612". */
export function waNumber(value: string): string {
    return value.replace(/\D/g, '').replace(/^00/, '');
}

/** True when the number starts with + or 00, so it carries a country code. */
const hasCountryCode = (value: string) => /^\s*(\+|00)/.test(value);

const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

export function buildPayload<T extends CodeType>(type: T, fields: FieldsByType[T]): string {
    switch (type) {
        case 'link':
            return normalizeUrl((fields as Fields<'link'>).url);
        case 'text':
            return (fields as Fields<'text'>).text;
        case 'wifi':
            return wifi(fields as Fields<'wifi'>);
        case 'contact':
            return vcard(fields as Fields<'contact'>);
        case 'whatsapp': {
            const f = fields as Fields<'whatsapp'>;
            const number = waNumber(f.number);
            if (!number) return '';
            return `https://wa.me/${number}${f.message ? `?text=${encodeURIComponent(f.message)}` : ''}`;
        }
        case 'phone': {
            const number = cleanPhone((fields as Fields<'phone'>).number);
            return number ? `tel:${number}` : '';
        }
        case 'sms': {
            const f = fields as Fields<'sms'>;
            const number = cleanPhone(f.number);
            if (!number) return '';
            return f.message ? `SMSTO:${number}:${f.message}` : `SMSTO:${number}`;
        }
        case 'email':
            return mailto(fields as Fields<'email'>);
        case 'event':
            return vevent(fields as Fields<'event'>);
        case 'place':
            return placePayload((fields as Fields<'place'>).map);
        default:
            return '';
    }
}

function wifi(f: Fields<'wifi'>): string {
    if (!f.ssid) return '';
    const parts = [`T:${f.security}`, `S:${escapeWifi(f.ssid)}`];
    if (f.security !== 'nopass' && f.password) parts.push(`P:${escapeWifi(f.password)}`);
    if (f.hidden) parts.push('H:true');
    return `WIFI:${parts.join(';')};;`;
}

function vcard(f: Fields<'contact'>): string {
    const first = oneLine(f.firstName);
    const last = oneLine(f.lastName);
    const org = oneLine(f.org);
    const phone = cleanPhone(f.phone);
    const email = oneLine(f.email);
    // Phones show FN as the contact's name: never leave it empty.
    const fullName = [first, last].filter(Boolean).join(' ') || org || email || phone;
    if (!fullName) return '';
    const lines = ['BEGIN:VCARD', 'VERSION:3.0', `N:${escapeVcard(last)};${escapeVcard(first)};;;`];
    lines.push(`FN:${escapeVcard(fullName)}`);
    if (org) lines.push(`ORG:${escapeVcard(org)}`);
    if (f.title.trim()) lines.push(`TITLE:${escapeVcard(oneLine(f.title))}`);
    if (phone) lines.push(`TEL;TYPE=CELL:${phone}`);
    if (email) lines.push(`EMAIL:${email}`);
    const url = normalizeUrl(oneLine(f.url));
    if (url) lines.push(`URL:${url}`);
    lines.push('END:VCARD');
    // vCard lines end with CR LF.
    return lines.join('\r\n');
}

const isDateTime = (s: string) => /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s);

/** The end when it can be used: not before the start (same day is fine for an all-day event). */
function eventEnd(f: Fields<'event'>): string {
    if (!isDateTime(f.end)) return '';
    const n = f.allDay ? 10 : 16;
    return f.end.slice(0, n) < f.start.slice(0, n) ? '' : f.end;
}

/** "2027-01-09" becomes "20270110": iCalendar's end of an all-day event is the day after. */
function dayAfter(date: string): string {
    const d = new Date(`${date}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + 1);
    return d.toISOString().slice(0, 10).replace(/-/g, '');
}

function vevent(f: Fields<'event'>): string {
    const title = oneLine(f.title);
    if (!title || !isDateTime(f.start)) return '';
    const end = eventEnd(f);
    const lines = ['BEGIN:VEVENT', `SUMMARY:${escapeVcard(title)}`];
    if (f.allDay) {
        const day = f.start.slice(0, 10);
        lines.push(`DTSTART;VALUE=DATE:${day.replace(/-/g, '')}`);
        lines.push(`DTEND;VALUE=DATE:${dayAfter(end ? end.slice(0, 10) : day)}`);
    } else {
        // No time zone: 18:00 is 18:00 on the clock where the event is.
        const stamp = (s: string) => `${s.slice(0, 16).replace(/[-:]/g, '')}00`;
        lines.push(`DTSTART:${stamp(f.start)}`);
        if (end) lines.push(`DTEND:${stamp(end)}`);
    }
    if (f.place.trim()) lines.push(`LOCATION:${escapeVcard(oneLine(f.place))}`);
    if (f.note.trim()) lines.push(`DESCRIPTION:${escapeVcard(f.note.trim())}`);
    lines.push('END:VEVENT');
    return lines.join('\r\n');
}

/** "33.5731, -7.5898" or "33.5731° N, 7.5898° W" as [latitude, longitude], else null. */
export function parseCoordinates(value: string): [string, string] | null {
    const m = value
        .trim()
        .replace(/^\((.*)\)$/, '$1')
        .match(
            /^([+-]?\d{1,2}(?:\.\d+)?)\s*°?\s*([NS])?\s*[,;\s]\s*([+-]?\d{1,3}(?:\.\d+)?)\s*°?\s*([EW])?$/i,
        );
    if (!m) return null;
    const signed = (n: string, side: string | undefined, negative: string) => {
        const plain = n.replace(/^\+/, '');
        return side?.toUpperCase() === negative && !plain.startsWith('-') ? `-${plain}` : plain;
    };
    const lat = signed(m[1], m[2], 'S');
    const lon = signed(m[3], m[4], 'W');
    return Math.abs(Number(lat)) <= 90 && Math.abs(Number(lon)) <= 180 ? [lat, lon] : null;
}

/** Coordinates become a geo: address, a link stays as it is, anything else gives no code. */
function placePayload(map: string): string {
    const at = parseCoordinates(map);
    if (at) return `geo:${at[0]},${at[1]}`;
    const url = normalizeUrl(oneLine(map));
    return isOpenableLink(url) ? url : '';
}

function mailto(f: Fields<'email'>): string {
    const to = oneLine(f.to);
    if (!to) return '';
    const query = [
        f.subject ? `subject=${encodeURIComponent(f.subject)}` : '',
        f.body ? `body=${encodeURIComponent(f.body)}` : '',
    ].filter(Boolean);
    return `mailto:${to}${query.length ? `?${query.join('&')}` : ''}`;
}
