# Graph Report - boleon  (2026-11-26)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 595 nodes · 1279 edges · 26 communities (25 shown, 1 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 208 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6b829ab8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Pagina opera e richiesta originale
- Lingue e dizionari (i18n)
- Impostazioni Keystatic e pagina artista
- Traduzione automatica e memoria di traduzione
- Carrello, spedizioni e Stripe
- Note legali e privacy
- Home, icone e immagini di condivisione
- Keystatic CMS e contenuti
- Marketing, SEO e visibilità AI
- Galleria e collezioni
- Piano spedizioni e concorrenti
- Pagine localizzate [lang]
- Quadri e collezioni (immagini)
- Layout, carrello e statistiche
- Configurazione TypeScript
- API: contatti, newsletter, ordini
- Dipendenze e stack tecnico
- Catalogo opere, stampe e prezzi
- llms.txt e file per le AI
- Schede opera e pagine opere
- Build, deploy e sviluppo locale
- Pagine esito ordine (grazie/annullato)
- Pagine FAQ, note legali e 404
- Pannello privato /gestione
- Pagina contatti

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
- `Galleria con collezioni (linguette)` --references--> `artCollections`  [INFERRED]
  CLAUDE.md → src/content.config.ts
- `Originali: preventivo via email` --semantically_similar_to--> `Originale su richiesta (originalInquiryOnly)`  [INFERRED] [semantically similar]
  docs/piano-spedizioni.md → CLAUDE.md
- `Modale richiesta originale/informazioni` --references--> `InquiryPayload`  [INFERRED]
  CLAUDE.md → src/pages/api/inquiry.ts
- `Sistema stampe (formati e prezzi standard)` --references--> `PrintFormat`  [INFERRED]
  CLAUDE.md → src/lib/artworks.ts
- `Spedizioni: logica unica in shipping.ts` --references--> `ShippingQuote`  [INFERRED]
  CLAUDE.md → src/lib/shipping.ts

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

## Communities (26 total, 1 thin omitted)

### Community 0 - "Pagina opera e richiesta originale"
Cohesion: 0.10
Nodes (24): Tipi di opera: originale o stampa/edizione, Pagina opera (carosello, Potrebbero piacerti anche), Modale richiesta originale/informazioni, 17 formati in 3 gruppi (serie A, standard EU, pollici USA-CA), showAvailability (copie rimaste del pezzo base), Selettore cm/in, alsoLike, altFor() (+16 more)

### Community 1 - "Lingue e dizionari (i18n)"
Cohesion: 0.16
Nodes (17): Traduzione DeepL in build, 7 lingue (it default, en, es, fr, zh, hi, ar RTL), Titoli traducibili (titles), Lingue (7, arabo RTL, DeepL in build), ar, en, es, fr (+9 more)

### Community 2 - "Impostazioni Keystatic e pagina artista"
Cohesion: 0.10
Nodes (22): Pagina L'artista /artista, Block, blocks, description, facts, profiles, Props, schema (+14 more)

### Community 3 - "Traduzione automatica e memoria di traduzione"
Cohesion: 0.18
Nodes (17): cache, deepl(), DEEPL_TARGET, LOCALES, localize(), main(), memory, memoryIndex (+9 more)

### Community 4 - "Carrello, spedizioni e Stripe"
Cohesion: 0.07
Nodes (43): docs/piano-spedizioni.md, Spedizioni: logica unica in shipping.ts, Tariffe di spedizione in Keystatic (campo shipping), Zone di spedizione (italy, eu, europe, world, usa), Stripe Checkout, Minimo d'ordine UK (ukMinOrder 160 €), Dazi USA prepagati (usDutiesPercent), Tempi da comunicare (2-6 settimane) (+35 more)

### Community 5 - "Note legali e privacy"
Cohesion: 0.24
Nodes (9): escapeHtml(), Props, render(), updated, legal, LEGAL_UPDATED, LegalBlock, LegalContent (+1 more)

