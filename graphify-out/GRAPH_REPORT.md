# Graph Report - boleon  (2026-12-02)

## Corpus Check
- 97 files · ~81,092 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 3, .example 1, .xml 1)

## Summary
- 597 nodes · 1280 edges · 22 communities (20 shown, 2 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 208 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9c8f6fe4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Pagina opera, stampe e /gestione
- Lingue e dizionari (i18n)
- Impostazioni Keystatic e pagina artista
- Traduzione automatica e memoria di traduzione
- Carrello, spedizioni e Stripe
- Note legali e privacy
- Home, icone e immagini di condivisione
- Keystatic CMS e impostazioni
- Marketing, SEO e visibilità AI
- Galleria e collezioni
- Piano spedizioni e concorrenti
- Pagine localizzate [lang]
- Quadri reali, copertina e hero
- Carrello, contatti e statistiche
- Configurazione TypeScript
- API: contatti, newsletter, ordini
- Dipendenze e stack tecnico
- Layout Base, lingua automatica e menu
- Report mensili (docs/report)
- Pagine esito ordine (grazie/annullato)
- Pagine FAQ, note legali e 404

## God Nodes (most connected - your core abstractions)
1. `Locale` - 27 edges
2. `Struttura del progetto` - 24 edges
3. `useTranslations()` - 19 edges
4. `7 lingue (it default, en, es, fr, zh, hi, ar RTL)` - 16 edges
5. `Keystatic CMS` - 16 edges
6. `Piano Marketing & Visibilita` - 15 edges
7. `buildLlmsTxt()` - 14 edges
8. `astro` - 14 edges
9. `Spedizioni: logica unica in shipping.ts` - 13 edges
10. `SEO/AI (sitemap, robots.txt, llms.txt, JSON-LD, hreflang)` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Tempi da comunicare (2-6 settimane)` --references--> `DELIVERY_WEEKS`  [INFERRED]
  docs/piano-spedizioni.md → src/lib/shipping.ts
- `Galleria con collezioni (linguette)` --references--> `artCollections`  [INFERRED]
  CLAUDE.md → src/content.config.ts
- `Originali: preventivo via email` --semantically_similar_to--> `Originale su richiesta (originalInquiryOnly)`  [INFERRED] [semantically similar]
  docs/piano-spedizioni.md → CLAUDE.md
- `Sistema stampe (formati e prezzi standard)` --references--> `PrintFormat`  [INFERRED]
  CLAUDE.md → src/lib/artworks.ts
- `Modale richiesta originale/informazioni` --references--> `InquiryPayload`  [INFERRED]
  CLAUDE.md → src/pages/api/inquiry.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Icone del sito generate da favicon.svg** — public_favicon_image, public_apple_touch_icon_image, public_icon_192_image, public_icon_512_image, scripts_generate_favicons [EXTRACTED 1.00]
- **Richiesta originale/informazioni via /api/inquiry** — claude_original_inquiry_only, claude_inquiry_modal, claude_contact_page, claude_resend, claude_contacts_info [EXTRACTED 1.00]
- **Zone tariffarie di spedizione** — docs_piano_spedizioni_zone_italia, docs_piano_spedizioni_zona_ue, docs_piano_spedizioni_zona_europa_extra_ue, docs_piano_spedizioni_zona_mondo, docs_piano_spedizioni_zona_usa, docs_piano_spedizioni_on_request_countries [EXTRACTED 1.00]
- **Visibilita su motori e AI** — docs_piano_marketing_bing_webmaster_tools, docs_piano_marketing_google_search_console, docs_piano_marketing_geo, docs_piano_marketing_entity_building, claude_llms_txt, claude_seo_ai [INFERRED 0.85]
- **Shared abstract organic watercolor style** — src_assets_artworks_sea_drop_cover_image, src_assets_artworks_night_sea_shooting_star_cover_image, src_assets_artworks_shy_carnivorous_plant_images_0_image [INFERRED 0.85]
- **Paintings sharing the stalk-ending-in-dot motif** — src_assets_quadri_opera_02_image, src_assets_quadri_opera_03_image, src_assets_quadri_opera_05_image [INFERRED 0.85]
- **Pipeline multilingua (dizionari UI, DeepL in build, campi localized, redirect lingua)** — claude_i18n_seven_languages, claude_deepl_build_translation, claude_localized_titles, claude_collection_stories, claude_ui_strings_convention, claude_auto_language [INFERRED 0.85]
- **Flusso ordine stampa: carrello, prezzi server-side, spedizione, Stripe, webhook ed email** — claude_local_storage_cart, claude_catalog_entries_source_of_truth, claude_shipping, claude_stripe_checkout, claude_stripe_webhook, claude_resend, claude_manual_sales [INFERRED 0.85]

## Communities (22 total, 2 thin omitted)

### Community 0 - "Pagina opera, stampe e /gestione"
Cohesion: 0.05
Nodes (68): Tipi di opera: originale o stampa/edizione, Pagina opera (carosello, Potrebbero piacerti anche), Campo collectionNumber (N°), Pannello privato /gestione, PhotoSwipe 5 (zoom alta definizione), Id carrello stampe (slug::formatId::support), 17 formati in 3 gruppi (serie A, standard EU, pollici USA-CA), Sistema stampe (formati e prezzi standard) (+60 more)

### Community 1 - "Lingue e dizionari (i18n)"
Cohesion: 0.16
Nodes (17): 7 lingue (it default, en, es, fr, zh, hi, ar RTL), Titoli traducibili (titles), Lingue (7, arabo RTL, DeepL in build), ar, en, es, fr, hi (+9 more)

### Community 2 - "Impostazioni Keystatic e pagina artista"
Cohesion: 0.09
Nodes (22): Pagina L'artista /artista, Block, blocks, description, facts, profiles, Props, schema (+14 more)

### Community 3 - "Traduzione automatica e memoria di traduzione"
Cohesion: 0.11
Nodes (27): graphify skill (/graphify), Dominio boleon.it (IONOS, DNS su Cloudflare), Progetto Boleon (sito galleria/shop), Commenti con verifica email su Cloudflare D1 (pianificati), Traduzione DeepL in build, Knowledge graph graphify (graphify-out), Cloudflare Turnstile (anti-spam), Boleòn — sito galleria / shop (+19 more)

### Community 4 - "Carrello, spedizioni e Stripe"
Cohesion: 0.06
Nodes (50): Carrello con selezione Paese e preventivo spedizione, Spedizioni: logica unica in shipping.ts, Tariffe di spedizione in Keystatic (campo shipping), Zone di spedizione (italy, eu, europe, world, usa), Stripe Checkout, Minimo d'ordine UK (ukMinOrder 160 €), Dazi USA prepagati (usDutiesPercent), Implementazione sul sito (carrello, checkout, Keystatic, email) (+42 more)

### Community 5 - "Note legali e privacy"
Cohesion: 0.18
Nodes (11): escapeHtml(), Props, render(), updated, Locale, legal, LEGAL_UPDATED, LegalBlock (+3 more)

### Community 6 - "Home, icone e immagini di condivisione"
Cohesion: 0.09
Nodes (18): Home essenziale, Palette dai dipinti (bordeaux, ocra, oliva, foglia, sole), docs/piano-spedizioni.md, Icone del sito (favicon B su bordeaux), Apple touch icon 180px (B di Boleòn, quadrato pieno), Favicon Boleòn: B in Beth Ellen color carta su bordeaux #8f2b45 con puntino ocra #dfb43c, Icona Android 192px (B di Boleòn), Icona Android 512px / maskable (B di Boleòn) (+10 more)

### Community 7 - "Keystatic CMS e impostazioni"
Cohesion: 0.13
Nodes (16): Keystatic CMS, GitHub App boleon-cms, Impostazioni in 4 singleton (identity, cover, contacts, shop), Gestione vendite manuale, site-shop.json (Vendita e stampe), Descrizioni opere uniche, allPrintFormatIds, printFormatOptions (+8 more)

### Community 8 - "Marketing, SEO e visibilità AI"
Cohesion: 0.09
Nodes (23): Storie collezioni (descriptions), llms.txt arricchito, Newsletter con Resend Audiences (pianificata), docs/piano-marketing.md, SEO/AI (sitemap, robots.txt, llms.txt, JSON-LD, hreflang), Backlink buoni, Portfolio Behance (backlink), Bing Webmaster Tools (+15 more)

### Community 9 - "Galleria e collezioni"
Cohesion: 0.09
Nodes (27): Flag bestseller (I più venduti), Catalogo attuale (3 opere reali), Collezione Fiori, Galleria con collezioni (linguette), Collezione Ispirazioni (ancora senza opere), Night Sea Shooting Star (Shades n.2), Sea Drop (Shades n.1), Collezione Shades (+19 more)

### Community 10 - "Piano spedizioni e concorrenti"
Cohesion: 0.09
Nodes (22): Supporto carta o tela (canvasSurchargePercent), Analisi concorrenti (Desenio, Juniqe, INPRNT, Saatchi Art), Tempi da comunicare (2-6 settimane), Gelato (stampa e spedizione delegata), Paesi su richiesta (BR, MX, IN, CN, SA), Originali: preventivo via email, Imballaggio standard (busta rigida, tubo, certificato, foto), Packlink / Spedire.com (aggregatori) (+14 more)

### Community 11 - "Pagine localizzate [lang]"
Cohesion: 0.12
Nodes (6): secondaryLocales, lang, lang, lang, lang, lang

### Community 12 - "Quadri reali, copertina e hero"
Cohesion: 0.24
Nodes (15): Organic biomorphic abstraction on white watercolor paper, Painting palette: bordeaux/magenta, ochre-yellow, olive and leaf green, Motif: thin stalks/lines ending in dots or eye-pods, Sfondi copertina dalle opere (useArtworkImages), Sfondi hero a rotazione, Hero spotlight (maschera radiale che segue il cursore), Quadri reali da catalogare (opera-01..05), opera-01.jpg — close-up of thick impasto shell/hood form in mauve, ochre-yellow and orange with green wavy drips (+7 more)

### Community 13 - "Carrello, contatti e statistiche"
Cohesion: 0.13
Nodes (22): Pagina contatti /contatto, Carrello in localStorage, Statistiche Umami (senza cookie), Bordo bianco extra (border), form, Props, t, lang (+14 more)

### Community 14 - "Configurazione TypeScript"
Cohesion: 0.25
Nodes (7): astro/tsconfigs/strict, compilerOptions, jsx, jsxImportSource, exclude, extends, include

### Community 15 - "API: contatti, newsletter, ordini"
Cohesion: 0.10
Nodes (33): Contatti (boleon.art@gmail.com, Instagram boleon.art), Modale richiesta originale/informazioni, Originale su richiesta (originalInquiryOnly), Resend (email), Webhook Stripe (checkout.session.completed), resend@^6.12.4, Configurazione Resend, Variabili runtime (Secret: Stripe, Resend, Keystatic, Turnstile) (+25 more)

### Community 16 - "Dipendenze e stack tecnico"
Cohesion: 0.06
Nodes (48): Astro 5 + adapter Cloudflare, Cloudflare Workers (hosting con custom domain), GitHub Pages (disattivato), Sviluppo locale e prova con wrangler dev, Estetica carta (texture carta.webp, paper-btn, paper-panel), Tailwind CSS 4, Tipografia Beth Ellen (Cormorant di riserva), Workers Builds (production branch main) (+40 more)

### Community 17 - "Layout Base, lingua automatica e menu"
Cohesion: 0.16
Nodes (14): Lingua automatica (redirect al primo accesso), Menu mobile hamburger, Props, t, localeMeta, switchLocalePath(), alternates, menu (+6 more)

### Community 21 - "Pagine esito ordine (grazie/annullato)"
Cohesion: 0.13
Nodes (8): backHref, backLabel, message, Props, t, title, lang, lang

### Community 23 - "Pagine FAQ, note legali e 404"
Cohesion: 0.25
Nodes (6): FAQ e pagina legale (dazi, danni, resi), defaultLocale, prerender, t, prerender, prerender

## Knowledge Gaps
- **15 isolated node(s):** `astro/tsconfigs/strict`, `Shy Carnivorous Plant - interior mockup: the painting in a large green frame on a wall in a sunlit modern living room with green velvet sofa and marble table`, `Gelato (stampa e spedizione delegata)`, `Checklist prima della prima spedizione USA`, `Regola 135 GBP (IVA UK)` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 190 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Struttura del progetto` connect `Home, icone e immagini di condivisione` to `Pagina opera, stampe e /gestione`, `Lingue e dizionari (i18n)`, `Impostazioni Keystatic e pagina artista`, `Traduzione automatica e memoria di traduzione`, `Carrello, spedizioni e Stripe`, `Marketing, SEO e visibilità AI`, `Galleria e collezioni`, `Carrello, contatti e statistiche`, `API: contatti, newsletter, ordini`, `Layout Base, lingua automatica e menu`, `Pagine FAQ, note legali e 404`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `Struttura del progetto` (e.g. with `Knowledge graph graphify (graphify-out)` and `docs/piano-marketing.md`) actually correct?**
  _`Struttura del progetto` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict`, `Shy Carnivorous Plant - interior mockup: the painting in a large green frame on a wall in a sunlit modern living room with green velvet sofa and marble table`, `Gelato (stampa e spedizione delegata)` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Pagina opera, stampe e /gestione` be split into smaller, more focused modules?**
  _Cohesion score 0.051131354687040845 - nodes in this community are weakly interconnected._
- **Why does `SEO/AI (sitemap, robots.txt, llms.txt, JSON-LD, hreflang)` connect `Marketing, SEO e visibilità AI` to `Dipendenze e stack tecnico`, `Layout Base, lingua automatica e menu`, `Traduzione automatica e memoria di traduzione`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `7 lingue (it default, en, es, fr, zh, hi, ar RTL)` (e.g. with `Lingua automatica (redirect al primo accesso)` and `ar.ts`) actually correct?**
  _`7 lingue (it default, en, es, fr, zh, hi, ar RTL)` has 13 INFERRED edges - model-reasoned connections that need verification._
- **Should `Impostazioni Keystatic e pagina artista` be split into smaller, more focused modules?**
  _Cohesion score 0.09269162210338681 - nodes in this community are weakly interconnected._