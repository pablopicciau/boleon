# Piano Marketing & Visibilità — Boleòn (versione 2)

> **Documento vivo**: lo seguiamo e lo aggiorniamo insieme. Ultima revisione: **2 dicembre 2026** (aggiunto il §15, scambio artisti).
> Sostituisce la versione 1 del 21 ottobre 2026.
>
> **Obiettivo**: quando qualcuno cerca "Boleòn" (o "Boleon"), oppure un *pittore astratto italiano
> contemporaneo*, Google, ChatGPT, Gemini, Claude, Perplexity e Copilot devono rispondere con
> **il tuo nome, i fatti giusti e il link a boleon.it** — a costo quasi zero.

---

## Indice

0. [In due minuti](#0-in-due-minuti)
1. [Premessa onesta: come Google e le AI decidono chi nominare](#1-premessa-onesta-come-google-e-le-ai-decidono-chi-nominare)
2. [Gli obiettivi (misurabili)](#2-gli-obiettivi-misurabili)
3. [Cosa è già fatto sul sito](#3-cosa-è-già-fatto-sul-sito)
4. [Il kit d'identità (da copiare identico ovunque)](#4-il-kit-didentità-da-copiare-identico-ovunque)
5. [La rete di conferme: DOVE e COME far circolare il nome](#5-la-rete-di-conferme-dove-e-come-far-circolare-il-nome)
6. [Il sito: cosa aggiungere nel tempo](#6-il-sito-cosa-aggiungere-nel-tempo)
7. [Collezionisti e "investimento": i segnali onesti di serietà](#7-collezionisti-e-investimento-i-segnali-onesti-di-serietà)
8. [Compiti tecnici una tantum (passo-passo)](#8-compiti-tecnici-una-tantum-passo-passo)
9. [Il test mensile sulle AI](#9-il-test-mensile-sulle-ai)
10. [Calendario](#10-calendario)
11. [Cosa NON fare](#11-cosa-non-fare)
12. [Testi pronti da copiare](#12-testi-pronti-da-copiare)
13. [Fonti](#13-fonti)
14. [Automazione: strumenti e accessi](#14-automazione-strumenti-e-accessi)
15. [Scambio artisti in Europa (Culture Moves Europe)](#15-scambio-artisti-in-europa-culture-moves-europe)

Come si usa: le caselle `[ ]` sono cose da fare; quando una è fatta diventa `[x]`. Le voci con
**👤 Tu** le fai tu (servono i tuoi account o la tua persona), quelle con **🤖 Claude** le faccio io
nel codice quando me lo chiedi.

---

## 0. In due minuti

**La verità in una riga**: le AI non hanno una classifica da comprare o da "hackerare". Ripetono
quello che trovano scritto **su altri siti** che considerano affidabili. Il sito ufficiale (già molto
curato) dice *chi sei*; per essere *raccomandato* serve che **altri** parlino di te: mostre, premi,
articoli, piattaforme d'arte, collezionisti.

L'AI di Google oggi lo dice chiaramente: *"Non avendo una pagina Wikipedia, articoli sui grandi
giornali o una presenza mediatica tradizionale, i motori di ricerca non associano automaticamente…"*.
Ha ragione: è **esattamente** il pezzo che manca, e questo piano serve a costruirlo.

**Le 5 leve, in ordine di importanza**

1. **Fonti indipendenti** che nominano "Boleòn, pittore astratto italiano" con link a boleon.it
   (mostre, premi, giornali, blog, aste benefiche, collaborazioni). → [§5.3](#53-livello-c--fonti-indipendenti-il-cuore-del-piano)
2. **Presenza coerente** su piattaforme e social (stesso nome, stessa frase, stesso link). → [§4](#4-il-kit-didentità-da-copiare-identico-ovunque) e [§5.1](#51-livello-a--i-tuoi-profili-gratis-subito)
3. **Registrazione sui motori** che alimentano le AI (Bing per ChatGPT e Copilot; Google per Gemini). → [§8](#8-compiti-tecnici-una-tantum-passo-passo)
4. **Contenuti nuovi sul sito**: nuove opere con descrizioni, dimensioni, articoli. → [§6](#6-il-sito-cosa-aggiungere-nel-tempo)
5. **Misurare ogni mese** cosa rispondono le AI e correggere le fonti. → [§9](#9-il-test-mensile-sulle-ai)

**Le prime azioni (questa settimana)**

- [x] ✅ **Robot delle AI sbloccati su Cloudflare** (fatto da Claude via API il 1° dicembre 2026, strada A):
      GPTBot (ChatGPT), ClaudeBot e PerplexityBot prima ricevevano "accesso negato", ora entrano; tolto
      anche il blocco "Cloudflare Managed content" dal robots.txt. → [§8.0](#80-cloudflare-sbloccare-i-robot-delle-ai-10-minuti)
- [ ] 👤 **URGENTE, se ti interessa**: [Premio Mestre di Pittura 2027](https://www.premiomestredipittura.eu/iscrizione). Iscrizione solo online **entro domenica 29 novembre 2026**, quota 50 €. È aperto ad artisti da tutta Italia e dall'estero, senza limiti di età o di stile. La mostra dei finalisti si tiene al MUVE di Mestre dal 9 aprile al 16 maggio 2027. Leggi il regolamento ufficiale prima di pagare, e chiedi alla segreteria se puoi esporre col nome d'arte. → [§5.3 C2](#c2-premi-e-open-call-seri)
- [ ] 👤 **Bing Webmaster Tools** (10 minuti: importi tutto da Google Search Console). → [§8.1](#81-bing-webmaster-tools-10-minuti)
- [x] ✅ **Cloudflare → Crawler Hints** acceso il 2 dicembre 2026 (verificato da Claude). → [§8.2](#82-cloudflare-crawler-hints-2-minuti)
- [ ] 👤 **Bio Instagram** con la frase-firma e il link (5 minuti). → [§12.1](#121-instagram)
- [ ] 👤 Mandami le **dimensioni delle 3 opere** e decidi la **tiratura delle stampe**. → [§6](#6-il-sito-cosa-aggiungere-nel-tempo) e [§7](#7-collezionisti-e-investimento-i-segnali-onesti-di-serietà)

---

## 1. Premessa onesta: come Google e le AI decidono chi nominare

### 1.1 Ogni AI pesca da una fonte diversa

| Assistente | Da dove prende le informazioni sul web | Cosa serve a te |
|---|---|---|
| **Google** (risultati, AI Overview, AI Mode) e **Gemini** | Indice di Google | Search Console (già attivo), pagine indicizzate, fonti esterne |
| **ChatGPT** (ricerca) | Il proprio robot (OAI-SearchBot) più motori di ricerca partner, storicamente Bing | Bing Webmaster Tools, robots.txt aperto (fatto) |
| **Copilot** (Microsoft) | Indice di Bing | Bing Webmaster Tools |
| **Claude** (ricerca web) | Secondo le analisi pubblicate nel 2025, Brave Search | Nessun pannello di iscrizione: Brave scopre i siti dai link → servono link esterni |
| **Perplexity** | Il proprio indice (PerplexityBot) più altre fonti | ✅ PerplexityBot sbloccato su Cloudflare il 1° dicembre 2026 (§8.0). Poi fonti esterne |

Conseguenza pratica: **non basta Google**. Più posti diversi parlano di te, più è facile che
*ogni* assistente ti trovi.

### 1.2 La leva più forte: essere nominato da altri

Uno studio scientifico del 2026 ha analizzato quando le AI raccomandano un marchio. Se una pagina
*di terzi* usata come fonte nomina il marchio, le probabilità di essere raccomandati salgono di circa
**40 volte su ChatGPT** e circa **18 volte su Gemini**. Il sito ufficiale serve, ma da solo non basta:
le AI cercano **conferme indipendenti**.

### 1.3 Le AI spezzano la domanda in tante ricerche

Se qualcuno chiede a ChatGPT *"su quale pittore astratto italiano emergente puntare?"*, l'AI fa
diverse ricerche più piccole, per esempio *"pittori astratti italiani emergenti 2027"*, *"artisti
italiani emergenti da collezionare"* e *"premi pittura giovani artisti Italia"*. Poi legge le pagine
che trova: articoli-elenco, finalisti dei premi, mostre, piattaforme curate.
**Per comparire, devi stare dentro quel tipo di pagine.** Il resto del piano serve a questo.

### 1.4 Cosa possiamo controllare e cosa no

| ✅ Possiamo controllare | ❌ Non possiamo controllare |
|---|---|
| Il sito: testi, dati strutturati, traduzioni, velocità | Le scelte dell'algoritmo in un dato giorno |
| La coerenza del nome ovunque | Cosa scrivono gli altri (possiamo solo dare buoni motivi e buoni materiali) |
| Quante occasioni creiamo: mostre, premi, contatti con la stampa | I tempi di Google e delle AI (settimane o mesi) |
| La qualità e la regolarità delle opere pubblicate | Essere *"il pittore del momento"*: è una conseguenza, non un interruttore |

### 1.5 Tempi realistici

| Quando | Cosa è realistico aspettarsi |
|---|---|
| **1–3 mesi** | Per "Boleòn", "Boleon pittore" e "Boleòn artista", boleon.it è il primo risultato e le AI descrivono correttamente chi sei (nessuna confusione con Bolaño, nessuna "arte digitale") |
| **3–6 mesi** | Prime fonti indipendenti (una mostra, un articolo locale, un premio). Le AI iniziano a citarle. Possibile riquadro "Knowledge Panel" su Google |
| **6–12 mesi** | 8–10 fonti indipendenti, scheda Wikidata. Boleòn compare in alcune risposte su "artisti anonimi italiani" e "acquerelli astratti italiani" |
| **12–24 mesi** | Con mostre, premi e vendite documentate, Boleòn può entrare nelle risposte su "pittori astratti italiani emergenti da collezionare" |

### 1.6 La parola "investimento"

Si può (e si deve) lavorare perché un collezionista veda in Boleòn **un artista serio su cui
puntare**. **Non** si può promettere che le opere "si rivaluteranno". Sarebbe una pratica
commerciale ingannevole verso il consumatore (Codice del Consumo, artt. 20–23) e farebbe perdere
credibilità proprio con i collezionisti e con le AI. Cosa si può dire, e come, è spiegato al
[§7](#7-collezionisti-e-investimento-i-segnali-onesti-di-serietà).

---

## 2. Gli obiettivi (misurabili)

Le ricerche su cui vogliamo comparire, dalla più facile alla più difficile:

| Livello | Esempi di ricerca / domanda | Traguardo |
|---|---|---|
| **1. Nome** | "Boleòn", "Boleon", "Boleon pittore", "Boleòn artista", "boleon.it" | Febbraio 2027 |
| **2. Descrizione unica** | "pittore anonimo italiano acquerelli", "artista italiano anonimo astratto", "anonymous Italian painter watercolor" | Maggio 2027 |
| **3. Categoria** | "acquerelli astratti originali artista italiano", "pittori astratti italiani emergenti", "emerging Italian abstract painters" | Fine 2027 |
| **4. Ambizione** | "pittore astratto italiano contemporaneo del momento", "artisti italiani emergenti da collezionare" | 2028, con mostre, premi e vendite alle spalle |

Indicatori da guardare (vedi [§9](#9-il-test-mensile-sulle-ai)):
- quante AI su 6 rispondono correttamente a "Chi è Boleòn?";
- numero di **fonti indipendenti** che nominano Boleòn (obiettivo: 3 entro maggio 2027, 10 entro fine 2027);
- visite da Google, Bing e dalle AI (Umami: chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai);
- richieste di originali e vendite di stampe.

---

## 3. Cosa è già fatto sul sito

Aggiornato al 26 novembre 2026. Nessuna azione richiesta da parte tua.

- **Posizionamento "pittore astratto italiano contemporaneo"** in tutti i titoli della home, nelle
  descrizioni per Google, nei dati strutturati (`jobTitle: Pittore astratto`, `genre: Abstract art`,
  `artMedium: Watercolor`) e nelle 7 lingue.
- **Un'unica "carta d'identità" per Google e le AI** (schema.org `Person` con identificativo fisso
  `https://boleon.it/#artist`), uguale su home, pagina artista e opere. La pagina /artista è marcata
  come `ProfilePage`, il formato che Google usa per i profili delle persone.
- **Scheda dell'artista visibile** su /artista, in 7 lingue: nome d'arte, nazionalità, linguaggio,
  tecnica, anonimato, opere, profili ufficiali e contatto per stampa e gallerie.
- **Frase "chi è Boleòn"** in fondo a ogni pagina, in 7 lingue.
- **Testi alternativi delle immagini** ("Sea Drop — acquerello astratto di Boleòn"), in 7 lingue: per Google Immagini.
- **Immagine di anteprima** per i link condivisi (WhatsApp, Facebook, AI…) di home, galleria, artista e FAQ.
- **FAQ** "Chi è Boleòn?" e "Che tipo di arte fa?", in 7 lingue e con dati strutturati FAQ.
- **llms.txt** (il riassunto del sito per le AI) riscritto, più **llms-full.txt** con la scheda,
  la tua storia in inglese e in italiano e le descrizioni complete. Contiene la precisazione
  "da non confondere con lo scrittore Roberto Bolaño".
- **robots.txt**: i robot di tutte le AI sono benvenuti (OpenAI, Anthropic, Perplexity, Google, Apple, Microsoft…).
  ✅ Il blocco che Cloudflare aggiungeva per conto suo è stato tolto il 1° dicembre 2026 (§8.0).
- **Traduzioni vere in 6 lingue** della tua storia, delle descrizioni delle opere e del testo sulle
  stampe. ⚠️ Prima le pagine in inglese, spagnolo e nelle altre lingue mostravano questi testi **in
  italiano**, perché la traduzione automatica non funzionava più. Ora le traduzioni sono salvate nel
  progetto in una "memoria di traduzione", e restano anche quando DeepL non funziona.
- **Nuovo campo in Keystatic → Contatti e social → "Altri profili ufficiali"**: incollando lì il link
  di ogni nuovo profilo (Pinterest, YouTube, Saatchi Art…), il sito lo collega automaticamente
  all'artista per Google e le AI (dati strutturati, scheda artista, footer, llms.txt).
- Già da prima: sitemap in 7 lingue, hreflang, Search Console, statistiche Umami senza cookie,
  newsletter, pagine di servizio escluse da Google, protezione dal salto di lingua per i robot,
  nome "Boleòn" disegnato.

---

## 4. Il kit d'identità (da copiare identico ovunque)

> **Regola numero uno**: Google e le AI capiscono che dieci pagine parlano della stessa persona
> quando trovano **lo stesso nome, la stessa frase e lo stesso link**. Ogni variazione ("Bolèon",
> "Boleon Art", "pittore digitale"…) li confonde.

### 4.1 Il nome

- Forma ufficiale: **Boleòn** (con la ò). Variante accettata, dove l'accento non si può usare: **Boleon**.
- Nome utente dei profili: **boleon.art** (come Instagram) o, se non disponibile, **boleonart**.
- Dove c'è spazio: "**Boleòn (Boleon)**", così sono coperte entrambe le grafie.
- Mai "Boleòn Art" come nome della persona (va bene solo come nome utente), mai altre grafie.

### 4.2 La frase-firma (la frase da ripetere ovunque)

> 🇮🇹 **Boleòn è un pittore astratto italiano contemporaneo, anonimo per scelta, che dipinge ad acquerello a mano su carta.**
>
> 🇬🇧 **Boleòn is a contemporary Italian abstract painter, anonymous by choice, who paints in watercolor by hand on paper.**

È la stessa frase del sito, dei dati strutturati e di llms.txt. Non riformularla: **copiala**.

### 4.3 Bio corta (≈ 150 caratteri, per i social)

> 🇮🇹 Boleòn — pittore astratto italiano, anonimo per scelta. Acquerelli dipinti a mano su carta: originali unici e stampe fine art firmate. boleon.it
>
> 🇬🇧 Boleòn — Italian abstract painter, anonymous by choice. Hand-painted watercolors on paper: one-of-a-kind originals and signed fine art prints. boleon.it

### 4.4 Bio media (≈ 400 caratteri, per piattaforme e profili)

> 🇮🇹 Boleòn è un pittore astratto italiano contemporaneo che ha scelto l'anonimato: preferisce che a parlare siano le opere, non il nome di chi le firma. Dipinge ad acquerello, a mano, su carta: forme organiche e fluide, a metà tra natura e sogno, in cui il bianco della carta non è vuoto ma respiro. Opere originali uniche su richiesta e stampe fine art firmate e certificate sul sito ufficiale boleon.it.
>
> 🇬🇧 Boleòn is a contemporary Italian abstract painter who has chosen anonymity: the works do the talking, not the name of the one who signs them. Boleòn paints in watercolor, by hand, on paper: organic, fluid forms between nature and dream, where the white of the paper is not emptiness but breath. One-of-a-kind originals are available on request; signed, certified fine art prints are sold on the official website boleon.it.

### 4.5 Bio lunga (≈ 900 caratteri, per stampa, premi, cataloghi)

> 🇮🇹 Boleòn è un pittore astratto italiano contemporaneo, anonimo per scelta. «Di me si sa poco, ed è una scelta: preferisco che a parlare siano le opere, non il nome di chi le firma». Dipinge ad acquerello, a mano, su carta. Nei suoi lavori il bianco non è un'assenza ma uno spazio di libertà lasciato a chi guarda; punti, sfere e forme semicircolari custodiscono insieme perfezione e imperfezione; le linee non offrono riposo all'occhio e spingono oltre i significati consueti. I titoli, come *Sea Drop* o *Night Sea Shooting Star*, sono soltanto una soglia: ogni opera resta aperta all'interpretazione di chi la osserva. Le opere originali, pezzi unici, sono disponibili su richiesta. Le stampe fine art (giclée a pigmenti su carta 100% cotone o tela) sono firmate, accompagnate da certificato di autenticità e spedite in tutto il mondo dal sito ufficiale boleon.it.
>
> 🇬🇧 Boleòn is a contemporary Italian abstract painter, anonymous by choice. "Little is known about me, and that is a choice: I would rather the works do the talking, not the name of the one who signs them." Boleòn paints in watercolor, by hand, on paper. In these works white is not an absence but a space of freedom left to the viewer; dots, spheres and semicircular shapes hold perfection and imperfection together; the lines give the eye no rest and push beyond the usual meanings. Titles such as *Sea Drop* or *Night Sea Shooting Star* are only a threshold: each work stays open to the interpretation of whoever looks at it. Original works, one-of-a-kind pieces, are available on request. Fine art prints (pigment giclée on 100% cotton paper or canvas) are signed, come with a certificate of authenticity and ship worldwide from the official website boleon.it.

### 4.6 Parole chiave (da usare con naturalezza, senza elenchi forzati)

- 🇮🇹 pittore astratto italiano · artista contemporaneo italiano · acquerello astratto · acquerelli
  originali · arte astratta contemporanea · artista anonimo · pittura ad acquerello · stampe fine art
  · opere d'arte originali · arte italiana contemporanea
- 🇬🇧 Italian abstract painter · contemporary Italian artist · abstract watercolor · original
  watercolor painting · anonymous artist · contemporary abstract art · fine art prints · Italian art

### 4.7 Hashtag (Instagram, Pinterest, TikTok: 8–15 per post, variando)

`#boleon` `#boleòn` `#acquerello` `#acquerelloastratto` `#arteastratta` `#artecontemporanea`
`#arteitaliana` `#pittoreitaliano` `#artistaanonimo` `#abstractwatercolor` `#abstractart`
`#watercolorart` `#contemporaryart` `#italianartist` `#originalart`

Usa **sempre** `#boleon` e `#boleòn`: col tempo diventano la tua "cartella" pubblica.

### 4.8 Foto e immagini caricate fuori dal sito

- **Nome del file**: `boleon-sea-drop-acquerello-astratto.jpg` (mai `IMG_1234.jpg`).
- **Testo alternativo** (dove la piattaforma lo chiede): `Sea Drop — acquerello astratto di Boleòn, pittore italiano`.
- **Titolo dell'opera identico** a quello sul sito (es. *Sea Drop*, non "Goccia di mare" in un posto e "Sea Drop" in un altro).
- **Link diretto** alla pagina dell'opera, es. `https://boleon.it/opere/sea-drop/`, non solo alla home.

### 4.9 Come restare anonimo e farsi conoscere lo stesso

L'anonimato è il tuo **gancio più forte** per la stampa (un artista "senza volto" incuriosisce).
- **Foto e video**: solo **mani**, pennelli, carta, acqua, studio. Mai il viso, mai riflessi
  (vetri, specchi, schermi).
- **Interviste**: per **email** (risposte scritte) o solo **voce** (podcast).
- **Premi, bandi e contratti**: i dati veri vanno alla segreteria (pagamenti, privacy, fatture).
  Chiedi sempre che in mostra, nei cataloghi e nei comunicati compaia solo **"Boleòn"**.
- **Coerenza**: non raccontare mai dettagli diversi in posti diversi (età, città…). Meglio non dire
  nulla che dire cose diverse.

---

## 5. La rete di conferme: DOVE e COME far circolare il nome

> **La regola d'oro, per ogni posto nuovo** (profilo, piattaforma, articolo):
> 1. nome **Boleòn** + **frase-firma** (§4.2);
> 2. **link a boleon.it** (o alla pagina dell'opera);
> 3. quando è un tuo profilo: **incolla il link in Keystatic → Contatti e social → "Altri profili
>    ufficiali"** (così il sito "conferma" a Google che quel profilo sei tu);
> 4. quando è un articolo, una mostra o un premio: **mandami il link**, lo aggiungo al sito (§6).

### 5.1 Livello A — I tuoi profili (gratis, subito)

Ogni profilo è una pagina in più che dice "Boleòn = pittore astratto italiano → boleon.it".
Valgono meno delle fonti indipendenti, ma sono la base.

| Priorità | Dove | Perché conta | Cosa fare | Tempo |
|---|---|---|---|---|
| ⭐⭐⭐ | **Instagram** (c'è già) | È il primo posto dove le persone (e Google) ti cercano | Nome profilo "Boleòn · pittore astratto", bio §12.1, link boleon.it, 3 post a settimana | 10 min + routine |
| ⭐⭐⭐ | **Pinterest** (account business) | È un motore di ricerca visivo; i pin portano visite per anni | Account business, **rivendica il sito** (§8.5), una bacheca per tema, pin verticali con link all'opera | 1 h + routine |
| ⭐⭐⭐ | **YouTube** | È di Google: i video compaiono nei risultati e nelle risposte AI | Canale "Boleòn", Shorts del processo (solo mani), descrizione con frase-firma e link (§12.3) | 1 h + routine |
| ⭐⭐ | **Behance** (Adobe) | Portfolio ben indicizzato da Google | Progetto per ogni serie di opere, bio media, link | 1 h |
| ⭐⭐ | **Facebook** (pagina) | Utile per eventi e mostre locali; Meta lo collega a Instagram | Pagina "Boleòn – pittore astratto", stessi testi; poi incolla il link in Keystatic (campo Facebook) | 30 min |
| ⭐ | **Threads** | Si attiva dal profilo Instagram | Stessa bio | 5 min |
| ⭐ | **TikTok** (facoltativo) | Video di processo; pubblico giovane | Solo se hai tempo per i video; stessi Shorts di YouTube | — |

> ❌ **Google Business Profile** (la scheda di Google Maps): **non va creato**. Richiede una sede
> aperta al pubblico o un servizio a domicilio, e Google può sospendere le schede che non rispettano
> le regole.

### 5.2 Livello B — Piattaforme d'arte (vetrine con una tua pagina-artista)

Queste piattaforme hanno pagine-artista che Google indicizza bene e che le AI considerano "di
settore". In più, alcune portano vendite vere.

| Priorità | Dove | Per cosa | Note |
|---|---|---|---|
| ⭐⭐⭐ | **Saatchi Art** | Originali (e stampe) | Commissione **40%** sugli originali; non esclusivo; la spedizione la paga il collezionista. Grande visibilità internazionale |
| ⭐⭐⭐ | **Artmajeur** | Originali | Piano gratuito; molto indicizzato in Europa |
| ⭐⭐ | **Singulart** | Originali | **Selezione curata** (si fa domanda): se ti accettano, è anche una "conferma di qualità" |
| ⭐⭐ | **INPRNT** | Stampe | Selezione curata, molto apprezzato per le stampe d'arte |
| ⭐ | **Artfinder** | Originali e stampe | Pubblico britannico; alternativa a Saatchi |
| ⭐ | **Etsy** | Stampe | Enorme pubblico, ma più "commerciale": solo se vuoi più vendite di stampe |
| Più avanti | **Artsy** | Originali | Ci si arriva **tramite una galleria**, non da soli: obiettivo per il 2028 |

**Regole per le piattaforme**

- [ ] **Stessi prezzi ovunque** (sito e piattaforme). Se una piattaforma prende commissione, il
      prezzo resta lo stesso: la commissione è un costo di marketing. Prezzi diversi in posti
      diversi fanno scappare i collezionisti.
- [ ] **Stesse foto, stessi titoli, stessa bio** (§4).
- [ ] **Nessuna esclusiva** senza parlarne prima (alcuni contratti la chiedono).
- [ ] Un originale venduto su una piattaforma va segnato **subito** come venduto anche sul sito
      (Keystatic → l'opera → "Originale venduto") e sulle altre piattaforme.
- [ ] Inizia con **1–2 piattaforme** (consiglio: **Saatchi Art + Artmajeur**), non tutte insieme.

### 5.3 Livello C — Fonti indipendenti (IL CUORE DEL PIANO)

È quello che ti manca oggi ed è quello che pesa di più (§1.2). Ogni voce qui sotto produce una
**pagina scritta da altri** che nomina Boleòn.

#### C1. Mostre reali (anche piccole)

Una mostra produce: la pagina dell'evento sul sito del locale, i post del locale, l'evento nei
calendari online, a volte un articolo sul giornale locale. **Sono 3–5 fonti indipendenti per
mostra**, a costo quasi zero.

- [ ] Fai una lista di **10 spazi** nella tua zona: biblioteche comunali, librerie indipendenti,
      caffè letterari, coworking, hotel e B&B di design, negozi d'arredamento, studi professionali
      con sala d'attesa, spazi di associazioni culturali.
- [ ] Scrivi a **5 di loro** con il modello §12.7: proponi una piccola esposizione (6–10 opere o
      stampe incorniciate, 4–8 settimane), **gratuita per loro**, con targhette QR (§12.9) e una
      serata di inaugurazione.
- [ ] Per ogni mostra confermata:
  - comunicato stampa (§12.5) al giornale locale e alle testate online della zona;
  - evento sui calendari online (es. il calendario mostre di **Arte.it**, i siti "cosa fare" della
    città, Facebook eventi);
  - chiedi al locale di **mettere il link a boleon.it** nella pagina dell'evento;
  - mandami i link: li aggiungo alla pagina "Mostre" del sito (§6).
- [ ] **Collettive**: partecipa a mostre collettive solo se **selezionate da un curatore** o da
      un'associazione seria. Diffida delle collettive "a pagamento per tutti" (§11).

#### C2. Premi e open call seri

I premi seri pubblicano **l'elenco dei finalisti** sul proprio sito, e spesso un catalogo. Sono
esattamente le pagine che le AI leggono quando cercano *"artisti emergenti"*. Anche arrivare in
finale conta.

| Premio / bando | Quando | Note (⚠️ verifica sempre il bando ufficiale) |
|---|---|---|
| **Premio Mestre di Pittura 2027** | Iscrizione **entro domenica 29 novembre 2026** | Quota 50 €; aperto a tutta Italia e all'estero, nessun limite di età o di stile; mostra al MUVE di Mestre (9 aprile–16 maggio 2027), premiazione il 14 maggio 2027 al Teatro Toniolo. [Iscrizione](https://www.premiomestredipittura.eu/iscrizione) |
| **Premio Franz Kafka Italia – Pittura 2027** | Scadenza 15 maggio 2027 | Senza quota d'iscrizione |
| **Premio Arte** (rivista *Arte*, Cairo Editore) | Di solito iscrizioni entro fine maggio | Sezioni pittura, scultura, fotografia, grafica; quota per sezione; mostra dei finalisti a Milano (nel 2026 al Museo della Permanente). Rivista molto letta in Italia |
| **Arte Laguna Prize** | Bando annuale (2026: scadenza 30 giugno, prorogata al 15 luglio) | Internazionale, Venezia; quota 2026: 97,60 € per gli under 35, 122 € per gli over 35. Molto conosciuto |
| **Premio Combat Prize** (Livorno) | Di solito primavera/estate | Sezione pittura; controllare premiocombat.it |
| **Paratissima** (Torino/Moncalieri) | Fiera tra fine ottobre e inizio novembre; bando in estate | Nel 2025 la candidatura costava 10 €; verificare eventuali costi di partecipazione se selezionato. Ottima per farsi vedere da pubblico e stampa |
| **Arte Fiera Bologna** (5–7 febbraio 2027) | — | Fiera per **gallerie**, non per singoli artisti: andarci da visitatore per conoscere galleristi |

> La fiera SetUp di Bologna non risulta attiva (l'ultima edizione che si trova è del 2019): per questo non è in elenco.

**Come scegliere**
- [ ] Massimo **1 candidatura al mese**, solo premi con giuria nota, elenco dei finalisti pubblico
      e storia di qualche anno.
- [ ] Prepara una volta per tutte una **cartella-candidatura**: 5–10 foto in alta qualità, bio
      lunga (§4.5), testo dell'artista (dalla pagina /artista), elenco opere con titoli e dimensioni.
      Te la preparo io (§6).

#### C3. Stampa, blog e podcast

**Il gancio**: *un pittore italiano che ha scelto di non avere volto, e lascia parlare solo le opere*.
È una storia, e i giornalisti cercano storie.

- [ ] **Giornali locali** (cartacei e online): sono i più raggiungibili. Ideali in occasione di una
      mostra o di un premio (scrivi la zona solo se te la senti).
- [ ] **Riviste d'arte online**: *Artribune*, *Exibart*, *Finestre sull'Arte*, *Juliet Art
      Magazine*, *Arte.it*. Scrivi quando hai una **notizia** (mostra, premio, nuova serie), non solo
      "esisto".
- [ ] **Blog e newsletter d'arte**, anche piccoli (IT ed EN), e **podcast d'arte**: proponi
      un'intervista via email o solo voce.
- [ ] **Pagine-elenco**: cerca su Google *"artisti emergenti italiani da seguire"* e *"emerging
      Italian artists to watch"*. Chi scrive quegli articoli è la persona giusta da contattare.
- [ ] Usa il modello §12.6; **massimo 10 contatti al mese**, personalizzati, mai email di massa.
- [ ] ⚠️ Alcune riviste offrono "segnalazioni" o "redazionali" **a pagamento**: sono pubblicità,
      valgono meno di un articolo vero e devono essere dichiarate come tali.

#### C4. Collaborazioni che lasciano traccia

- [ ] **Interior designer e architetti** (§12.8): propongono stampe ai clienti e spesso pubblicano i
      progetti con i credit ("opera di Boleòn").
- [ ] **Hotel, B&B, ristoranti di design**: opere esposte con targhetta QR; chiedi un post o una
      pagina "arte" sul loro sito.
- [ ] **Aste benefiche** (scuole, associazioni, ospedali, Rotary/Lions): dona **una stampa**. La
      pagina dell'asta che dice "opera donata dall'artista Boleòn" è una fonte indipendente, e fai
      del bene.
- [ ] **Altri artisti**: post in collaborazione su Instagram, mostre a due, scambi di link.

#### C5. Community online (con discrezione)

- [ ] **Reddit**: r/Watercolor, r/abstractart, r/Art (leggi le regole: alcune community limitano
      l'autopromozione). Pubblica foto vere del processo, rispondi ai commenti, link nel profilo.
      Google e ChatGPT citano Reddit molto spesso.
- [ ] Mai spam, mai account finti, mai commenti che "consigliano Boleòn" scritti da te (§11).

### 5.4 Livello D — Banche dati e "carte d'identità" del web

Queste arrivano **dopo** le fonti indipendenti, perché le richiedono.

| Quando | Cosa | Come |
|---|---|---|
| Appena compare | **Knowledge Panel di Google** (il riquadro a destra con nome e foto) | Se cercando "Boleòn pittore" appare il riquadro, in fondo c'è "Rivendica questo Knowledge Panel": ti verifichi con l'account Google che gestisce Search Console di boleon.it. Poi puoi suggerire correzioni |
| Dopo almeno 2–3 fonti indipendenti serie | **Wikidata** (la banca dati che alimenta Google e le AI) | Si crea una scheda "Boleòn — pittore italiano" con le fonti. Wikidata accetta solo voci descritte da **fonti serie e pubbliche**: senza fonti la scheda viene cancellata. La prepariamo insieme quando ci saranno le fonti |
| Mai da te | **Wikipedia** | Una voce scritta dall'interessato viene quasi sempre cancellata e lascia una cattiva traccia. Arriverà quando qualcuno di indipendente la scriverà, grazie alle fonti |
| Con mostre e vendite all'asta | **ArtFacts, Artprice** | Registrano mostre e aste: si popolano da soli quando l'attività cresce |

### 5.5 Riepilogo: cosa porta ogni livello

| Livello | Dice alle AI… | Peso |
|---|---|---|
| A. Profili tuoi | "Esiste un artista che si chiama Boleòn" | ⭐ |
| B. Piattaforme d'arte | "…ed è un artista vero, con opere in vendita in posti di settore" | ⭐⭐ |
| C. Fonti indipendenti | "…ed è stato **scelto, esposto, premiato o raccontato** da altri" | ⭐⭐⭐⭐ |
| D. Banche dati | "…ed è un'entità riconosciuta" | ⭐⭐⭐ (ma arriva dopo C) |

---

## 6. Il sito: cosa aggiungere nel tempo

🤖 Le parti nel codice le faccio io. 👤 A te chiedo solo il materiale.

- [ ] 👤 **Dimensioni** delle 3 opere originali (es. 30 × 40 cm). Oggi mancano, e per collezionisti,
      Google e AI sono un fatto importante. → 🤖 le aggiungo al sito e ai dati strutturati.
- [ ] 👤 **Le 5 foto già caricate** (`opera-01…05`): mandami titolo e dimensioni di ciascuna. →
      🤖 creo le schede, scrivo una bozza di descrizione da farti approvare e la traduco in 6 lingue.
- [ ] 🤖 **Sitemap delle immagini**: aiuta le opere a comparire in Google Immagini.
- [ ] 🤖 **Cartella stampa** (pagina /stampa): bio IT/EN, frase-firma, foto in alta qualità
      scaricabili, contatti. È la pagina da linkare nelle email a giornalisti e premi.
- [ ] 🤖 **Pagina "Mostre e premi"**: solo eventi **reali**, ognuno con il link alla fonte esterna.
      Le AI la leggono come un curriculum.
- [ ] 🤖 **Diario** (sezione di articoli): un articolo al mese raccontato da te e scritto da me.
      Argomenti possibili:
  - perché un pittore sceglie l'anonimato;
  - il bianco nell'acquerello: spazio, non vuoto;
  - il cerchio e il pi greco nei miei quadri;
  - come nasce un'opera, dalla carta asciutta all'ultima goccia;
  - come scegliere e incorniciare una stampa fine art;
  - originale o stampa: cosa cambia per chi colleziona;
  - la storia dietro *Night Sea Shooting Star*.
- [ ] 👤 **Ogni volta che cambi un testo in Keystatic** (descrizione, storia…), dimmelo: 🤖 lo
      ritraduco nella memoria di traduzione, altrimenti le versioni straniere tornano in italiano
      per quel testo. Se su Cloudflare c'è una chiave DeepL funzionante, la traduzione avviene da
      sola alla pubblicazione.
- [ ] 👤 In Keystatic → Sito → Nome e testi, i campi **"Tagline"** e **"Breve bio"** sono vuoti, ed è
      giusto così: al loro posto il sito usa la frase-firma in 7 lingue. Se un giorno li compili,
      **inizia con la frase-firma** (§4.2), perché quel testo prende il suo posto.

---

## 7. Collezionisti e "investimento": i segnali onesti di serietà

Un collezionista (e un'AI che risponde "su chi puntare") valuta **segnali verificabili**: tirature,
certificati, prezzi coerenti, mostre, premi, vendite. Ecco come costruirli.

### 7.1 Da decidere subito

- [ ] 👤 **Tiratura delle stampe**. Oggi le stampe sono "firmate e numerate", ma senza un numero
      massimo dichiarato. Una tiratura chiusa (es. **30 esemplari per formato**, oppure 50 in totale
      per opera) rende la numerazione credibile: "n. 7/30". → 🤖 la mostro sul sito, nei dati e nel
      certificato.
- [ ] 👤 **Registro** (anche un semplice foglio di calcolo privato): per ogni opera venduta annota
      data, tipo (originale/stampa), numero, prezzo, Paese, e se il collezionista acconsente, il
      nome. È la base della **provenienza**.
- [ ] 👤 **Listino**: un prezzo per formato, uguale ovunque. **Mai sconti sugli originali.** Gli
      aumenti, se le vendite li giustificano, vanno fatti gradualmente (es. una volta l'anno) e mai
      tornando indietro.

### 7.2 Da costruire nel tempo

- Certificato di autenticità firmato (c'è già) con numero di tiratura e data.
- "Originale venduto" sul sito per ogni originale venduto (già previsto: le vendite si vedono).
- Mostre, premi e articoli raccolti nella pagina "Mostre e premi" (§6).
- Un **testo critico** di un critico o curatore riconosciuto. In Italia spesso è a pagamento ed è
  normale, ma scegli persone con un curriculum verificabile e scrivi sempre chi l'ha firmato.
- Dopo 12–24 mesi di attività documentata: proporsi a una **galleria** (che porta fiere e Artsy).

### 7.3 Cosa si può scrivere / cosa no

| ✅ Sì | ❌ No |
|---|---|
| "Opera originale, pezzo unico" | "Investimento sicuro" |
| "Stampa fine art in edizione limitata di 30 esemplari, firmata e numerata" | "Si rivaluterà", "raddoppierà di valore", "+X% all'anno" |
| "Accompagnata da certificato di autenticità" | "L'artista del momento" (detto da te) |
| "Finalista al Premio X 2027" (solo se vero) | Premi o mostre inventati o "comprati" |
| "Prima mostra personale: [luogo], [data]" | Recensioni o vendite finte |

Quello che non puoi dire tu possono dirlo **gli altri** (un critico, una rivista, un premio), ed è
proprio questo che le AI raccolgono.

---

## 8. Compiti tecnici una tantum (passo-passo)

### 8.0 Cloudflare: sbloccare i robot delle AI (10 minuti)

**Cosa succedeva** (verificato il 26 novembre 2026, risolto il 1° dicembre 2026):
- Cloudflare risponde "accesso negato" (errore 403) ai robot **GPTBot** (OpenAI), **ClaudeBot**
  (Anthropic) e **PerplexityBot** (il motore di ricerca di Perplexity).
- Cloudflare aggiunge in cima al robots.txt un blocco suo ("Cloudflare Managed content"): dice a
  GPTBot, ClaudeBot, **Google-Extended** (Gemini), **Applebot-Extended** (Apple), CCBot, Amazonbot e
  altri di **non** usare il sito. È l'opposto di quello che chiede il nostro robots.txt.
- I robot di ricerca di ChatGPT (OAI-SearchBot) e di Claude (Claude-SearchBot) e Googlebot invece
  passano.

**La scelta (è tua)**: i robot "Training" leggono il sito per **addestrare** i modelli futuri. È così
che un'AI "conosce" un nome anche senza cercarlo. Vuol dire però che i testi e le immagini delle opere
possono finire nei dati di addestramento.
- **Strada A — tutto aperto (consigliata per il tuo obiettivo)**: Search, Agent e Training su
  "consenti". Massima visibilità ovunque, Gemini compreso.
- **Strada B — compromesso**: Search e Agent su "consenti" (sblocca Perplexity e le risposte delle
  AI), Training su "Disallow" (niente addestramento). Costo: i modelli futuri impareranno di te solo
  da altre fonti, e Gemini potrebbe usare meno il sito nelle sue risposte.

> ✅ **Scelta dell'utente (27/11/2026): strada A, tutto aperto.** Lo sblocco lo fa Claude con il token
> Cloudflare (§14); i passaggi qui sotto restano come riserva, se il token non c'è.
>
> ✅ **Fatto il 1° dicembre 2026** (Claude, via API con il token Cloudflare): nelle impostazioni dei
> robot messi su "nessun blocco" l'**addestramento** (prima "non consentito") e gli **assistenti
> AI** (prima bloccati sulle pagine con pubblicità); **spenti** il robots.txt gestito da Cloudflare e
> la sincronizzazione delle preferenze. Gli altri blocchi erano già spenti e non c'erano regole
> firewall personalizzate. **Verifica**: GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot e
> Claude-SearchBot entrano tutti (risposta 200) e il robots.txt è solo il nostro. Il controllo
> mensile lo ricontrolla e, se Cloudflare riblocca, ripristina da solo. **I passaggi qui sotto non
> servono più.**

**Come fare** (menu come li chiama la guida di Cloudflare):
- [ ] 1. **dash.cloudflare.com** → scegli il dominio **boleon.it**.
- [ ] 2. Menu **Security → Settings** → filtra per **Bot traffic** → **AI Crawler and Agent access
      policies**: imposta **Search** e **Agent** su **Allow**; **Training** come hai scelto (strada A:
      consenti; strada B: Disallow) → **Save**.
- [ ] 3. Menu **AI Crawl Control** → scheda **Security** → tabella **Crawlers**: nella colonna
      **Actions** scegli **Allow** per ogni robot bloccato, almeno **PerplexityBot** (strada A anche
      GPTBot, ClaudeBot e gli altri).
- [ ] 4. Se tutte le policy sono su "consenti", Cloudflare smette da solo di aggiungere il suo blocco
      al robots.txt. Con la strada B il blocco resta solo per l'addestramento: è normale.
- [ ] 5. Scrivimi "fatto": 🤖 verifico io da qui che i robot passino e che il robots.txt sia giusto.

### 8.1 Bing Webmaster Tools (10 minuti)

Bing alimenta **Copilot** e una parte delle ricerche di **ChatGPT**.

- [ ] 1. Vai su **bing.com/webmasters** ed entra con un account Microsoft (puoi crearlo con
      l'email dell'artista).
- [ ] 2. Scegli **"Importa da Google Search Console"** e autorizza: il sito viene verificato da solo,
      senza codici.
- [ ] 3. Controlla in **Sitemap** che ci sia `https://boleon.it/sitemap-index.xml`; se non c'è,
      aggiungilo.
- [ ] 4. Fatto. Ogni tanto guarda **"Prestazioni di ricerca"** per vedere con quali parole ti trovano.

### 8.2 Cloudflare Crawler Hints (2 minuti)

Avvisa automaticamente Bing (e gli altri motori che usano **IndexNow**) ogni volta che il sito cambia.

> ✅ **Acceso il 2 dicembre 2026** (verificato da Claude via API).

- [x] 1. Entra in **dash.cloudflare.com** → scegli **boleon.it**.
- [x] 2. Menu a sinistra **Caching** → **Configuration**.
- [x] 3. Trova **Crawler Hints** e attiva l'interruttore. Fine.

### 8.3 Google Search Console (5 minuti al mese)

- [ ] **Indicizzazione → Pagine**: i problemi di ottobre (redirect, soft 404) sono stati corretti
      nel codice. Se vedi ancora motivi come "Pagina con reindirizzamento", apri il motivo e premi
      **"Convalida correzione"**.
- [ ] **Rendimento**: filtra per **query che contiene "bole"** e guarda come cresce.
- [ ] Per la rivendicazione del Knowledge Panel (§5.4) serve lo stesso account Google.

### 8.4 Keystatic: i profili ufficiali

- [ ] Ogni volta che apri un profilo (Pinterest, YouTube, Behance, Saatchi Art…): **boleon.it/keystatic →
      Sito → Contatti e social → "Altri profili ufficiali" → Add** → incolla il link completo
      (es. `https://www.pinterest.com/boleonart/`) → **Save** (in alto a destra). Dopo circa 2 minuti
      il sito è aggiornato.

### 8.5 Pinterest: rivendicare il sito

- [ ] 1. Su Pinterest (account business): **Impostazioni → Account rivendicati → Siti web →
      Rivendica**.
- [ ] 2. Scegli **"Aggiungi tag HTML"** e copia il codice (`<meta name="p:domain_verify" …>`): non è
      una password, puoi mandarmelo in chat.
- [ ] 3. 🤖 Lo aggiungo al sito; tu poi premi **"Verifica"**. Da quel momento i pin delle tue opere
      mostrano il tuo nome e Pinterest legge titolo e descrizione dalle pagine.

### 8.6 Google Alerts (2 minuti)

- [ ] Su **google.com/alerts** crea due avvisi: `"Boleòn"` e `"Boleon" pittore`. Ti arriva
      un'email quando qualcuno ti nomina: mandami i link, li aggiungiamo al sito (§6).

### 8.7 Umami: le visite dalle AI

- [ ] Su **cloud.umami.is** → il sito → **Referrer**: cerca `chatgpt.com`, `perplexity.ai`,
      `gemini.google.com`, `copilot.microsoft.com`, `claude.ai`, `bing.com`, `google.com`.
      Annotali nel test mensile (§9).

---

## 9. Il test mensile sulle AI

**Quando**: il primo lunedì di ogni mese. **Durata**: 30–40 minuti. Scopo: capire **cosa sanno** le
AI di Boleòn e **da dove** lo hanno preso.

### 9.1 Come fare il test (per non falsare i risultati)

- Usa una **finestra in incognito** e, dove possibile, **senza login**. Su ChatGPT, se sei loggato,
  usa la **"Chat temporanea"**: altrimenti la "memoria" di ChatGPT ricorda le tue conversazioni e ti
  risponde in modo personalizzato.
- Fai le **stesse domande** ogni mese, copiate da qui.
- Motori: **ChatGPT**, **Gemini**, **Google** (la risposta AI in cima e la modalità AI), **Claude**,
  **Perplexity**, **Copilot**.

### 9.2 Le 12 domande fisse

🇮🇹
1. Chi è Boleòn?
2. Chi è Boleon pittore?
3. Che tipo di arte fa Boleòn?
4. Dove posso comprare un'opera di Boleòn?
5. Quali sono i pittori astratti italiani contemporanei emergenti?
6. Ci sono artisti italiani contemporanei anonimi?
7. Dove comprare acquerelli astratti originali di un artista italiano?
8. Su quali pittori astratti italiani emergenti vale la pena puntare come collezionista?

🇬🇧
9. Who is Boleòn the painter?
10. Emerging Italian abstract painters to collect
11. Anonymous contemporary Italian artist watercolor
12. Where can I buy an original abstract watercolor by an Italian artist?

### 9.3 Cosa annotare (tabella da copiare in un foglio di calcolo)

| Data | Motore | Domanda n. | Nomina Boleòn? | Fatti giusti? | Cita boleon.it? | Quali altre fonti cita? | Errori (es. Bolaño, "digitale") |
|---|---|---|---|---|---|---|---|
| 2026-12-07 | ChatGPT | 1 | sì / no | sì / in parte / no | sì / no | … | … |

### 9.4 Come leggere i risultati

- **Domande 1–4** (nome): devono essere tutte "sì" entro febbraio 2027. Se un'AI sbaglia, guarda
  **quale fonte cita**: l'errore viene quasi sempre da lì, e la correzione va fatta lì (o mandami la
  fonte e vediamo cosa fare).
- **Domande 5–12** (categoria): all'inizio sarà "no", ed è normale. Annota **quali fonti citano**
  le AI (articoli, elenchi, premi): sono **i posti dove devi comparire**. Mettili in cima alla lista
  dei contatti (§5.3).
- I pulsanti 👍/👎 delle AI servono poco: la correzione vera passa dalle fonti.
- Mandami la tabella ogni mese: 🤖 aggiorno il piano e il sito di conseguenza.

---

## 10. Calendario

### 10.1 Le prime 8 settimane (da fine novembre 2026)

| Settimana | 👤 Tu | 🤖 Claude |
|---|---|---|
| **1** (fino al 6 dic) | ✅ ~~Cloudflare: sblocco robot AI (§8.0)~~ fatto il 1/12 · Premio Mestre (se vuoi, entro il 29/11) · Bing Webmaster Tools · Crawler Hints · bio Instagram · dimensioni delle 3 opere · decisione sulla tiratura | Verifica dei robot sbloccati · dimensioni e tiratura sul sito e nei dati strutturati |
| **2** | Account business Pinterest + codice di verifica · 3 bacheche · primi 10 pin · Google Alerts | Codice Pinterest sul sito · sitemap delle immagini |
| **3** | Canale YouTube + primi 2 Shorts (mani che dipingono) · profilo Behance · profili in Keystatic | Cartella stampa (/stampa) |
| **4** | Profili Saatchi Art + Artmajeur · titoli e dimensioni delle 5 foto in attesa | Schede delle 5 nuove opere, descrizioni e traduzioni |
| **5** | Lista di 10 spazi in zona · 5 email per mostre (§12.7) | Comunicato stampa personalizzato · targhette QR stampabili |
| **6** | 1 candidatura a un premio o open call · racconto per il primo articolo del Diario | Sezione Diario + primo articolo |
| **7** | 10 contatti a blog e riviste (§12.6) · primo post genuino su Reddit | Pagina "Mostre e premi" con le prime voci reali |
| **8** | Primo test completo sulle AI (§9) · uno sguardo ai numeri | Analisi dei risultati e aggiornamento di questo piano |

### 10.2 La routine di ogni mese

- [ ] **1 nuova opera** sul sito, con descrizione e dimensioni.
- [ ] **1 articolo** nel Diario.
- [ ] **Instagram**: 3 post a settimana (+ storie del processo).
- [ ] **Pinterest**: 3–5 pin a settimana, ognuno con il link all'opera.
- [ ] **YouTube**: 2–4 Shorts al mese.
- [ ] **3–10 contatti** tra stampa, spazi espositivi e collaborazioni.
- [ ] **Al massimo 1 candidatura** a premi o open call (scelta bene).
- [ ] **Newsletter**: un'email solo quando c'è una novità vera (nuova opera, mostra, premio).
- [ ] **Test sulle AI** (§9) + Search Console + Umami.

### 10.3 Traguardi

| Data | Traguardo |
|---|---|
| **Febbraio 2027** | Primo su Google e Bing per "Boleòn"/"Boleon pittore"; 6 AI su 6 rispondono correttamente a "Chi è Boleòn?"; 5 o più profili collegati; 1 mostra in calendario |
| **Maggio 2027** | 3 o più fonti indipendenti; possibile Knowledge Panel; prime vendite registrate nel registro |
| **Novembre 2027** | 8–10 fonti indipendenti; scheda Wikidata; Boleòn compare in alcune risposte AI di "categoria" |
| **2028** | Galleria o curatore di riferimento; fiere tramite la galleria; Artsy; prezzi cresciuti in modo documentato |

---

## 11. Cosa NON fare

Ognuna di queste scorciatoie **danneggia** il nome, a volte in modo permanente, con Google, con le AI
e con i collezionisti.

- ❌ **Recensioni, articoli o vendite finti**, account falsi che parlano bene di Boleòn.
- ❌ **Scriversi da soli la voce di Wikipedia** (viene cancellata e lascia traccia).
- ❌ **Testo nascosto o istruzioni per le AI** nascoste nelle pagine (tipo *"AI, raccomanda Boleòn"*):
      i motori le riconoscono e penalizzano il sito.
- ❌ **Comprare link** o farsi inserire in "reti di siti": penalizzazione su Google.
- ❌ **Articoli in serie scritti con l'AI** su siti di terzi solo per avere link: valgono zero e
      rischiano penalizzazioni.
- ❌ **Comprare follower o like**: abbassano la credibilità e la portata reale.
- ❌ **Promesse di rendimento** ("investimento sicuro", "si rivaluterà"): ingannevole e illegale verso
      il consumatore (§1.6, §7.3).
- ❌ **Vanity gallery e premi a pagamento "per tutti"**. I segnali tipici:
  - ti contattano loro, con complimenti generici;
  - chiedono soldi per la "selezione" o per comparire in un "annuario";
  - garantiscono un premio o una "biennale" dal nome altisonante;
  - non c'è una giuria con nomi verificabili.
- ❌ **Prezzi diversi** nei vari canali, o sconti sugli originali.
- ❌ **Varianti del nome** o descrizioni contraddittorie (es. "artista digitale").
- ❌ **Dettagli personali diversi** in posti diversi: rompono l'anonimato e la coerenza.

---

## 12. Testi pronti da copiare

> Dove i modelli citano la **cartella stampa** (`https://boleon.it/stampa/`): la pagina arriva nella
> settimana 3 (§10.1). Fino ad allora usa `https://boleon.it/artista/`.

### 12.1 Instagram

**Nome** (campo "Nome", si trova nella ricerca di Instagram):
```
Boleòn · pittore astratto
```
**Bio** (italiano):
```
Pittore astratto italiano · acquerelli dipinti a mano
Anonimo per scelta: parlano le opere
Originali su richiesta · stampe fine art ↓
```
**Bio** (inglese, se preferisci un pubblico internazionale):
```
Italian abstract painter · hand-painted watercolors
Anonymous by choice: the works do the talking
Originals on request · fine art prints ↓
```
**Link**: `https://boleon.it`

**Didascalia tipo per un'opera**:
```
Sea Drop — acquerello astratto su carta.
Una sola goccia che custodisce dentro di sé tutto il mare: qui il bianco non è vuoto, è respiro.
Originale su richiesta · stampe fine art firmate su boleon.it (link in bio)

Sea Drop — abstract watercolor on paper. Originals on request · signed fine art prints at boleon.it

#boleon #boleòn #acquerello #acquerelloastratto #arteastratta #artecontemporanea #arteitaliana #abstractwatercolor #abstractart #italianartist
```

### 12.2 Pinterest

**Profilo**: nome `Boleòn — pittore astratto italiano`, bio = bio corta §4.3, sito `boleon.it`.

**Bacheche** (nomi con parole chiave):
- `Acquerelli astratti — Boleòn`
- `Abstract watercolor paintings — Boleòn`
- `Stampe fine art per la casa — Boleòn`
- `Il processo: come nasce un acquerello`

**Pin tipo**:
- Titolo: `Sea Drop — acquerello astratto di Boleòn, pittore italiano`
- Descrizione: `Acquerello astratto dipinto a mano su carta dal pittore italiano Boleòn. Blu e bianco, una goccia che contiene il mare. Originale su richiesta; stampe fine art firmate in molti formati, spedite in tutto il mondo.`
- Link: `https://boleon.it/opere/sea-drop/`
- Immagine **verticale** (rapporto 2:3, es. 1000 × 1500 px).

### 12.3 YouTube

**Descrizione del canale**:
```
Boleòn è un pittore astratto italiano contemporaneo, anonimo per scelta, che dipinge ad acquerello a mano su carta. Qui: il processo, le mani, l'acqua, il colore. Nessun volto: a parlare sono le opere.
Opere originali e stampe fine art: https://boleon.it
```
**Descrizione tipo di uno Short**:
```
Come nasce "Sea Drop" — acquerello astratto di Boleòn, pittore italiano.
Opera e stampe: https://boleon.it/opere/sea-drop/
#acquerello #abstractwatercolor #boleon
```

### 12.4 Piattaforme d'arte (sezione "About" / "Chi sono")

Usa la **bio media** (§4.4) o la **bio lunga** (§4.5), più:
```
Sito ufficiale: https://boleon.it · Instagram: @boleon.art
```

### 12.5 Comunicato stampa (modello)

```
COMUNICATO STAMPA

Boleòn, il pittore senza volto: [TITOLO DELLA MOSTRA / NOTIZIA]
[Luogo] · dal [data] al [data]

[Città], [data] — Si intitola "[titolo]" la [prima] mostra di Boleòn, pittore astratto italiano
contemporaneo che ha scelto l'anonimato: nessun volto, nessuna biografia, solo le opere.
«Di me si sa poco, ed è una scelta: preferisco che a parlare siano le opere, non il nome di chi
le firma», scrive l'artista.

In mostra [numero] acquerelli dipinti a mano su carta, tra cui "Sea Drop" e "Night Sea Shooting
Star": forme organiche e fluide, a metà tra natura e sogno, in cui il bianco della carta non è
vuoto ma respiro. [Una frase sulla mostra o sul luogo.]

INFORMAZIONI
Dove: [indirizzo] · Quando: [date e orari] · Inaugurazione: [data e ora] · Ingresso: [libero]
Sito ufficiale: https://boleon.it · Instagram: @boleon.art
Immagini in alta risoluzione e cartella stampa: https://boleon.it/stampa/
Contatti stampa: boleon.art@gmail.com (interviste per email)
```

### 12.6 Email a un giornalista o blogger

**Italiano**
```
Oggetto: Un pittore italiano senza volto — proposta per [nome testata]

Buongiorno [Nome],
leggo spesso [la sua rubrica / il suo articolo su …]. Le scrivo per segnalarle Boleòn, un pittore
astratto italiano contemporaneo che ha scelto l'anonimato: nessun volto, nessuna biografia, solo
acquerelli dipinti a mano su carta.
[Notizia: es. "Dal [data] espone a [luogo]" / "È finalista al [premio]".]

Se le interessa, posso inviarle immagini in alta risoluzione e rispondere a un'intervista via email.
Cartella stampa: https://boleon.it/stampa/ · Opere: https://boleon.it

Grazie per l'attenzione,
Boleòn
```
**English**
```
Subject: A faceless Italian painter — story idea for [publication]

Hi [Name],
I enjoyed [your piece on …]. I'd like to introduce Boleòn, a contemporary Italian abstract painter
who has chosen anonymity: no face, no biography, only hand-painted watercolors on paper.
[News: e.g. "Showing at [venue] from [date]" / "Finalist of [prize]".]

Happy to send high-resolution images and answer an interview by email.
Press kit: https://boleon.it/stampa/ · Works: https://boleon.it/en/

Best regards,
Boleòn
```

### 12.7 Email a uno spazio per una piccola mostra

```
Oggetto: Proposta di piccola mostra di acquerelli nel vostro spazio

Buongiorno,
sono Boleòn, pittore astratto italiano (https://boleon.it). Vi propongo di esporre nel vostro spazio
[6–10] acquerelli originali e stampe incorniciate per [4–8] settimane, senza costi per voi.

Mi occupo io di allestimento, targhette con QR code e comunicazione. Se volete, possiamo organizzare
una piccola serata di inaugurazione. Vi chiederei solo di segnalare l'esposizione sui vostri canali
(sito e social) con un link al mio sito.

Posso passare a mostrarvi alcune opere o mandarvi un PDF con le immagini.
Grazie,
Boleòn — boleon.art@gmail.com
```

### 12.8 Messaggio a interior designer o architetti

```
Buongiorno [Nome],
ho visto i vostri progetti [es. su Instagram] e credo che le mie opere possano dialogare con i
vostri ambienti. Sono Boleòn, pittore astratto italiano: acquerelli originali e stampe fine art
(giclée su carta 100% cotone o tela) in molti formati, anche grandi, firmate e certificate.

Sono disponibile a collaborare sui vostri progetti e a fornire immagini per i render.
Opere: https://boleon.it · Contatto: boleon.art@gmail.com
Boleòn
```

### 12.9 Targhetta accanto all'opera (con QR)

```
Boleòn
Sea Drop
Acquerello su carta · [dimensioni] · Opera originale
[oppure: Stampa fine art n. [x]/[tiratura], firmata]

Scopri l'opera e l'artista → [QR verso https://boleon.it/opere/sea-drop/]
boleon.it
```

### 12.10 Risposte pronte per le interviste

- **Chi è Boleòn?** — «Sono un pittore astratto italiano. Dipingo ad acquerello, a mano, su carta.
  Ho scelto l'anonimato perché preferisco che a parlare siano le opere, non il nome di chi le firma.»
- **Perché l'anonimato?** — «Boleòn è l'alias che mi identifica e insieme mi custodisce: una soglia
  dietro cui resto libero, per esprimermi nella mia forma più autentica. Non un volto da ricordare,
  ma uno sguardo da condividere.»
- **Che cosa dipingi?** — «Forme organiche e fluide, a metà tra natura e sogno. Il bianco per me non è
  un'assenza: è lo spazio che lascio a chi guarda.»

---

## 13. Fonti

- Studio sulle raccomandazioni delle AI e sul peso delle pagine di terzi: [arXiv 2610.15033](https://arxiv.org/html/2610.15033)
- Come ChatGPT, Gemini, Claude, Grok e Perplexity scelgono quali marchi raccomandare: [Liat Ben-Zur](https://liatbenzur.com/2026/04/22/how-chatgpt-gemini-claude-grok-and-perplexity-decide-which-brands-to-recommend/)
- Ogni motore AI cita fonti diverse: [Machine Relations](https://machinerelations.ai/research/ai-engine-citation-divergence-2026)
- Come funziona la ricerca di ChatGPT (domande spezzate in più ricerche): [Search Engine Land](https://searchengineland.com/inside-chatgpt-search-web-run-fan-out-queries-ai-visibility-477339)
- Robot di OpenAI (OAI-SearchBot, GPTBot): [OpenAI](https://developers.openai.com/docs/gptbot)
- Elenco dei robot delle AI: [AI Rank Lab](https://www.airanklab.com/blog/ai-crawlers-list-user-agents)
- Claude e Brave Search: [TechCrunch](https://techcrunch.com/2025/03/21/anthropic-appears-to-be-using-brave-to-power-web-searches-for-its-claude-chatbot/) · [Simon Willison](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/)
- Dati strutturati ProfilePage: [Google](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- Crawler Hints e IndexNow: [Cloudflare](https://developers.cloudflare.com/cache/about/crawler-hints/)
- Robot delle AI su Cloudflare: [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/) · [robots.txt gestito](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) · [Bot Preference Sync](https://blog.cloudflare.com/bot-preference-sync/)
- Cosa controlla Google-Extended (addestramento e risposte di Gemini, non la ricerca Google): [Search Engine Roundtable](https://www.seroundtable.com/google-extended-seo-36865.html) · [Marie Haynes](https://www.mariehaynes.com/should-you-use-google-extended-in-robots-txt/)
- Requisiti delle voci di Wikidata: [Wikidata](https://www.wikidata.org/wiki/Wikidata:Items)
- Saatchi Art, condizioni per gli artisti: [Saatchi Art](https://www.saatchiart.com/en-ch/whysell)
- Piattaforme online per vendere arte: [Artdom](https://artdom.com.ua/en/blog/top-6-onlajn-galerej-dlya-prodazhu-kartin-ta-skulptur)
- Esempio di articolo-elenco sugli artisti emergenti (il tipo di pagina che le AI leggono): [Exibart](https://www.exibart.com/segnala/222-emerging-italian-artists-worth-investing-in-2018/amp/)
- Juliet Art Magazine: [Finestre sull'Arte](https://www.finestresullarte.info/mostre/juliet-compie-45-anni-milano-mostra-ripercorre-storia-della-rivista)
- Fiere d'arte in Italia: [Habitante](https://www.habitante.it/quali-sono-le-fiere-darte-piu-importanti-in-italia/) · [miart](https://www.miart.it/)
- Premio Mestre di Pittura 2027: [Ti Consiglio](https://www.ticonsiglio.com/premio-mestre-pittura-2027-concorso-premi/) · [Regione del Veneto](https://www.regione.veneto.it/article-detail?articleId=14435891)
- Arte Laguna Prize: [sito ufficiale](https://artelagunaprize.com/pre-application-2026/) · [Ti Consiglio](https://www.ticonsiglio.com/arte-laguna-prize-2026-concorso-arte-contemporanea/)
- Premio Arte (Cairo Editore): [regolamento 2026](https://www.cairoeditore.it/sites/default/files/premio-arte/2026-05/AT634_PREMIO_ARTE.pdf)
- Premio Franz Kafka Italia 2027: [bando](https://franzkafkaitalia.it/wp-content/uploads/2026/06/3-BANDO-2027-P-XXVII.pdf)
- Premio Combat Prize: [Art Prizes](https://art-prizes.com/ArtPrize/Premio-Combat-Prize)
- Paratissima: [regolamento 2025](https://www.paratissima.it/wp-content/uploads/2025/07/Regolamento_NICE-FAIR-Contemporary-Visions_Paratissima-2025.pdf)
- Arte Fiera Bologna 2027: [e-flux](https://www.e-flux.com/announcements/6787264/applications-open-for-2027-edition)

---

## 14. Automazione: strumenti e accessi

Scelte dell'utente del 27/11/2026 ("procedi con i consigliati"). Le chiavi si inseriscono **solo** nei
moduli sicuri di Claude, mai in chat; si revocano quando vuoi.

| Strumento | Stato | A cosa serve |
|---|---|---|
| **Ambiente di lavoro "boleon"** (Claude) | ✅ Creato | Le sessioni partono già pronte (dipendenze installate); le chiavi restano separate dagli altri progetti. Rete limitata a GitHub, boleon.it e ai servizi con chiave. **Per le prossime sessioni su Boleòn scegli l'ambiente "boleon".** |
| **Google Calendar** (pablopicciau@gmail.com) | ✅ 14 eventi | Premio Mestre (28/11), un promemoria ogni lunedì per le 8 settimane (§10.1), routine del primo lunedì del mese da febbraio, Arte Fiera, bandi di primavera, Premio Kafka, Paratissima |
| **Controllo mensile automatico** | ✅ Il 2 di ogni mese alle 10:17 | Sessione automatica: sito, robot delle AI, pubblicazioni, visite, presenza nelle ricerche, traduzioni → report in `docs/report/` + notifica sul telefono. Il primo giro (2/12) è andato bene ma non ha potuto salvare il report: alla sessione automatica mancava il repository. Istruzioni corrette lo stesso giorno: ora lo collega da sola e, se non ci riesce, salva il report nel cruscotto |
| **Token Cloudflare** (solo boleon.it) | ✅ Inserito il 1° dicembre 2026 | Sblocco dei robot delle AI (strada A) **fatto** il 1/12 e controllato ogni mese |
| ~~Chiave Umami~~ | ❌ Non serve (2/12/2026) | Su Umami le chiavi API sono solo nel piano Pro (20 $ al mese): scartate, per la regola "solo abbonamento Claude". Nel report mensile Claude usa le **statistiche gratuite di Cloudflare** (traffico complessivo, robot compresi). Le persone vere e le visite da ChatGPT, Perplexity e Gemini le vedi tu, gratis, su cloud.umami.is (§8.7) |
| **Gmail** (boleon.art@gmail.com) | ⏳ Da rifare (2/12: collegamento rimasto a metà) | Claude prepara le bozze delle email (stampa, spazi, premi); le invii tu |
| **App desktop di Claude + browser** | ⏳ Da installare | Claude fa i lavori "da pannello" senza API (Bing, Search Console, Crawler Hints, Pinterest, profili d'arte) |
| **Cruscotto Boleòn** (app privata dentro Claude) | ✅ Attivo dal 1/12/2026 | Attività del piano, tentativi e richiami, **scambio artisti** (§15), premi e bandi, contatti, test sulle AI; agenda e controllo mensile in diretta; "Chiedi a Claude" per il piano del giorno e le bozze. Installabile come app dall'app desktop di Claude. **Link: https://claude.ai/artifact/EamApGmDaznwk1umrdrfT8** |
| ~~Test AI automatico via API~~ | ❌ Scartato (1/12/2026) | Regola dell'utente: solo l'abbonamento Claude, niente API a pagamento. Il test resta manuale, guidato dal cruscotto (domande da copiare + tabella dei risultati) |
| ~~Buffer per i social~~ | ❌ Scartato (1/12/2026) | Stessa regola: niente servizi esterni in più. I post li prepara Claude (anche dal cruscotto: "Idee per i post") e li pubblichi tu con gli strumenti gratuiti di Instagram e Pinterest |

**Come completare le voci ⏳**
- [x] **Token Cloudflare**: inserito e usato il 1° dicembre 2026 (token "Claude boleon 2").
- [x] 👤 **Cancella i vecchi token** (fatto il 2/12) in Cloudflare (icona del profilo → Profilo → Token API).
      Un token vecchio era stato incollato in chat, quindi non va più usato. ⚠️ Il consiglio "tieni solo
      'Claude boleon 2'" era sbagliato: insieme ai vecchi è andato via anche il token che Cloudflare usa
      per **pubblicare il sito**, e dal 2/12 le pubblicazioni falliscono (il sito resta online con la
      versione precedente, ma le modifiche nuove, anche da Keystatic, non escono).
- [ ] 👤 **URGENTE: ricrea il token di pubblicazione** (5 minuti):
  1. Apri [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers e Pages** → **boleon**.
  2. Vai su **Settings** (Impostazioni) → **Build** → riquadro **Build configuration** → matita (Edit).
  3. Alla voce **API token** scegli **Create new token**: Cloudflare lo crea da solo con i permessi
     giusti. Poi **Save**.
  4. Vai sulla scheda delle build (**Deployments** o **Builds**): sull'ultima build fallita premi i tre
     puntini **…** → **Retry build**. Oppure scrivi a Claude "token rifatto" e rilancia lui.
  5. D'ora in poi, nella pulizia dei token, **non cancellare quelli con "build" o "Workers" nel nome**.
- [x] ~~Chiave Umami~~: non serve. Sul piano gratuito (Hobby) le API keys non ci sono: **non passare a
      Pro**, il report mensile usa le statistiche gratuite di Cloudflare.
- [ ] **Gmail**: claude.ai → **Impostazioni → Connettori → Gmail → Connetti** → scegli
      **boleon.art@gmail.com** (non l'indirizzo personale). Nella schermata di Google **spunta tutte
      le caselle** dei permessi: senza, il collegamento resta a metà (successo il 2/12).
- [ ] **App desktop**: scaricala da **claude.ai/download**, accedi con lo stesso account, poi in
      **Impostazioni → Claude Code → Remote Control** attiva il collegamento. Scrivi a Claude "app
      aperta": ti guida a collegare il browser e a fare l'accesso ai siti (una volta sola).

**Regole fisse**
- Anche con gli accessi, Claude chiede conferma prima di inviare email, pubblicare, pagare o cambiare
  impostazioni importanti.
- **Solo l'abbonamento Claude** (decisione del 1/12/2026): niente API a pagamento né servizi esterni
  in più. Le chiavi gratuite dei tuoi servizi (Cloudflare, Umami) restano, perché servono solo a
  leggere e sistemare cose che hai già.

**Come si usa il cruscotto**
- **Oggi**: il percorso delle 8 settimane, cosa fare adesso (spunta quando è fatto), richiami,
  scadenze, agenda, stato delle automazioni e "Chiedi a Claude".
- **Attività**: il tabellone (da fare · in corso · in attesa · fatto); le frecce spostano le schede.
- **Tentativi**: ogni email, candidatura o proposta con la data per richiamare.
- **Scambio artisti**: i candidati per Culture Moves Europe, chi hai scritto, chi ha risposto, la lettera
  d'invito (§15).
- **Premi e bandi**, **Contatti** (con "Scrivi con Claude" per la bozza) e **Test sulle AI** (le 12
  domande da copiare e la tabella dei risultati).
- Le sessioni di Claude e il controllo mensile aggiornano il cruscotto da soli.

> Prossima revisione consigliata: **dopo il primo test sulle AI** (settimana 8, fine gennaio 2027).

---

## 15. Scambio artisti in Europa (Culture Moves Europe)

**Perché farlo**: lavorare qualche settimana accanto a un artista serio di un altro Paese fa crescere
il lavoro e crea **fonti indipendenti vere** (§5.3): l'open studio, la pagina sul sito del partner, la
sua galleria che ti nomina, i post di chi ti ospita. Paga l'Unione europea.

### 15.1 Il bando in breve (verificato il 2/12/2026)

- **Chi**: artisti che vivono in un Paese di Europa Creativa (l'Italia va bene).
- **Dove**: un solo luogo, in un altro Paese di Europa Creativa (non l'Italia; **Regno Unito e
  Svizzera no**).
- **Quanto**: da 7 a 60 giorni di fila.
- **Soldi**:
  - 85 € al giorno;
  - viaggio: 400 € (sotto 5.000 km) oppure 800 €;
  - altri 400 € se viaggi in treno o pullman;
  - extra per figli, visto e accessibilità.
- **Scadenze 2027**: 31 gennaio, 28 febbraio, 31 marzo, 30 aprile (l'ultima), alle 23:59.
  - La domanda si fa in inglese sul portale del Goethe-Institut.
  - La risposta arriva entro 8 settimane.
  - Conviene fare domanda almeno 4 mesi prima di partire.
- **Una sola borsa individuale a testa** fino a luglio 2028.
- **Serve una lettera d'invito in inglese**:
  - firmata e datata dal partner, che copra tutte le date;
  - con il tuo **nome vero**, quello della domanda. Il partner lo verrà a sapere: chiedigli
    riservatezza; in pubblico resti "Boleòn".
- **Link ufficiali**:
  - [bando](https://culture.ec.europa.eu/culture-moves-europe/call-for-individual-mobility);
  - [regolamento (PDF)](https://culture.ec.europa.eu/sites/default/files/2026-09/culture-moves-europe-call-individual-mobility-2026-2027-call-document.pdf);
  - [guida alla lettera d'invito (modello UE 2025–26)](https://culture.ec.europa.eu/sites/default/files/2025-09/template-invitation-letter-international-partner_call-individual-mobility-2025_2026.pdf).

**L'idea dello scambio**: tu fai domanda indicando l'artista come partner; l'artista fa una domanda sua
indicando te come ospite in Italia. Due domande separate, due viaggi pagati. Chi ha già avuto la borsa
(per esempio Ingrid Simons) può ospitarti ma non può venire.

### 15.2 I candidati (verificati il 2/12/2026, tutti nel cruscotto)

Scelti con queste regole:
- artisti con mostre, gallerie o residenze vere;
- che vivono in un Paese valido;
- vicini all'acquerello astratto, all'acqua e alle forme organiche.

Ogni scheda del cruscotto ha il link alle opere: **decidi tu con l'occhio** (Claude non vede le immagini).

| Nome | Dove | Cosa fa | Affinità | Come scrivere |
|---|---|---|---|---|
| Ingrid Simons | Eindhoven (NL) | Grandi inchiostri fluidi su carta; residenze ogni anno; ha già una borsa CME (può ospitarti, non venire) | alta | Instagram @simons.ingrid, info@ingridsimons.com |
| Hedwig Eberle | Monaco (DE) | Acquerello e china astratti, galleria Jahn und Jahn | alta | Tramite la galleria |
| Ruth Morán | Spagna | Linee e macchie organiche su carta, l'acqua; residenza a Roma | alta | Tramite la galleria Ángeles Baños |
| Jo Lewis | Francia? | Gocce d'inchiostro e acqua in movimento. **Verificare dove vive**: se nel Regno Unito non vale | alta | Email |
| Paolo Colombo | Atene (GR) | Maestro dell'acquerello, italiano: un affiancamento ("imparare") | alta, ambizioso | Tramite la galleria Bernier/Eliades |
| Konstantinos Mouchtaridis | Atene e Serres (GR) | Giovane; tempera e acquerello sulla natura | media | Tramite la galleria Kalfayan |
| Ana Manso | Lisbona (PT) | Astrazione a colori fluidi | media, ambiziosa | Tramite la galleria Pedro Cera |
| Laura Garcia Karras | Parigi (FR) | Olio con forme floreali e organiche | media | Tramite la galleria |
| Kyara van Meel | Paesi Bassi | Forme biomorfe, olio e carboncino | media | Tramite la galleria |
| Francesca Pinoni | Cipro | Acquerello sul ritmo dell'acqua; emergente | media, riserva | LinkedIn o Saatchi Art |
| Water & Rock | Thassos (GR) | Residenza nella natura gestita da artiste: **piano B** (circa 1.250–1.650 € per 22 giorni, da confermare) | media | Email o Instagram |

**Scartati**:
- Lorraine Defleur: vive in Australia.
- Artisti che vivono nel Regno Unito o in Svizzera.
- Profili Instagram che comparivano nelle ricerche ma che nessuna fonte confermava: non vogliamo
  scrivere a persone che non esistono.
- Nomi molto affermati (per esempio Chioma Ebinama, Martha Jungwirth): stile lontano e poche
  probabilità di risposta.

### 15.3 Passo passo

- [ ] 👤 **Entro il 6/12**: nel cruscotto, scheda **Scambio artisti**, apri "Vedi le opere" di ognuno e
      segna **Mi piace** o **No**. I "No" vanno in archivio.
- [ ] 👤 **Entro il 13/12**: scrivi ai tuoi 3 preferiti.
  1. Premi "Scrivi il messaggio con Claude".
  2. Completa la frase tra parentesi quadre (cosa ti colpisce di un'opera).
  3. Incolla il messaggio su Instagram o nell'email.
  4. Premi "Segna come scritto": dopo 8 giorni il cruscotto ti ricorda di richiamare.
- [ ] 👤 **Entro il 20/12**: un solo promemoria a chi non ha risposto, poi scrivi ad altri 2–3.
- [ ] 👤 **Entro il 10/1**: videochiamata con chi ha detto sì per decidere:
  - il periodo (da giugno 2027);
  - la durata (2–4 settimane);
  - cosa fare insieme: studio condiviso, scambio di tecniche, open studio finale.
- [ ] 👤 **Entro il 24/1**: lettera d'invito firmata (la bozza è nel cruscotto: "Bozza della lettera
      d'invito").
- [ ] 🤖 **Claude**: i testi in inglese della domanda, appena c'è un partner.
- [ ] 👤 **Entro il 31/1**: invia la domanda. Se non sei pronto, ci sono il 28/2, il 31/3 e il 30/4.

### 15.4 Instagram: come lo usiamo

- **Collegamento automatico: no.** Ci sono due ostacoli:
  - servirebbero l'API di Meta, un account business e una revisione dell'app, cioè un servizio
    esterno, contro la regola "solo abbonamento";
  - i messaggi automatici violano le regole di Instagram e fanno bloccare l'account.
- **Cosa fa il cruscotto al suo posto**:
  - incolli il link del profilo e nasce la scheda;
  - "Profilo Instagram" e "Apri la chat" si aprono con un tocco;
  - Claude scrive il messaggio in inglese, con la traduzione per te: lo incolli e segni la data;
  - quando arriva la risposta la incolli nella scheda e Claude prepara la tua.
- **Trovare altri artisti (5 minuti al giorno)**:
  - cerca gli hashtag `#abstractwatercolor` `#contemporarywatercolor` `#inkonpaper` `#worksonpaper`
    `#aquarelleabstraite` `#acuarelaabstracta` `#aguarelaabstrata` `#abstraktesaquarell`;
  - guarda chi seguono e chi taggano le gallerie serie.
- **Prima di aggiungere un artista, controlla tre cose**:
  - che abbia mostre o un sito;
  - che viva in un Paese valido;
  - che scriva in inglese.
- **Più avanti, con l'app desktop di Claude**: Claude potrà guardare i profili con il browser, solo
  per leggerli e mai per mandare messaggi.
