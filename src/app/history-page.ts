import {css, html, nothing, type TemplateResult} from 'lit';
import {customElement, state} from 'lit/decorators.js';
import {getLocale, t} from '../lib/i18n';
import {labelFor} from '../lib/label';
import {effectiveEc} from '../lib/look';
import {makeMatrix} from '../lib/qr';
import {toSvg} from '../lib/render';
import {matches} from '../lib/search';
import {clearCodes, deleteCode, listCodes, NAME_MAX, putCode, renameCode, type SavedCode} from '../lib/store';
import {dialogStyles, formStyles, LocalizedElement, typeLabel} from './ui';

const UNDO_MS = 6000;
/** The search field shows from this many codes: a short list needs none. */
const SEARCH_FROM = 8;

/** The codes made on this device. Sends `open-code` (detail: SavedCode) when one is tapped. */
@customElement('jq-history')
export class HistoryPage extends LocalizedElement {
    static styles = [
        formStyles,
        dialogStyles,
        css`
            :host {
                display: block;
                position: relative;
                padding-bottom: 80px;
            }
            .search {
                margin-bottom: 8px;
            }
            .item .menu {
                top: 60px;
                inset-inline-end: 0;
                z-index: 1;
                min-width: 160px;
            }
            .item {
                position: relative;
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 8px 0;
                border-bottom: 1px solid var(--divider);
            }
            .open {
                flex: 1;
                min-width: 0;
                display: flex;
                align-items: center;
                gap: 12px;
                min-height: 64px;
                padding: 0;
                border: 0;
                background: none;
                color: var(--text);
                font: inherit;
                text-align: start;
                cursor: pointer;
                border-radius: 8px;
            }
            .thumb {
                width: 56px;
                height: 56px;
                flex: none;
                border-radius: 8px;
                border: 1px solid var(--divider);
                background: #ffffff;
                image-rendering: pixelated;
            }
            .text {
                min-width: 0;
            }
            .label {
                display: block;
                font-size: 15px;
                font-weight: 600;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .meta {
                display: block;
                font-size: 13px;
                color: var(--muted);
                margin-top: 2px;
            }
            .options {
                width: 44px;
                height: 44px;
                flex: none;
                border: 0;
                border-radius: 22px;
                background: none;
                color: var(--muted);
                cursor: pointer;
                display: grid;
                place-items: center;
            }
            .options svg {
                width: 22px;
                height: 22px;
                fill: none;
                stroke: currentColor;
                stroke-width: 1.8;
                stroke-linecap: round;
                stroke-linejoin: round;
            }
            .empty {
                text-align: center;
                color: var(--muted);
                padding: 48px 20px;
                font-size: 15px;
                line-height: 1.5;
            }
            .foot {
                text-align: center;
                padding: 20px 0;
            }
            .link {
                min-height: 44px;
                padding: 0 12px;
                border: 0;
                background: none;
                color: var(--accent);
                font: inherit;
                font-size: 15px;
                font-weight: 600;
                cursor: pointer;
                border-radius: 8px;
            }
            .confirm {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                align-items: center;
                justify-content: center;
                padding: 12px;
                border-radius: 10px;
                border: 1px solid var(--line);
            }
            .confirm .danger {
                min-height: 44px;
                padding: 0 16px;
                border-radius: 10px;
                border: 0;
                background: #b3261e;
                color: #ffffff;
                font: inherit;
                font-weight: 600;
                cursor: pointer;
            }
            .confirm .plain {
                min-height: 44px;
                padding: 0 16px;
                border-radius: 10px;
                border: 1px solid var(--line);
                background: var(--surface);
                color: var(--text);
                font: inherit;
                cursor: pointer;
            }
            .toast {
                position: fixed;
                left: 50%;
                bottom: calc(24px + var(--inset-bottom));
                transform: translateX(-50%);
                display: flex;
                align-items: center;
                gap: 12px;
                margin: 0;
                padding: 8px 8px 8px 16px;
                border-radius: 999px;
                background: var(--text);
                color: var(--bg);
                font-size: 14px;
                white-space: nowrap;
            }
            .toast button {
                min-height: 36px;
                padding: 0 12px;
                border: 0;
                border-radius: 999px;
                background: var(--bg);
                color: var(--text);
                font: inherit;
                font-weight: 600;
                cursor: pointer;
            }
        `,
    ];

