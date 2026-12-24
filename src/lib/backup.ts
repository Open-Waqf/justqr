// backup.ts: the file that moves saved codes to another phone.
//
// The file is JSON: {"app": "just-qr", "format": 1, "exportedAt": ..., "codes": [records]}.
// Rules (as in store.ts, they never change):
// - Saving writes every record as it is stored, also those this version cannot read.
// - Adding never replaces or deletes a code that is already on the device.
// - A file that is not ours, or is damaged, changes nothing at all.
// The file may come from anyone, so every record is checked more strictly than our own.
import {MARGINS, SIZES} from './look';
import {parseRecord, type SavedCode, sameCode} from './store';

const APP = 'just-qr';
const FORMAT = 1;

export type BackupProblem = 'not-a-backup' | 'newer';
export class BackupError extends Error {
    constructor(readonly problem: BackupProblem) {
        super(problem);
        this.name = 'BackupError';
    }
}

export function makeBackup(records: readonly unknown[], now = Date.now()): string {
    return JSON.stringify({app: APP, format: FORMAT, exportedAt: now, codes: records});
}

/** Dates JavaScript can show. */
const isTime = (n: number) => n > 0 && n <= 8.64e15;
/** Logos are always stored as PNG data (logo-image.ts). */
const isPng = (href: string) => /^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(href);

function safeRecord(raw: unknown): SavedCode | null {
    const code = parseRecord(raw);
    if (!code) return null;
    if (!isTime(code.createdAt) || !isTime(code.updatedAt)) return null;
    if (!MARGINS.includes(code.look.margin) || !SIZES.includes(code.look.px)) return null;
    if (code.look.logo && !isPng(code.look.logo.href)) return null;
    return code;
}

/** The codes in the file, and how many could not be read. Throws BackupError. */
export function readBackup(text: string): {codes: SavedCode[]; unreadable: number} {
    let data: Record<string, unknown>;
    try {
        data = JSON.parse(text);
    } catch {
        throw new BackupError('not-a-backup');
    }
    if (!data || typeof data !== 'object' || data.app !== APP || typeof data.format !== 'number') {
        throw new BackupError('not-a-backup');
    }
    if (data.format > FORMAT) throw new BackupError('newer');
    if (!Array.isArray(data.codes)) throw new BackupError('not-a-backup');
    const codes = data.codes.map(safeRecord).filter((c): c is SavedCode => !!c);
    return {codes, unreadable: data.codes.length - codes.length};
}

/** The codes that are not on the device yet: another id, and another code when drawn. */
export function newCodes(
    fromFile: readonly SavedCode[],
    here: readonly SavedCode[],
    ids: ReadonlySet<string>,
): SavedCode[] {
    const out: SavedCode[] = [];
    const seen = new Set(ids);
    for (const code of fromFile) {
        if (seen.has(code.id) || [...here, ...out].some((c) => sameCode(c, code))) continue;
        seen.add(code.id);
        out.push(code);
    }
    return out;
}
