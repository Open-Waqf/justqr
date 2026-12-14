// caption.ts: the optional text printed under the code in the saved image.
//
// Phones do not read it: it is for the people looking at the print ("Scan for the menu").
// The layout is in modules (the code's squares), like everything in render.ts, so the PNG,
// the SVG and the preview put it in the same place. Measuring text needs a browser, so the
// caller passes a `measure` function (exporter.ts uses a canvas; the tests a fake).

/** At most this many characters in the field, and this many lines are drawn. */
export const CAPTION_MAX = 80;
export const CAPTION_LINES = 2;

/** The lines to draw: line breaks kept, spaces tidied, empty lines dropped, two at most. */
export function captionLines(caption: string): string[] {
    return caption
        .split(/\r\n|\r|\n/)
        .map((line) => line.replace(/\s+/g, ' ').trim())
        .filter(Boolean)
        .slice(0, CAPTION_LINES);
}

/** True when the line starts (after digits and signs) with a right-to-left letter. */
export function isRtl(line: string): boolean {
    return /^[^\p{L}]*[֐-ࣿיִ-﷿ﹰ-﻿]/u.test(line);
}

export interface CaptionLayout {
    lines: string[];
    /** Font size, in modules. */
    fontSize: number;
    /** Baseline of the first line, in modules from the top of the image. */
    firstBaseline: number;
    lineHeight: number;
    /** Height of the whole image, in modules (the width stays code + margins). */
    height: number;
}

/** Width of `text` at a font size of 1 module, in modules. */
export type Measure = (text: string) => number;

/** Font size as a share of the image width; smaller only when a line would not fit. */
const SIZE = 0.07;
/** Lines never take more than this share of the width. */
const FIT = 0.9;

/**
 * Where the caption goes. It starts below the whole quiet zone (at least 2 modules below
 * the code when the margin is smaller), so it never sits where a scanner looks for the code.
 */
export function layoutCaption(
    caption: string,
    size: number,
    margin: number,
    measure: Measure,
): CaptionLayout | null {
    const lines = captionLines(caption);
    if (!lines.length) return null;
    const total = size + 2 * margin;
    const widest = Math.max(...lines.map((l) => measure(l)));
    const fontSize = Math.min(total * SIZE, widest > 0 ? (total * FIT) / widest : total * SIZE);
    const lineHeight = fontSize * 1.25;
    const top = Math.max(total, margin + size + 2);
    const firstBaseline = top + fontSize * 0.95;
    const height = top + lines.length * lineHeight + Math.max(1, fontSize * 0.6);
    return {lines, fontSize, firstBaseline, lineHeight, height};
}

/** The font the caption is drawn with, everywhere. */
export const CAPTION_FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Arabic", sans-serif';
