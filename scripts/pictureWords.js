// ============================================================
//  PICTURE WORDS ('PLAATJESWOORDEN') HELPER & CONTROLLER
//  Pure normalization, dynamic bank loading, session/state machine,
//  safe storage, Dutch voice detection, and media lifecycle guards.
// ============================================================

export const PICTURE_WORDS_STORAGE_KEY = 'pictureWordsProgressV1';

export const PICTURE_WORDS_DOMAINS = [
    { id: 'all', label: 'Alle categorieën', shortLabel: 'Alle', en: 'All' },
    { id: 'colours', label: 'Kleuren', shortLabel: 'Colours · Kleuren', en: 'Colours' },
    { id: 'animals', label: 'Dieren', shortLabel: 'Animals · Dieren', en: 'Animals' },
    { id: 'household', label: 'Huis & Wonen', shortLabel: 'Huis & Wonen', en: 'Household' },
    { id: 'supermarket', label: 'Supermarkt', shortLabel: 'Supermarkt', en: 'Supermarket' },
    { id: 'transport', label: 'Vervoer', shortLabel: 'Vervoer', en: 'Transport' },
    { id: 'doctor', label: 'Bij de huisarts', shortLabel: 'Bij de huisarts', en: 'Doctor visit' },
    { id: 'office', label: 'Op kantoor', shortLabel: 'Op kantoor', en: 'Office' },
    { id: 'weather', label: 'Het weer', shortLabel: 'Het weer', en: 'Weather' },
    { id: 'leisure', label: 'Vrije tijd', shortLabel: 'Vrije tijd', en: 'Leisure' }
];

const scenarioPrompts = {
    colours: 'Welke kleur vindt u mooi?',
    animals: 'Wat kunt u over dit dier vertellen?',
    doctor: 'U bent bij de huisarts. Wat vertelt u over dit lichaamsdeel?',
    office: 'U praat met een collega. Hoe gebruikt u dit woord in het gesprek?',
    weather: 'U maakt plannen voor vandaag. Wat zegt u over het weer?',
    leisure: 'U praat met een vriend over het weekend. Wat vertelt of vraagt u?'
};

const VALID_DOMAINS = new Set(PICTURE_WORDS_DOMAINS.slice(1).map(domain => domain.id));

const DOMAIN_META_MAP = new Map(PICTURE_WORDS_DOMAINS.map(d => [d.id, d]));

export const NEUTRAL_IMAGE_ALT_FALLBACK = 'Afbeelding om in het Nederlands te benoemen';

// ============================================================
//  PURE NORMALIZATION & ANSWER COMPARISON
// ============================================================

export function normalizeDutchGuess(text) {
    if (typeof text !== 'string') return '';
    return text
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[.,!?;:()[\]{}'"«»„""'…–—/\\]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

export function stripDutchArticle(normalizedText) {
    if (typeof normalizedText !== 'string') return '';
    return normalizedText.replace(/^(de|het|een)\s+/i, '').trim();
}

export function evaluateTypedGuess(guess, item) {
    const rawGuess = typeof guess === 'string' ? guess.trim() : '';
    const normalizedGuess = normalizeDutchGuess(rawGuess);

    if (!normalizedGuess) {
        return {
            isNonEmpty: false,
            rawGuess: '',
            normalizedGuess: '',
            matched: false,
            matchType: 'empty',
            expectedDutch: item?.dutch || ''
        };
    }

    const expectedDutch = typeof item?.dutch === 'string' ? item.dutch.trim() : '';
    const normalizedExpected = normalizeDutchGuess(expectedDutch);
    const accepted = Array.isArray(item?.acceptedAnswers)
        ? item.acceptedAnswers.map(normalizeDutchGuess).filter(Boolean)
        : [];

    if (normalizedExpected && normalizedGuess === normalizedExpected) {
        return {
            isNonEmpty: true,
            rawGuess,
            normalizedGuess,
            matched: true,
            matchType: 'exact',
            expectedDutch
        };
    }

    if (accepted.includes(normalizedGuess)) {
        return {
            isNonEmpty: true,
            rawGuess,
            normalizedGuess,
            matched: true,
            matchType: 'accepted',
            expectedDutch
        };
    }

    const bareExpected = stripDutchArticle(normalizedExpected);
    const bareGuess = stripDutchArticle(normalizedGuess);
    if (bareExpected && (normalizedGuess === bareExpected || bareGuess === bareExpected)) {
        return {
            isNonEmpty: true,
            rawGuess,
            normalizedGuess,
            matched: false,
            matchType: 'missing-article',
            expectedDutch
        };
    }

    return {
        isNonEmpty: true,
        rawGuess,
        normalizedGuess,
        matched: false,
        matchType: 'different',
        expectedDutch
    };
}

// ============================================================
//  DATA NORMALIZATION & DYNAMIC BANK LOADING
// ============================================================

function cleanString(value) {
    return typeof value === 'string' ? value.trim() : '';
}

function cleanStringArray(value) {
    if (!Array.isArray(value)) return [];
    return value.map(cleanString).filter(Boolean);
}

export function getDomainDisplayLabel(domain) {
    const normalized = cleanString(domain).toLowerCase();
    const meta = DOMAIN_META_MAP.get(normalized);
    if (meta) return `${meta.label} (${meta.en})`;
    return normalized || 'Algemeen';
}

export function getSafeImageAlt(item) {
    if (!item || typeof item !== 'object') return NEUTRAL_IMAGE_ALT_FALLBACK;
    const alt = cleanString(item.imageAlt);
    if (!alt) return NEUTRAL_IMAGE_ALT_FALLBACK;

    const normalizedAlt = normalizeDutchGuess(alt);
    const normalizedDutch = normalizeDutchGuess(item.dutch || '');
    const bareDutch = stripDutchArticle(normalizedDutch);

    if (
        normalizedDutch &&
        (normalizedAlt === normalizedDutch || (bareDutch && normalizedAlt === bareDutch))
    ) {
        return NEUTRAL_IMAGE_ALT_FALLBACK;
    }

    return alt;
}

export function normalizePictureWordRecord(raw, fallbackIndex = 0) {
    if (!raw || typeof raw !== 'object') return null;

    const dutch = cleanString(raw.dutch);
    if (!dutch) return null;

    const rawDomain = cleanString(raw.domain).toLowerCase();
    const domain = VALID_DOMAINS.has(rawDomain) ? rawDomain : 'other';

    const id = cleanString(raw.id) || `pw-${domain}-${fallbackIndex + 1}`;

    const record = {
        id,
        domain,
        dutch,
        english: cleanString(raw.english),
        acceptedAnswers: cleanStringArray(raw.acceptedAnswers),
        exampleNL: cleanString(raw.exampleNL),
        pronunciationTip: cleanString(raw.pronunciationTip),
        image: cleanString(raw.image),
        imageAlt: '',
        sourceUrls: cleanStringArray(raw.sourceUrls)
    };

    record.imageAlt = getSafeImageAlt({ ...record, imageAlt: cleanString(raw.imageAlt) });
    return record;
}

export function mergePictureWordsBanks(...sources) {
    const byId = new Map();
    let seq = 0;

    for (const source of sources) {
        if (!Array.isArray(source)) continue;
        for (const rawItem of source) {
            const normalized = normalizePictureWordRecord(rawItem, seq++);
            if (!normalized) continue;
            if (!byId.has(normalized.id)) {
                byId.set(normalized.id, normalized);
            }
        }
    }

    const words = Array.from(byId.values());
    const domainCounts = Object.fromEntries(PICTURE_WORDS_DOMAINS.map(({ id }) => [id, 0]));
    domainCounts.all = words.length;

    for (const w of words) {
        if (Object.prototype.hasOwnProperty.call(domainCounts, w.domain)) {
            domainCounts[w.domain] += 1;
        }
    }

    return { words, domainCounts };
}

export async function loadPictureWordsBank({
    loadHousehold = () => import('./pictureHouseholdData.js'),
    loadPlaces = () => import('./picturePlacesData.js')
} = {}) {
    const [householdRes, placesRes] = await Promise.allSettled([
        Promise.resolve().then(() => loadHousehold()),
        Promise.resolve().then(() => loadPlaces())
    ]);

    const arrays = [];
    const loadedSources = [];
    const missingSources = [];

    if (
        householdRes.status === 'fulfilled' &&
        Array.isArray(householdRes.value?.pictureHouseholdWords)
    ) {
        arrays.push(householdRes.value.pictureHouseholdWords);
        loadedSources.push('pictureHouseholdData');
    } else {
        missingSources.push('pictureHouseholdData');
    }

    if (
        placesRes.status === 'fulfilled' &&
        Array.isArray(placesRes.value?.picturePlacesWords)
    ) {
        arrays.push(placesRes.value.picturePlacesWords);
        loadedSources.push('picturePlacesData');
    } else {
        missingSources.push('picturePlacesData');
    }

    const merged = mergePictureWordsBanks(...arrays);
    return {
        ...merged,
        loadedSources,
        missingSources
    };
}

// ============================================================
//  FILTERING & SHUFFLED NON-REPEATING SESSION
// ============================================================

export function fisherYatesShuffle(items, rng = Math.random) {
    const arr = Array.isArray(items) ? [...items] : [];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

export function filterPictureWordsByDomain(words, domain = 'all') {
    if (!Array.isArray(words)) return [];
    const normalizedDomain = cleanString(domain).toLowerCase() || 'all';
    const seenIds = new Set();
    const filtered = [];

    for (const item of words) {
        if (!item || !item.id || seenIds.has(item.id)) continue;
        if (normalizedDomain !== 'all' && item.domain !== normalizedDomain) continue;
        seenIds.add(item.id);
        filtered.push(item);
    }

    return filtered;
}

export function createPictureWordsSession(words, { domain = 'all', rng = Math.random } = {}) {
    const filtered = filterPictureWordsByDomain(words, domain);
    return fisherYatesShuffle(filtered, rng);
}

// ============================================================
//  SAFE STORAGE
// ============================================================

export function createSafeStorage(storageObj = null) {
    let target = storageObj;
    if (!target && typeof window !== 'undefined') {
        try {
            target = window.localStorage;
        } catch {
            target = null;
        }
    }

    return {
        getItem(key) {
            if (!target || typeof target.getItem !== 'function') return null;
            try {
                return target.getItem(key);
            } catch {
                return null;
            }
        },
        setItem(key, value) {
            if (!target || typeof target.setItem !== 'function') return false;
            try {
                target.setItem(key, value);
                return true;
            } catch {
                return false;
            }
        },
        removeItem(key) {
            if (!target || typeof target.removeItem !== 'function') return false;
            try {
                target.removeItem(key);
                return true;
            } catch {
                return false;
            }
        }
    };
}

export function loadPictureWordsProgress(storageObj = null, key = PICTURE_WORDS_STORAGE_KEY) {
    const safeStorage = createSafeStorage(storageObj);
    const empty = { version: 1, items: {} };
    const raw = safeStorage.getItem(key);
    if (!raw) return empty;

    try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || !parsed.items || typeof parsed.items !== 'object') {
            return empty;
        }
        const items = {};
        for (const [id, entry] of Object.entries(parsed.items)) {
            if (!id || !entry || typeof entry !== 'object') continue;
            items[id] = {
                reveals: Number.isInteger(entry.reveals) && entry.reveals >= 0 ? entry.reveals : 0,
                lastAttemptMethod: typeof entry.lastAttemptMethod === 'string' ? entry.lastAttemptMethod : null,
                lastPracticedAt: typeof entry.lastPracticedAt === 'string' ? entry.lastPracticedAt : null
            };
        }
        return { version: 1, items };
    } catch {
        return empty;
    }
}

