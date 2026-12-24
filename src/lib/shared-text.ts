// shared-text.ts: what to do with text another app sends through Android's Share.
import {type CodeType, emptyFields, type FieldsByType} from './payload';

/** Far more than one QR code can hold; a longer text is cut so the app stays quick. */
const MAX = 10_000;

/**
 * One web address in the text makes a Link code with that address only: apps often add a title
 * around it ("Noor Cafe https://..."). No address, or several, makes a Text code with all of it.
 * Null when there is nothing to use.
 */
export function fromSharedText(
    raw: string,
): {type: 'link'; fields: FieldsByType['link']} | {type: 'text'; fields: FieldsByType['text']} | null {
    const text = raw.trim().slice(0, MAX);
    if (!text) return null;
    const urls = [...new Set(text.match(/https?:\/\/[^\s<>"]+/gi) ?? [])];
    if (urls.length === 1) return {type: 'link', fields: {url: withoutPunctuation(urls[0])}};
    return {type: 'text' satisfies CodeType, fields: {...emptyFields('text'), text}};
}

/** "https://a.org/x)." in a sentence: the end is not part of the address. "/x_(y)" is. */
function withoutPunctuation(url: string): string {
    let out = url.replace(/[.,;:!?'’”»،؛؟]+$/u, '');
    while (out.endsWith(')') && out.split(')').length > out.split('(').length) {
        out = out.slice(0, -1).replace(/[.,;:!?]+$/, '');
    }
    return out;
}
