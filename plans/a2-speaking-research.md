# DUO Inburgeringsexamen Spreken (A2) — Research Notes & Codebase Audit

## 1. Official DUO Format & Sources

Official DUO / Rijksoverheid information for the **Inburgeringsexamen Spreken (A2)** is published on `inburgeren.nl`:

- **Exam overview & duration:** [Inhoud taalexamens A2, B1, B2 — inburgeren.nl](https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp)
- **Official practice exams (A2 & B1):** [Oefenen — inburgeren.nl](https://www.inburgeren.nl/examen-doen/oefenen.jsp)
- **Results & manual grading timeline:** [Uitslag — inburgeren.nl](https://www.inburgeren.nl/examen-doen/uitslag.jsp)
- **Exam registration (A2):** [Aanmelden examen — inburgeren.nl](https://www.inburgeren.nl/examen-doen/aanmelden-examen.jsp)
- **Higher-level NT2 registration reference (B1/B2):** [Staatsexamen Nt2 aanmelden — duo.nl](https://duo.nl/particulier/staatsexamen-nt2/aanmelden.jsp)

### Key Official Facts (Observed from DUO / inburgeren.nl)

1. **Delivery & Setting:** The A2 Spreken exam is computer-based at a DUO exam location using headphones and a microphone (no live human examiner).
2. **Duration:** Approximately **35 minutes** (by comparison, A2 Luisteren is 45 min, A2 Lezen is 65 min, A2 Schrijven is 40 min; B1/B2 Staatsexamen Nt2 Spreken is ~30 min).
3. **Task Style:** Candidates watch short video clips / view pictures and listen to spoken prompts, then record spoken Dutch answers aloud into the microphone. Multiple-choice items are no longer part of the A2 speaking exam; all items require spoken responses.
4. **Practice Availability:** `inburgeren.nl/examen-doen/oefenen.jsp` provides official computer-based practice exams (*Spreken* 1, 2, and 3 on A2, plus B1 practice tasks). DUO explicitly notes that the official Spreken practice exam works on a desktop/laptop and does **not** work properly in Safari.
5. **Grading & Results:** Because Spreken (like Schrijven) is assessed manually by human raters rather than auto-scored, DUO states results take up to approximately **16 weeks** (available via letter and Mijn Inburgering). Official DUO pass-threshold formulas or proprietary exam rubrics are not published here and are **not** claimed in this repo.

### Common A2 Speaking Task Patterns (General Exam Structure)

Across DUO's public A2 practice exams and preparation materials, candidates encounter four recurring spoken-response formats (all using everyday Dutch life contexts):

1. **Video / Direct Personal Questions (`vraagAntwoord`):** A short spoken prompt (often 1 context sentence + 1–2 direct questions, e.g., *"Hoe vaak ...? Vertel ook waarom."*). Requires answering **every subquestion**.
2. **Single-Picture Description (`plaatjesBeschrijven`):** One picture showing a person, place, object, or problem; candidate describes what is visible and answers a practical follow-up question.
3. **Two-Picture Choice & Explanation (`kiezenUitleggen`):** Two pictures presenting two options; candidate selects one option and explains why (or when/how often).
4. **Three-Picture Story / Sequence (`verhaalVertellen`):** Three pictures showing a sequence of events or three related situations; candidate connects all three pictures in order (e.g., *eerst ..., daarna ..., tenslotte ...*) and answers any follow-up prompt.

> **Important disclaimer:** All items in `scripts/a2EverydayData.js` are **100% original practice items** created for study purposes. They are not official DUO exam questions, and internal app practice checks do not represent official DUO pass scores.

---

## 2. Audit of Existing Repo Structure (`scripts/speakingExamData.js` & `scripts/app.js`)

### `scripts/speakingExamData.js`

- Exports `speakingExamData` as an object keyed by section display name (`"Vraag & Antwoord"`, `"Plaatjes Beschrijven"`, `"Kiezen & Uitleggen"`, `"Verhaal Vertellen"`), currently containing **42 items** (12 `vraagAntwoord`, 10 `plaatjesBeschrijven`, 10 `kiezenUitleggen`, 10 `verhaalVertellen`).
- Existing item fields:
  - `id` (e.g., `"va-1"`, `"pb-1"`, `"ku-1"`, `"vv-1"`)
  - `type`: `"vraagAntwoord"` | `"plaatjesBeschrijven"` | `"kiezenUitleggen"` | `"verhaalVertellen"`
  - `promptNL`, `promptNLShort`, `modelAnswer`, `keywords`, `minWords`, `minSentences`, `images`
  - `choicePrompt` on `kiezenUitleggen` items (e.g., `"Kies: douche of bad"`)
- Existing `images` objects in `speakingExamData.js` use `{ svg: "<lookupKey>", alt: "..." }`, which `scripts/app.js` renders via `getPlaceholderSVG(img.svg, img.alt)`.
- Meanwhile, `picWritingPrompts` in `scripts/app.js` (lines 239–321, rendered at line 1367) uses file-backed image objects `{ src: "images/..." }`.

### Design Alignment for `scripts/a2EverydayData.js`

- Exports `export const a2EverydayQuestions = [ ... ];` (flat array of 84 original questions across 7 everyday domains).
- Uses the four existing `type` identifiers (`vraagAntwoord`, `plaatjesBeschrijven`, `kiezenUitleggen`, `verhaalVertellen`).
- Uses `id` prefix `everyday-` and adds rich coaching fields: `domain`, `alternativeAnswer`, `answerPoints`, `sentenceStarter`, `grammarTip`, `pronunciationTip`, plus `choicePrompt` on `kiezenUitleggen` items for full compatibility with `scripts/app.js`.
- For picture tasks (`plaatjesBeschrijven`, `kiezenUitleggen`, `verhaalVertellen`), uses file-backed original SVG scenes in `images/a2-everyday/` referenced via `{ src: "images/a2-everyday/<filename>.svg", alt: "<Dutch alt text>" }` so every visual task displays an actual scene illustration rather than a text-box placeholder.
