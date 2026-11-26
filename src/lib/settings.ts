// Le impostazioni del sito sono divise in 5 file/sezioni Keystatic
// (Nome e testi, Copertina, Contatti, Vendita stampe, Galleria) ma il resto
// del codice continua a vederle come un unico oggetto `settings`.
import identity from '../content/site-identity.json';
import cover from '../content/site-cover.json';
import contacts from '../content/site-contacts.json';
import shop from '../content/site-shop.json';
import gallery from '../content/site-gallery.json';

const settings = {
  ...identity,
  ...cover,
  ...contacts,
  ...shop,
  ...gallery,
  // Il nome può essere lasciato vuoto in Keystatic: c'è un solo artista.
  artistName: identity.artistName || 'Boleòn',
  // Altri profili ufficiali (Pinterest, YouTube, Saatchi Art…): vedi lib/profiles.ts
  otherProfiles: ((contacts as { otherProfiles?: (string | null)[] }).otherProfiles ?? []).filter(
    (url): url is string => Boolean(url)
  ),
};

export default settings;