export function savePictureWordsProgress(
    storageObj = null,
    itemId,
    update = {},
    key = PICTURE_WORDS_STORAGE_KEY
) {
    if (!itemId || typeof itemId !== 'string') {
        return { saved: false, progress: loadPictureWordsProgress(storageObj, key) };
    }
    const safeStorage = createSafeStorage(storageObj);
    const progress = loadPictureWordsProgress(storageObj, key);
    const prev = progress.items[itemId] || {
        reveals: 0,
        lastAttemptMethod: null,
        lastPracticedAt: null
    };

    progress.items[itemId] = {
        reveals: update.incrementReveal ? prev.reveals + 1 : prev.reveals,
        lastAttemptMethod: update.attemptMethod || prev.lastAttemptMethod,
        lastPracticedAt: update.lastPracticedAt || new Date().toISOString()
    };

    const saved = safeStorage.setItem(key, JSON.stringify(progress));
    return { saved, progress };
}

export function clearPictureWordsProgress(storageObj = null, key = PICTURE_WORDS_STORAGE_KEY) {
    const safeStorage = createSafeStorage(storageObj);
    return safeStorage.removeItem(key);
}

// ============================================================
//  TTS DUTCH VOICE INSPECTION
// ============================================================

export function findDutchVoice(voices = []) {
    if (!Array.isArray(voices)) return null;
    const exactNl = voices.find(v => typeof v?.lang === 'string' && v.lang.toLowerCase().startsWith('nl-nl'));
    if (exactNl) return exactNl;
    return voices.find(v => typeof v?.lang === 'string' && /^nl\b/i.test(v.lang)) || null;
}

export function checkDutchTtsStatus(speechSynthesisObj = null) {
    if (!speechSynthesisObj || typeof speechSynthesisObj.speak !== 'function') {
        return {
            hasApi: false,
            hasDutchVoice: false,
            voice: null,
            warning: 'Nederlandse spraaksynthese wordt niet ondersteund in deze browser. Lees het woord en de uitspraaktip op het scherm.'
        };
    }

    let voices = [];
    try {
        voices = typeof speechSynthesisObj.getVoices === 'function'
            ? speechSynthesisObj.getVoices() || []
            : [];
    } catch {
        voices = [];
    }

    const dutchVoice = findDutchVoice(voices);
    if (!dutchVoice) {
        return {
            hasApi: true,
            hasDutchVoice: false,
            voice: null,
            warning: 'Waarschuwing: geen Nederlandse stem (nl-NL) gevonden in deze browser. Modelaudio is uitgeschakeld. Kies een browser met een Nederlandse stem om de uitspraak te oefenen.'
        };
    }

    return {
        hasApi: true,
        hasDutchVoice: true,
        voice: dutchVoice,
        warning: ''
    };
}

// ============================================================
//  PURE STATE MACHINE FOR PICTURE WORDS SESSION
// ============================================================

function createEmptyAttempt() {
    return {
        typedDraft: '',
        submittedTypedGuess: null,
        typedEvaluation: null,
        hasRecordingWithData: false,
        recordedAudioUrl: null,
        recordedMimeType: '',
        triedAloud: false,
        transcript: '',
        revealed: false
    };
}

export class PictureWordsSessionState {
    constructor({ words = [], domain = 'all', rng = Math.random, storage = null } = {}) {
        this.words = Array.isArray(words) ? [...words] : [];
        this.domain = VALID_DOMAINS.has(domain) || domain === 'all' ? domain : 'all';
        this.rng = typeof rng === 'function' ? rng : Math.random;
        this.storage = storage;
        this.progress = loadPictureWordsProgress(this.storage);
        this.deck = createPictureWordsSession(this.words, { domain: this.domain, rng: this.rng });
        this.index = 0;
        this.practicedIds = new Set();
        this.attempt = createEmptyAttempt();
    }

    setWords(words, { preserveDomain = true } = {}) {
        this.words = Array.isArray(words) ? [...words] : [];
        if (!preserveDomain) {
            this.domain = 'all';
        }
        this.restartSession();
    }

    getCurrentItem() {
        if (!this.deck.length || this.index < 0 || this.index >= this.deck.length) {
            return null;
        }
        return this.deck[this.index];
    }

    canReveal() {
        return Boolean(this.getCurrentItem());
    }

    canPlayModelAudio() {
        return Boolean(this.getCurrentItem() && this.attempt.revealed);
    }

    setTypedDraft(text) {
        this.attempt.typedDraft = typeof text === 'string' ? text : '';
    }

