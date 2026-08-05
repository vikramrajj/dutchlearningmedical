# New Medical Vocabulary — Proposed Additions (60 new words)

This is the curated set of **new Dutch medical words** to add to `scripts/data.js` (exported `medicalVocab`).
**All 60 words are verified NOT present in the current deck** — deduped programmatically against all 2137 existing entries (matching on the bare word after stripping the `de`/`het`/`een` article prefix, since the deck stores 2086 words without articles).

**Goal:** Fill real category × level gaps without removing or altering any existing entry.
Current deck size: **2137 entries / 1303 unique Dutch words.**

---

## Coverage Gaps Being Addressed

| Category | Existing coverage | Gap being filled |
|---|---|---|
| Injuries | A2:1, B1:5, B2:3, C1:0, C2:0 | **Nearly empty — biggest gap** (15 new) |
| Facilities | B1:6, B2:2, C1:0, C2:0 | Thin at B1–B2, zero at C1–C2 (10 new) |
| Personnel | B2:6, C1:1, C2:0 | Very thin above B1 (12 new) |
| Body Parts | B2:7, C1:0, C2:0 | Zero at C1–C2 (10 new) |
| Diagnostics | B2:3, C2:4 | Thin at B2 & C2 (5 new) |
| Treatment | C2:4 | Thin at C2 (4 new) |
| Medication | A2:12, B1:10 | Thin at A2–B1 (4 new) |

**Total: 60 new entries** — no existing data removed or modified.

---

## The Word Set

### Injuries (15) — fills the biggest gap

`de snijwond` (cut/laceration), `de schaafwond` (graze/abrasion), `de steekwond` (stab wound),
`de bijtwond` (bite wound), `de scheurwond` (tear/laceration), `de schotwond` (gunshot wound),
`de bevriezing` (frostbite), `de inwendige bloeding` (internal bleeding), `de uitwendige bloeding` (external bleeding),
`de hoofdwond` (head wound), `de schedelbasisfractuur` (basal skull fracture), `de ribfractuur` (rib fracture),
`de sleutelbeenbreuk` (collarbone fracture), `de polsbreuk` (wrist fracture), `de verstuikte enkel` (sprained ankle)

### Facilities (10) — fills B1/B2/C1/C2 gap

`de spoedpost` (urgent care clinic), `de verpleegafdeling` (nursing ward), `de verkoeverkamer` (recovery room),
`de behandelkamer` (treatment room), `de onderzoekskamer` (examination room), `de isolatiekamer` (isolation room),
`de ziekenhuisapotheek` (hospital pharmacy), `de wachtruimte` (waiting area), `de ziekenhuisgang` (hospital corridor),
`de SEH` (emergency department)

### Personnel (12) — fills B2/C1/C2 gap

`de orthoptist` (orthoptist), `de optometrist` (optometrist), `de audioloog` (audiologist),
`de neurochirurg` (neurosurgeon), `de thoraxchirurg` (thoracic surgeon), `de vaatchirurg` (vascular surgeon),
`de kaakchirurg` (oral surgeon), `de nefroloog` (nephrologist), `de revalidatiearts` (rehabilitation physician),
`de basisarts` (junior doctor), `de coassistent` (medical student on rotation), `de verpleegkundig specialist` (nurse specialist)

### Body Parts (10) — fills B2/C1/C2 gap

`de onderarm` (forearm), `de bovenarm` (upper arm), `de elleboog` (elbow), `de handpalm` (palm),
`de knieholte` (back of knee), `de kuitspier` (calf muscle), `de achillespees` (Achilles tendon),
`de meniscus` (meniscus), `de kruisband` (cruciate ligament), `de heupzenuw` (sciatic nerve)

### Diagnostics (5) — fills B2/C2 gap

`de ct-scan` (CT scan), `de echo` (ultrasound), `de uitstrijkje` (smear test), `de weefselbiopsie` (tissue biopsy),
`het laboratoriumonderzoek` (laboratory test)

### Treatment (4) — fills C2 gap

`de fysiotherapiebehandeling` (physiotherapy treatment), `de beweegtherapie` (exercise therapy),
`de manuele therapie` (manual therapy), `de logopedie` (speech therapy)

### Medication (4) — fills A2/B1 gap

`de siroop` (syrup), `de injectie` (injection), `de oordruppels` (ear drops), `de transdermale pleister` (transdermal patch)

---

## Example Entry Format

```js
{
    dutch: "de snijwond",
    english: "Cut / laceration",
    level: "A2",
    category: "Injuries",
    explanation: "A wound caused by a sharp object cutting through the skin.",
    example: "De snijwond aan zijn vinger moet gehecht worden."
},
```

Every entry follows the exact schema already used by `medicalVocab`:
`dutch`, `english`, `level`, `category`, `explanation`, `example`.

---

## Level Distribution (proposed)

| Level | Count |
|---|---|
| A2 | 6 |
| B1 | 8 |
| B2 | 14 |
| C1 | 16 |
| C2 | 16 |

The level assignment follows the deck's existing CEFR conventions (simpler everyday wounds at A2, surgical specialties at C1–C2).

---

## Pronunciation Note

For the 60 words with the `de`/`het` article prefix, the **audio engine should speak only the bare word** (e.g. "snijwond" not "de snijwond") for a clean single-word pronunciation, matching how the existing 2086 non-prefixed entries are spoken.
