import { config, fields, collection, singleton } from '@keystatic/core';
import shopSettings from './src/content/site-shop.json';

// I formati standard delle stampe (definiti in Impostazioni → Vendita e stampe)
// diventano caselle da spuntare sulla scheda di ogni opera.
const printFormatOptions = (shopSettings.printFormats ?? []).map((f) => ({
  label: f.label,
  value: f.id,
}));
const allPrintFormatIds = printFormatOptions.map((o) => o.value);

// Testo che scrivi SOLO in italiano: le altre 6 lingue vengono generate in
// automatico quando il sito viene pubblicato (vedi scripts/translate.mjs).
const localizedText = (label: string, multiline = false) =>
  fields.object(
    {
      it: fields.text({ label, multiline }),
    },
    {
      label,
      description:
        'Scrivi solo in italiano: le altre lingue vengono tradotte da sole alla pubblicazione.',
    }
  );

// Tariffa di spedizione di una zona (logica in src/lib/shipping.ts)
const zoneRate = (label: string) =>
  fields.object(
    {
      price: fields.number({ label: 'Spedizione (€)', validation: { min: 0 } }),
      freeOver: fields.number({
        label: 'Gratis sopra (€)',
        description: 'Totale delle opere oltre il quale la spedizione è gratuita. 0 = mai gratuita.',
        validation: { min: 0 },
      }),
    },
    { label }
  );

