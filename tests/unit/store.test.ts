import 'fake-indexeddb/auto';
import {IDBFactory} from 'fake-indexeddb';
import {beforeEach, describe, expect, it} from 'vitest';
import {DEFAULT_LOOK} from '../../src/lib/look';
import {CODE_TYPES, emptyFields} from '../../src/lib/payload';
import {
    clearCodes,
    clearDraft,
    closeStore,
    DB_NAME,
    DB_VERSION,
    deleteCode,
    getCode,
    getDraft,
    listCodes,
    parseDraft,
    parseRecord,
    putCode,
    putDraft,
    rememberCode,
    renameCode,
    type SavedCode,
    sameCode,
} from '../../src/lib/store';

const good: SavedCode = {
    id: 'a',
    schema: 1,
    createdAt: 1000,
    updatedAt: 1000,
    type: 'link',
    fields: {url: 'open-waqf.org'},
    look: DEFAULT_LOOK,
    payload: 'https://open-waqf.org',
    caption: '',
    name: '',
};

/** Writes anything, bypassing the app, like an older or newer app version would. */
async function putRaw(value: unknown) {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    const db = await new Promise<IDBDatabase>((ok, fail) => {
        req.onupgradeneeded = () => req.result.createObjectStore('codes', {keyPath: 'id'});
        req.onsuccess = () => ok(req.result);
        req.onerror = () => fail(req.error);
    });
    const tx = db.transaction('codes', 'readwrite');
    tx.objectStore('codes').put(value);
    await new Promise((ok) => {
        tx.oncomplete = ok;
    });
    db.close();
}

beforeEach(async () => {
    // A fresh, empty database and storage for every test. The store module reopens it lazily.
    await closeStore();
    (globalThis as {indexedDB: IDBFactory}).indexedDB = new IDBFactory();
    const map = new Map<string, string>();
    (globalThis as {localStorage: unknown}).localStorage = {
        getItem: (k: string) => map.get(k) ?? null,
        setItem: (k: string, v: string) => void map.set(k, String(v)),
        removeItem: (k: string) => void map.delete(k),
    };
});

describe('parseRecord', () => {
    it('accepts a good record and rebuilds it field by field', () => {
        expect(parseRecord(good)).toEqual(good);
        const withLogo = {
            ...good,
            look: {...DEFAULT_LOOK, logo: {href: 'data:image/png;base64,AA', ratio: 0.2}},
        };
        expect(parseRecord(withLogo)).toEqual(withLogo);
    });
    it('rejects what it cannot understand, without throwing', () => {
        expect(parseRecord(null)).toBeNull();
        expect(parseRecord('x')).toBeNull();
        expect(parseRecord({...good, schema: 2})).toBeNull();
        expect(parseRecord({...good, type: 'barcode'})).toBeNull();
        expect(parseRecord({...good, payload: ''})).toBeNull();
        expect(parseRecord({...good, look: {...DEFAULT_LOOK, fg: 'black'}})).toBeNull();
        expect(parseRecord({...good, look: {...DEFAULT_LOOK, ec: 'X'}})).toBeNull();
        expect(
            parseRecord({...good, look: {...DEFAULT_LOOK, logo: {href: 'http://x', ratio: 0.2}}}),
        ).toBeNull();
        expect(
            parseRecord({
                ...good,
                look: {...DEFAULT_LOOK, logo: {href: 'data:image/png;base64,AA', ratio: 0.9}},
            }),
        ).toBeNull();
    });
});