    @state() private codes: SavedCode[] = [];
    @state() private unreadable = 0;
    @state() private loaded = false;
    @state() private confirmClear = false;
    @state() private removed: SavedCode | null = null;
    private undoTimer = 0;
    @state() private query = '';
    /** The code whose menu is open, by id. */
    @state() private menuFor = '';
    /** The code being renamed. */
    @state() private renaming: SavedCode | null = null;
    private onOutside = (e: Event) => {
        const inside = e
            .composedPath()
            .some((n) => n instanceof HTMLElement && (n.matches('.menu') || n.matches('.options')));
        if (!inside) this.menuFor = '';
    };

    private onChanged = () => void this.refresh();

    connectedCallback(): void {
        super.connectedCallback();
        window.addEventListener('jq-history-changed', this.onChanged);
        document.addEventListener('pointerdown', this.onOutside);
        void this.refresh();
    }

    disconnectedCallback(): void {
        window.removeEventListener('jq-history-changed', this.onChanged);
        document.removeEventListener('pointerdown', this.onOutside);
        super.disconnectedCallback();
    }

    async refresh(): Promise<void> {
        const {codes, unreadable} = await listCodes();
        this.codes = codes;
        this.unreadable = unreadable;
        this.loaded = true;
    }

    private get dialog(): HTMLDialogElement | null {
        return this.renderRoot.querySelector('dialog');
    }

    /** Closes the menu or the name sheet (Android Back button). Returns true if one was open. */
    closeMenu(): boolean {
        if (this.dialog?.open) {
            this.dialog.close();
            return true;
        }
        const open = !!this.menuFor;
        this.menuFor = '';
        return open;
    }

    private startRename(code: SavedCode) {
        this.menuFor = '';
        this.renaming = code;
        this.updateComplete.then(() => {
            this.dialog?.showModal();
            this.renderRoot.querySelector<HTMLInputElement>('#rename')?.select();
        });
    }

    private async saveName() {
        const code = this.renaming;
        const name = this.renderRoot.querySelector<HTMLInputElement>('#rename')?.value ?? '';
        this.dialog?.close();
        if (!code) return;
        await renameCode(code.id, name);
        await this.refresh();
    }

    private async removeCode(code: SavedCode) {
        this.menuFor = '';
        await deleteCode(code.id);
        this.removed = code;
        clearTimeout(this.undoTimer);
        this.undoTimer = window.setTimeout(() => {
            this.removed = null;
        }, UNDO_MS);
        await this.refresh();
    }

    private async undo() {
        const code = this.removed;
        if (!code) return;
        clearTimeout(this.undoTimer);
        this.removed = null;
        await putCode(code);
        await this.refresh();
    }

    private async clearAll() {
        this.confirmClear = false;
        this.removed = null;
        await clearCodes();
        await this.refresh();
    }

    private thumb(code: SavedCode): string {
        try {
            const m = makeMatrix(code.payload, effectiveEc(code.look));
            const svg = toSvg(m, code.look, 112, code.look.logo ?? undefined);
            return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
        } catch {
            return '';
        }
    }

    private when(ms: number): string {
        return new Intl.DateTimeFormat(getLocale(), {dateStyle: 'medium', timeStyle: 'short'}).format(ms);
    }

    private renderItem(code: SavedCode): TemplateResult {
        const label = labelFor(code.type, code.fields, code.payload);
        return html`<li class="item" data-testid="history-item">
            <button
                class="open"
                data-testid="history-open"
                @click=${() => this.dispatchEvent(new CustomEvent('open-code', {detail: code, bubbles: true, composed: true}))}
            >
                <img class="thumb" src=${this.thumb(code)} alt="" />
                <span class="text">
                    <span class="label" data-testid="history-label" dir="auto">${code.name || label}</span>
                    <span class="meta">${t(typeLabel(code.type))}${code.name ? html` · <bdi>${label}</bdi>` : nothing} · ${this.when(code.updatedAt)}</span>
                </span>
            </button>
            <button
                class="options"
                data-testid="history-options"
                aria-label=${`${t('action.more')}: ${code.name || label}`}
                aria-haspopup="menu"
                aria-expanded=${this.menuFor === code.id ? 'true' : 'false'}
                @click=${() => {
                    this.menuFor = this.menuFor === code.id ? '' : code.id;
                    if (this.menuFor)
                        this.updateComplete.then(() =>
                            this.renderRoot.querySelector<HTMLElement>('.menu button')?.focus(),
                        );
                }}
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="5" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="12" cy="19" r="1.5" />
                </svg>
            </button>
            ${
                this.menuFor === code.id
                    ? html`<div
                          class="menu"
                          role="menu"
                          @keydown=${(e: KeyboardEvent) => {
                              if (e.key === 'Escape') this.menuFor = '';
                          }}
                      >
                          <button role="menuitem" data-testid="history-rename" @click=${() => this.startRename(code)}>
                              ${t('history.rename')}
                          </button>
                          <button role="menuitem" data-testid="history-delete" @click=${() => this.removeCode(code)}>
                              ${t('history.delete')}
                          </button>
                      </div>`
                    : nothing
            }
        </li>`;
    }

