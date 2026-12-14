# Picture-Object Dutch A2 Practice — Household Vocabulary Research & Design Plan

## 1. Vocabulary Research & Official Source Disclaimer

### No Official Frequency List Proved
Based on searches of DUO's official integration portal (`inburgeren.nl`) and Dutch NT2 learning platforms, **no official DUO or government-published A2 vocabulary frequency list or closed word list was proved or found**. DUO assesses the *Inburgeringsexamen* (A2) against European CEFR A2 communicative competencies (reading, listening, writing, speaking, and KNM) rather than a fixed official word list.

### Credible Sources Consulted
To select realistic, high-utility A2 everyday household objects and verify Dutch spelling, definite articles (*de* / *het*), and plurals:

1. **DUO — Inburgeringsexamen A2 Exam Content & Practice Exams**
   - [Inhoud taalexamens A2, B1, B2 — inburgeren.nl](https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp)
   - [Oefenen — inburgeren.nl](https://www.inburgeren.nl/examen-doen/oefenen.jsp)
2. **De Nederlandse Taalunie — Official Spelling, Articles & Plurals**
   - [Woordenlijst Nederlandse Taal — woordenlijst.org](https://woordenlijst.org/)
   - Used to verify singular spelling, grammatical gender (*de* vs. *het*), and plural forms (noting dual-gender allowances such as *de/het broodrooster*, *het/de schilderij*, and NL standard *de deken*).
3. **Oefenen.nl / Taalklas.nl — NT2 Curriculum (*Het huis* / *Wat een mooi huis!*)**
   - [Oefenen.nl](https://oefenen.nl/) and [Over Oefenen — Taalklas](https://www.overoefenen.nl/)
4. **NT2 TaalMenu — A2 *Wonen / Huis* Practice**
   - [NT2 TaalMenu](https://nt2taalmenu.nl/)
5. **Zichtbaar Nederlands — Visual Dutch Article & Grammar Reference**
   - [Zichtbaar Nederlands](https://zichtbaarnederlands.nl/)

---

## 2. Selection Criteria & Scope (60 Objects)

- **Count:** 60 distinct, concrete everyday household objects (exceeding the minimum of 50).
- **No abstract terms or room names:** Only physical, unambiguously depictable household items (e.g., *de stoel*, *de koelkast*, *de tandenborstel*), not rooms (*de keuken*) or concepts (*het wonen*).
- **Exact article + singular noun:** Every `dutch` field is formatted as `<de|het> <singular>` (e.g., `de stoel`, `het bed`).
- **Pronunciation tips:** Concise listening and articulation cues describing Dutch vowel length, diphthongs (`ui`, `ij`, `ei`, `eu`, `au`/`ou`, `oe`), consonant clusters (`sch`, `g`, `r`), or word stress — **without invented English phonetic respellings**.
- **Accepted answers:** Includes both bare singular noun and article + singular noun (plus common accepted NL variants where standard, e.g., `tv`/`de tv` for `de televisie`, `wc`/`de wc` for `het toilet`, `het broodrooster` alongside `de broodrooster`).

---

## 3. Visual Disambiguation & SVG Art Direction

Each SVG in `images/picture-household/<id>.svg` is an original, code-native vector illustration (`viewBox="0 0 320 240"`):

- **Neutral background:** Soft warm off-white rounded canvas (`#f8fafc` with subtle `#f1f5f9` soft shadow base) so foreground objects pop clearly.
- **Zero answer leakage:** No visible Dutch or English object words, no `<text>` labels revealing the object name, and **no `<title>` element** revealing the answer.
- **Visual distinction of similar objects:**
  - `de stoel` (4-legged wooden dining chair) vs. `de bank` (wide 3-cushion fabric sofa)
  - `de tafel` (open 4-legged dining table) vs. `het bureau` (study desk with side drawers and knee space)
  - `de kast` (closed 2-door wooden wardrobe) vs. `de boekenkast` (open shelving filled with colorful books) vs. `de koelkast` (tall white two-door fridge with metal handles)
  - `de klok` (round wall clock with hands) vs. `de wekker` (twin-bell bedside alarm clock on legs)
  - `de pan` (deep cooking pot with two side loop handles and lid) vs. `de koekenpan` (shallow dark skillet with one long handle)
  - `het bord` (flat rimmed dinner plate) vs. `de kom` (deep rounded soup/cereal bowl)
  - `het kopje` (small ceramic cup with handle on saucer) vs. `het glas` (tall clear water tumbler) vs. `de theepot` (curved teapot with spout and lid)
  - `de waterkoker` (electric kettle on power base) vs. `het koffiezetapparaat` (drip coffee maker with glass carafe)
  - `de prullenbak` (closed pedal bin with lid) vs. `de emmer` (open tapered bucket with arched wire handle)
  - `de kraan` (close-up chrome faucet with water drop) vs. `de douche` (wall-mounted showerhead with spray lines)
  - `de tandenborstel` (angled toothbrush with visible bristles) vs. `de tandpasta` (striped squeeze tube with cap)
  - `de föhn` (pistol-grip hairdryer with nozzle and cord) vs. `het strijkijzer` (triangular steam iron with soleplate)
  - `de lepel`, `de vork`, `het mes` (unmistakable standalone cutlery silhouettes)

---

## 4. Complete 60-Object Inventory

### Group 1: Living Room & Hallway (10)
| # | ID | Dutch (Singular) | Plural | English |
|---|---|---|---|---|
| 1 | `household-bank` | `de bank` | `banken` | sofa / couch |
| 2 | `household-stoel` | `de stoel` | `stoelen` | chair |
| 3 | `household-tafel` | `de tafel` | `tafels` | table |
| 4 | `household-lamp` | `de lamp` | `lampen` | lamp |
| 5 | `household-vloerkleed` | `het vloerkleed` | `vloerkleden` | rug |
| 6 | `household-gordijn` | `het gordijn` | `gordijnen` | curtain |
| 7 | `household-televisie` | `de televisie` | `televisies` | television |
| 8 | `household-klok` | `de klok` | `klokken` | clock |
| 9 | `household-schilderij` | `het schilderij` | `schilderijen` | painting |
| 10 | `household-plant` | `de plant` | `planten` | plant |

### Group 2: Bedroom & Study (10)
| # | ID | Dutch (Singular) | Plural | English |
|---|---|---|---|---|
| 11 | `household-bed` | `het bed` | `bedden` | bed |
| 12 | `household-kussen` | `het kussen` | `kussens` | pillow |
| 13 | `household-deken` | `de deken` | `dekens` | blanket |
| 14 | `household-kast` | `de kast` | `kasten` | cupboard / wardrobe |
| 15 | `household-bureau` | `het bureau` | `bureaus` | desk |
| 16 | `household-boekenkast` | `de boekenkast` | `boekenkasten` | bookcase |
| 17 | `household-wekker` | `de wekker` | `wekkers` | alarm clock |
| 18 | `household-kleerhanger` | `de kleerhanger` | `kleerhangers` | clothes hanger |
| 19 | `household-laptop` | `de laptop` | `laptops` | laptop |
| 20 | `household-boek` | `het boek` | `boeken` | book |

### Group 3: Kitchen Appliances & Cookware (10)
| # | ID | Dutch (Singular) | Plural | English |
|---|---|---|---|---|
| 21 | `household-koelkast` | `de koelkast` | `koelkasten` | refrigerator |
| 22 | `household-fornuis` | `het fornuis` | `fornuizen` | stove / cooker |
| 23 | `household-magnetron` | `de magnetron` | `magnetrons` | microwave |
| 24 | `household-broodrooster` | `de broodrooster` | `broodroosters` | toaster |
| 25 | `household-waterkoker` | `de waterkoker` | `waterkokers` | electric kettle |
| 26 | `household-koffiezetapparaat` | `het koffiezetapparaat` | `koffiezetapparaten` | coffee maker |
| 27 | `household-kraan` | `de kraan` | `kranen` | faucet / tap |
| 28 | `household-pan` | `de pan` | `pannen` | cooking pot |
| 29 | `household-koekenpan` | `de koekenpan` | `koekenpannen` | frying pan |
| 30 | `household-snijplank` | `de snijplank` | `snijplanken` | cutting board |

### Group 4: Tableware, Cutlery & Tools (10)
| # | ID | Dutch (Singular) | Plural | English |
|---|---|---|---|---|
| 31 | `household-bord` | `het bord` | `borden` | plate |
| 32 | `household-kom` | `de kom` | `kommen` | bowl |
| 33 | `household-glas` | `het glas` | `glazen` | drinking glass |
| 34 | `household-kopje` | `het kopje` | `kopjes` | cup |
| 35 | `household-fles` | `de fles` | `flessen` | bottle |
| 36 | `household-lepel` | `de lepel` | `lepels` | spoon |
| 37 | `household-vork` | `de vork` | `vorken` | fork |
| 38 | `household-mes` | `het mes` | `messen` | knife |
| 39 | `household-theepot` | `de theepot` | `theepotten` | teapot |
| 40 | `household-schaar` | `de schaar` | `scharen` | scissors |

### Group 5: Bathroom & Hygiene (10)
| # | ID | Dutch (Singular) | Plural | English |
|---|---|---|---|---|
| 41 | `household-douche` | `de douche` | `douches` | shower |
| 42 | `household-bad` | `het bad` | `baden` | bathtub |
| 43 | `household-toilet` | `het toilet` | `toiletten` | toilet |
| 44 | `household-spiegel` | `de spiegel` | `spiegels` | mirror |
| 45 | `household-handdoek` | `de handdoek` | `handdoeken` | towel |
| 46 | `household-tandenborstel` | `de tandenborstel` | `tandenborstels` | toothbrush |
| 47 | `household-tandpasta` | `de tandpasta` | `tandpasta's` | toothpaste |
| 48 | `household-zeep` | `de zeep` | `zepen` | soap |
| 49 | `household-toiletpapier` | `het toiletpapier` | `— (uncountable)` | toilet paper |
| 50 | `household-fohn` | `de föhn` | `föhns` | hairdryer |

### Group 6: Cleaning, Laundry & Entryway (10)
| # | ID | Dutch (Singular) | Plural | English |
|---|---|---|---|---|
| 51 | `household-wasmachine` | `de wasmachine` | `wasmachines` | washing machine |
| 52 | `household-stofzuiger` | `de stofzuiger` | `stofzuigers` | vacuum cleaner |
| 53 | `household-bezem` | `de bezem` | `bezems` | broom |
| 54 | `household-emmer` | `de emmer` | `emmers` | bucket |
| 55 | `household-prullenbak` | `de prullenbak` | `prullenbakken` | trash bin |
| 56 | `household-strijkijzer` | `het strijkijzer` | `strijkijzers` | iron |
| 57 | `household-deur` | `de deur` | `deuren` | door |
| 58 | `household-raam` | `het raam` | `ramen` | window |
| 59 | `household-sleutel` | `de sleutel` | `sleutels` | key |
| 60 | `household-paraplu` | `de paraplu` | `paraplu's` | umbrella |
