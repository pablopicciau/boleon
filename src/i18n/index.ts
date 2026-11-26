import { it, type Dict } from './it';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { zh } from './zh';
import { hi } from './hi';
import { ar } from './ar';
import contentMemory from './content-translations.json';

export type Locale = 'it' | 'en' | 'es' | 'fr' | 'zh' | 'hi' | 'ar';

export const locales: Locale[] = ['it', 'en', 'es', 'fr', 'zh', 'hi', 'ar'];
export const defaultLocale: Locale = 'it';
export const secondaryLocales = locales.filter((l) => l !== defaultLocale);

export const localeMeta: Record<
  Locale,
  { label: string; dir: 'ltr' | 'rtl'; lang: string; og: string }
> = {
  it: { label: 'Italiano', dir: 'ltr', lang: 'it', og: 'it_IT' },
  en: { label: 'English', dir: 'ltr', lang: 'en', og: 'en_US' },
  es: { label: 'Español', dir: 'ltr', lang: 'es', og: 'es_ES' },
  fr: { label: 'Français', dir: 'ltr', lang: 'fr', og: 'fr_FR' },
  zh: { label: '中文', dir: 'ltr', lang: 'zh-Hans', og: 'zh_CN' },
  hi: { label: 'हिन्दी', dir: 'ltr', lang: 'hi', og: 'hi_IN' },
  ar: { label: 'العربية', dir: 'rtl', lang: 'ar', og: 'ar_AR' },
};

const dictionaries: Record<Locale, Dict> = { it, en, es, fr, zh, hi, ar };

export type TranslationKey = keyof Dict;

export function useTranslations(locale: Locale) {
  const dict = dictionaries[locale] ?? dictionaries[defaultLocale];
  return function t(key: TranslationKey, vars?: Record<string, string | number>): string {
    let text: string = dict[key] ?? dictionaries[defaultLocale][key] ?? key;
    if (vars) {
      for (const [name, value] of Object.entries(vars)) {
        text = text.replaceAll(`{${name}}`, String(value));
      }
    }
    return text;
  };
}

/** Prefixes a root-relative path with the locale (default locale has no prefix). */
export function localizePath(locale: Locale, path: string): string {
  let clean = path.startsWith('/') ? path : `/${path}`;
  // Le pagine stanno in cartelle (/faq/index.html → /faq/): un link senza barra
  // finale fa rimbalzare Cloudflare con un redirect, che Google segnala come
  // "Pagina con reindirizzamento". Quindi la barra va sempre messa.
  if (!clean.endsWith('/') && !/\.[a-z0-9]+$/i.test(clean)) clean += '/';
  return locale === defaultLocale ? clean : `/${locale}${clean}`;
}

/** Returns the same page path under a different locale (used by the language switcher). */
export function switchLocalePath(currentPath: string, from: Locale, to: Locale): string {
  let path = currentPath;
  if (from !== defaultLocale && path.startsWith(`/${from}`)) {
    path = path.slice(from.length + 1) || '/';
  }
  return localizePath(to, path);
}

// Memoria di traduzione (content-translations.json): Keystatic salva solo
// l'italiano, quindi le traduzioni dei testi (storia, descrizioni, stampe…)
// vivono lì, legate al testo italiano esatto. Indice costruito al primo uso.
type MemoryEntry = { source: string } & Partial<Record<Locale, string>>;
const normalizeText = (text: string) => text.replace(/\r\n?/g, '\n').trim();
let memoryIndex: Map<string, MemoryEntry> | undefined;

function rememberedTranslation(source: string, locale: Locale): string {
  memoryIndex ??= new Map(
    (contentMemory.entries as MemoryEntry[]).map((entry) => [normalizeText(entry.source), entry])
  );
  return memoryIndex.get(normalizeText(source))?.[locale] ?? '';
}

/** Only a real translation for the locale (from the record or the translation memory), never the Italian fallback. */
export function localizedOnly(
  values: Partial<Record<Locale, string | null>> | undefined,
  locale: Locale
): string {
  if (!values) return '';
  const own = values[locale];
  if (own) return own;
  const source = values[defaultLocale];
  if (!source || locale === defaultLocale) return '';
  return rememberedTranslation(source, locale);
}

/** Picks the value for a locale from a localized record (or the translation memory), falling back to Italian. */
export function pickLocalized(
  values: Partial<Record<Locale, string | null>> | undefined,
  locale: Locale
): string {
  if (!values) return '';
  return localizedOnly(values, locale) || values[defaultLocale] || '';
}

export function formatPrice(eur: number, locale: Locale): string {
  return new Intl.NumberFormat(localeMeta[locale].lang, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(eur);
}