    submitTypedGuess(rawText) {
        const item = this.getCurrentItem();
        if (!item) {
            return { accepted: false, reason: 'no-item', canReveal: false };
        }

        const raw = typeof rawText === 'string' ? rawText : '';
        this.attempt.typedDraft = raw;
        const evaluation = evaluateTypedGuess(raw, item);

        if (!evaluation.isNonEmpty) {
            return { accepted: false, reason: 'empty', canReveal: this.canReveal() };
        }

        this.attempt.submittedTypedGuess = evaluation.rawGuess;
        this.attempt.typedEvaluation = evaluation;
        return {
            accepted: true,
            evaluation,
            canReveal: this.canReveal()
        };
    }

    markRecordingComplete({ hasData = false, byteSize = 0, audioUrl = null, mimeType = '' } = {}) {
        if (!this.getCurrentItem()) {
            return { accepted: false, canReveal: false };
        }

        if (hasData && byteSize > 0) {
            this.attempt.hasRecordingWithData = true;
            this.attempt.recordedAudioUrl = audioUrl || null;
            this.attempt.recordedMimeType = mimeType || '';
            return { accepted: true, canReveal: this.canReveal() };
        }

        this.attempt.hasRecordingWithData = false;
        this.attempt.recordedAudioUrl = null;
        this.attempt.recordedMimeType = '';
        return { accepted: false, canReveal: this.canReveal() };
    }

    markTriedAloud() {
        if (!this.getCurrentItem()) {
            return { accepted: false, canReveal: false };
        }
        this.attempt.triedAloud = true;
        return { accepted: true, canReveal: this.canReveal() };
    }

    /**
     * Stores optional SpeechRecognition transcript for display only.
     * Intentionally NEVER grades pronunciation and NEVER unlocks reveal by itself.
     */
    setTranscript(text) {
        const cleaned = cleanString(text);
        this.attempt.transcript = cleaned;
        return {
            transcript: cleaned,
            canReveal: this.canReveal()
        };
    }

    reveal() {
        const item = this.getCurrentItem();
        if (!item) {
            return { revealed: false, reason: 'no-item' };
        }
        if (!this.canReveal()) {
            return { revealed: false, reason: 'attempt-required' };
        }

        const wasRevealed = this.attempt.revealed;
        this.attempt.revealed = true;
        this.practicedIds.add(item.id);

        if (!wasRevealed) {
            const method = this.attempt.hasRecordingWithData
                ? 'recording'
                : this.attempt.submittedTypedGuess
                    ? 'typed'
                    : 'view';
            const res = savePictureWordsProgress(this.storage, item.id, {
                incrementReveal: true,
                attemptMethod: method
            });
            this.progress = res.progress;
        }

        return { revealed: true, item };
    }

    resetAttempt() {
        const prevAudioUrl = this.attempt.recordedAudioUrl;
        this.attempt = createEmptyAttempt();
        return { prevAudioUrl };
    }

    retryCurrent() {
        return this.resetAttempt();
    }

    next() {
        const resetResult = this.resetAttempt();
        if (this.deck.length > 0) {
            this.index = (this.index + 1) % this.deck.length;
        }
        return resetResult;
    }

    prev() {
        const resetResult = this.resetAttempt();
        if (this.deck.length > 0) {
            this.index = (this.index - 1 + this.deck.length) % this.deck.length;
        }
        return resetResult;
    }

    setDomain(domain, { rng = this.rng } = {}) {
        const normalized = cleanString(domain).toLowerCase();
        this.domain = VALID_DOMAINS.has(normalized) || normalized === 'all' ? normalized : 'all';
        return this.restartSession({ rng });
    }

    restartSession({ rng = this.rng } = {}) {
        const resetResult = this.resetAttempt();
        this.deck = createPictureWordsSession(this.words, { domain: this.domain, rng });
        this.index = 0;
        this.practicedIds.clear();
        return resetResult;
    }

    resetSavedProgress() {
        clearPictureWordsProgress(this.storage);
        this.progress = loadPictureWordsProgress(this.storage);
        this.practicedIds.clear();
    }

    /**
     * Leak-safe view snapshot.
     * Before reveal: revealedContent is strictly null; no Dutch answer,
     * English translation, example sentence, or source URLs are exposed.
     */
    getSnapshot() {
        const item = this.getCurrentItem();
        const total = this.deck.length;
        const position = total > 0 ? this.index + 1 : 0;
        const canReveal = this.canReveal();

        if (!item) {
            return {
                hasItem: false,
                domain: this.domain,
                total: 0,
                position: 0,
                practicedInSession: 0,
                savedPracticedTotal: Object.keys(this.progress.items || {}).length,
                card: null,
                attempt: {
                    typedDraft: '',
                    submittedTypedGuess: null,
                    hasRecordingWithData: false,
                    recordedAudioUrl: null,
                    triedAloud: false,
                    transcript: '',
                    canReveal: false,
                    revealed: false
                },
                revealedContent: null
            };
        }

        const revealed = this.attempt.revealed;

        return {
            hasItem: true,
            domain: this.domain,
            total,
            position,
            isLastCard: position === total,
            practicedInSession: this.practicedIds.size,
            savedPracticedTotal: Object.keys(this.progress.items || {}).length,
            isPracticedThisSession: this.practicedIds.has(item.id),
            card: {
                id: item.id,
                domain: item.domain,
                domainLabel: getDomainDisplayLabel(item.domain),
                image: item.image,
                imageAlt: getSafeImageAlt(item)
            },
            attempt: {
                typedDraft: this.attempt.typedDraft,
                submittedTypedGuess: this.attempt.submittedTypedGuess,
                hasRecordingWithData: this.attempt.hasRecordingWithData,
                recordedAudioUrl: this.attempt.recordedAudioUrl,
                triedAloud: this.attempt.triedAloud,
                transcript: this.attempt.transcript,
                canReveal,
                revealed
            },
            revealedContent: revealed
                ? {
                    dutch: item.dutch,
                    english: item.english,
                    exampleNL: item.exampleNL,
                    pronunciationTip: item.pronunciationTip,
                    sourceUrls: [...item.sourceUrls],
                    typedEvaluation: this.attempt.typedEvaluation
                }
                : null
        };
    }
}

// ============================================================
//  CONTROLLER (DOM + MEDIA + TTS + RECOGNITION LIFECYCLE)
// ============================================================

function stopStreamTracks(stream) {
    if (!stream || typeof stream.getTracks !== 'function') return;
    for (const track of stream.getTracks()) {
        try {
            track.stop();
        } catch {
            // Ignore errors stopping tracks
        }
    }
}

// Display word parts for slow repetition. Keep single-syllable nouns together.
const practiceParts = new Map(`
ta-fel vloer-kleed gor-dijn te-le-vi-sie schil-de-rij kus-sen de-ken bu-reau boe-ken-kast wek-ker kleer-han-ger lap-top koel-kast for-nuis mag-ne-tron brood-roos-ter wa-ter-ko-ker kof-fie-zet-ap-pa-raat koe-ken-pan snij-plank kop-je le-pel thee-pot toi-let spie-gel hand-doek tan-den-bor-stel tand-pas-ta toi-let-pa-pier was-ma-chi-ne stof-zui-ger be-zem em-mer prul-len-bak strijk-ij-zer sleu-tel pa-ra-plu
win-kel-wa-gen win-kel-mand-je bood-schap-pen-tas kas-sa zelf-scan-kas-sa pin-pas kas-sa-bon prijs-kaart-je weeg-schaal bood-schap-pen-lijst bo-ter yog-hurt kof-fie ap-pel ba-naan si-naas-ap-pel aard-bei to-maat kom-kom-mer wor-tel aard-ap-pel pa-pri-ka me-tro veer-pont trein-kaart-je kaart-au-to-maat kof-fer rug-zak sta-ti-on per-ron bus-hal-te poort-je in-check-paal lo-ket rol-trap wacht-ruim-te fiet-sen-stal-ling ver-trek-bord dienst-re-ge-ling uit-gang stop-licht
schou-der el-le-boog lon-gen af-spraak no-ti-tie col-le-ga's gra-fiek ta-ken-lijst be-richt te-le-foon-ge-sprek con-tract ar-chief-kast ak-te-tas prul-len-mand do-cu-ment wol-ken re-gen re-gen-boog tem-pe-ra-tuur voet-bal ten-nis-rac-ket gi-taar pi-a-no pa-let hen-gel toe-gangs-kaart-je dob-bel-steen
o-ran-je ro-ze licht-blauw don-ker-blauw licht-groen don-ker-groen ko-nijn ham-ster vo-gel var-ken vlin-der kik-ker schild-pad o-li-fant gi-raf pin-gu-ïn dol-fijn
hand-schoe-nen sok-ken sport-schoen zon-ne-bril hor-lo-ge hand-tas te-le-foon ca-me-ra ra-di-o kop-te-le-foon prin-ter toet-sen-bord pa-per-clip pot-lood li-ni-aal en-ve-lop ka-len-der drui-ven wa-ter-me-loen ker-sen per-zik ci-troen a-na-nas ki-wi a-vo-ca-do au-ber-gi-ne broc-co-li ma-ïs knof-look pad-den-stoel pin-da crois-sant ho-ning cho-co-la-de koek-je au-to ta-xi scoo-ter vracht-wa-gen vlieg-tuig he-li-kop-ter snel-weg ben-zi-ne-pomp
`.trim().split(/\s+/).map(parts => [parts.replaceAll('-', ''), parts.replaceAll('-', ' · ')]));
practiceParts.set('ov-chipkaart', 'O · V · chip · kaart');
practiceParts.set('t-shirt', 'T · shirt');