### Community 6 - "Home, icone e immagini di condivisione"
Cohesion: 0.08
Nodes (19): graphify skill (/graphify), Knowledge graph graphify (graphify-out), Home essenziale, Palette dai dipinti (bordeaux, ocra, oliva, foglia, sole), Icone del sito (favicon B su bordeaux), Apple touch icon 180px (B di Boleòn, quadrato pieno), Favicon Boleòn: B in Beth Ellen color carta su bordeaux #8f2b45 con puntino ocra #dfb43c, Icona Android 192px (B di Boleòn) (+11 more)

### Community 7 - "Keystatic CMS e contenuti"
Cohesion: 0.07
Nodes (28): Contatti (boleon.art@gmail.com, Instagram boleon.art), Pannello privato /gestione, Sfondi copertina dalle opere (useArtworkImages), Sfondi hero a rotazione, Hero spotlight (maschera radiale che segue il cursore), Keystatic CMS, GitHub App boleon-cms, Impostazioni in 4 singleton (identity, cover, contacts, shop) (+20 more)

### Community 8 - "Marketing, SEO e visibilità AI"
Cohesion: 0.12
Nodes (19): llms.txt arricchito, Newsletter con Resend Audiences (pianificata), docs/piano-marketing.md, SEO/AI (sitemap, robots.txt, llms.txt, JSON-LD, hreflang), Backlink buoni, Portfolio Behance (backlink), Bing Webmaster Tools, Google Search Console (+11 more)

### Community 9 - "Galleria e collezioni"
Cohesion: 0.11
Nodes (18): Flag bestseller (I più venduti), Storie collezioni (descriptions), Galleria con collezioni (linguette), Collezione Ispirazioni (ancora senza opere), activate(), artworks, buttons, cards (+10 more)

### Community 10 - "Piano spedizioni e concorrenti"
Cohesion: 0.12
Nodes (16): Analisi concorrenti (Desenio, Juniqe, INPRNT, Saatchi Art), Gelato (stampa e spedizione delegata), Paesi su richiesta (BR, MX, IN, CN, SA), Originali: preventivo via email, Packlink / Spedire.com (aggregatori), Piano Spedizioni (v2, 22 ottobre 2026), Poste Delivery International Standard, Esempi pratici (Milano, Berlino, Londra, New York...) (+8 more)

### Community 11 - "Pagine localizzate [lang]"
Cohesion: 0.13
Nodes (8): Locale, secondaryLocales, lang, lang, lang, lang, lang, lang

### Community 12 - "Quadri e collezioni (immagini)"
Cohesion: 0.17
Nodes (21): Organic biomorphic abstraction on white watercolor paper, Painting palette: bordeaux/magenta, ochre-yellow, olive and leaf green, Motif: thin stalks/lines ending in dots or eye-pods, Catalogo attuale (3 opere reali), Collezione Fiori, Night Sea Shooting Star (Shades n.2), Quadri reali da catalogare (opera-01..05), Sea Drop (Shades n.1) (+13 more)

### Community 13 - "Layout, carrello e statistiche"
Cohesion: 0.08
Nodes (41): Lingua automatica (redirect al primo accesso), Carrello con selezione Paese e preventivo spedizione, Carrello in localStorage, Menu mobile hamburger, Statistiche Umami (senza cookie), Bordo bianco extra (border), Props, t (+33 more)

### Community 14 - "Configurazione TypeScript"
Cohesion: 0.25
Nodes (7): astro/tsconfigs/strict, compilerOptions, jsx, jsxImportSource, exclude, extends, include

### Community 15 - "API: contatti, newsletter, ordini"
Cohesion: 0.12
Nodes (27): Gestione vendite manuale, Resend (email), Webhook Stripe (checkout.session.completed), resend@^6.12.4, Configurazione Resend, Variabili runtime (Secret: Stripe, Resend, Keystatic, Turnstile), Configurazione Stripe (API key e webhook), resend (+19 more)

### Community 16 - "Dipendenze e stack tecnico"
Cohesion: 0.06
Nodes (47): Astro 5 + adapter Cloudflare, Dominio boleon.it (IONOS, DNS su Cloudflare), Progetto Boleon (sito galleria/shop), Cloudflare Workers (hosting con custom domain), Commenti con verifica email su Cloudflare D1 (pianificati), GitHub Pages (disattivato), Estetica carta (texture carta.webp, paper-btn, paper-panel), PhotoSwipe 5 (zoom alta definizione) (+39 more)

