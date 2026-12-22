#!/usr/bin/env node
/**
 * make-icons.mjs: draws the PNG app icons from public/icons/icon.svg.
 *
 *   npm run icons
 *
 * Uses Playwright's Chromium (already installed for the tests), so no image package is
 * needed. Run it again after changing icon.svg, and commit the PNGs. It also draws the link
 * preview picture (public/og-image.png).
 * The maskable icon has extra space around it: Android crops it to a circle or a squircle.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from '@playwright/test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'public/icons');
const svg = fs.readFileSync(path.join(DIR, 'icon.svg'), 'utf8');
const data = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

const icons = [
    {file: 'icon-192.png', size: 192, pad: 0, bg: 'transparent'},
    {file: 'icon-512.png', size: 512, pad: 0, bg: 'transparent'},
    {file: 'icon-maskable-512.png', size: 512, pad: 0.12, bg: '#0b6e6a'},
];

// Android adaptive icon sources for `npx @capacitor/assets generate --android` (in assets/):
// the white glyph alone (foreground, inside the middle 66% that every phone shows) and the
// teal background. The glyph is the icon without its own rounded square.
const glyph = svg
    .replace(/<rect width="48" height="48" rx="10" fill="#0b6e6a"\/>/, '')
    .replace('viewBox="0 0 48 48"', 'viewBox="-12 -12 72 72"');
const glyphData = `data:image/svg+xml;base64,${Buffer.from(glyph).toString('base64')}`;
const ASSETS = path.join(ROOT, 'assets');
fs.mkdirSync(ASSETS, {recursive: true});
const androidIcons = [
    {file: 'icon-foreground.png', img: glyphData, bg: 'transparent'},
    {file: 'icon-background.png', img: null, bg: '#0b6e6a'},
    {file: 'icon-only.png', img: glyphData, bg: '#0b6e6a'},
];

const browser = await chromium.launch();
const page = await browser.newPage();
for (const {file, size, pad, bg} of icons) {
    const inner = Math.round(size * (1 - 2 * pad));
    await page.setViewportSize({width: size, height: size});
    await page.setContent(
        `<body style="margin:0;background:${bg};display:grid;place-items:center;width:${size}px;height:${size}px">` +
            `<img src="${data}" width="${inner}" height="${inner}"></body>`,
    );
    await page.screenshot({path: path.join(DIR, file), omitBackground: bg === 'transparent'});
    console.log(`✓ ${file} (${size} px)`);
}
for (const {file, img, bg} of androidIcons) {
    await page.setViewportSize({width: 1024, height: 1024});
    await page.setContent(
        `<body style="margin:0;background:${bg};width:1024px;height:1024px">` +
            (img ? `<img src="${img}" width="1024" height="1024">` : '') +
            '</body>',
    );
    await page.screenshot({path: path.join(ASSETS, file), omitBackground: bg === 'transparent'});
    console.log(`✓ assets/${file} (1024 px)`);
}

// The picture a chat app or a social site shows next to a shared link (og:image in
// index.html), 1200 x 630. English only: link previews do not run the app's scripts.
await page.setViewportSize({width: 1200, height: 630});
await page.setContent(
    `<body style="margin:0;width:1200px;height:630px;background:#ffffff;display:flex;align-items:center;` +
        `justify-content:center;gap:72px;font-family:system-ui,'Segoe UI',Roboto,sans-serif;color:#12201f">` +
        `<img src="${data}" width="300" height="300">` +
        `<div><div style="font-size:112px;font-weight:800;letter-spacing:-2px;line-height:1">Just QR</div>` +
        `<div style="font-size:46px;font-weight:600;margin-top:28px;color:#0b6e6a">QR codes that never expire</div>` +
        `<div style="font-size:34px;margin-top:22px;color:#4a5a59">Free. No account, no ads, no tracking.</div></div>` +
        `</body>`,
);
await page.screenshot({path: path.join(ROOT, 'public/og-image.png')});
console.log('✓ public/og-image.png (1200 x 630)');
await browser.close();
console.log('Android: run `npx @capacitor/assets generate --android` to make the app icons from assets/.');
