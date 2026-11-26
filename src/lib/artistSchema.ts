// La "carta d'identità" dell'artista per Google e per le AI (dati strutturati
// schema.org). È la stessa su home, pagina artista e opere (stesso @id), così i
// motori capiscono che si tratta di un'unica persona: un pittore astratto
// italiano che dipinge ad acquerello. Senza questi dati le AI tiravano a indovinare
// ("arte digitale", confusione con Bolaño…).
import settings from './settings';
import { officialProfiles } from './profiles';
import { useTranslations, type Locale } from '../i18n';

export function artistId(site: URL): string {
  return new URL('/#artist', site).href;
}

/** Variante del nome senza accento ("Boleon"), per chi la cerca così. */
export function artistAltName(): string | undefined {
  const plain = settings.artistName.normalize('NFD').replace(/[̀-ͯ]/g, '');
  return plain && plain !== settings.artistName ? plain : undefined;
}

export function artistSummary(locale: Locale): string {
  return useTranslations(locale)('seo.artistSummary', { name: settings.artistName });
}

export function artistPerson(locale: Locale, site: URL, image?: string) {
  const t = useTranslations(locale);
  const alternateName = artistAltName();
  const sameAs = officialProfiles().map((p) => p.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': artistId(site),
    name: settings.artistName,
    ...(alternateName ? { alternateName } : {}),
    url: site.href,
    description: artistSummary(locale),
    jobTitle: t('seo.jobTitle'),
    hasOccupation: { '@type': 'Occupation', name: 'Abstract painter' },
    knowsAbout: [
      'Abstract art',
      'Arte astratta',
      'Contemporary art',
      'Watercolor painting',
      'Acquerello',
      'Fine art prints',
    ],
    nationality: { '@type': 'Country', name: 'Italy' },
    ...(image ? { image } : {}),
    ...(settings.contactEmail ? { email: `mailto:${settings.contactEmail}` } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Riferimento breve all'artista, da usare come autore delle opere. */
export function artistRef(site: URL) {
  return { '@type': 'Person', '@id': artistId(site), name: settings.artistName, url: site.href };
}

/**
 * Pagina profilo (schema.org ProfilePage) per /artista: è il formato che Google
 * usa per riconoscere le pagine "chi è" di un creatore.
 */
export function artistProfilePage(locale: Locale, site: URL, pageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: pageUrl,
    inLanguage: locale,
    mainEntity: (({ '@context': _ctx, ...person }) => person)(artistPerson(locale, site)),
  };
}