### Community 17 - "Catalogo opere, stampe e prezzi"
Cohesion: 0.20
Nodes (17): Supporto carta o tela (canvasSurchargePercent), Id carrello stampe (slug::formatId::support), Sistema stampe (formati e prezzi standard), Imballaggio standard (busta rigida, tubo, certificato, foto), canvasSurchargePercent(), catalogEntries(), CatalogEntry, isBaseAvailable() (+9 more)

### Community 18 - "llms.txt e file per le AI"
Cohesion: 0.22
Nodes (14): Campo collectionNumber (N°), localizedOnly(), pickLocalized(), collectionNumber(), isInquiryOnly(), sortArtworks(), buildLlmsTxt(), fullExtras() (+6 more)

### Community 19 - "Schede opera e pagine opere"
Cohesion: 0.18
Nodes (6): available, cheapest, href, Props, t, lang

### Community 20 - "Build, deploy e sviluppo locale"
Cohesion: 0.22
Nodes (13): Sviluppo locale e prova con wrangler dev, Workers Builds (production branch main), engines, node, scripts, astro, build, dev (+5 more)

### Community 21 - "Pagine esito ordine (grazie/annullato)"
Cohesion: 0.22
Nodes (6): backHref, backLabel, message, Props, t, title

### Community 23 - "Pagine FAQ, note legali e 404"
Cohesion: 0.25
Nodes (6): FAQ e pagina legale (dazi, danni, resi), defaultLocale, prerender, t, prerender, prerender

### Community 24 - "Pannello privato /gestione"
Cohesion: 0.24
Nodes (10): isAvailable(), printFormatsFor(), artCollections, artworks, buttons, collectionCounts, collectionName, rows (+2 more)

### Community 25 - "Pagina contatti"
Cohesion: 0.31
Nodes (5): Pagina contatti /contatto, form, Props, t, lang

## Knowledge Gaps
- **15 isolated node(s):** `astro/tsconfigs/strict`, `Shy Carnivorous Plant - interior mockup: the painting in a large green frame on a wall in a sunlit modern living room with green velvet sofa and marble table`, `Gelato (stampa e spedizione delegata)`, `Regola 135 GBP (IVA UK)`, `Zona Mondo (35 EUR, gratis >=300)` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 188 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Struttura del progetto` connect `Home, icone e immagini di condivisione` to `Lingue e dizionari (i18n)`, `Impostazioni Keystatic e pagina artista`, `Traduzione automatica e memoria di traduzione`, `Carrello, spedizioni e Stripe`, `Marketing, SEO e visibilità AI`, `Galleria e collezioni`, `Layout, carrello e statistiche`, `API: contatti, newsletter, ordini`, `Catalogo opere, stampe e prezzi`, `Schede opera e pagine opere`, `Pagine FAQ, note legali e 404`, `Pagina contatti`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `Struttura del progetto` (e.g. with `Knowledge graph graphify (graphify-out)` and `docs/piano-marketing.md`) actually correct?**
  _`Struttura del progetto` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict`, `Shy Carnivorous Plant - interior mockup: the painting in a large green frame on a wall in a sunlit modern living room with green velvet sofa and marble table`, `Gelato (stampa e spedizione delegata)` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Pagina opera e richiesta originale` be split into smaller, more focused modules?**
  _Cohesion score 0.10333333333333333 - nodes in this community are weakly interconnected._
- **Why does `SEO/AI (sitemap, robots.txt, llms.txt, JSON-LD, hreflang)` connect `Marketing, SEO e visibilità AI` to `Dipendenze e stack tecnico`, `llms.txt e file per le AI`, `Layout, carrello e statistiche`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `7 lingue (it default, en, es, fr, zh, hi, ar RTL)` (e.g. with `Lingua automatica (redirect al primo accesso)` and `ar.ts`) actually correct?**
  _`7 lingue (it default, en, es, fr, zh, hi, ar RTL)` has 13 INFERRED edges - model-reasoned connections that need verification._
- **Should `Impostazioni Keystatic e pagina artista` be split into smaller, more focused modules?**
  _Cohesion score 0.09659090909090909 - nodes in this community are weakly interconnected._