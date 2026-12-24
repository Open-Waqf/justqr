import 'fake-indexeddb/auto';
import {IDBFactory} from 'fake-indexeddb';
import {beforeEach, describe, expect, it} from 'vitest';
import {type BackupError, makeBackup, newCodes, readBackup} from '../../src/lib/backup';
import {DEFAULT_LOOK} from '../../src/lib/look';
import {addCodes, allRecords, closeStore, listCodes, putCode, type SavedCode} from '../../src/lib/store';

const code = (id: string, url = `${id}.org`): SavedCode => ({
    id,
    schema: 1,
    createdAt: 1000,
    updatedAt: 1000,
    type: 'link',
    fields: {url},
    look: DEFAULT_LOOK,
    payload: `https://${url}`,
    caption: '',
    name: '',
});
const problem = (text: string) => {
    try {
        readBackup(text);
    } catch (e) {
        return (e as BackupError).problem;
    }
    return null;
};

beforeEach(async () => {
    await closeStore();
    (globalThis as {indexedDB: IDBFactory}).indexedDB = new IDBFactory();
});

describe('the file for another phone', () => {
    it('gives back every code as it was, name, caption and logo included', () => {
        const logo = {href: 'data:image/png;base64,AAAA', ratio: 0.2};
        const full = {...code('a'), name: 'Menu', caption: 'Scan', look: {...DEFAULT_LOOK, logo}};
        expect(readBackup(makeBackup([full, code('b')]))).toEqual({codes: [full, code('b')], unreadable: 0});
    });
    it('refuses a file that is not ours, is cut short, or comes from a newer version', () => {
        for (const text of ['', 'hello', '[]', 'null', '{}', '{"app":"just-qr","format":1}']) {
            expect(problem(text), text).toBe('not-a-backup');
        }
        expect(problem(makeBackup([code('a')]).slice(0, -5))).toBe('not-a-backup');
        expect(problem('{"app":"just-qr","format":2,"codes":[]}')).toBe('newer');
    });
    it('leaves out records that could break the app or carry something else than a picture', () => {
        const bad = [
            {...code('a'), schema: 2},
            {...code('b'), updatedAt: 1e300},
            {...code('c'), look: {...DEFAULT_LOOK, px: 1e9}},
            {...code('d'), look: {...DEFAULT_LOOK, margin: 5000}},
            {
                ...code('e'),
                look: {...DEFAULT_LOOK, logo: {href: 'data:image/svg+xml,<svg onload="x"/>', ratio: 0.2}},
            },
            'x',
        ];
        const got = readBackup(makeBackup([...bad, code('ok')]));
        expect(got.codes.map((c) => c.id)).toEqual(['ok']);
        expect(got.unreadable).toBe(6);
    });
});

describe('adding the codes', () => {
    it('never touches a code that is already here, and adding twice adds nothing', async () => {
        await putCode({...code('a'), name: 'Mine'});
        await putCode(code('other-id', 'b.org'));
        const file = [{...code('a', 'changed.org'), name: 'Theirs'}, code('b'), code('c'), code('c')];
        const add = async () => {
            const {codes} = await listCodes();
            const fresh = newCodes(file, codes, new Set(codes.map((c) => c.id)));
            await addCodes(fresh);
            return fresh.map((c) => c.id);
        };
        expect(await add()).toEqual(['c']);
        expect(await add()).toEqual([]);
        const {codes} = await listCodes();
        expect(codes).toHaveLength(3);
        expect(codes.find((c) => c.id === 'a')).toEqual({...code('a'), name: 'Mine'});
    });
    it('adds all or nothing: one clash leaves everything as it was', async () => {
        await putCode({...code('a'), name: 'Mine'});
        await expect(addCodes([code('b'), code('a')])).rejects.toThrow();
        const {codes} = await listCodes();
        expect(codes.map((c) => c.name)).toEqual(['Mine']);
    });
    it('the file also holds the records this version cannot read', async () => {
        await putCode({...code('future'), schema: 2} as never);
        const all = await allRecords();
        expect(JSON.parse(makeBackup(all)).codes).toHaveLength(1);
        expect((await listCodes()).unreadable).toBe(1);
    });
});