export function spokenWordFeedback(transcript, item) {
    const result = evaluateTypedGuess(transcript, item);
    if (result.matched) return 'Word recognized: ' + transcript;
    const noun = stripDutchArticle(item.dutch.toLowerCase());
    return 'Heard “' + transcript + '”. Practise: ' + (/^(de|het) /i.test(item.dutch) ? item.dutch.split(' ')[0] + ' · ' : '') +
        (practiceParts.get(noun) || noun) + '. Listen slowly, then try again.';
}

export class PictureWordsController {
    constructor(options = {}) {
        this.doc = options.document || (typeof document !== 'undefined' ? document : null);
        this.win = options.window || (typeof window !== 'undefined' ? window : null);
        this.nav = options.navigator || (typeof navigator !== 'undefined' ? navigator : null);
        this.urlApi = options.URL || (typeof URL !== 'undefined' ? URL : null);
        this.BlobCtor = options.Blob || (typeof Blob !== 'undefined' ? Blob : null);
        this.MediaRecorderCtor =
            options.MediaRecorder !== undefined
                ? options.MediaRecorder
                : (this.win && this.win.MediaRecorder) || (typeof MediaRecorder !== 'undefined' ? MediaRecorder : null);
        this.SpeechRecognitionCtor =
            options.SpeechRecognition !== undefined
                ? options.SpeechRecognition
                : (this.win && (this.win.SpeechRecognition || this.win.webkitSpeechRecognition)) || null;
        this.speechSynthesisObj =
            options.speechSynthesis !== undefined
                ? options.speechSynthesis
                : (this.win && 'speechSynthesis' in this.win ? this.win.speechSynthesis : null);
        this.UtteranceCtor =
            options.SpeechSynthesisUtterance !== undefined
                ? options.SpeechSynthesisUtterance
                : (this.win && this.win.SpeechSynthesisUtterance) ||
                  (typeof SpeechSynthesisUtterance !== 'undefined' ? SpeechSynthesisUtterance : null);
        this.storage = options.storage !== undefined ? options.storage : null;
        this.loaders = options.loaders || {};
        this.onProgressChange = typeof options.onProgressChange === 'function' ? options.onProgressChange : null;

        this.state = new PictureWordsSessionState({
            words: Array.isArray(options.initialWords) ? options.initialWords : [],
            rng: options.rng,
            storage: this.storage
        });

        this.bankLoaded = Array.isArray(options.initialWords);
        this.bankLoadingPromise = null;
        this.missingSources = [];
        this.loadedSources = [];
        this.domainCounts = { all: 0, household: 0, supermarket: 0, transport: 0 };

        this.active = false;
        this.mediaGeneration = 0;
        this.recordingPending = false;
        this.isRecording = false;
        this.mediaStream = null;
        this.mediaRecorder = null;
        this.recordedChunks = [];
        this.recordedBlobUrl = null;
        this.recognition = null;
        this.micStatusMessage = 'Klik op de microfoon om hardop te oefenen';
        this.micSupportNote = '';
        this.imageLoadError = false;
        this.els = {};
        this._voicesChangedHandler = null;

        if (this.doc) {
            this.bindElements();
            this.attachEvents();
            this.render();
        }
    }

    bindElements() {
        const get = (id) => this.doc.getElementById(id);
        this.els = {
            section: get('pictureWordsSection'),
            hint: get('pwHint'), say: get('pwSay'), heard: get('pwHeard'),
            domainFilters: get('pwDomainFilters'),
            cardCounter: get('pwCardCounter'),
            practicedCounter: get('pwPracticedCounter'),
            savedSummary: get('pwSavedSummary'),
            resetProgressBtn: get('pwResetProgressBtn'),
            shuffleBtn: get('pwShuffleBtn'),
            sourceStatusNote: get('pwSourceStatusNote'),
            emptyState: get('pwEmptyState'),
            emptyStateText: get('pwEmptyStateText'),
            card: get('pwCard'),
            categoryBadge: get('pwCategoryBadge'),
            practicedBadge: get('pwPracticedBadge'),
            imageWrap: get('pwImageWrap'),
            image: get('pwImage'),
            imageFallback: get('pwImageFallback'),
            attemptArea: get('pwAttemptArea'),
            micBtn: get('pwMicBtn'),
            micStatus: get('pwMicStatus'),
            micNotice: get('pwMicNotice'),
            transcriptBox: get('pwTranscriptBox'),
            transcriptText: get('pwTranscriptText'),
            attemptAudioWrap: get('pwAttemptAudioWrap'),
            attemptAudio: get('pwAttemptAudio'),
            typedForm: get('pwTypedForm'),
            typedInput: get('pwTypedInput'),
            submitTypedBtn: get('pwSubmitTypedBtn'),
            typedSubmittedNote: get('pwTypedSubmittedNote'),
            triedAloudBtn: get('pwTriedAloudBtn'),
            revealBtn: get('pwRevealBtn'),
            revealHint: get('pwRevealHint'),
            revealPanel: get('pwRevealPanel'),
            dutchWord: get('pwDutchWord'),
            englishWord: get('pwEnglishWord'),
            guessComparison: get('pwGuessComparison'),
            exampleNL: get('pwExampleNL'),
            pronunciationTipWrap: get('pwPronunciationTipWrap'),
            pronunciationTip: get('pwPronunciationTip'),
            speakNormalBtn: get('pwSpeakNormalBtn'),
            speakSlowBtn: get('pwSpeakSlowBtn'),
            speakExampleBtn: get('pwSpeakExampleBtn'),
            voiceWarning: get('pwVoiceWarning'),
            comparisonAudioWrap: get('pwComparisonAudioWrap'),
            revealRecordingPlayer: get('pwRevealRecordingPlayer'),
            revealTranscriptNote: get('pwRevealTranscriptNote'),
            sourceInfo: get('pwSourceInfo'),
            retryCardBtn: get('pwRetryCardBtn'),
            prevBtn: get('pwPrevBtn'),
            nextBtn: get('pwNextBtn'),
            sessionCompleteBanner: get('pwSessionCompleteBanner'),
            restartSessionBtn: get('pwRestartSessionBtn')
        };
    }

