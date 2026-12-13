// ============================================================
//  A2 SPEAKING EXAM HELPERS
//  Pure helpers for bank merging, domain filtering, balanced
//  16-question practice sets, Learn/Practice gating, checklist,
//  indicative text inspection, and safe ID-keyed progress.
// ============================================================

export const SPEAKING_PROGRESS_STORAGE_KEY = 'a2SpeakingProgressV1';

export const SPEAKING_TYPE_ORDER = [
    'vraagAntwoord',
    'plaatjesBeschrijven',
    'kiezenUitleggen',
    'verhaalVertellen'
];

export const SPEAKING_TYPE_META = {
    vraagAntwoord: {
        key: 'Vraag & Antwoord',
        type: 'vraagAntwoord',
        partLabel: 'Deel 1',
        description: 'Korte persoonlijke vragen beantwoorden'
    },
    plaatjesBeschrijven: {
        key: 'Plaatjes Beschrijven',
        type: 'plaatjesBeschrijven',
        partLabel: 'Deel 2',
        description: 'Vertellen wat je op één plaatje ziet'
    },
    kiezenUitleggen: {
        key: 'Kiezen & Uitleggen',
        type: 'kiezenUitleggen',
        partLabel: 'Deel 3',
        description: 'Kiezen uit twee plaatjes en uitleggen waarom'
    },
    verhaalVertellen: {
        key: 'Verhaal Vertellen',
        type: 'verhaalVertellen',
        partLabel: 'Deel 4',
        description: 'Een verhaal vertellen bij drie plaatjes'
    }
};

const TYPE_LOOKUP = {
    vraagantwoord: 'vraagAntwoord',
    'vraag & antwoord': 'vraagAntwoord',
    'vraag en antwoord': 'vraagAntwoord',
    plaatjesbeschrijven: 'plaatjesBeschrijven',
    'plaatjes beschrijven': 'plaatjesBeschrijven',
    kiezenuitleggen: 'kiezenUitleggen',
    'kiezen & uitleggen': 'kiezenUitleggen',
    'kiezen en uitleggen': 'kiezenUitleggen',
    verhaalvertellen: 'verhaalVertellen',
    'verhaal vertellen': 'verhaalVertellen'
};

const DEFAULT_DOMAIN = 'Algemene oefenvragen';

export function resolveSpeakingType(rawTypeOrTopic) {
    if (typeof rawTypeOrTopic !== 'string') return null;
    const normalized = rawTypeOrTopic.trim().toLowerCase();
    return TYPE_LOOKUP[normalized] || null;
}

export function normalizeSpeakingQuestion(raw, fallbackTypeOrTopic = null, fallbackIndex = 0) {
    if (!raw || typeof raw !== 'object') return null;

    const resolvedType =
        resolveSpeakingType(raw.type) ||
        resolveSpeakingType(raw.topic) ||
        resolveSpeakingType(fallbackTypeOrTopic);

    if (!resolvedType) return null;

    const meta = SPEAKING_TYPE_META[resolvedType];
    const id = typeof raw.id === 'string' && raw.id.trim()
        ? raw.id.trim()
        : `${resolvedType}-${fallbackIndex + 1}`;

    const domain = typeof raw.domain === 'string' && raw.domain.trim()
        ? raw.domain.trim()
        : DEFAULT_DOMAIN;

    const cleanString = (val) => (typeof val === 'string' ? val.trim() : '');
    const cleanStringArray = (arr) =>
        Array.isArray(arr)
            ? arr.map(v => (typeof v === 'string' ? v.trim() : '')).filter(Boolean)
            : [];

    const images = Array.isArray(raw.images)
        ? raw.images
            .filter(img => img && typeof img === 'object')
            .map(img => ({
                svg: cleanString(img.svg),
                alt: cleanString(img.alt),
                ...(cleanString(img.src) ? { src: cleanString(img.src) } : {})
            }))
        : [];

    return {
        id,
        type: resolvedType,
        topicKey: meta.key,
        partLabel: meta.partLabel,
        domain,
        promptNL: cleanString(raw.promptNL),
        promptNLShort: cleanString(raw.promptNLShort) || cleanString(raw.promptNL),
        choicePrompt: cleanString(raw.choicePrompt),
        modelAnswer: cleanString(raw.modelAnswer),
        alternativeAnswer: cleanString(raw.alternativeAnswer),
        answerPoints: cleanStringArray(raw.answerPoints),
        sentenceStarter: cleanString(raw.sentenceStarter),
        grammarTip: cleanString(raw.grammarTip),
        pronunciationTip: cleanString(raw.pronunciationTip),
        keywords: cleanStringArray(raw.keywords),
        minWords: Number.isFinite(raw.minWords) && raw.minWords > 0 ? raw.minWords : 6,
        minSentences: Number.isFinite(raw.minSentences) && raw.minSentences > 0 ? raw.minSentences : 2,
        images
    };
}

