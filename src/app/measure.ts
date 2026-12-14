// measure.ts: how wide a caption line is, with the font the saved image uses (caption.ts).
import {CAPTION_FONT, type CaptionLayout, layoutCaption} from '../lib/caption';
import type {Matrix} from '../lib/qr';

let ctx: CanvasRenderingContext2D | null | undefined;

/** Width of `text` at a font size of 1. Without a canvas, a safe guess (wide letters). */
export function measureCaption(text: string): number {
    ctx ??= document.createElement('canvas').getContext('2d');
    if (!ctx) return text.length * 0.65;
    ctx.font = `600 100px ${CAPTION_FONT}`;
    return ctx.measureText(text).width / 100;
}

/** The caption layout for this code, or null when there is no caption. */
export function captionFor(m: Matrix, margin: number, caption: string): CaptionLayout | null {
    return layoutCaption(caption, m.size, margin, measureCaption);
}
