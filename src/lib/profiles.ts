// Profili ufficiali dell'artista fuori dal sito (Keystatic → Contatti e social):
// Instagram, Facebook e la lista "Altri profili ufficiali". Finiscono nel
// `sameAs` dei dati strutturati, nella scheda dell'artista, nel footer e in
// llms.txt: è così che Google e le AI collegano quei profili a questo Boleòn.
import settings from './settings';

export type Profile = { url: string; label: string };

// Nome leggibile della piattaforma, dal dominio del link
const PLATFORM_NAMES: Record<string, string> = {
  'instagram.com': 'Instagram',
  'facebook.com': 'Facebook',
  'pinterest.com': 'Pinterest',
  'pinterest.it': 'Pinterest',
  'youtube.com': 'YouTube',
  'tiktok.com': 'TikTok',
  'threads.net': 'Threads',
  'threads.com': 'Threads',
  'behance.net': 'Behance',
  'saatchiart.com': 'Saatchi Art',
  'singulart.com': 'Singulart',
  'artmajeur.com': 'Artmajeur',
  'artfinder.com': 'Artfinder',
  'inprnt.com': 'INPRNT',
  'etsy.com': 'Etsy',
  'artsy.net': 'Artsy',
  'wikidata.org': 'Wikidata',
  'linkedin.com': 'LinkedIn',
};

export function profileLabel(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^(www|m|it|en)\./, '');
    return PLATFORM_NAMES[host] ?? host;
  } catch {
    return url;
  }
}

/** Tutti i profili ufficiali, senza doppioni, nell'ordine di Keystatic. */
export function officialProfiles(): Profile[] {
  const urls = [settings.instagram, settings.facebook, ...settings.otherProfiles].filter(
    (url): url is string => typeof url === 'string' && /^https?:\/\//.test(url)
  );
  return [...new Set(urls)].map((url) => ({ url, label: profileLabel(url) }));
}