describe('store', () => {
    it('keeps, lists newest first, gets, deletes', async () => {
        await putCode(good);
        await putCode({...good, id: 'b', updatedAt: 2000, payload: 'tel:1'});
        const {codes, unreadable} = await listCodes();
        expect(codes.map((c) => c.id)).toEqual(['b', 'a']);
        expect(unreadable).toBe(0);
        expect(await getCode('a')).toEqual(good);
        await deleteCode('a');
        expect(await getCode('a')).toBeNull();
        expect((await listCodes()).codes.map((c) => c.id)).toEqual(['b']);
    });

    it('a record it cannot read is skipped, counted, and left in place', async () => {
        await putRaw({id: 'future', schema: 2, something: 'new'});
        await putCode(good);
        const {codes, unreadable} = await listCodes();
        expect(codes.map((c) => c.id)).toEqual(['a']);
        expect(unreadable).toBe(1);
        // Still there after a delete of another record.
        await deleteCode('a');
        expect((await listCodes()).unreadable).toBe(1);
    });

    it('clear all removes everything, readable or not', async () => {
        await putRaw({id: 'future', schema: 2});
        await putCode(good);
        await clearCodes();
        expect(await listCodes()).toEqual({codes: [], unreadable: 0});
    });

    it('remembering the same code twice keeps one record, with a newer time', async () => {
        const first = await rememberCode({
            type: 'link',
            fields: {url: 'a.org'},
            look: DEFAULT_LOOK,
            payload: 'https://a.org',
        });
        await new Promise((r) => setTimeout(r, 2));
        const second = await rememberCode({
            type: 'link',
            fields: {url: 'a.org'},
            look: DEFAULT_LOOK,
            payload: 'https://a.org',
        });
        expect(second.id).toBe(first.id);
        expect(second.createdAt).toBe(first.createdAt);
        expect(second.updatedAt).toBeGreaterThan(first.updatedAt);
        expect((await listCodes()).codes).toHaveLength(1);
    });

    it('a different look or text is a new record', async () => {
        const a = await rememberCode({
            type: 'link',
            fields: {url: 'a.org'},
            look: DEFAULT_LOOK,
            payload: 'https://a.org',
        });
        const b = await rememberCode({
            type: 'link',
            fields: {url: 'a.org'},
            look: {...DEFAULT_LOOK, fg: '#0b3d3a'},
            payload: 'https://a.org',
        });
        const c = await rememberCode({
            type: 'link',
            fields: {url: 'b.org'},
            look: DEFAULT_LOOK,
            payload: 'https://b.org',
        });
        expect(new Set([a.id, b.id, c.id]).size).toBe(3);
    });

    it('sameCode ignores colour case and compares logos by content', () => {
        const base = {payload: 'x', look: DEFAULT_LOOK};
        expect(sameCode(base, {payload: 'x', look: {...DEFAULT_LOOK, fg: '#000000'.toUpperCase()}})).toBe(
            true,
        );
        const logo = {href: 'data:image/png;base64,AA', ratio: 0.2};
        expect(
            sameCode(
                {payload: 'x', look: {...DEFAULT_LOOK, logo}},
                {payload: 'x', look: {...DEFAULT_LOOK, logo: {...logo}}},
            ),
        ).toBe(true);
        expect(
            sameCode(
                {payload: 'x', look: {...DEFAULT_LOOK, logo}},
                {payload: 'x', look: {...DEFAULT_LOOK, logo: {...logo, ratio: 0.3}}},
            ),
        ).toBe(false);
        expect(sameCode(base, {payload: 'x', look: {...DEFAULT_LOOK, logo}})).toBe(false);
    });
});

describe('draft', () => {
    const fields = Object.fromEntries(CODE_TYPES.map((t) => [t, emptyFields(t)])) as never;
    const draft = {
        schema: 1 as const,
        savedAt: 5,
        type: 'wifi' as const,
        fields,
        look: DEFAULT_LOOK,
        caption: '',
    };

    it('is empty at first, then comes back as written, and can be cleared', () => {
        expect(getDraft()).toBeNull();
        putDraft(draft);
        expect(getDraft()).toEqual(draft);
        putDraft({...draft, savedAt: 6});
        expect(getDraft()?.savedAt).toBe(6);
        clearDraft();
        expect(getDraft()).toBeNull();
    });

    it('a broken or blocked storage gives no draft, without throwing', () => {
        localStorage.setItem('justqr.draft', '{not json');
        expect(getDraft()).toBeNull();
        (globalThis as {localStorage: unknown}).localStorage = {
            getItem: () => {
                throw new Error('blocked');
            },
        };
        expect(getDraft()).toBeNull();
    });

    it('a draft the app cannot read is ignored, never thrown', () => {
        expect(parseDraft(draft)).toEqual(draft);
        expect(parseDraft({...draft, schema: 2})).toBeNull();
        expect(parseDraft({...draft, type: 'x'})).toBeNull();
        expect(parseDraft({...draft, fields: 'x'})).toBeNull();
        expect(parseDraft({...draft, look: {...DEFAULT_LOOK, fg: 'red'}})).toBeNull();
    });
});

