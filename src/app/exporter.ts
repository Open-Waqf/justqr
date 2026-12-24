// exporter.ts: turns the code on screen into files and hands them to the user.
//
// Web: download, Web Share (phones), clipboard, print.
// Android app: Documents/Just QR, the Android share sheet, text copy, Android's print (native.ts).
// The files themselves (pngBlob, svgText) are the same everywhere.
import {CAPTION_FONT, type CaptionLayout, isRtl} from '../lib/caption';
import type {MessageKey} from '../lib/i18n';
import type {CodeType} from '../lib/payload';
import type {Matrix} from '../lib/qr';
import {type CodeStyle, type Logo, logoRect, scaleFor, toPixels, toSvg} from '../lib/render';
import {logoImage} from './logo-image';
import {isNative, printPage, saveToDocuments, shareFile} from './native';

export interface ExportCode {
    matrix: Matrix;
    style: CodeStyle;
    type: CodeType;
    payload: string;
    /** Wanted image width in pixels. */
    px: number;
    logo: Logo | null;
    /** Text under the code (caption.ts), or null. */
    caption: CaptionLayout | null;
}

/**
 * "just-qr-wifi-2026-11-04-153012": the type, the day and the time to the second, so two codes
 * saved the same day never share a name (one would replace the other).
 */
export function baseName(type: CodeType | 'history', date = new Date()): string {
    const two = (n: number) => String(n).padStart(2, '0');
    const day = `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
    const time = `${two(date.getHours())}${two(date.getMinutes())}${two(date.getSeconds())}`;
    return `just-qr-${type}-${day}-${time}`;
}

export function svgText(code: ExportCode): string {
    return `<?xml version="1.0" encoding="UTF-8"?>\n${toSvg(code.matrix, code.style, code.px, code.logo ?? undefined, code.caption)}\n`;
}

export async function pngBlob(code: ExportCode): Promise<Blob> {
    const scale = scaleFor(code.matrix, code.style.margin, code.px);
    const pixels = toPixels(code.matrix, code.style, scale, code.logo?.ratio);
    const canvas = document.createElement('canvas');
    canvas.width = pixels.width;
    canvas.height = code.caption ? Math.round(code.caption.height * scale) : pixels.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('No canvas');
    ctx.putImageData(new ImageData(new Uint8ClampedArray(pixels.data), pixels.width, pixels.height), 0, 0);
    if (code.caption) {
        const c = code.caption;
        ctx.fillStyle = code.style.bg;
        ctx.fillRect(0, pixels.height, canvas.width, canvas.height - pixels.height);
        ctx.fillStyle = code.style.fg;
        ctx.font = `600 ${c.fontSize * scale}px ${CAPTION_FONT}`;
        ctx.textAlign = 'center';
        c.lines.forEach((line, i) => {
            ctx.direction = isRtl(line) ? 'rtl' : 'ltr';
            ctx.fillText(line, canvas.width / 2, (c.firstBaseline + i * c.lineHeight) * scale);
        });
    }
    if (code.logo) {
        // The logo keeps its shape and fits inside the square cleared for it.
        const img = await logoImage(code.logo.href);
        const box = logoRect(code.matrix, code.style, scale, code.logo.ratio);
        const fit = Math.min(box.size / img.naturalWidth, box.size / img.naturalHeight);
        const w = img.naturalWidth * fit;
        const h = img.naturalHeight * fit;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, box.x + (box.size - w) / 2, box.y + (box.size - h) / 2, w, h);
    }
    return new Promise((done, fail) =>
        canvas.toBlob((blob) => (blob ? done(blob) : fail(new Error('PNG failed'))), 'image/png'),
    );
}

function download(blob: Blob, name: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** 'android' when the file went to the phone's Documents/Just QR folder, 'download' on the web. */
export type Saved = 'android' | 'download';

/** What to tell the user after a save. */
export const savedMessage = (where: Saved): MessageKey =>
    where === 'android' ? 'toast.saved_android' : 'toast.saved';

async function save(blob: Blob, name: string): Promise<Saved> {
    if (isNative()) {
        await saveToDocuments(name, blob);
        return 'android';
    }
    download(blob, name);
    return 'download';
}

export async function savePng(code: ExportCode): Promise<Saved> {
    return save(await pngBlob(code), `${baseName(code.type)}.png`);
}

/** The file with every saved code (lib/backup.ts). */
export function saveBackup(json: string): Promise<Saved> {
    return save(new Blob([json], {type: 'application/json'}), `${baseName('history')}.json`);
}

export function saveSvg(code: ExportCode): Promise<Saved> {
    return save(new Blob([svgText(code)], {type: 'image/svg+xml'}), `${baseName(code.type)}.svg`);
}

/** True when this browser can share an image file (most phones; not most desktops). */
export function canShareFiles(): boolean {
    if (isNative()) return true;
    try {
        const probe = new File([new Uint8Array(1)], 'probe.png', {type: 'image/png'});
        return typeof navigator.share === 'function' && !!navigator.canShare?.({files: [probe]});
    } catch {
        return false;
    }
}

/** Opens the phone's share sheet with the PNG. Returns false if the user closed it. */
export async function share(code: ExportCode): Promise<boolean> {
    if (isNative()) return shareFile(`${baseName(code.type)}.png`, await pngBlob(code));
    const file = new File([await pngBlob(code)], `${baseName(code.type)}.png`, {type: 'image/png'});
    try {
        await navigator.share({files: [file]});
        return true;
    } catch (e) {
        if ((e as Error)?.name === 'AbortError') return false;
        throw e;
    }
}

/** Copies the image. Where images cannot be copied, copies the text inside the code. */
export async function copy(code: ExportCode): Promise<'image' | 'text'> {
    // The Android app's web view cannot put images on the clipboard: copy the text inside.
    if (isNative()) {
        await navigator.clipboard.writeText(code.payload);
        return 'text';
    }
    try {
        if (typeof ClipboardItem === 'undefined') throw new Error('No ClipboardItem');
        await navigator.clipboard.write([new ClipboardItem({'image/png': pngBlob(code)})]);
        return 'image';
    } catch {
        await navigator.clipboard.writeText(code.payload);
        return 'text';
    }
}

/** Printed widths of the code, in centimetres. All fit on A4 and Letter paper. */
export const PRINT_SIZES = {small: 4, medium: 8, large: 16} as const;
export type PrintSize = keyof typeof PRINT_SIZES;

/** Prints the code alone, centred, at the given width (styles.css lays out #print-area). */
export async function print(code: ExportCode, size: PrintSize): Promise<void> {
    let area = document.getElementById('print-area');
    if (!area) {
        area = document.createElement('div');
        area.id = 'print-area';
        document.body.append(area);
    }
    const img = document.createElement('img');
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgText(code))}`;
    img.alt = '';
    img.style.width = `${PRINT_SIZES[size]}cm`;
    area.replaceChildren(img);
    await img.decode().catch(() => {});
    if (isNative()) await printPage(baseName(code.type));
    else window.print();
}
