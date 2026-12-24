// ui.ts: small pieces shared by the screens.
import {css, LitElement} from 'lit';
import type {MessageKey} from '../lib/i18n';
import type {CodeType} from '../lib/payload';

// Written out in full so the translation check sees every key in use.
const TYPE_LABEL: Record<CodeType, MessageKey> = {
    link: 'make.type.link',
    text: 'make.type.text',
    wifi: 'make.type.wifi',
    contact: 'make.type.contact',
    whatsapp: 'make.type.whatsapp',
    phone: 'make.type.phone',
    sms: 'make.type.sms',
    email: 'make.type.email',
    event: 'make.type.event',
    place: 'make.type.place',
};

export const typeLabel = (type: CodeType): MessageKey => TYPE_LABEL[type];

/** A Lit element that redraws when the language changes. */
export class LocalizedElement extends LitElement {
    private onLocale = () => this.requestUpdate();

    connectedCallback(): void {
        super.connectedCallback();
        window.addEventListener('jq-locale', this.onLocale);
    }

    disconnectedCallback(): void {
        window.removeEventListener('jq-locale', this.onLocale);
        super.disconnectedCallback();
    }
}

/**
 * Arrow keys in a radio group: +1 or -1, mirrored in right-to-left, 0 for other keys.
 * Calls preventDefault when it handles the key.
 */
export function radioStep(e: KeyboardEvent, host: Element): number {
    const rtl = getComputedStyle(host).direction === 'rtl';
    const step = {ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1}[e.key] ?? 0;
    if (step) e.preventDefault();
    return step;
}

export function nextOf<T>(list: readonly T[], current: T, step: number): T {
    return list[(list.indexOf(current) + step + list.length) % list.length];
}

/**
 * "hidden" must beat any display rule. Page-level CSS does not reach into a
 * component's shadow tree, so every component includes this.
 */
export const hiddenStyles = css`
    [hidden] {
        /* biome-ignore lint/complexity/noImportantStyles: on purpose, see above */
        display: none !important;
    }
`;

/** A sheet at the bottom of the screen, and a small menu. */
export const dialogStyles = css`
    dialog {
        box-sizing: border-box;
        width: 100%;
        max-width: 560px;
        margin: auto auto 0;
        padding: 16px 16px calc(16px + var(--inset-bottom));
        border: 0;
        border-radius: 18px 18px 0 0;
        background: var(--bg);
        color: var(--text);
    }
    dialog::backdrop {
        background: rgb(0 0 0 / 0.45);
    }
    dialog h2 {
        margin: 0 0 4px;
        font-size: 17px;
    }
    dialog .seg small {
        display: block;
        font-size: 13px;
        font-weight: 400;
    }
    dialog .seg button {
        min-height: 56px;
    }
    dialog .go {
        width: 100%;
        min-height: 48px;
        margin-top: 12px;
        border: 0;
        border-radius: 12px;
        background: var(--accent);
        color: var(--on-accent);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
    }
    .menu {
        position: absolute;
        min-width: 200px;
        padding: 6px;
        border-radius: 12px;
        border: 1px solid var(--divider);
        background: var(--bg);
        box-shadow: 0 8px 24px rgb(0 0 0 / 0.18);
    }
    .menu button {
        display: block;
        width: 100%;
        min-height: 44px;
        padding: 0 12px;
        border: 0;
        border-radius: 8px;
        background: none;
        color: var(--text);
        font: inherit;
        font-size: 15px;
        text-align: start;
        cursor: pointer;
    }
    .menu button:hover {
        background: var(--surface);
    }
`;

/** Labels, fields, notices and focus rings, the same on every screen. */
export const formStyles = css`
    [hidden] {
        /* biome-ignore lint/complexity/noImportantStyles: on purpose, see hiddenStyles */
        display: none !important;
    }
    label {
        display: block;
        font-size: 13px;
        color: var(--muted);
        margin: 10px 0 4px;
    }
    input,
    select,
    textarea {
        box-sizing: border-box;
        width: 100%;
        min-height: 44px;
        padding: 10px 12px;
        border: 1px solid var(--line);
        border-radius: 10px;
        background: var(--bg);
        color: var(--text);
        font: inherit;
        font-size: 16px;
    }
    /* A field you type in shows focus on its own border. Browsers count every tap on a
       text field as "focus-visible", so an outline ring there drew a second box around
       the field on phones. */
    input:focus,
    select:focus,
    textarea:focus {
        outline: none;
        border-color: var(--accent);
        box-shadow: inset 0 0 0 1px var(--accent);
    }
    /* Buttons and the like: a ring only for keyboard users. */
    button:focus-visible,
    input[type='color']:focus-visible,
    input[type='file']:focus-visible,
    input[type='checkbox']:focus-visible,
    input[type='range']:focus-visible,
    summary:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
    }
    .notice {
        border-radius: 10px;
        padding: 10px 12px;
        font-size: 14px;
        line-height: 1.4;
        margin: 8px 0;
        background: var(--warn-bg);
        color: var(--warn-text);
        border: 1px solid var(--warn-line);
    }
    .seg {
        display: flex;
        border: 1px solid var(--line);
        border-radius: 10px;
        overflow: hidden;
    }
    .seg button {
        flex: 1;
        min-height: 44px;
        border: 0;
        background: none;
        color: var(--text);
        font: inherit;
        font-size: 14px;
        cursor: pointer;
    }
    .seg button + button {
        border-inline-start: 1px solid var(--line);
    }
    .seg button[aria-checked='true'] {
        background: var(--accent);
        color: var(--on-accent);
        font-weight: 600;
    }
    .help {
        font-size: 13px;
        color: var(--muted);
        margin: 4px 0 0;
        line-height: 1.4;
    }
`;