    attachEvents() {
        const { els } = this;

        if (els.domainFilters) {
            const buttons = PICTURE_WORDS_DOMAINS.map(domain => {
                const button = this.doc.createElement('button');
                button.type = 'button';
                button.className = 'pw-filter-btn';
                button.dataset.pwDomain = domain.id;
                button.textContent = domain.shortLabel;
                return button;
            });
            els.domainFilters.replaceChildren(...buttons);
            els.domainFilters.addEventListener('click', (event) => {
                const btn = event.target?.closest?.('[data-pw-domain]');
                if (!btn) return;
                this.setDomain(btn.dataset.pwDomain);
            });
        }

        els.shuffleBtn?.addEventListener('click', () => this.restartSession());
        els.restartSessionBtn?.addEventListener('click', () => this.restartSession());
        els.resetProgressBtn?.addEventListener('click', () => {
            this.state.resetSavedProgress();
            this.render();
        });

        els.say?.addEventListener('click', () => this.checkSpokenWord());
        els.micBtn?.addEventListener('click', () => this.toggleRecording());

        els.typedInput?.addEventListener('input', (event) => {
            this.state.setTypedDraft(event.target.value);
        });

        els.typedForm?.addEventListener('submit', (event) => {
            event.preventDefault();
            this.handleSubmitTypedGuess();
        });

        els.triedAloudBtn?.addEventListener('click', () => this.handleTriedAloud());
        els.revealBtn?.addEventListener('click', () => this.handleReveal());
        els.retryCardBtn?.addEventListener('click', () => this.retryCurrent());
        els.prevBtn?.addEventListener('click', () => this.prev());
        els.nextBtn?.addEventListener('click', () => this.next());

        els.speakNormalBtn?.addEventListener('click', () => this.speakModelWord(1.0));
        els.speakSlowBtn?.addEventListener('click', () => this.speakModelWord(0.75));
        els.speakExampleBtn?.addEventListener('click', () => this.speakExampleSentence(1.0));

        if (els.image) {
            els.image.addEventListener('error', () => {
                this.imageLoadError = true;
                this.renderImageOnly();
            });
            els.image.addEventListener('load', () => {
                this.imageLoadError = false;
                this.renderImageOnly();
            });
        }

        if (this.speechSynthesisObj && typeof this.speechSynthesisObj.addEventListener === 'function') {
            this._voicesChangedHandler = () => {
                if (this.active) {
                    this.renderVoiceWarning();
                }
            };
            this.speechSynthesisObj.addEventListener('voiceschanged', this._voicesChangedHandler);
        }
    }

    async ensureBankLoaded() {
        if (this.bankLoaded) {
            return {
                words: this.state.words,
                loadedSources: this.loadedSources,
                missingSources: this.missingSources,
                domainCounts: this.domainCounts
            };
        }

        if (!this.bankLoadingPromise) {
            this.bankLoadingPromise = loadPictureWordsBank(this.loaders)
                .then((result) => {
                    this.bankLoaded = true;
                    this.loadedSources = result.loadedSources;
                    this.missingSources = result.missingSources;
                    this.domainCounts = result.domainCounts;
                    this.state.setWords(result.words);
                    this.render();
                    return result;
                })
                .catch(() => {
                    this.bankLoaded = true;
                    this.loadedSources = [];
                    this.missingSources = ['pictureHouseholdData', 'picturePlacesData'];
                    this.domainCounts = { all: 0, household: 0, supermarket: 0, transport: 0 };
                    this.render();
                    return {
                        words: [],
                        loadedSources: [],
                        missingSources: this.missingSources,
                        domainCounts: this.domainCounts
                    };
                });
        }

        return this.bankLoadingPromise;
    }

    async activate() {
        this.active = true;
        this.render();
        await this.ensureBankLoaded();
        if (this.active) {
            this.render();
        }
    }

    deactivate() {
        this.active = false;
        this.cleanupMedia();
        this.render();
    }

    destroy() {
        this.active = false;
        this.cleanupMedia();
        if (
            this._voicesChangedHandler &&
            this.speechSynthesisObj &&
            typeof this.speechSynthesisObj.removeEventListener === 'function'
        ) {
            this.speechSynthesisObj.removeEventListener('voiceschanged', this._voicesChangedHandler);
        }
    }

    // ============================================================
    //  NAVIGATION & RESET WITH LIFECYCLE CLEANUP
    // ============================================================

    next() {
        this.cleanupMedia();
        this.resetTransientUiMessages();
        this.state.next();
        this.render();
    }

    prev() {
        this.cleanupMedia();
        this.resetTransientUiMessages();
        this.state.prev();
        this.render();
    }

    retryCurrent() {
        this.cleanupMedia();
        this.resetTransientUiMessages();
        this.state.retryCurrent();
        this.render();
    }

    setDomain(domain) {
        this.cleanupMedia();
        this.resetTransientUiMessages();
        this.state.setDomain(domain);
        this.render();
    }

    restartSession() {
        this.cleanupMedia();
        this.resetTransientUiMessages();
        this.state.restartSession();
        this.render();
    }

    resetTransientUiMessages() {
        this.micStatusMessage = 'Klik op de microfoon om hardop te oefenen';
        this.micSupportNote = '';
        this.imageLoadError = false;
    }

    // ============================================================
    //  ATTEMPTS & REVEAL GATING
    // ============================================================

    handleSubmitTypedGuess(explicitText = null) {
        const inputVal = explicitText !== null
            ? explicitText
            : (this.els.typedInput ? this.els.typedInput.value : this.state.attempt.typedDraft);
        const res = this.state.submitTypedGuess(inputVal);
        if (!res.accepted && this.els.typedInput) {
            this.els.typedInput.focus?.();
        }
        this.render();
        return res;
    }

    handleTriedAloud() {
        const res = this.state.markTriedAloud();
        this.render();
        return res;
    }

    handleReveal() {
        if (!this.state.canReveal()) {
            this.render();
            return { revealed: false, reason: 'attempt-required' };
        }
        if (this.isRecording || this.recordingPending) {
            this.stopRecording();
        }
        const res = this.state.reveal();
        this.render();
        return res;
    }

    // ============================================================
    //  MEDIA RECORDING & OPTIONAL SPEECH RECOGNITION (NL-NL)
    // ============================================================

    checkSpokenWord() {
        const item = this.state.getCurrentItem();
        const { heard, say } = this.els;
        if (!item || !heard || !say) return;
        if (!this.SpeechRecognitionCtor) {
            heard.textContent = 'Speech checking is unavailable in this browser. Reveal the word to practise.';
            return;
        }
        if (this.wordListener) return;
        this.cancelSpeechSynthesis();
        const listener = new this.SpeechRecognitionCtor();
        this.wordListener = listener;
        listener.lang = 'nl-NL';
        listener.onresult = event => {
            if (this.wordListener !== listener) return;
            const transcript = event.results[0][0].transcript.trim();
            this.handleReveal();
            heard.textContent = spokenWordFeedback(transcript, item);
        };
        listener.onerror = event => {
            if (this.wordListener !== listener) return;
            heard.textContent = event.error === 'not-allowed'
                ? 'Allow microphone access to check a spoken word.'
                : 'No clear result. Try saying the word again.';
        };
        listener.onend = () => {
            if (this.wordListener !== listener) return;
            this.wordListener = null;
            say.disabled = false;
            say.textContent = 'Try again';
            if (heard.textContent === 'Listening…') heard.textContent = 'No word heard. Try again.';
        };
        try {
            say.disabled = true;
            heard.textContent = 'Listening…';
            listener.start();
        } catch {
            this.wordListener = null;
            say.disabled = false;
            heard.textContent = 'Could not start the microphone. Try again.';
        }
    }

    toggleRecording() {
        if (this.isRecording || this.recordingPending) {
            this.stopRecording();
            return;
        }
        return this.startRecording();
    }

