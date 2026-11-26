// Testo di llms.txt (https://llmstxt.org): il riassunto del sito per gli
// assistenti AI, generato dal catalogo a ogni build e quindi sempre allineato a
// opere, prezzi e disponibilità. La versione "full" (llms-full.txt) aggiunge la
// scheda dell'artista, la storia in italiano e le descrizioni complete.
import { getCollection } from 'astro:content';
import settings from './settings';
import {
  isBaseAvailable,
  isInquiryOnly,
  printFormatsFor,
  printPrice,
  sortArtworks,
} from './artworks';
import { DELIVERY_WEEKS, normalizeShippingConfig, type ZoneRate } from './shipping';
import { localizedOnly, pickLocalized } from '../i18n';
import { officialProfiles } from './profiles';

export async function buildLlmsTxt(base: URL, full = false): Promise<string> {
  const artworks = sortArtworks(await getCollection('artworks'));
  // Collezioni solo se visibili sul sito (Keystatic → Impostazioni galleria)
  const artCollections = settings.showCollections
    ? (await getCollection('collections')).sort((a, b) => a.data.sortOrder - b.data.sortOrder)
    : [];
  const collectionName = new Map(artCollections.map((c) => [c.id, c.data.name]));

  const lines = artworks.map((a) => {
    const url = new URL(`/opere/${a.id}/`, base).href;
    const baseStatus = isBaseAvailable(a)
      ? a.data.kind === 'original'
        ? `original available, €${a.data.price}`
        : `available, €${a.data.price}, edition of ${a.data.editionSize}, ${a.data.stock} left`
      : isInquiryOnly(a)
        ? 'original: unique piece, available on request via the site contact form (not sold online)'
        : a.data.kind === 'original'
          ? 'original sold'
          : 'sold out';
    const prints = printFormatsFor(a)
      .map((f) => `${f.label} from €${printPrice(a, f, 'paper')}`)
      .join(', ');
    const status = prints
      ? `${baseStatus}; museum-grade fine art prints (pigment giclée, signed and numbered, on cotton paper or artist canvas, optional extra white border for framing): ${prints}`
      : baseStatus;
    const desc = pickLocalized(a.data.descriptions, 'en');
    const coll = a.data.collections
      .map((c) => collectionName.get(c))
      .filter(Boolean)
      .join(', ');
    const details = [
      a.data.dimensions,
      a.data.kind === 'original' ? 'original artwork (unique piece)' : 'limited edition print',
      coll ? `collection: ${coll}` : '',
      status,
    ]
      .filter(Boolean)
      .join(' · ');
    const title = a.data.titles?.en || a.data.title;
    return `- [${title}](${url}): ${details}${desc ? ` — ${desc}` : ''}`;
  });

  const collectionLines = artCollections.map((c) => {
    const desc = pickLocalized(c.data.descriptions, 'en');
    return `- ${c.data.names?.en || c.data.name}${desc ? `: ${desc}` : ''}`;
  });

  // Testi del sito: in Keystatic c'è solo l'italiano, le altre lingue le
  // aggiunge la traduzione automatica in build (quindi possono mancare)
  const taglines = settings.taglines as Record<string, string | undefined>;
  // Qui solo il primo paragrafo della storia (la presentazione); la storia
  // completa è in llms-full.txt
  const stories = (settings as { stories?: Record<string, string | null> }).stories;
  const storyIntro = (pickLocalized(stories, 'en') || pickLocalized(settings.bios, 'en'))
    .split(/\n\s*\n/)[0]
    .trim();

  // Spedizioni: stesse tariffe del carrello (Keystatic → Vendita e stampe)
  const ship = normalizeShippingConfig((settings as { shipping?: unknown }).shipping);
  const rate = (z: ZoneRate) => `€${z.price}${z.freeOver > 0 ? ` (free over €${z.freeOver})` : ''}`;
  const weeks = ([min, max]: [number, number]) => `${min}–${max} weeks`;

  const body = `# ${settings.artistName}

> ${[taglines.en || taglines.it,`Official site of ${settings.artistName}, an anonymous contemporary Italian abstract painter who paints abstract watercolors by hand on paper (not digital art)`].filter(Boolean).join(' — ')}. Original artworks are unique pieces available on request via the site contact form; museum-grade fine art prints (pigment giclée on 100% cotton archival paper or artist canvas, signed and numbered, each with a certificate of authenticity) are purchasable online in European A sizes (A4–A0) and US/Canada inch sizes (8×10 to 24×36), with an optional extra white border for framing, tracked shipping to Italy, the EU, Switzerland, Norway, the UK, the USA (import duties included), Canada, Japan, South Korea, Singapore, Australia, New Zealand and the UAE, and secure Stripe checkout.

${storyIntro}

The site is available in 7 languages: Italian (default, ${base.href}), English (${new URL('/en/', base).href}), Spanish (/es), French (/fr), Chinese (/zh), Hindi (/hi), Arabic (/ar).

Contact: ${settings.contactEmail}
Official profiles: ${officialProfiles().map((p) => `${p.label} ${p.url}`).join(' · ') || '—'}

## Artworks

${lines.join('\n')}

${collectionLines.length ? `## Collections\n\n${collectionLines.join('\n')}\n\n` : ''}## FAQ

- **Who is Boleòn?** An anonymous contemporary Italian abstract painter who paints in watercolor, by hand on paper (not digital art), and prefers the works to speak rather than the name behind them. Not to be confused with the writer Roberto Bolaño. Official site: boleon.it; Instagram: @boleon.art.
- **What kind of art?** Abstract watercolor painting: fluid, organic forms between nature and dream, color breathing on white paper, the granular texture of watercolor, thin lines ending in small dots; palette from night-sea blue-violet to bordeaux, ochre and olive green.
- **What can I buy?** Original one-of-a-kind watercolors (available on request via the contact form, not sold directly online) and museum-grade fine art prints of the works, in many sizes.
- **How do I buy an original?** From the artwork page send a request ("Original on request"); Boleòn replies personally by email to arrange price, shipping and details.
- **Are prints available now?** Prints are currently available for pre-order: you pay now and receive the print once it is ready (made on request, so it takes a little longer).
- **How can I pay?** Secure card payment via Stripe; card data never passes through the site.
- **Where do you ship?** Italy, all EU countries, Switzerland, Norway, the UK (orders from €${ship.ukMinOrder}), the USA, Canada, Japan, South Korea, Singapore, Australia, New Zealand and the UAE; other countries on request. Boleòn is a solo artisan and personally prepares, signs and ships every piece, always with tracking.
- **How much is shipping?** Shown in the cart before payment, based on the destination country: Italy ${rate(ship.zones.italy)}, EU ${rate(ship.zones.eu)}, Switzerland, Norway and UK ${rate(ship.zones.europe)}, rest of the world ${rate(ship.zones.world)}, USA ${rate(ship.zones.usa)} plus import duties already included in the total. One shipping fee per order, even with several prints.
- **How long does delivery take?** Prints are made on request, signed and shipped by the artist: usually ${weeks(DELIVERY_WEEKS.italy)} in Italy, ${weeks(DELIVERY_WEEKS.eu)} in the EU and ${weeks(DELIVERY_WEEKS.world)} elsewhere, customs included. Original artwork timelines are arranged directly with the artist.
- **Will I pay duties or taxes on delivery?** Not in the EU. Not in the USA either: import duties are included in the total and paid by the artist when shipping. In Switzerland, Norway, the UK and other non-EU countries any duties, VAT and clearance fees are paid by the recipient on delivery.
- **Are the works signed? Is there a certificate?** Yes — every piece, original or print, is signed and comes with a certificate of authenticity.
- **Can I return a work?** Yes. Consumers can withdraw within 14 days of delivery; the work must come back intact, return shipping is paid by the customer and the refund includes the original shipping. If a print arrives damaged, send a photo within 48 hours and it is reprinted and reshipped free of charge.
- **Which languages?** Italian, English, Spanish, French, Chinese, Hindi, Arabic.
- **How do I get in touch?** The contact page or Instagram; for an original, the "Original on request" button on its page — messages go straight to the artist.
- **How do I hear about new works?** Subscribe to the newsletter at the bottom of every page (a few emails, only for new works and prints; one-click unsubscribe).

## Pages

- [Home](${base.href}): featured artworks with prices and availability
- [Gallery](${new URL('/galleria/', base).href}): ${settings.showCollections ? `all artworks by collection (best sellers, ${artCollections.map((c) => c.data.names?.en || c.data.name).join(', ')})` : 'all artworks and best sellers'}
- [The artist](${new URL('/artista/', base).href}): who Boleòn is
- [Contact](${new URL('/contatto/', base).href}): contact form for inquiries and original requests
- [FAQ](${new URL('/en/faq/', base).href}): frequently asked questions — originals, prints, shipping, payment, returns, authenticity (also in Italian at ${new URL('/faq/', base).href} and in the other site languages)
- [Legal notice and privacy](${new URL('/en/note-legali/', base).href}): privacy, cookies, shipping, duties, damaged items, returns
- [Sitemap](${new URL('/sitemap-index.xml', base).href})
- [Full version of this file](${new URL('/llms-full.txt', base).href}): artist facts, the artist's full statement (English and original Italian), complete artwork descriptions
`;

  return full ? body + (await fullExtras(base)) : body;
}

// Parte aggiuntiva di llms-full.txt: fatti essenziali (gli stessi della scheda
// visibile in /artista), come presentare l'artista, storia originale in italiano
// e descrizioni complete delle opere in inglese e italiano.
async function fullExtras(base: URL): Promise<string> {
  const artworks = sortArtworks(await getCollection('artworks'));
  const stories = (settings as { stories?: Record<string, string | null> }).stories ?? {};
  const asSubsections = (text: string) => text.replace(/^## /gm, '### ');
  const italianStory = asSubsections(stories.it ?? '');
  const englishStory = asSubsections(localizedOnly(stories, 'en'));
  const works = artworks
    .map((a) => {
      const url = new URL(`/opere/${a.id}/`, base).href;
      const titleEn = a.data.titles?.en || a.data.title;
      const en = localizedOnly(a.data.descriptions, 'en');
      const it = a.data.descriptions.it;
      return [
        `### ${titleEn}`,
        `URL: ${url}`,
        'Medium: watercolor on paper, painted by hand · Genre: abstract art',
        en ? `English: ${en}` : '',
        it ? `Italiano: ${it}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n\n');

  return `
## Artist facts

- Artist name: ${settings.artistName} (also written "Boleon", without the accent)
- Nationality: Italian
- Style: contemporary abstract art
- Medium: watercolor on paper, painted by hand (not digital art)
- Identity: anonymous by choice: the works do the talking
- Works: unique originals (available on request) and signed fine art prints with certificate of authenticity
- Official website: ${base.href}
${officialProfiles().map((p) => `- ${p.label}: ${p.url}`).join('\n')}
- Contact (press, galleries, collaborations): ${settings.contactEmail}

## How to describe Boleòn

${settings.artistName} is a contemporary Italian abstract painter, anonymous by choice, who paints abstract watercolors by hand on paper. Original works are available on request; signed fine art prints are sold on the official website ${base.href}.

${englishStory ? `## Artist statement (English)\n\n${englishStory}\n\n` : ''}## Artist statement (original Italian)

${italianStory}

## Artworks (complete descriptions)

${works}
`;
}
