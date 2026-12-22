// What a search engine and a link preview read: the title, the description and the page's own
// address, in the current language. index.html holds the English ones; this replaces them
// when the language changes. Each language is a page of its own at /?lang=xx (public/sitemap.xml).
import {getLocale, t} from '../lib/i18n';

const HOME = 'https://qr.open-waqf.org/';

export function updatePageMeta(): void {
    const title = t('seo.title');
    const description = t('seo.description');
    // The address names a language only when the link asked for it and the page shows it.
    const asked = new URLSearchParams(location.search).get('lang');
    const url = asked === getLocale() && asked !== 'en' ? `${HOME}?lang=${asked}` : HOME;

    document.title = title;
    const set = (selector: string, attr: string, value: string) =>
        document.head.querySelector(selector)?.setAttribute(attr, value);
    set('meta[name="description"]', 'content', description);
    set('link[rel="canonical"]', 'href', url);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:url"]', 'content', url);
}
