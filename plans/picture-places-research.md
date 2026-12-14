# Dutch A2 Everyday Vocabulary Research: Supermarket & Public Transport

## 1. Purpose & Scope

This document summarizes the web research and curation criteria behind `scripts/picturePlacesData.js` and `images/picture-places/`. The goal is a set of **62 distinct, concrete, visually recognizable A2-level everyday Dutch nouns** split across two high-utility daily domains:

- **Supermarket (`supermarket`, 36 items):** Shopping equipment, checkout & payment items, packaging/containers, bakery/dairy/pantry staples, and fresh fruit & vegetables.
- **Public Transport (`transport`, 26 items):** Transit vehicles, travel cards & tickets, station/stop infrastructure, and wayfinding/signage objects.

Every item uses a **singular Dutch noun with its definite article (`de` or `het`)**, paired with an original vector illustration (`images/picture-places/<id>.svg`) free of written Dutch/English answer labels.

---

## 2. Credible Sources Consulted

1. **DUO / Rijksoverheid — Official Inburgeringsexamen (A2) Overview & Practice Materials**
   - [Inhoud taalexamens A2, B1, B2 — inburgeren.nl](https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp)
   - [Oefenen voor examens — inburgeren.nl](https://www.inburgeren.nl/examen-doen/oefenen.jsp)
   - **What it establishes:** Official A2 *Lezen*, *Luisteren*, *Schrijven*, *Spreken*, and *KNM* exams focus on practical everyday situations in the Netherlands, including shopping (*boodschappen doen*, checkout/payment, store signs/offers) and using public transport (*openbaar vervoer*, planning journeys, checking in/out, delays). Note: Official DUO materials do not publish a ranked "most asked" vocabulary frequency list, so no unsupported frequency claims are made here.

2. **Nederlandse Taalunie — Officiële Spelling & Grammatica (`woordenlijst.org`)**
   - [Woordenlijst Nederlandse Taal (Groene Boekje) — woordenlijst.org](https://woordenlijst.org/)
   - **What it establishes:** Authoritative Dutch orthography, compound spelling (*boodschappentas*, *kassabon*, *winkelwagen*, *kaartautomaat*, *dienstregeling*, *fietsenstalling*, *wachtruimte*), and noun gender/pluralization.

3. **Woorden.org & Mijnwoordenboek.nl — Dutch Article (`de`/`het`) & Definition Verification**
   - [Woorden.org — Nederlands woordenboek](https://www.woorden.org/)
   - [Mijnwoordenboek.nl — Incheckpaal](https://www.mijnwoordenboek.nl/)
   - **What it establishes:** Verified definite articles (`de` vs. `het`) and singular countable vs. mass-noun forms (e.g., *het winkelmandje*, *het schap*, *het prijskaartje*, *het pak*, *het blik*, *het brood*, *het ei*, *het station*, *het perron*, *het spoor*, *het poortje*, *het loket*, *het treinkaartje*, *het vertrekbord*, *het stoplicht* vs. *de winkelwagen*, *de kassa*, *de zelfscankassa*, *de pinpas*, *de kassabon*, *de weegschaal*, *de incheckpaal*, *de OV-chipkaart*, *de bushalte*, *de veerpont*, *de roltrap*, *de lift*, *de uitgang*).

4. **NT2 TaalMenu — A2 Thematic Vocabulary Practice**
   - [NT2 TaalMenu — Niveau A2](https://nt2taalmenu.nl/)
   - **What it establishes:** Core A2 thematic groupings for *Boodschappen & Supermarkt*, *Eten & Drinken*, and *Vervoer* (store navigation, checkout/payment phrases, produce/staples, transit modes, stops, and transfers).

5. **Dutch Public Transport Operators & Journey Planners (`ns.nl`, `ov-chipkaart.nl`, `9292.nl`)**
   - [NS — In- en uitchecken](https://www.ns.nl/reizen/in-en-uitchecken)
   - [OV-chipkaart — In- en uitchecken](https://www.ov-chipkaart.nl/nl/reizen-met-ov-chipkaart/in-%20en%20uitchecken)
   - [9292 — Openbaar vervoer reisplanner](https://9292.nl/)
   - **What it establishes:** Authentic Dutch transit terminology in daily use across the Netherlands (*de trein*, *de bus*, *de tram*, *de metro*, *de veerpont*, *het perron*, *het spoor*, *de halte* / *de bushalte*, *het poortje*, *de incheckpaal*, *de kaartautomaat*, *de OV-chipkaart*, *het treinkaartje*, *de dienstregeling*).

---

## 3. Vocabulary Curation & Pedagogical Rules

1. **Concrete & Visually Distinct Objects:** Abstract concepts (e.g., *de aanbieding*, *de vertraging*) and plural-only nouns (e.g., *de boodschappen*) were excluded in favor of concrete singular objects whose illustration is immediately identifiable without text clues.
2. **Zero Answer Text in Illustrations:** Every SVG in `images/picture-places/` avoids Dutch or English answer words and titles inside the graphic. Only universal symbols (e.g., `€` on a price tag, contactless wave icon on a card/reader, arrow/running-figure ISO exit pictogram, numeric clock/platform numbers) appear where realistic for signage or cards.
3. **Neutral English `imageAlt`:** Alt text describes the physical object/colors/scene in English without leaking the Dutch noun.
4. **Audio-Aligned `pronunciationTip`:** Tips focus on Dutch syllable stress, long vs. short vowels (`aa`/`ee`/`oo`/`uu` vs. `a`/`e`/`o`/`u`), diphthongs (`ij`/`ei`, `ui`, `au`/`ou`, `eu`), and Dutch consonants (`g`/`ch`, `sch`, `v`/`f`, `w`) alongside model audio listening cues—never invented English phonetic respellings.

---

## 4. Complete Item Inventory (62 Items)

### A. Supermarket (`supermarket` — 36 items)

| # | ID | Dutch | English | Category |
|---|---|---|---|---|
| 1 | `places-winkelwagen` | `de winkelwagen` | shopping cart | Shopping & Checkout |
| 2 | `places-winkelmandje` | `het winkelmandje` | shopping basket | Shopping & Checkout |
| 3 | `places-boodschappentas` | `de boodschappentas` | shopping bag | Shopping & Checkout |
| 4 | `places-kassa` | `de kassa` | checkout counter | Shopping & Checkout |
| 5 | `places-zelfscankassa` | `de zelfscankassa` | self-checkout kiosk | Shopping & Checkout |
| 6 | `places-pinpas` | `de pinpas` | debit card | Shopping & Checkout |
| 7 | `places-kassabon` | `de kassabon` | receipt | Shopping & Checkout |
| 8 | `places-prijskaartje` | `het prijskaartje` | price tag | Shopping & Checkout |
| 9 | `places-weegschaal` | `de weegschaal` | produce scale | Shopping & Checkout |
| 10 | `places-boodschappenlijst` | `de boodschappenlijst` | shopping list | Shopping & Checkout |
| 11 | `places-schap` | `het schap` | store shelf | Shopping & Checkout |
| 12 | `places-fles` | `de fles` | bottle | Packaging |
| 13 | `places-blik` | `het blik` | tin can | Packaging |
| 14 | `places-pot` | `de pot` | glass jar | Packaging |
| 15 | `places-doos` | `de doos` | cardboard box | Packaging |
| 16 | `places-brood` | `het brood` | loaf of bread | Bakery & Dairy |
| 17 | `places-kaas` | `de kaas` | cheese | Bakery & Dairy |
| 18 | `places-melk` | `de melk` | milk | Bakery & Dairy |
| 19 | `places-boter` | `de boter` | butter | Bakery & Dairy |
| 20 | `places-ei` | `het ei` | egg | Bakery & Dairy |
| 21 | `places-yoghurt` | `de yoghurt` | yogurt | Bakery & Dairy |
| 22 | `places-koffie` | `de koffie` | coffee | Pantry & Drinks |
| 23 | `places-thee` | `de thee` | tea | Pantry & Drinks |
| 24 | `places-appel` | `de appel` | apple | Fruit |
| 25 | `places-banaan` | `de banaan` | banana | Fruit |
| 26 | `places-sinaasappel` | `de sinaasappel` | orange | Fruit |
| 27 | `places-peer` | `de peer` | pear | Fruit |
| 28 | `places-aardbei` | `de aardbei` | strawberry | Fruit |
| 29 | `places-tomaat` | `de tomaat` | tomato | Vegetables |
| 30 | `places-komkommer` | `de komkommer` | cucumber | Vegetables |
| 31 | `places-wortel` | `de wortel` | carrot | Vegetables |
| 32 | `places-ui` | `de ui` | onion | Vegetables |
| 33 | `places-aardappel` | `de aardappel` | potato | Vegetables |
| 34 | `places-paprika` | `de paprika` | bell pepper | Vegetables |
| 35 | `places-sla` | `de sla` | lettuce | Vegetables |
| 36 | `places-vis` | `de vis` | fish | Fresh Counter |

### B. Public Transport (`transport` — 26 items)

| # | ID | Dutch | English | Category |
|---|---|---|---|---|
| 37 | `places-trein` | `de trein` | train | Vehicles |
| 38 | `places-bus` | `de bus` | bus | Vehicles |
| 39 | `places-tram` | `de tram` | tram | Vehicles |
| 40 | `places-metro` | `de metro` | subway train | Vehicles |
| 41 | `places-veerpont` | `de veerpont` | ferry | Vehicles |
| 42 | `places-fiets` | `de fiets` | bicycle | Vehicles |
| 43 | `places-ov-chipkaart` | `de OV-chipkaart` | public transport card | Tickets & Objects |
| 44 | `places-treinkaartje` | `het treinkaartje` | train ticket | Tickets & Objects |
| 45 | `places-kaartautomaat` | `de kaartautomaat` | ticket machine | Tickets & Objects |
| 46 | `places-koffer` | `de koffer` | suitcase | Tickets & Objects |
| 47 | `places-rugzak` | `de rugzak` | backpack | Tickets & Objects |
| 48 | `places-station` | `het station` | train station | Infrastructure |
| 49 | `places-perron` | `het perron` | platform | Infrastructure |
| 50 | `places-bushalte` | `de bushalte` | bus stop | Infrastructure |
| 51 | `places-spoor` | `het spoor` | railway track | Infrastructure |
| 52 | `places-poortje` | `het poortje` | ticket gate | Infrastructure |
| 53 | `places-incheckpaal` | `de incheckpaal` | check-in post | Infrastructure |
| 54 | `places-loket` | `het loket` | ticket counter | Infrastructure |
| 55 | `places-roltrap` | `de roltrap` | escalator | Infrastructure |
| 56 | `places-lift` | `de lift` | elevator | Infrastructure |
| 57 | `places-wachtruimte` | `de wachtruimte` | waiting room | Infrastructure |
| 58 | `places-fietsenstalling` | `de fietsenstalling` | bicycle parking | Infrastructure |
| 59 | `places-vertrekbord` | `het vertrekbord` | departure board | Signage |
| 60 | `places-dienstregeling` | `de dienstregeling` | timetable | Signage |
| 61 | `places-uitgang` | `de uitgang` | exit sign | Signage |
| 62 | `places-stoplicht` | `het stoplicht` | traffic light | Signage |
