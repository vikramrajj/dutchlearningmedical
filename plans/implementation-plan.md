# Implementation Plan — Audio Pronunciation + Vocabulary Expansion for Medical Flashcards

## 1. Problem Summary

The Medical flashcard's speaker button currently uses **only the browser's `speechSynthesis` API** (see `speakCurrentWord()` in `scripts/app.js` lines 1694–1731). This approach **fails silently on many devices**:

- **Linux desktops ship with zero TTS voices by default** — `speechSynthesis.getVoices()` returns an empty array, so the button does nothing.
- **Chrome's "Google voices" are remote/network-dependent** and frequently stop firing `onend`/speech entirely (documented Chromium regressions in 2024–2026).
- **Mobile browsers** often lack Dutch (`nl-NL`) voices entirely.
- Result: for many users, the flashcard genuinely "doesn't support pronunciation."

### Verified fix

The free, keyless **Google Translate TTS endpoint** returns a proper MP3 for any Dutch text:

```
https://translate.google.com/translate_tts?ie=UTF-8&total=1&idx=0&textlen=32&client=tw-ob&q=hoofdpijn&tl=nl
```

Verified working (HTTP 200, 9–12 KB MP3, distinct audio per word). This is the standard workaround used by flashcard/learning apps and works in every browser, on every OS, with no API key.

---

## 2. Architecture — Audio Pronunciation Engine

### 2a. Client-side fallback chain (in `scripts/app.js`)

Add a `PronunciationEngine` that tries audio sources **in priority order**, falling back automatically:

| Priority | Source | Pros | Cons |
|---|---|---|---|
| 1 | **Pre-generated MP3** served from `audio/` (if present for this word) | Zero network latency after first load, offline-capable | Needs audio files pre-generated |
| 2 | **Google Translate TTS** (`<audio>` element, `translate.google.com/translate_tts`) | Works everywhere, keyless, no pre-generation | Requires internet; must be triggered by user gesture (audio autoplay policy) |
| 3 | **Browser `speechSynthesis`** (existing code) | Offline fallback | Unreliable/empty voice lists on many devices |

**Key design:**
- The speaker button handler becomes async and uses whichever source is available.
- For MP3 playback use a hidden `Audio` element; for TTS keep existing `SpeechSynthesisUtterance`.
- **Strip the article prefix for audio**: speak `"snijwond"` not `"de snijwond"` (the 60 new words and 50 existing prefixed entries), so pronunciation is the clean bare word.
- Keep the existing `speaking` pulse animation on the button during playback, and cancel TTS when switching cards/modes (already handled by `speechSynthesis.cancel()` calls).

### 2b. Pre-generating audio files (offline + instant)

Create a **Node generator script** `scripts/generate_audio.js` that:
1. Reads `medicalVocab` from `scripts/data.js` (all 2137 entries).
2. For each unique Dutch word, strips the article prefix and generates an MP3 via the Google TTS endpoint.
3. Saves to `audio/<slug>.mp3` where `<slug>` is a URL-safe hash/slug of the bare word.
4. Writes a manifest `audio/manifest.json` mapping `word → audio file`, and optionally embeds the mapping into a small `scripts/pronunciationData.js` so the client knows which files exist.

Rationale for pre-generation: reliable, fast, and consistent (same voice for every word). The generator can be re-run incrementally; if a word has no audio yet, the client falls back to the live Google endpoint.

> Note: the free endpoint is not documented/guaranteed by Google. The **client-side fallback chain** means the app degrades gracefully (live Google TTS → browser TTS) even if the endpoint changes. If a fully self-hosted option is preferred later, the same `audio/` + manifest architecture works with any TTS provider (e.g. Edge TTS via a serverless function).

### 2c. Where pronunciation applies

The speaker button exists on the **flashcard front** (`#speakBtnFront`) and is reused across **Spelling, Speaking, Quiz, Vul-In, Derde Ronde, and Conversations** modes. The plan:

- **Flashcard mode**: primary target — every medical card's Dutch word gets audio pronunciation.
- **Other modes**: route their existing TTS calls through the same engine so pronunciation is consistent everywhere (no UI changes needed; the buttons already exist).

---

## 3. Vocabulary Expansion — 60 New Words

Full curated list with categories/levels: **see `plans/new_medical_words.md`**.

### 3a. Data file changes

Append the 60 new entries to `scripts/data.js` inside the `medicalVocab` array. Each entry:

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

No existing entry is modified or removed. All 60 verified unique against the current 2137 entries.

### 3b. Dedup guard

