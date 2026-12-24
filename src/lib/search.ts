// search.ts: finds saved codes by what the user remembers of them.

/** Lower case, without accents or Arabic vowel marks, so "cafe" finds "Café". */
export function plain(text: string): string {
    return text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
}

/** True when every word of the query is somewhere in the texts. An empty query finds everything. */
export function matches(query: string, texts: readonly string[]): boolean {
    const words = plain(query).split(/\s+/).filter(Boolean);
    const all = plain(texts.join('\n'));
    return words.every((w) => all.includes(w));
}