/**
 * Merges base topic-keyed speakingExamData and extra flat arrays / topic maps
 * into a deduplicated speaking bank grouped under the 4 official A2 types.
 */
export function mergeSpeakingBanks(baseBank = {}, ...extraSources) {
    const byId = new Map();
    let seq = 0;

    const addQuestion = (raw, fallbackTypeOrTopic = null) => {
        const normalized = normalizeSpeakingQuestion(raw, fallbackTypeOrTopic, seq++);
        if (!normalized || !normalized.promptNL) return;
        if (!byId.has(normalized.id)) {
            byId.set(normalized.id, normalized);
        }
    };

    const ingestSource = (source) => {
        if (!source) return;
        if (Array.isArray(source)) {
            source.forEach(item => addQuestion(item, null));
        } else if (typeof source === 'object') {
            Object.entries(source).forEach(([topicKey, items]) => {
                if (Array.isArray(items)) {
                    items.forEach(item => addQuestion(item, topicKey));
                }
            });
        }
    };

    ingestSource(baseBank);
    extraSources.forEach(ingestSource);

    const byTopic = {};
    SPEAKING_TYPE_ORDER.forEach(type => {
        byTopic[SPEAKING_TYPE_META[type].key] = [];
    });

    const all = Array.from(byId.values());
    all.forEach(q => {
        if (byTopic[q.topicKey]) {
            byTopic[q.topicKey].push(q);
        }
    });

    const domainCounts = new Map();
    all.forEach(q => {
        domainCounts.set(q.domain, (domainCounts.get(q.domain) || 0) + 1);
    });

    const domains = Array.from(domainCounts.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => {
            if (a.name === DEFAULT_DOMAIN) return -1;
            if (b.name === DEFAULT_DOMAIN) return 1;
            return a.name.localeCompare(b.name, 'nl');
        });

    return { byTopic, all, domains };
}

/**
 * Dynamically imports optional A2 question banks (`a2EverydayData.js` and
 * `a2CommunityData.js`) and merges them with the base speaking bank.
 */
export async function loadMergedSpeakingBank({
    baseBank = {},
    loadEveryday = () => import('./a2EverydayData.js'),
    loadCommunity = () => import('./a2CommunityData.js')
} = {}) {
    const [everydayRes, communityRes] = await Promise.allSettled([
        Promise.resolve().then(() => loadEveryday()),
        Promise.resolve().then(() => loadCommunity())
    ]);

    const extraArrays = [];
    const loadedSources = ['speakingExamData'];
    const missingSources = [];

    if (everydayRes.status === 'fulfilled' && Array.isArray(everydayRes.value?.a2EverydayQuestions)) {
        extraArrays.push(everydayRes.value.a2EverydayQuestions);
        loadedSources.push('a2EverydayData');
    } else {
        missingSources.push('a2EverydayData');
    }

    if (communityRes.status === 'fulfilled' && Array.isArray(communityRes.value?.a2CommunityQuestions)) {
        extraArrays.push(communityRes.value.a2CommunityQuestions);
        loadedSources.push('a2CommunityData');
    } else {
        missingSources.push('a2CommunityData');
    }

    const bank = mergeSpeakingBanks(baseBank, ...extraArrays);
    return { ...bank, loadedSources, missingSources };
}