    async startRecording() {
        if (this.isRecording || this.recordingPending) {
            return { started: false, reason: 'busy' };
        }
        if (!this.state.getCurrentItem()) {
            return { started: false, reason: 'no-item' };
        }

        this.cancelSpeechSynthesis();

        const hasMediaRecorder = Boolean(
            this.nav &&
            this.nav.mediaDevices &&
            typeof this.nav.mediaDevices.getUserMedia === 'function' &&
            this.MediaRecorderCtor
        );

        if (!hasMediaRecorder) {
            this.micSupportNote =
                'Microfoonopname wordt niet ondersteund in deze browser. Typ je antwoord of klik op "Ik heb het hardop geprobeerd".';
            this.micStatusMessage = 'Microfoon niet beschikbaar — gebruik typen of hardop proberen';
            this.render();
            this.els.typedInput?.focus?.();
            return { started: false, reason: 'unsupported' };
        }

        const generation = ++this.mediaGeneration;
        this.recordingPending = true;
        this.micSupportNote = '';
        this.micStatusMessage = 'Microfoontoegang aanvragen...';
        this.render();

        let stream;
        try {
            stream = await this.nav.mediaDevices.getUserMedia({ audio: true });
        } catch (err) {
            if (generation !== this.mediaGeneration) {
                return { started: false, reason: 'stale-error' };
            }
            this.recordingPending = false;
            const errName = err?.name || '';
            const isDenied = errName === 'NotAllowedError' || errName === 'PermissionDeniedError';
            const isMissing = errName === 'NotFoundError' || errName === 'DevicesNotFoundError';
            this.micSupportNote = isDenied
                ? 'Microfoontoegang is geweigerd. Geen probleem: typ je antwoord of klik op "Ik heb het hardop geprobeerd".'
                : isMissing
                    ? 'Geen microfoon gevonden. Typ je antwoord of klik op "Ik heb het hardop geprobeerd".'
                    : 'Microfoon kon niet worden gestart. Typ je antwoord of klik op "Ik heb het hardop geprobeerd".';
            this.micStatusMessage = 'Microfoon niet actief — gebruik typen of hardop proberen';
            this.render();
            this.els.typedInput?.focus?.();
            return { started: false, reason: isDenied ? 'denied' : 'error' };
        }

        // Guard against navigation/reset/cancel while permission prompt was pending
        if (!this.active || generation !== this.mediaGeneration || !this.recordingPending) {
            stopStreamTracks(stream);
            return { started: false, reason: 'stale-cancelled' };
        }

        this.recordingPending = false;
        this.mediaStream = stream;
        this.recordedChunks = [];

        const mimeCandidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
        const supportedMime = typeof this.MediaRecorderCtor.isTypeSupported === 'function'
            ? mimeCandidates.find(m => this.MediaRecorderCtor.isTypeSupported(m))
            : '';

        let recorder;
        try {
            recorder = supportedMime
                ? new this.MediaRecorderCtor(stream, { mimeType: supportedMime })
                : new this.MediaRecorderCtor(stream);
        } catch {
            stopStreamTracks(stream);
            this.mediaStream = null;
            this.micSupportNote = 'Opname kon niet worden gestart in deze browser. Gebruik typen of "Ik heb het hardop geprobeerd".';
            this.micStatusMessage = 'Opname niet gestart.';
            this.render();
            return { started: false, reason: 'recorder-init-failed' };
        }

        recorder.ondataavailable = (event) => {
            if (generation !== this.mediaGeneration) return;
            if (event?.data && event.data.size > 0) {
                this.recordedChunks.push(event.data);
            }
        };

        recorder.onstop = () => {
            stopStreamTracks(stream);
            if (this.mediaStream === stream) {
                this.mediaStream = null;
            }
            if (generation !== this.mediaGeneration) {
                return;
            }
            this.isRecording = false;
            this.mediaRecorder = null;

            const totalSize = this.recordedChunks.reduce((sum, chunk) => sum + (chunk?.size || 0), 0);
            if (totalSize > 0 && this.BlobCtor && this.urlApi?.createObjectURL) {
                const blobType = recorder.mimeType || supportedMime || 'audio/webm';
                const blob = new this.BlobCtor(this.recordedChunks, { type: blobType });
                this.revokeRecordedBlobUrl();
                const url = this.urlApi.createObjectURL(blob);
                this.recordedBlobUrl = url;
                this.state.markRecordingComplete({
                    hasData: true,
                    byteSize: totalSize,
                    audioUrl: url,
                    mimeType: blobType
                });
                this.micStatusMessage = 'Opname klaar! Klik op "Toon antwoord" om te vergelijken.';
            } else {
                this.state.markRecordingComplete({ hasData: false, byteSize: 0 });
                this.micStatusMessage = 'Geen audio opgenomen. Probeer opnieuw, typ je antwoord, of klik op "Ik heb het hardop geprobeerd".';
            }
            this.render();
        };

        recorder.onerror = () => {
            stopStreamTracks(stream);
            if (this.mediaStream === stream) {
                this.mediaStream = null;
            }
            if (generation !== this.mediaGeneration) return;
            this.isRecording = false;
            this.mediaRecorder = null;
            this.micSupportNote = 'Er ging iets mis tijdens de opname. Gebruik typen of "Ik heb het hardop geprobeerd".';
            this.micStatusMessage = 'Opname afgebroken.';
            this.render();
        };

        try {
            recorder.start();
        } catch {
            stopStreamTracks(stream);
            this.mediaStream = null;
            this.micSupportNote = 'Opname kon niet starten. Gebruik typen of "Ik heb het hardop geprobeerd".';
            this.micStatusMessage = 'Opname niet gestart.';
            this.render();
            return { started: false, reason: 'recorder-start-failed' };
        }

        this.mediaRecorder = recorder;
        this.isRecording = true;
        this.micStatusMessage = 'Aan het opnemen... spreek het woord met de/het uit (klik nogmaals om te stoppen)';

        this.startOptionalRecognition(generation);
        this.render();
        return { started: true };
    }

    startOptionalRecognition(generation) {
        if (!this.SpeechRecognitionCtor) return;
        this.stopRecognition();

        try {
            const recognition = new this.SpeechRecognitionCtor();
            recognition.lang = 'nl-NL';
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.maxAlternatives = 1;

            recognition.onresult = (event) => {
                if (generation !== this.mediaGeneration || !this.isRecording) return;
                let finalTranscript = '';
                let interimTranscript = '';
                const results = event?.results || [];
                const startIndex = Number.isInteger(event?.resultIndex) ? event.resultIndex : 0;

                for (let i = startIndex; i < results.length; i++) {
                    const entry = results[i];
                    const text = entry?.[0]?.transcript || '';
                    if (entry?.isFinal) {
                        finalTranscript += text + ' ';
                    } else {
                        interimTranscript += text + ' ';
                    }
                }

                const combined = (finalTranscript || interimTranscript).trim();
                if (combined) {
                    this.state.setTranscript(combined);
                    this.renderTranscriptOnly();
                }
            };

            recognition.onerror = () => {
                // Optional recognition errors never block MediaRecorder or fallback attempts.
            };

            recognition.onend = () => {
                if (generation === this.mediaGeneration && this.isRecording && this.recognition === recognition) {
                    try {
                        recognition.start();
                    } catch {
                        // Ignore restart rejections
                    }
                }
            };

            recognition.start();
            this.recognition = recognition;
        } catch {
            this.recognition = null;
        }
    }

    stopRecognition() {
        if (!this.recognition) return;
        const rec = this.recognition;
        this.recognition = null;
        try {
            rec.onresult = null;
            rec.onend = null;
            rec.onerror = null;
            rec.stop?.();
        } catch {
            // Ignore stop errors
        }
    }