describe('records written by another app version', () => {
    it('a record missing some fields comes back with those fields empty', async () => {
        await putRaw({...good, id: 'old', type: 'contact', fields: {firstName: 'Amina', phone: 7}});
        const {codes, unreadable} = await listCodes();
        expect(unreadable).toBe(0);
        expect(codes[0].fields).toEqual({...emptyFields('contact'), firstName: 'Amina'});
    });
    it('a missing or wrong field never reaches the drawing code', () => {
        expect(parseRecord({...good, fields: {}})?.fields).toEqual({url: ''});
        const wifi = parseRecord({
            ...good,
            type: 'wifi',
            fields: {ssid: 'Home', security: 'WPA4', hidden: 'yes'},
        });
        expect(wifi?.fields).toEqual({...emptyFields('wifi'), ssid: 'Home'});
    });
    it('the stored record itself is not changed by reading it', async () => {
        const raw = {...good, id: 'kept', fields: {url: 'a.org', extra: 'from a newer app'}};
        await putRaw(raw);
        await listCodes();
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        const db = await new Promise<IDBDatabase>((ok) => {
            req.onsuccess = () => ok(req.result);
        });
        const got = await new Promise((ok) => {
            const g = db.transaction('codes').objectStore('codes').get('kept');
            g.onsuccess = () => ok(g.result);
        });
        db.close();
        expect(got).toEqual(raw);
    });
    it('a draft with missing fields comes back with those fields empty', () => {
        const fields = Object.fromEntries(CODE_TYPES.map((t) => [t, {}]));
        const draft = parseDraft({schema: 1, savedAt: 1, type: 'link', fields, look: DEFAULT_LOOK});
        expect(draft?.fields.link).toEqual({url: ''});
        expect(draft?.fields.wifi).toEqual(emptyFields('wifi'));
    });
});

describe('0.3.0: WhatsApp and the caption, with data from older versions', () => {
    it('a draft written before a type existed is kept; the new type starts empty', () => {
        const old = Object.fromEntries(
            CODE_TYPES.filter((t) => t !== 'whatsapp' && t !== 'email').map((t) => [t, emptyFields(t)]),
        );
        old.link = {url: 'open-waqf.org'};
        const got = parseDraft({schema: 1, savedAt: 1, type: 'link', fields: old, look: DEFAULT_LOOK});
        expect(got?.fields.link).toEqual({url: 'open-waqf.org'});
        expect(got?.fields.whatsapp).toEqual(emptyFields('whatsapp'));
        expect(got?.fields.email).toEqual(emptyFields('email'));
        expect(got?.caption).toBe('');
    });
    it('a record without a caption reads as no caption; a caption comes back as written', async () => {
        const {caption: _, ...old} = good;
        await putRaw(old);
        await putRaw({...good, id: 'b', updatedAt: 2000, caption: 'Scan for the menu'});
        const {codes} = await listCodes();
        expect(codes.map((c) => c.caption)).toEqual(['Scan for the menu', '']);
        expect(parseRecord({...good, caption: 7})?.caption).toBe('');
    });
    it('the same code with another caption is another saved code', async () => {
        const input = {
            type: 'link' as const,
            fields: {url: 'a.org'},
            look: DEFAULT_LOOK,
            payload: 'https://a.org',
        };
        await rememberCode(input);
        await rememberCode({...input, caption: ''});
        await rememberCode({...input, caption: 'Menu'});
        const {codes} = await listCodes();
        expect(codes.map((c) => c.caption).sort()).toEqual(['', 'Menu']);
    });
});

describe('names in History', () => {
    const rawRecord = async (id: string) => {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        const db = await new Promise<IDBDatabase>((ok) => {
            req.onsuccess = () => ok(req.result);
        });
        const got = await new Promise((ok) => {
            const g = db.transaction('codes').objectStore('codes').get(id);
            g.onsuccess = () => ok(g.result);
        });
        db.close();
        return got;
    };
    it('a record from before names existed reads as no name', () => {
        const {name: _, ...old} = good;
        expect(parseRecord(old)?.name).toBe('');
        expect(parseRecord({...good, name: 7})?.name).toBe('');
    });
    it('renaming changes the name only, and keeps what this version does not know', async () => {
        const raw = {...good, id: 'n', later: 'from a newer app', fields: {url: 'a.org', extra: 1}};
        await putRaw(raw);
        await renameCode('n', '  Shop menu  ');
        expect(await rawRecord('n')).toEqual({...raw, name: 'Shop menu'});
        await renameCode('n', '');
        expect((await getCode('n'))?.name).toBe('');
        await renameCode('gone', 'x'); // a code deleted meanwhile: nothing is created
        expect((await listCodes()).codes).toHaveLength(1);
    });
    it('saving the same code again keeps its name', async () => {
        const input = {
            type: 'link' as const,
            fields: {url: 'a.org'},
            look: DEFAULT_LOOK,
            payload: 'https://a.org',
        };
        const first = await rememberCode(input);
        await renameCode(first.id, 'Menu');
        expect((await rememberCode(input)).name).toBe('Menu');
    });
});