export default config({
  storage: import.meta.env.DEV
    ? { kind: 'local' }
    : { kind: 'github', repo: 'pablopicciau/boleon' },
  ui: {
    brand: { name: 'Boleon' },
    navigation: {
      Galleria: ['artworks', 'collections', 'gallery'],
      Sito: ['identity', 'cover', 'contacts', 'shop'],
    },
  },
  collections: {
    artworks: collection({
      label: 'Opere',
      slugField: 'title',
      path: 'src/content/artworks/*',
      format: { data: 'json' },
      columns: ['kind'],
      schema: {
        title: fields.slug({ name: { label: 'Titolo' } }),
        images: fields.array(
          fields.image({
            label: 'Immagine',
            directory: 'src/assets/artworks',
            publicPath: '../../assets/artworks/',
            validation: { isRequired: true },
          }),
          {
            label: 'Immagini',
            description: 'La prima immagine è la copertina. Clicca su un’immagine per vederla e sostituirla.',
            itemLabel: () => 'Immagine',
            validation: { length: { min: 1 } },
          }
        ),
        dimensions: fields.text({
          label: 'Dimensioni',
          description: 'Es. "70 × 100 cm"',
        }),
        kind: fields.select({
          label: 'Tipo',
          options: [
            { label: 'Opera originale (pezzo unico)', value: 'original' },
            { label: 'Stampa / edizione limitata', value: 'print' },
          ],
          defaultValue: 'original',
        }),
        originalInquiryOnly: fields.checkbox({
          label: 'Originale solo su richiesta',
          description:
            'Consigliato per gli originali: il pezzo unico non si compra online, ma il visitatore può inviarti un’email dal sito per informazioni. Le stampe qui sotto restano acquistabili.',
          defaultValue: true,
        }),
        price: fields.number({
          label: 'Prezzo originale (EUR)',
          description:
            'Solo se l’originale è acquistabile online (cioè "solo su richiesta" è disattivato). Altrimenti lascia vuoto.',
          validation: { min: 0 },
        }),
        sold: fields.checkbox({
          label: 'Originale venduto',
          description:
            'Spunta quando il pezzo unico è stato venduto: le stampe restano in vendita.',
        }),
        editionSize: fields.integer({
          label: 'Tiratura',
          description: 'Solo per le stampe: numero totale di copie dell’edizione.',
        }),
        stock: fields.integer({
          label: 'Copie disponibili',
          description: 'Solo per le stampe: aggiorna dopo ogni vendita.',
        }),
        showAvailability: fields.checkbox({
          label: 'Mostra la disponibilità ai visitatori',
          description:
            'Se attivo, il sito mostra quante copie restano del pezzo base, es. "7 di 30 disponibili". Se disattivo, questi numeri restano privati.',
        }),
        printsEnabled: fields.checkbox({
          label: 'Stampe in vendita',
          description:
            'Se attivo, l’opera è ordinabile come stampa fine art nei formati scelti qui sotto, ai prezzi standard di "Vendita e stampe".',
          defaultValue: true,
        }),
        printFormats: fields.multiselect({
          label: 'Formati di stampa offerti',
          description:
            'I prezzi di ogni formato si impostano una volta sola in Sito → Vendita e stampe, uguali per tutte le opere.',
          options: printFormatOptions,
          defaultValue: allPrintFormatIds,
        }),
        printPricePercent: fields.number({
          label: 'Aumento prezzo stampe (%)',
          description:
            'Percentuale in più rispetto ai prezzi standard, solo per questa opera. 0 = prezzi standard, 20 = +20%.',
          defaultValue: 0,
          validation: { min: 0, max: 500 },
        }),
        featured: fields.checkbox({
          label: 'In evidenza',
          description: 'Mostra l’opera nella sezione in evidenza della home.',
        }),
        bestseller: fields.checkbox({
          label: 'Tra i più venduti',
          description:
            'Mostra l’opera nella sottosezione "I più venduti", quella che si apre per prima nella galleria.',
        }),
        collections: fields.array(
          fields.relationship({
            label: 'Collezione',
            collection: 'collections',
            validation: { isRequired: true },
          }),
          {
            label: 'Collezioni',
            description:
              'Le collezioni a cui appartiene l’opera (es. "Bianco e nero"). Un’opera può stare in più collezioni.',
            itemLabel: (props) => props.value ?? 'Collezione',
          }
        ),
        collectionNumber: fields.integer({
          label: 'Numero nella collezione',
          description:
            'Il numero mostrato come "N° …" sotto il titolo. Se lasci vuoto viene calcolato in automatico dall’ordinamento.',
        }),
        sortOrder: fields.integer({
          label: 'Ordinamento',
          description: 'Numero più basso = mostrata prima.',
          defaultValue: 0,
        }),
        descriptions: localizedText('Descrizione', true),
      },
    }),
    collections: collection({
      label: 'Collezioni',
      slugField: 'name',
      path: 'src/content/collections/*',
      format: { data: 'json' },
      columns: ['sortOrder'],
      schema: {
        name: fields.slug({
          name: {
            label: 'Nome',
            description: 'Il nome della collezione, es. "Bianco e nero".',
          },
        }),
        descriptions: localizedText('Storia della collezione', true),
        sortOrder: fields.integer({
          label: 'Ordinamento',
          description: 'Numero più basso = mostrata prima tra le linguette della galleria.',
          defaultValue: 0,
        }),
      },
    }),
  },
  singletons: {
    gallery: singleton({
      label: 'Impostazioni galleria',
      path: 'src/content/site-gallery',
      format: { data: 'json' },
      schema: {
        showCollections: fields.checkbox({
          label: 'Mostra le collezioni sul sito',
          description:
            'Se spento, le collezioni restano salvate qui ma il sito non le nomina da nessuna parte: niente linguette in galleria, niente "N° … · C. …" sotto i titoli. Riaccendilo quando vuoi tornare a usarle.',
        }),
      },
    }),
    identity: singleton({
      label: 'Nome e testi',
      path: 'src/content/site-identity',
      format: { data: 'json' },
      schema: {
        artistName: fields.text({
          label: 'Nome artista',
          description: 'Facoltativo: se lo lasci vuoto viene usato "Boleòn".',
        }),
        taglines: localizedText('Tagline'),
        bios: localizedText('Breve bio', true),
        stories: localizedText(
          'Storia dell’artista (pagina "L’artista") — per un titolo di capitolo scrivi la riga come "## L’inizio"',
          true
        ),
      },
    }),
    cover: singleton({
      label: 'Sfondi della copertina',
      path: 'src/content/site-cover',
      format: { data: 'json' },
      schema: {
        useArtworkImages: fields.checkbox({
          label: 'Usa le foto delle opere dello store',
          description:
            'Se attivo, gli sfondi della copertina sono le immagini delle opere in vendita, alternate a caso. Se spento, vengono usate le immagini caricate qui sotto.',
        }),
        heroImages: fields.array(
          fields.image({
            label: 'Immagine',
            directory: 'src/assets/hero',
            publicPath: '../../assets/hero/',
            validation: { isRequired: true },
          }),
          {
            label: 'Sfondi della copertina',
            description:
              'Le immagini della schermata iniziale: una a caso all’apertura, poi si alternano ogni 10 secondi.',
            itemLabel: () => 'Immagine di sfondo',
          }
        ),
      },
    }),
    contacts: singleton({
      label: 'Contatti e social',
      path: 'src/content/site-contacts',
      format: { data: 'json' },
      schema: {
        contactEmail: fields.text({ label: 'Email di contatto' }),
        instagram: fields.url({ label: 'Instagram (URL)' }),
        facebook: fields.url({ label: 'Facebook (URL)' }),
        otherProfiles: fields.array(fields.url({ label: 'Link del profilo' }), {
          label: 'Altri profili ufficiali',
          description:
            'Pinterest, YouTube, Behance, Saatchi Art, Artmajeur… Incolla il link completo di ogni profilo dove compare Boleòn: il sito li collega all’artista per Google e le AI (dati strutturati, scheda dell’artista, footer).',
          itemLabel: (props) => props.value || 'Nuovo profilo',
        }),
      },
    }),
    shop: singleton({
      label: 'Vendita e stampe',
      path: 'src/content/site-shop',
      format: { data: 'json' },
      schema: {
        preorder: fields.checkbox({
          label: 'Stampe in preordine',
          description:
            'Se attivo, le stampe non sono ancora disponibili: sul sito compare un avviso e il tasto diventa "Preordina". Disattiva quando sei pronto a stampare e spedire subito.',
          defaultValue: true,
        }),
        printMaterials: localizedText('Materiali di stampa (mostrato sotto i formati)', true),
        printFormats: fields.array(
          fields.object({
            id: fields.text({
              label: 'Codice',
              description: 'Identificativo breve, senza spazi (es. "a4", "16x20"). Non cambiarlo dopo la creazione.',
              validation: { isRequired: true },
            }),
            group: fields.select({
              label: 'Gruppo',
              description: 'In quale gruppo del menu a tendina compare il formato.',
              options: [
                { label: 'Serie A (internazionale)', value: 'a' },
                { label: 'Standard europei (cornici)', value: 'eu' },
                { label: 'Pollici (USA/Canada)', value: 'in' },
              ],
              defaultValue: 'eu',
            }),
            label: fields.text({
              label: 'Nome mostrato',
              description: 'Es. "A4 · 21 × 29,7 cm"',
              validation: { isRequired: true },
            }),
            width: fields.number({
              label: 'Larghezza (cm)',
              validation: { isRequired: true, min: 1 },
            }),
            height: fields.number({
              label: 'Altezza (cm)',
              validation: { isRequired: true, min: 1 },
            }),
            price: fields.number({
              label: 'Prezzo su carta (EUR)',
              description: 'Prezzo standard, uguale per tutte le opere (ogni opera può aggiungere una % dalla sua scheda).',
              validation: { isRequired: true, min: 1 },
            }),
          }),
          {
            label: 'Formati e prezzi standard delle stampe',
            description:
              'Valgono per tutte le opere. Dopo aver aggiunto un formato nuovo, spuntalo nelle schede delle opere che lo offrono.',
            itemLabel: (props) =>
              `${props.fields.label.value || props.fields.id.value || 'Formato'} — ${props.fields.price.value ?? '?'} €`,
          }
        ),
        canvasSurchargePercent: fields.number({
          label: 'Sovrapprezzo tela (%)',
          description:
            'Quanto costa in più la stampa su tela artistica rispetto alla carta (es. 60 = +60%).',
          defaultValue: 60,
          validation: { min: 0, max: 500 },
        }),
        shipping: fields.object(
          {
            italy: zoneRate('Italia'),
            eu: zoneRate('Unione Europea (27 Paesi)'),
            europe: zoneRate('Europa extra UE (Svizzera, Norvegia, Regno Unito)'),
            world: zoneRate(
              'Resto del mondo (Canada, Giappone, Corea del Sud, Singapore, Australia, Nuova Zelanda, Emirati)'
            ),
            usa: zoneRate('Stati Uniti'),
            usDutiesPercent: fields.number({
              label: 'Dazi USA stimati (%)',
              description:
                'Percentuale del valore delle opere aggiunta al totale dei clienti USA: i dazi li paghi tu alla spedizione con il Servizio Gestione Dazi di Poste, così il cliente non paga nulla alla consegna. Verificala con la loro calcolatrice prima della prima spedizione.',
              defaultValue: 10,
              validation: { min: 0, max: 100 },
            }),
            ukMinOrder: fields.number({
              label: 'Ordine minimo Regno Unito (€)',
              description:
                'Sotto questa cifra il carrello non accetta ordini dal Regno Unito (sopra 135 £ l’IVA inglese la paga il cliente alla consegna, sotto dovresti registrarti all’IVA inglese). Aggiornala se cambia molto il cambio sterlina/euro.',
              defaultValue: 160,
              validation: { min: 0 },
            }),
          },
          {
            label: 'Spedizioni',
            description:
              'Costo per ordine e soglia di spedizione gratuita per ogni zona. Una sola spedizione per ordine, anche con più stampe. Gli originali restano su richiesta (preventivo via email).',
          }
        ),
      },
    }),
  },
});