    stopRecording() {
        if (this.recordingPending) {
            this.mediaGeneration += 1;
            this.recordingPending = false;
            this.micStatusMessage = 'Opname geannuleerd.';
            this.render();
            return;
        }

        if (!this.isRecording) return;

        this.isRecording = false;
        this.stopRecognition();

        if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
            this.micStatusMessage = 'Opname verwerken...';
            this.render();
            try {
                this.mediaRecorder.stop();
            } catch {
                stopStreamTracks(this.mediaStream);
                this.mediaStream = null;
                this.mediaRecorder = null;
                this.render();
            }
        } else {
            stopStreamTracks(this.mediaStream);
            this.mediaStream = null;
            this.render();
        }
    }

    revokeRecordedBlobUrl() {
        if (this.recordedBlobUrl && this.urlApi?.revokeObjectURL) {
            try {
                this.urlApi.revokeObjectURL(this.recordedBlobUrl);
            } catch {
                // Ignore revoke errors
            }
        }
        this.recordedBlobUrl = null;
        if (this.els.attemptAudio) {
            this.els.attemptAudio.removeAttribute?.('src');
            this.els.attemptAudio.src = '';
        }
        if (this.els.revealRecordingPlayer) {
            this.els.revealRecordingPlayer.removeAttribute?.('src');
            this.els.revealRecordingPlayer.src = '';
        }
    }

    cleanupMedia() {
        const listener = this.wordListener;
        this.wordListener = null;
        if (listener) listener.abort();
        if (this.els.say) { this.els.say.disabled = false; this.els.say.textContent = 'Say the word'; }
        if (this.els.heard) this.els.heard.textContent = '';
        this.mediaGeneration += 1;
        this.recordingPending = false;
        this.isRecording = false;
        this.stopRecognition();

        if (this.mediaRecorder) {
            const rec = this.mediaRecorder;
            this.mediaRecorder = null;
            try {
                if (rec.state !== 'inactive') {
                    rec.stop();
                }
            } catch {
                // Ignore stop errors
            }
        }

        stopStreamTracks(this.mediaStream);
        this.mediaStream = null;
        this.recordedChunks = [];
        this.revokeRecordedBlobUrl();
        this.cancelSpeechSynthesis();
    }

    // ============================================================
    //  MODEL DUTCH AUDIO (STRICTLY POST-REVEAL)
    // ============================================================

    cancelSpeechSynthesis() {
        if (this.speechSynthesisObj && typeof this.speechSynthesisObj.cancel === 'function') {
            try {
                this.speechSynthesisObj.cancel();
            } catch {
                // Ignore cancel errors
            }
        }
    }

    speakModelWord(rate = 1.0) {
        if (!this.state.canPlayModelAudio()) {
            return { spoken: false, reason: 'not-revealed' };
        }
        const item = this.state.getCurrentItem();
        return this.speakDutchText(item?.dutch || '', rate);
    }

    speakExampleSentence(rate = 1.0) {
        if (!this.state.canPlayModelAudio()) {
            return { spoken: false, reason: 'not-revealed' };
        }
        const item = this.state.getCurrentItem();
        return this.speakDutchText(item?.exampleNL || '', rate);
    }

    speakDutchText(text, rate = 1.0) {
        if (!this.state.canPlayModelAudio()) {
            return { spoken: false, reason: 'not-revealed' };
        }
        if (!text) {
            return { spoken: false, reason: 'empty-text' };
        }

        const status = checkDutchTtsStatus(this.speechSynthesisObj);
        this.renderVoiceWarning(status);

        if (!status.hasApi || !this.UtteranceCtor) {
            return { spoken: false, reason: 'no-tts-api', warning: status.warning };
        }

        if (!status.hasDutchVoice) {
            return { spoken: false, reason: 'no-dutch-voice', hasDutchVoice: false, warning: status.warning };
        }

        this.cancelSpeechSynthesis();

        const utterance = new this.UtteranceCtor(text);
        utterance.lang = 'nl-NL';
        utterance.rate = rate === 0.75 ? 0.75 : 1.0;
        if (status.voice) {
            utterance.voice = status.voice;
        }

        try {
            this.speechSynthesisObj.speak(utterance);
            return {
                spoken: true,
                hasDutchVoice: status.hasDutchVoice,
                warning: status.warning
            };
        } catch {
            return {
                spoken: false,
                reason: 'speak-error',
                warning: 'Audio afspelen mislukt in deze browser. Lees de tekst en uitspraaktip op het scherm.'
            };
        }
    }

    // ============================================================
    //  DOM RENDERING (STRICT ANTI-LEAK BEFORE REVEAL)
    // ============================================================

    renderVoiceWarning(status = checkDutchTtsStatus(this.speechSynthesisObj)) {
        const el = this.els.voiceWarning;
        if (!el) return;
        const snapshot = this.state.getSnapshot();
        if (!snapshot.attempt.revealed || status.hasDutchVoice) {
            el.textContent = '';
            el.classList.add('hidden');
            return;
        }
        el.textContent = status.warning;
        el.classList.remove('hidden');
    }

    renderTranscriptOnly() {
        const { els } = this;
        const snapshot = this.state.getSnapshot();
        if (!els.transcriptBox || !els.transcriptText) return;

        if (snapshot.attempt.transcript) {
            els.transcriptText.textContent = snapshot.attempt.transcript;
            els.transcriptBox.classList.remove('hidden');
        } else {
            els.transcriptText.textContent = '';
            els.transcriptBox.classList.add('hidden');
        }
    }

    renderImageOnly() {
        const { els } = this;
        const snapshot = this.state.getSnapshot();
        if (!els.image || !els.imageFallback) return;

        if (!snapshot.hasItem || !snapshot.card.image || this.imageLoadError) {
            els.image.classList.add('hidden');
            els.image.removeAttribute('src');
            els.image.removeAttribute('title');
            els.image.alt = '';
            els.imageFallback.classList.remove('hidden');
            return;
        }

        // Strict anti-leak: never set title, never put Dutch target in alt
        els.image.removeAttribute('title');
        els.image.alt = snapshot.card.imageAlt;
        if (els.image.getAttribute('src') !== snapshot.card.image) {
            els.image.src = snapshot.card.image;
        }
        els.image.classList.remove('hidden');
        els.imageFallback.classList.add('hidden');
    }

    renderDomainFilters() {
        const { domainFilters } = this.els;
        if (!domainFilters) return;

        const counts = this.domainCounts || {};
        const activeDomain = this.state.domain;
        const buttons = domainFilters.querySelectorAll('[data-pw-domain]');
        buttons.forEach((btn) => {
            const domainId = btn.dataset.pwDomain;
            const isSelected = domainId === activeDomain;
            btn.classList.toggle('active', isSelected);
            btn.setAttribute('aria-pressed', String(isSelected));
            const baseLabel = DOMAIN_META_MAP.get(domainId)?.shortLabel || domainId;
            const count = Object.prototype.hasOwnProperty.call(counts, domainId) ? counts[domainId] : 0;
            btn.textContent = this.bankLoaded ? `${baseLabel} (${count})` : baseLabel;
        });
    }

    render() {
        if (!this.doc) return;

        const snapshot = this.state.getSnapshot();
        const { els } = this;

        this.renderDomainFilters();

        if (this.onProgressChange && this.active) {
            this.onProgressChange({
                current: snapshot.position,
                total: snapshot.total
            });
        }

        if (els.cardCounter) {
            els.cardCounter.textContent = `Kaart ${snapshot.position} / ${snapshot.total}`;
        }
        if (els.practicedCounter) {
            els.practicedCounter.textContent = `Geoefend: ${snapshot.practicedInSession} / ${snapshot.total}`;
        }
        if (els.savedSummary) {
            els.savedSummary.textContent = `Totaal opgeslagen: ${snapshot.savedPracticedTotal}`;
        }
        if (els.resetProgressBtn) {
            els.resetProgressBtn.classList.toggle('hidden', snapshot.savedPracticedTotal === 0);
        }

        if (els.sourceStatusNote) {
            if (this.bankLoaded && this.missingSources.length > 0 && snapshot.total === 0) {
                els.sourceStatusNote.textContent =
                    `Gegevensmodules nog niet beschikbaar (${this.missingSources.join(', ')}). Zodra deze bestanden zijn toegevoegd, verschijnen de plaatjeswoorden hier automatisch.`;
                els.sourceStatusNote.classList.remove('hidden');
            } else if (this.bankLoaded && this.missingSources.length > 0) {
                els.sourceStatusNote.textContent =
                    `Deels geladen (${this.loadedSources.join(', ')}; ontbrekend: ${this.missingSources.join(', ')}).`;
                els.sourceStatusNote.classList.remove('hidden');
            } else {
                els.sourceStatusNote.textContent = '';
                els.sourceStatusNote.classList.add('hidden');
            }
        }

        if (!snapshot.hasItem) {
            els.emptyState?.classList.remove('hidden');
            els.card?.classList.add('hidden');
            if (els.emptyStateText) {
                els.emptyStateText.textContent = !this.bankLoaded
                    ? 'Plaatjeswoorden laden...'
                    : this.state.words.length === 0
                        ? 'Nog geen plaatjeswoorden geladen. Voeg pictureHouseholdData.js of picturePlacesData.js toe om te oefenen.'
                        : 'Geen plaatjeswoorden gevonden in deze categorie. Kies een andere categorie.';
            }
            return;
        }

        els.emptyState?.classList.add('hidden');
        els.card?.classList.remove('hidden');

        const scene = this.doc.getElementById('pwScene');
        if (scene) {
            const item = this.state.getCurrentItem();
            const show = snapshot.attempt.revealed && Boolean(scenarioPrompts[item.domain]);
            scene.hidden = !show;
            if (!show) scene.open = false;
            scene.querySelector('p').textContent = show ? scenarioPrompts[item.domain] : '';
            scene.querySelector('blockquote').textContent = show ? item.exampleNL : '';
        }
        if (els.hint) els.hint.textContent = this.state.getCurrentItem().english;
        // Pre-reveal visible metadata (category + image only)
        if (els.categoryBadge) {
            els.categoryBadge.textContent = snapshot.card.domainLabel;
        }
        if (els.practicedBadge) {
            els.practicedBadge.classList.toggle('hidden', !snapshot.isPracticedThisSession);
        }

        this.renderImageOnly();

        // Mic UI
        if (els.micBtn) {
            els.micBtn.classList.toggle('listening', this.isRecording);
            els.micBtn.setAttribute('aria-pressed', String(this.isRecording || this.recordingPending));
            els.micBtn.disabled = snapshot.attempt.revealed;
        }
        if (els.micStatus) {
            els.micStatus.textContent = this.micStatusMessage;
        }
        if (els.micNotice) {
            if (this.micSupportNote) {
                els.micNotice.textContent = this.micSupportNote;
                els.micNotice.classList.remove('hidden');
            } else {
                els.micNotice.textContent = '';
                els.micNotice.classList.add('hidden');
            }
        }

        this.renderTranscriptOnly();

        // Attempt audio preview
        if (els.attemptAudioWrap && els.attemptAudio) {
            if (snapshot.attempt.hasRecordingWithData && snapshot.attempt.recordedAudioUrl) {
                if (els.attemptAudio.getAttribute('src') !== snapshot.attempt.recordedAudioUrl) {
                    els.attemptAudio.src = snapshot.attempt.recordedAudioUrl;
                }
                els.attemptAudioWrap.classList.remove('hidden');
            } else {
                els.attemptAudioWrap.classList.add('hidden');
                els.attemptAudio.removeAttribute('src');
            }
        }

        // Typed guess input & confirmation
        if (els.typedInput) {
            if (els.typedInput.value !== snapshot.attempt.typedDraft) {
                els.typedInput.value = snapshot.attempt.typedDraft;
            }
            els.typedInput.disabled = snapshot.attempt.revealed;
        }
        if (els.submitTypedBtn) {
            els.submitTypedBtn.disabled = snapshot.attempt.revealed;
        }
        if (els.typedSubmittedNote) {
            if (snapshot.attempt.submittedTypedGuess) {
                els.typedSubmittedNote.textContent = `Ingediende poging: "${snapshot.attempt.submittedTypedGuess}"`;
                els.typedSubmittedNote.classList.remove('hidden');
            } else {
                els.typedSubmittedNote.textContent = '';
                els.typedSubmittedNote.classList.add('hidden');
            }
        }

        // Explicit aloud fallback button
        if (els.triedAloudBtn) {
            els.triedAloudBtn.classList.toggle('active', snapshot.attempt.triedAloud);
            els.triedAloudBtn.setAttribute('aria-pressed', String(snapshot.attempt.triedAloud));
            els.triedAloudBtn.disabled = snapshot.attempt.revealed;
        }

        // Reveal button gating
        if (els.revealBtn) {
            els.revealBtn.disabled = !snapshot.attempt.canReveal;
            els.revealBtn.classList.toggle('hidden', snapshot.attempt.revealed);
        }
        if (els.revealHint) {
            els.revealHint.classList.toggle('hidden', snapshot.attempt.canReveal || snapshot.attempt.revealed);
        }

        // Post-reveal panel (strictly cleared and hidden before reveal!)
        if (snapshot.attempt.revealed && snapshot.revealedContent) {
            const content = snapshot.revealedContent;
            els.revealPanel?.classList.remove('hidden');

            if (els.dutchWord) els.dutchWord.textContent = content.dutch;
            if (els.englishWord) els.englishWord.textContent = content.english;
            if (els.exampleNL) els.exampleNL.textContent = content.exampleNL || 'Geen voorbeeldzin beschikbaar.';

            if (els.pronunciationTipWrap && els.pronunciationTip) {
                if (content.pronunciationTip) {
                    els.pronunciationTip.textContent = content.pronunciationTip;
                    els.pronunciationTipWrap.classList.remove('hidden');
                } else {
                    els.pronunciationTip.textContent = '';
                    els.pronunciationTipWrap.classList.add('hidden');
                }
            }

            if (els.guessComparison) {
                const evalRes = content.typedEvaluation;
                if (evalRes && evalRes.isNonEmpty) {
                    if (evalRes.matchType === 'exact' || evalRes.matchType === 'accepted') {
                        els.guessComparison.textContent = `Je getypte antwoord ("${evalRes.rawGuess}") komt overeen met het doelwoord.`;
                        els.guessComparison.className = 'pw-guess-comparison match';
                    } else if (evalRes.matchType === 'missing-article') {
                        els.guessComparison.textContent = `Goed woord ("${evalRes.rawGuess}")! Let op het lidwoord: ${content.dutch}.`;
                        els.guessComparison.className = 'pw-guess-comparison partial';
                    } else {
                        els.guessComparison.textContent = `Jouw poging: "${evalRes.rawGuess}" → Doelwoord: ${content.dutch}`;
                        els.guessComparison.className = 'pw-guess-comparison diff';
                    }
                    els.guessComparison.classList.remove('hidden');
                } else {
                    els.guessComparison.textContent = '';
                    els.guessComparison.classList.add('hidden');
                }
            }

            if (els.speakExampleBtn) {
                els.speakExampleBtn.disabled = !content.exampleNL;
            }

            this.renderVoiceWarning();

            if (els.comparisonAudioWrap && els.revealRecordingPlayer) {
                if (snapshot.attempt.hasRecordingWithData && snapshot.attempt.recordedAudioUrl) {
                    if (els.revealRecordingPlayer.getAttribute('src') !== snapshot.attempt.recordedAudioUrl) {
                        els.revealRecordingPlayer.src = snapshot.attempt.recordedAudioUrl;
                    }
                    els.comparisonAudioWrap.classList.remove('hidden');
                } else {
                    els.comparisonAudioWrap.classList.add('hidden');
                    els.revealRecordingPlayer.removeAttribute('src');
                }
            }

            if (els.revealTranscriptNote) {
                if (snapshot.attempt.transcript) {
                    els.revealTranscriptNote.textContent =
                        `Herkende spraak (indicatief): "${snapshot.attempt.transcript}". Let op: spraakherkenning beoordeelt je uitspraak niet — luister zelf naar de modelaudio en je opname.`;
                    els.revealTranscriptNote.classList.remove('hidden');
                } else {
                    els.revealTranscriptNote.textContent = '';
                    els.revealTranscriptNote.classList.add('hidden');
                }
            }

            if (els.sourceInfo) {
                if (content.sourceUrls.length > 0) {
                    els.sourceInfo.textContent = `Bronnen: ${content.sourceUrls.join(' • ')}`;
                    els.sourceInfo.classList.remove('hidden');
                } else {
                    els.sourceInfo.textContent = '';
                    els.sourceInfo.classList.add('hidden');
                }
            }
        } else {
            els.revealPanel?.classList.add('hidden');
            if (els.dutchWord) els.dutchWord.textContent = '';
            if (els.englishWord) els.englishWord.textContent = '';
            if (els.exampleNL) els.exampleNL.textContent = '';
            if (els.pronunciationTip) els.pronunciationTip.textContent = '';
            if (els.guessComparison) els.guessComparison.textContent = '';
            if (els.revealTranscriptNote) els.revealTranscriptNote.textContent = '';
            if (els.sourceInfo) els.sourceInfo.textContent = '';
            if (els.voiceWarning) {
                els.voiceWarning.textContent = '';
                els.voiceWarning.classList.add('hidden');
            }
            if (els.comparisonAudioWrap) {
                els.comparisonAudioWrap.classList.add('hidden');
            }
        }

        if (els.sessionCompleteBanner) {
            const showComplete = snapshot.total > 0 && snapshot.practicedInSession === snapshot.total;
            els.sessionCompleteBanner.classList.toggle('hidden', !showComplete);
        }

        const disableNav = snapshot.total <= 1;
        if (els.prevBtn) els.prevBtn.disabled = disableNav;
        if (els.nextBtn) els.nextBtn.disabled = disableNav;
    }
}