export function fisherYatesShuffle(items, rng = Math.random) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

export function filterQuestionsByDomain(questions, domain = 'all') {
    if (!Array.isArray(questions)) return [];
    if (!domain || domain === 'all') return [...questions];
    return questions.filter(q => q.domain === domain);
}

/**
 * Builds a balanced practice set targeting `totalCount` (default 16: 4 per type)
 * with zero duplicate question IDs, using unbiased Fisher-Yates shuffling.
 * If a type has fewer than `perType` matching questions, remaining slots are
 * filled evenly/randomly from other types in the filtered pool.
 */
export function buildBalancedSpeakingSet(
    questions,
    { domain = 'all', totalCount = 16, perType = 4, rng = Math.random } = {}
) {
    const filtered = filterQuestionsByDomain(questions, domain);
    const seenIds = new Set();
    const uniquePool = [];
    for (const q of filtered) {
        if (q && !seenIds.has(q.id)) {
            seenIds.add(q.id);
            uniquePool.push(q);
        }
    }

    const buckets = {};
    SPEAKING_TYPE_ORDER.forEach(type => {
        buckets[type] = [];
    });
    uniquePool.forEach(q => {
        if (buckets[q.type]) {
            buckets[q.type].push(q);
        }
    });

    const selectedByType = {};
    const leftovers = [];
    let selectedCount = 0;

    SPEAKING_TYPE_ORDER.forEach(type => {
        const shuffled = fisherYatesShuffle(buckets[type], rng);
        const take = shuffled.slice(0, perType);
        selectedByType[type] = take;
        selectedCount += take.length;
        if (shuffled.length > perType) {
            leftovers.push(...shuffled.slice(perType));
        }
    });

    const targetTotal = Math.min(totalCount, uniquePool.length);
    const remainingNeeded = Math.max(0, targetTotal - selectedCount);

    if (remainingNeeded > 0 && leftovers.length > 0) {
        const extra = fisherYatesShuffle(leftovers, rng).slice(0, remainingNeeded);
        extra.forEach(q => {
            selectedByType[q.type].push(q);
        });
    }

    const result = [];
    SPEAKING_TYPE_ORDER.forEach(type => {
        result.push(...selectedByType[type]);
    });

    return result;
}

export function getTopicPracticeSet(questions, topicKeyOrType, { domain = 'all', rng = Math.random } = {}) {
    const targetType = resolveSpeakingType(topicKeyOrType);
    const filtered = filterQuestionsByDomain(questions, domain).filter(q =>
        targetType ? q.type === targetType : q.topicKey === topicKeyOrType
    );
    const seenIds = new Set();
    const unique = filtered.filter(q => {
        if (!q || seenIds.has(q.id)) return false;
        seenIds.add(q.id);
        return true;
    });
    return fisherYatesShuffle(unique, rng);
}

/**
 * Returns question.answerPoints when available, or sensible A2 fallback checklist items.
 */
export function getChecklistPoints(question) {
    if (!question) return [];
    if (Array.isArray(question.answerPoints) && question.answerPoints.length > 0) {
        return [...question.answerPoints];
    }

    const points = [];
    if (question.type === 'kiezenUitleggen') {
        points.push('Je maakt een duidelijke keuze tussen de twee plaatjes.');
        points.push('Je geeft een reden waarom je hiervoor kiest.');
    } else if (question.type === 'verhaalVertellen') {
        points.push('Je vertelt iets over alle drie de plaatjes in volgorde.');
        points.push('Je beantwoordt ook de extra vraag als die er is.');
    } else if (question.type === 'plaatjesBeschrijven') {
        points.push('Je beschrijft duidelijk wat je op het plaatje ziet.');
        points.push('Je beantwoordt alle delen van de opdracht.');
    } else {
        points.push('Je geeft antwoord op alle vragen in de opdracht.');
    }

    points.push(`Je spreekt of schrijft in minimaal ${question.minSentences || 2} duidelijke Nederlandse zinnen.`);
    if (Array.isArray(question.keywords) && question.keywords.length > 0) {
        points.push(`Je gebruikt passende woorden bij het onderwerp (bijv. ${question.keywords.slice(0, 3).join(', ')}).`);
    }
    return points;
}

