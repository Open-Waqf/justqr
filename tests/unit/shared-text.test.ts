import {describe, expect, it} from 'vitest';
import {fromSharedText} from '../../src/lib/shared-text';

describe('text shared from another app', () => {
    it('a web address, alone or with a title around it, makes a link', () => {
        const link = {type: 'link', fields: {url: 'https://a.org/x?y=1'}};
        expect(fromSharedText('https://a.org/x?y=1')).toEqual(link);
        expect(fromSharedText('  Noor Cafe\nhttps://a.org/x?y=1\n')).toEqual(link);
        expect(fromSharedText('See https://a.org/x?y=1.')).toEqual(link);
        expect(fromSharedText('Noor (https://a.org/x?y=1).')).toEqual(link);
        expect(fromSharedText('شاهد https://a.org/x?y=1، شكرا')).toEqual(link);
    });
    it('brackets that belong to the address stay', () => {
        expect(fromSharedText('https://a.org/Noor_(cafe)')?.fields).toEqual({
            url: 'https://a.org/Noor_(cafe)',
        });
    });
    it('no address, or several, keeps the whole text', () => {
        expect(fromSharedText('Hello\nthere')).toEqual({type: 'text', fields: {text: 'Hello\nthere'}});
        const two = 'https://a.org and https://b.org';
        expect(fromSharedText(two)).toEqual({type: 'text', fields: {text: two}});
    });
    it('nothing to use, or far too much', () => {
        expect(fromSharedText(' \n ')).toBeNull();
        expect(fromSharedText('x'.repeat(20_000))?.fields).toEqual({text: 'x'.repeat(10_000)});
    });
});
