import {describe, expect, it} from 'vitest';
import {matches} from '../../src/lib/search';

describe('search in History', () => {
    it('ignores case, accents and Arabic vowel marks', () => {
        expect(matches('cafe', ['Café Noor'])).toBe(true);
        expect(matches('CAFÉ', ['cafe noor'])).toBe(true);
        expect(matches('مقهى', ['مَقْهى نور'])).toBe(true);
        expect(matches('احمد', ['أحمد'])).toBe(true);
    });
    it('needs every word, in any order and any text', () => {
        expect(matches('noor menu', ['Summer menu', 'noorcafe.example'])).toBe(true);
        expect(matches('noor winter', ['Summer menu', 'noorcafe.example'])).toBe(false);
    });
    it('an empty query finds everything', () => {
        expect(matches('  ', [''])).toBe(true);
    });
});