export function getFallbackTypeHints(question) {
    if (!question) {
        return { sentenceStarter: '', grammarTip: '', pronunciationTip: '' };
    }
    const defaultsByType = {
        vraagAntwoord: {
            sentenceStarter: 'Herhaal het begin van de vraag: "Ik ... meestal ..."',
            grammarTip: 'Gebruik de ik-vorm (stam) en zet tijd/plaats na het werkwoord (of gebruik inversie).',
            pronunciationTip: 'Spreek rustig en duidelijk; pauzeer kort tussen je zinnen.'
        },
        plaatjesBeschrijven: {
            sentenceStarter: 'Ik zie ... / Op het plaatje ...',
            grammarTip: 'Gebruik "zijn aan het + infinitief" voor een actie die nu gebeurt.',
            pronunciationTip: 'Let op duidelijke klinkers en eindmedeklinkers (t/d).'
        },
        kiezenUitleggen: {
            sentenceStarter: 'Ik kies liever ... want ... / Ik vind ... fijner omdat ...',
            grammarTip: 'Na "want" staat gewone woordvolgorde; na "omdat" gaat het werkwoord naar het einde.',
            pronunciationTip: 'Leg de klemtoon op jouw keuze en op het woord "liever".'
        },
        verhaalVertellen: {
            sentenceStarter: 'Eerst ... Daarna ... En als laatste ...',
            grammarTip: 'Na "Eerst", "Dan" en "Daarna" komt direct het werkwoord (inversie).',
            pronunciationTip: 'Gebruik verbindingswoorden (eerst, daarna, tenslotte) met een korte pauze.'
        }
    };

    const fallback = defaultsByType[question.type] || defaultsByType.vraagAntwoord;
    return {
        sentenceStarter: question.sentenceStarter || fallback.sentenceStarter,
        grammarTip: question.grammarTip || fallback.grammarTip,
        pronunciationTip: question.pronunciationTip || fallback.pronunciationTip,
        isGenericFallback: !question.sentenceStarter && !question.grammarTip && !question.pronunciationTip
    };
}

/**
 * Determines which panels should be visible for Learn vs Practice mode.
 */
export function getSpeakingVisibility(studyMode = 'learn', isAnswered = false) {
    const isLearn = studyMode !== 'practice';
    return {
        showHints: isLearn || isAnswered,
        showModelAnswer: isAnswered,
        showAlternativeAnswer: isAnswered,
        showChecklist: isAnswered,
        showSelfAssessment: isAnswered,
        showTimerCountdown: !isLearn
    };
}

/**
 * Indicative-only text check for optional transcript or typed input.
 * Intentionally returns NO pass/fail boolean, NO percentage score, and NO pronunciation grade.
 */
export function analyzeIndicativeResponse(text, question, selectedChoice = null) {
    const rawText = typeof text === 'string' ? text.trim() : '';
    const cleaned = rawText
        .toLowerCase()
        .replace(/[.,!?;:(){}[\]'"«»„""'…–—]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    const words = cleaned ? cleaned.split(' ').filter(w => w.length > 0) : [];
    const keywords = Array.isArray(question?.keywords) ? question.keywords : [];

    const matchedKeywords = keywords.filter(kw => cleaned.includes(kw.toLowerCase()));
    const missedKeywords = keywords.filter(kw => !cleaned.includes(kw.toLowerCase()));

    return {
        hasText: rawText.length > 0,
        wordCount: words.length,
        minWords: question?.minWords || 6,
        matchedKeywords,
        missedKeywords,
        choiceSelected: selectedChoice !== null && selectedChoice !== undefined
    };
}

// ============================================================
//  SAFE STORAGE & PROGRESS BY STABLE QUESTION ID
// ============================================================

export function createSafeStorage(storageObj = null) {
    const target = storageObj || (typeof window !== 'undefined' ? window.localStorage : null);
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

export function loadSpeakingProgress(storageObj = null, key = SPEAKING_PROGRESS_STORAGE_KEY) {
    const safeStorage = createSafeStorage(storageObj);
    const empty = { version: 1, questions: {} };
    const raw = safeStorage.getItem(key);
    if (!raw) return empty;

    try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || typeof parsed.questions !== 'object' || parsed.questions === null) {
            return empty;
        }
        const sanitizedQuestions = {};
        Object.entries(parsed.questions).forEach(([qId, entry]) => {
            if (!qId || !entry || typeof entry !== 'object') return;
            const rating = entry.selfRating === 'good' || entry.selfRating === 'practice'
                ? entry.selfRating
                : null;
            const checkedPoints = Array.isArray(entry.checkedPoints)
                ? entry.checkedPoints.filter(n => Number.isInteger(n) && n >= 0)
                : [];
            const attempts = Number.isInteger(entry.attempts) && entry.attempts >= 0
                ? entry.attempts
                : 0;
            sanitizedQuestions[qId] = {
                attempts,
                selfRating: rating,
                checkedPoints,
                lastPracticedAt: typeof entry.lastPracticedAt === 'string' ? entry.lastPracticedAt : null
            };
        });
        return { version: 1, questions: sanitizedQuestions };
    } catch {
        return empty;
    }
}