Add a small validation script `scripts/validate_vocab.js` (or extend `generate_audio.js`) that:
- Parses `medicalVocab` and errors if any `dutch` string (normalized: lowercase, article-stripped) appears more than once.
- Confirms all 60 new words are present and unique.
- Reports level/category counts.

This prevents accidental duplicates in future batches (the deck already contains 313 duplicate `dutch` strings across levels — the validator only guards *within* a level, matching how `filterByLevel` works).

### 3c. Level assignment rationale

- **A2 (6)**: everyday wounds (`de snijwond`, `de schaafwond`), basic meds (`de siroop`, `de oordruppels`), simple body parts (`de onderarm`).
- **B1 (8)**: `de injectie`, `de echo`, `de spoedpost`, `de verstuikte enkel`.
- **B2 (14)**: `de ct-scan`, `de verpleegafdeling`, `de meniscus`, `de kruisband`, `de logopedie`.
- **C1 (16)**: `de neurochirurg`, `de thoraxchirurg`, `de schedelbasisfractuur`, `de achillespees`.
- **C2 (16)**: `de verpleegkundig specialist`, `het laboratoriumonderzoek`, `de transdermale pleister`.

---

## 4. Implementation Steps (in order)

1. **Create `scripts/generate_audio.js`** — generator that reads `data.js`, strips articles, fetches MP3s from Google TTS endpoint, writes to `audio/`, and emits `scripts/pronunciationData.js` (word→file map) + `audio/manifest.json`.
2. **Run the generator** for all 2137 words (or a first batch of the 60 new + common words) → produces the audio assets.
3. **Add the `PronunciationEngine`** to `scripts/app.js`:
   - `playAudio(word, button)` → tries `audio/<slug>.mp3` → Google TTS live → `speechSynthesis`.
   - Article-stripping helper (`stripArticle()`).
   - Wire into `speakCurrentWord()`, `speakVulinSentence()`, `speakDrSentence()`, `speakConversationLine()`, `speakCurrentWordEnglish()`.
4. **Append the 60 new entries** to `scripts/data.js`.
5. **Add `scripts/validate_vocab.js`** (dedup + presence check) and run it.
6. **Test locally**:
   - `python3 -m http.server 3000` (or `npx serve .`)
   - Verify: speaker button on medical flashcard plays audio; word flips, navigation, level filter all still work; 60 new words appear in deck (count 2137 + 60 = 2197).
   - Verify audio fallback order (block Google in devtools → falls back to TTS).
7. **Update README** badge/count if desired (currently claims 1000 words; actual 2137 → 2197).

---

## 5. Files Touched

| File | Change |
|---|---|
| `scripts/app.js` | Add `PronunciationEngine`, wire all speak methods through it |
| `scripts/data.js` | Append 60 new medical vocab entries |
| `scripts/generate_audio.js` | **New** — MP3 generator + manifest |
| `scripts/pronunciationData.js` | **New** — generated word→audio map |
| `scripts/validate_vocab.js` | **New** — dedup/presence validator |
| `audio/*.mp3` | **New** — generated pronunciation files |
| `audio/manifest.json` | **New** — audio manifest |
| `index.html` | Load `pronunciationData.js` (before `app.js`) |
| `README.md` | Optional count update |

---

## 6. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Google TTS endpoint changes/rate-limits | Fallback chain (pre-generated MP3 → live Google → browser TTS); generator is one-time and incremental |
| Audio autoplay policy blocks playback | Audio only starts on a user click (button press) — the existing speaker-button interaction satisfies the user-gesture requirement |
| Article-prefixed words sound odd if read with article | Strip `de/het/een` before TTS/audio generation |
| 313 existing duplicate `dutch` strings across levels | Validator only enforces uniqueness *within* a level (matching `filterByLevel`); existing data untouched |
| Audio file size / repo bloat (2137 MP3s) | ~10 KB each ≈ ~20 MB total; can be generated incrementally or git-lfs'd; fallback works even if audio files are absent |

---

## 7. Definition of Done

- [ ] Every medical flashcard word (existing 2137 + 60 new = 2197) has working audio pronunciation via the fallback chain
- [ ] Speaker buttons in all modes play Dutch audio
- [ ] 60 new words appended to `medicalVocab` with `dutch/english/level/category/explanation/example`; none removed
- [ ] Dedup validator passes (no in-level duplicates)
- [ ] App loads and runs with `python3 -m http.server`; no console errors
- [ ] Flashcard flip, navigation, level filter, and all existing modes unchanged
