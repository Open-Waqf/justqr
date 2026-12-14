import {describe, expect, it} from 'vitest';
import {CAPTION_LINES, captionLines, isRtl, layoutCaption} from '../../src/lib/caption';
import {makeMatrix} from '../../src/lib/qr';
import {DEFAULT_STYLE, toPixels, toSvg} from '../../src/lib/render';
import {decodeBoth, paint} from '../support/decode';

/** A fake font: every letter is 0.6 wide at size 1. */
const measure = (text: string) => text.length * 0.6;

describe('caption lines', () => {
    it('keeps line breaks, tidies spaces, drops empty lines, two lines at most', () => {
        expect(captionLines('  Scan   for the menu ')).toEqual(['Scan for the menu']);
        expect(captionLines('One\n\n  \nTwo\r\nThree')).toEqual(['One', 'Two']);
        expect(captionLines('   \n ')).toEqual([]);
        expect(CAPTION_LINES).toBe(2);
    });
    it('knows right-to-left lines', () => {
        expect(isRtl('امسح الرمز')).toBe(true);
        expect(isRtl('12 امسح')).toBe(true);
        expect(isRtl('Scan امسح')).toBe(false);
        expect(isRtl('Scan')).toBe(false);
    });
});

describe('caption layout', () => {
    it('no caption, no layout', () => {
        expect(layoutCaption('  ', 25, 4, measure)).toBeNull();
    });
    it('starts below the whole quiet zone, or 2 squares below the code with a small margin', () => {
        const four = layoutCaption('Menu', 25, 4, measure)!;
        expect(four.firstBaseline - four.fontSize * 0.95).toBeCloseTo(33);
        const none = layoutCaption('Menu', 25, 0, measure)!;
        expect(none.firstBaseline - none.fontSize * 0.95).toBeCloseTo(27);
        expect(none.height).toBeGreaterThan(27 + none.lineHeight);
    });
    it('a long line gets a smaller font, so it fits the width', () => {
        const short = layoutCaption('Menu', 25, 4, measure)!;
        const long = layoutCaption('x'.repeat(80), 25, 4, measure)!;
        expect(long.fontSize).toBeLessThan(short.fontSize);
        expect(measure('x'.repeat(80)) * long.fontSize).toBeLessThanOrEqual(33 * 0.9 + 1e-9);
    });
    it('two lines make a taller image than one', () => {
        expect(layoutCaption('A\nB', 25, 4, measure)!.height).toBeGreaterThan(
            layoutCaption('A', 25, 4, measure)!.height,
        );
    });
});

describe('caption in the SVG', () => {
    const m = makeMatrix('https://open-waqf.org', 'M');
    it('the image grows taller, the text is escaped and centred', () => {
        const layout = layoutCaption('Fish & <chips>', m.size, 4, measure)!;
        const svg = toSvg(m, DEFAULT_STYLE, 1000, undefined, layout);
        const height = Number(svg.match(/ height="(\d+)"/)?.[1]);
        expect(height).toBeGreaterThan(1000);
        expect(svg).toContain('>Fish &amp; &lt;chips&gt;</text>');
        expect(svg).toContain('text-anchor="middle"');
        expect(svg).not.toContain('direction="rtl"');
    });
    it('an Arabic line is drawn right to left', () => {
        const svg = toSvg(m, DEFAULT_STYLE, 500, undefined, layoutCaption('امسح الرمز', m.size, 4, measure));
        expect(svg).toContain('direction="rtl"');
    });
    it('without a caption the SVG is square, as before', () => {
        expect(toSvg(m, DEFAULT_STYLE, 500)).toContain('width="500" height="500"');
    });
});

describe('a caption under the code does not stop scanning', () => {
    it('dark text-like marks below the quiet zone still decode, with margin 4 and 2', async () => {
        const text = 'https://open-waqf.org/menu';
        const m = makeMatrix(text, 'M');
        for (const margin of [4, 2]) {
            const style = {...DEFAULT_STYLE, margin};
            const layout = layoutCaption('Scan for the menu', m.size, margin, measure)!;
            const scale = 6;
            const square = toPixels(m, style, scale);
            const height = Math.round(layout.height * scale);
            const data = new Uint8ClampedArray(square.width * height * 4).fill(255);
            data.set(square.data);
            const p = {data, width: square.width, height};
            // Blocks where the letters would be.
            const top = Math.round((layout.firstBaseline - layout.fontSize) * scale);
            for (let x = scale * 3; x < square.width - scale * 3; x += scale * 2)
                paint(p, x, top, Math.round(layout.fontSize * scale * 0.8), [0, 0, 0]);
            const got = await decodeBoth(p);
            expect(got.jsqr, `jsQR, margin ${margin}`).toBe(text);
            expect(got.zxing, `ZXing, margin ${margin}`).toBe(text);
        }
    });
});