export function saveSpeakingQuestionProgress(
    storageObj = null,
    questionId,
    update = {},
    key = SPEAKING_PROGRESS_STORAGE_KEY
) {
    if (!questionId || typeof questionId !== 'string') {
        return { saved: false, progress: loadSpeakingProgress(storageObj, key) };
    }

    const safeStorage = createSafeStorage(storageObj);
    const progress = loadSpeakingProgress(storageObj, key);
    const prev = progress.questions[questionId] || {
        attempts: 0,
        selfRating: null,
        checkedPoints: [],
        lastPracticedAt: null
    };

    const nextEntry = {
        attempts: update.incrementAttempt ? prev.attempts + 1 : prev.attempts,
        selfRating: update.selfRating !== undefined ? update.selfRating : prev.selfRating,
        checkedPoints: Array.isArray(update.checkedPoints)
            ? update.checkedPoints.filter(n => Number.isInteger(n) && n >= 0)
            : prev.checkedPoints,
        lastPracticedAt: update.lastPracticedAt || new Date().toISOString()
    };

    progress.questions[questionId] = nextEntry;
    const saved = safeStorage.setItem(key, JSON.stringify(progress));
    return { saved, progress };
}

export function clearSpeakingProgress(storageObj = null, key = SPEAKING_PROGRESS_STORAGE_KEY) {
    const safeStorage = createSafeStorage(storageObj);
    return safeStorage.removeItem(key);
}

export function summarizeSpeakingProgress(questions, progress) {
    const qMap = progress?.questions || {};
    let practicedCount = 0;
    let goodCount = 0;
    let needsPracticeCount = 0;

    const byType = {};
    SPEAKING_TYPE_ORDER.forEach(type => {
        byType[type] = { total: 0, practiced: 0, good: 0 };
    });

    const byDomain = {};

    (questions || []).forEach(q => {
        const entry = qMap[q.id];
        const isPracticed = Boolean(entry && (entry.attempts > 0 || entry.selfRating));
        const isGood = entry?.selfRating === 'good';
        const isPractice = entry?.selfRating === 'practice';

        if (isPracticed) practicedCount++;
        if (isGood) goodCount++;
        if (isPractice) needsPracticeCount++;

        if (byType[q.type]) {
            byType[q.type].total++;
            if (isPracticed) byType[q.type].practiced++;
            if (isGood) byType[q.type].good++;
        }

        if (!byDomain[q.domain]) {
            byDomain[q.domain] = { total: 0, practiced: 0, good: 0 };
        }
        byDomain[q.domain].total++;
        if (isPracticed) byDomain[q.domain].practiced++;
        if (isGood) byDomain[q.domain].good++;
    });

    return {
        totalQuestions: Array.isArray(questions) ? questions.length : 0,
        practicedCount,
        goodCount,
        needsPracticeCount,
        byType,
        byDomain
    };
}