    private renderRename(): TemplateResult {
        const code = this.renaming;
        return html`<dialog
            data-testid="rename-dialog"
            aria-labelledby="rename-title"
            @close=${() => {
                this.renaming = null;
            }}
            @click=${(e: Event) => {
                if (e.target === e.currentTarget) this.dialog?.close();
            }}
        >
            <h2 id="rename-title">${t('history.rename')}</h2>
            ${
                code
                    ? html`<label for="rename">${t('history.name')}</label>
                          <input
                              id="rename"
                              data-testid="rename"
                              dir="auto"
                              autocomplete="off"
                              maxlength=${NAME_MAX}
                              .value=${code.name}
                              placeholder=${labelFor(code.type, code.fields, code.payload)}
                              @keydown=${(e: KeyboardEvent) => {
                                  if (e.key === 'Enter' && !e.isComposing) void this.saveName();
                              }}
                          />
                          <p class="help">${t('history.name_help')}</p>
                          <button class="go" id="rename-save" data-testid="rename-save" @click=${this.saveName}>${t('action.save')}</button>`
                    : nothing
            }
        </dialog>`;
    }

    render() {
        if (!this.loaded) return nothing;
        const searchable = this.codes.length >= SEARCH_FROM;
        const shown = searchable
            ? this.codes.filter((c) =>
                  matches(this.query, [c.name, labelFor(c.type, c.fields, c.payload), c.caption, c.payload]),
              )
            : this.codes;
        return html`
            ${
                searchable
                    ? html`<input
                          class="search"
                          id="history-search" data-testid="history-search"
                          type="search"
                          dir="auto"
                          autocomplete="off"
                          aria-label=${t('history.search')}
                          placeholder=${t('history.search')}
                          .value=${this.query}
                          @input=${(e: Event) => {
                              this.query = (e.target as HTMLInputElement).value;
                          }}
                      />`
                    : nothing
            }
            ${
                this.codes.length === 0
                    ? html`<p class="empty" id="history-empty" data-testid="history-empty">${t('history.empty')}</p>`
                    : html`<ul style="list-style:none;margin:0;padding:0" id="history-list" data-testid="history-list">
                          ${shown.map((c) => this.renderItem(c))}
                      </ul>
                      ${shown.length ? nothing : html`<p class="empty" role="status" data-testid="history-no-match">${t('history.no_match')}</p>`}`
            }
            ${
                this.unreadable
                    ? html`<p class="help" data-testid="history-unreadable">
                          ${t('history.unreadable', {count: this.unreadable})}
                      </p>`
                    : nothing
            }
            ${
                this.codes.length || this.unreadable
                    ? html`<div class="foot">
                          ${
                              this.confirmClear
                                  ? html`<div class="confirm" role="group" aria-label=${t('history.clear')}>
                                        <span>${t('history.clear_confirm')}</span>
                                        <button class="danger" data-testid="history-clear-yes" @click=${this.clearAll}>
                                            ${t('history.clear_yes')}
                                        </button>
                                        <button
                                            class="plain"
                                            data-testid="history-clear-no"
                                            @click=${() => {
                                                this.confirmClear = false;
                                            }}
                                        >
                                            ${t('history.cancel')}
                                        </button>
                                    </div>`
                                  : html`<button
                                        class="link"
                                        id="history-clear" data-testid="history-clear"
                                        @click=${() => {
                                            this.confirmClear = true;
                                        }}
                                    >
                                        ${t('history.clear')}
                                    </button>`
                          }
                      </div>`
                    : nothing
            }
            ${
                this.removed
                    ? html`<p class="toast" role="status" data-testid="history-undo-toast">
                          ${t('history.deleted')}
                          <button data-testid="history-undo" @click=${this.undo}>${t('history.undo')}</button>
                      </p>`
                    : nothing
            }
            ${this.renderRename()}
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'jq-history': HistoryPage;
    }
}
