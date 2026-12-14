import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
    NEUTRAL_IMAGE_ALT_FALLBACK,
    normalizeDutchGuess,
    stripDutchArticle,
    evaluateTypedGuess,
    normalizePictureWordRecord,
    mergePictureWordsBanks,
    loadPictureWordsBank,
    filterPictureWordsByDomain,
    createPictureWordsSession,
    loadPictureWordsProgress,
    savePictureWordsProgress,
    clearPictureWordsProgress,
    checkDutchTtsStatus,
    PictureWordsSessionState,
    PictureWordsController
} from '../scripts/pictureWords.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

function makeWord(id, domain = 'household', overrides = {}) {
    return {
        id,
        domain,
        dutch: `de ${id}`,
        english: `the ${id}`,
        acceptedAnswers: [`de ${id}`, id],
        exampleNL: `Ik zie ${id} in de kamer.`,
        pronunciationTip: `Spreek ${id} duidelijk uit.`,
        image: `images/picture-words/${id}.jpg`,
        imageAlt: `Photo of an everyday ${domain} object (${id})`,
        sourceUrls: [`https://example.org/${id}`],
        ...overrides
    };
}

function createMemoryStorage({ throwOnWrite = false, initial = {} } = {}) {
    const store = new Map(Object.entries(initial));
    return {
        getItem(key) {
            return store.has(key) ? store.get(key) : null;
        },
        setItem(key, value) {
            if (throwOnWrite) {
                throw new Error('QuotaExceededError');
            }
            store.set(key, String(value));
        },
        removeItem(key) {
            store.delete(key);
        }
    };
}

function createFakeDom() {
    const elements = new Map();
    const makeEl = (id) => {
        const listeners = new Map();
        const classSet = new Set();
        const attrs = new Map();
        return {
            id,
            value: '',
            textContent: '',
            disabled: false,
            src: '',
            alt: '',
            dataset: {},
            classList: {
                add: (...cls) => cls.forEach(c => classSet.add(c)),
                remove: (...cls) => cls.forEach(c => classSet.delete(c)),
                toggle: (c, force) => {
                    if (force === undefined) {
                        if (classSet.has(c)) classSet.delete(c);
                        else classSet.add(c);
                    } else if (force) {
                        classSet.add(c);
                    } else {
                        classSet.delete(c);
                    }
                },
                contains: (c) => classSet.has(c)
            },
            setAttribute: (k, v) => {
                attrs.set(k, String(v));
                if (k === 'src') elements.get(id).src = String(v);
            },
            getAttribute: (k) => (k === 'src' ? elements.get(id).src || null : attrs.get(k) ?? null),
            removeAttribute: (k) => {
                attrs.delete(k);
                if (k === 'src') elements.get(id).src = '';
            },
            addEventListener: (ev, fn) => {
                if (!listeners.has(ev)) listeners.set(ev, []);
                listeners.get(ev).push(fn);
            },
            querySelectorAll: () => [],
            focus: () => {}
        };
    };

    const ids = [
        'pictureWordsSection', 'pwDomainFilters', 'pwCardCounter', 'pwPracticedCounter',
        'pwSavedSummary', 'pwResetProgressBtn', 'pwShuffleBtn', 'pwSourceStatusNote',
        'pwEmptyState', 'pwEmptyStateText', 'pwCard', 'pwCategoryBadge', 'pwPracticedBadge',
        'pwImageWrap', 'pwImage', 'pwImageFallback', 'pwAttemptArea', 'pwMicBtn',
        'pwMicStatus', 'pwMicNotice', 'pwTranscriptBox', 'pwTranscriptText',
        'pwAttemptAudioWrap', 'pwAttemptAudio', 'pwTypedForm', 'pwTypedInput',
        'pwSubmitTypedBtn', 'pwTypedSubmittedNote', 'pwTriedAloudBtn', 'pwRevealBtn',
        'pwRevealHint', 'pwRevealPanel', 'pwDutchWord', 'pwEnglishWord', 'pwGuessComparison',
        'pwExampleNL', 'pwPronunciationTipWrap', 'pwPronunciationTip', 'pwSpeakNormalBtn',
        'pwSpeakSlowBtn', 'pwSpeakExampleBtn', 'pwVoiceWarning', 'pwComparisonAudioWrap',
        'pwRevealRecordingPlayer', 'pwRevealTranscriptNote', 'pwSourceInfo', 'pwRetryCardBtn',
        'pwPrevBtn', 'pwNextBtn', 'pwSessionCompleteBanner', 'pwRestartSessionBtn'
    ];
    for (const id of ids) {
        elements.set(id, makeEl(id));
    }
    return {
        getElementById: (id) => elements.get(id) || null,
        _elements: elements
    };
}

test('Normalization, article stripping, and typed guess evaluation handle accents, punctuation, and articles', () => {
    assert.equal(normalizeDutchGuess('  De   Koffie-Kopjes!  '), 'de koffie-kopjes');
    assert.equal(normalizeDutchGuess('Het café.'), 'het cafe');
    assert.equal(normalizeDutchGuess(null), '');

    assert.equal(stripDutchArticle('de koelkast'), 'koelkast');
    assert.equal(stripDutchArticle('het brood'), 'brood');
    assert.equal(stripDutchArticle('een fiets'), 'fiets');

    const item = makeWord('koelkast', 'household', {
        dutch: 'de koelkast',
        acceptedAnswers: ['de ijskast']
    });

    assert.equal(evaluateTypedGuess('   ', item).isNonEmpty, false);
    assert.equal(evaluateTypedGuess('   ', item).matchType, 'empty');

    const exact = evaluateTypedGuess('DE KOELKAST!', item);
    assert.equal(exact.isNonEmpty, true);
    assert.equal(exact.matched, true);
    assert.equal(exact.matchType, 'exact');

    const accepted = evaluateTypedGuess('de ijskast', item);
    assert.equal(accepted.matched, true);
    assert.equal(accepted.matchType, 'accepted');

    const missingArticle = evaluateTypedGuess('koelkast', item);
    assert.equal(missingArticle.isNonEmpty, true);
    assert.equal(missingArticle.matched, false);
    assert.equal(missingArticle.matchType, 'missing-article');

    const wrong = evaluateTypedGuess('de stoel', item);
    assert.equal(wrong.isNonEmpty, true);
    assert.equal(wrong.matched, false);
    assert.equal(wrong.matchType, 'different');
});

test('Record normalization, deduplication, and anti-leak image alt guard work safely', () => {
    assert.equal(normalizePictureWordRecord(null), null);
    assert.equal(normalizePictureWordRecord({ id: 'x', domain: 'household', dutch: '   ' }), null);

    const normalized = normalizePictureWordRecord({
        id: 'hh-1',
        domain: '  Supermarket ',
        dutch: 'het brood',
        english: 'bread',
        acceptedAnswers: ['het brood', '  brood '],
        image: 'images/brood.jpg',
        imageAlt: 'het brood' // should be scrubbed so answer is not leaked in alt
    });
    assert.equal(normalized.domain, 'supermarket');
    assert.equal(normalized.imageAlt, NEUTRAL_IMAGE_ALT_FALLBACK);
    assert.deepEqual(normalized.acceptedAnswers, ['het brood', 'brood']);

    const merged = mergePictureWordsBanks(
        [makeWord('tafel', 'household'), makeWord('stoel', 'household')],
        [makeWord('tafel', 'household'), makeWord('trein', 'transport')]
    );
    assert.equal(merged.words.length, 3);
    assert.deepEqual(merged.domainCounts, {
        all: 3,
        household: 2,
        supermarket: 0,
        transport: 1
    });
});

test('loadPictureWordsBank gracefully handles missing, partial, invalid, and full data modules', async () => {
    const bothMissing = await loadPictureWordsBank({
        loadHousehold: async () => { throw new Error('ERR_MODULE_NOT_FOUND'); },
        loadPlaces: async () => { throw new Error('ERR_MODULE_NOT_FOUND'); }
    });
    assert.deepEqual(bothMissing.words, []);
    assert.deepEqual(bothMissing.loadedSources, []);
    assert.deepEqual(bothMissing.missingSources, ['pictureHouseholdData', 'picturePlacesData']);

    const partial = await loadPictureWordsBank({
        loadHousehold: async () => ({ pictureHouseholdWords: [makeWord('bank', 'household')] }),
        loadPlaces: async () => ({ unexpectedExport: [] })
    });
    assert.equal(partial.words.length, 1);
    assert.deepEqual(partial.loadedSources, ['pictureHouseholdData']);
    assert.deepEqual(partial.missingSources, ['picturePlacesData']);

    const full = await loadPictureWordsBank({
        loadHousehold: async () => ({ pictureHouseholdWords: [makeWord('bank', 'household')] }),
        loadPlaces: async () => ({
            picturePlacesWords: [makeWord('kaas', 'supermarket'), makeWord('bus', 'transport')]
        })
    });
    assert.equal(full.words.length, 3);
    assert.deepEqual(full.loadedSources, ['pictureHouseholdData', 'picturePlacesData']);
    assert.deepEqual(full.missingSources, []);
    assert.equal(full.domainCounts.supermarket, 1);
    assert.equal(full.domainCounts.transport, 1);

    // Real workspace check (graceful even while sibling data files do not exist yet)
    const realEnv = await loadPictureWordsBank();
    assert.ok(Array.isArray(realEnv.words));
});

test('Domain filtering and shuffled non-repeating session never repeat IDs', () => {
    const bank = [
        makeWord('h1', 'household'),
        makeWord('h2', 'household'),
        makeWord('s1', 'supermarket'),
        makeWord('t1', 'transport'),
        makeWord('t2', 'transport')
    ];

    assert.equal(filterPictureWordsByDomain(bank, 'all').length, 5);
    assert.equal(filterPictureWordsByDomain(bank, 'household').length, 2);
    assert.equal(filterPictureWordsByDomain(bank, 'supermarket').length, 1);
    assert.equal(filterPictureWordsByDomain(bank, 'transport').length, 2);

    for (let i = 0; i < 20; i++) {
        const session = createPictureWordsSession(bank, { domain: 'all' });
        assert.equal(session.length, 5);
        assert.equal(new Set(session.map(x => x.id)).size, 5);
    }
});

test('State machine strictly enforces reveal gating, anti-leak snapshots, and resets on navigation', () => {
    const words = [makeWord('tafel', 'household'), makeWord('fiets', 'transport')];
    const storage = createMemoryStorage();
    const state = new PictureWordsSessionState({ words, storage, rng: () => 0.99 });

    // Initial state: hidden target, reveal blocked, model audio blocked
    let snap = state.getSnapshot();
    assert.equal(snap.hasItem, true);
    assert.equal(snap.attempt.canReveal, false);
    assert.equal(snap.attempt.revealed, false);
    assert.equal(snap.revealedContent, null);
    assert.equal(state.canPlayModelAudio(), false);
    assert.equal(state.reveal().revealed, false);

    // Typing draft without submitting does NOT unlock reveal
    state.setTypedDraft('de tafel');
    assert.equal(state.canReveal(), false);

    // Submitting whitespace-only guess does NOT unlock reveal
    const emptySubmit = state.submitTypedGuess('   \t\n ');
    assert.equal(emptySubmit.accepted, false);
    assert.equal(state.canReveal(), false);

    // Recording with 0 bytes does NOT unlock reveal
    const emptyRec = state.markRecordingComplete({ hasData: true, byteSize: 0 });
    assert.equal(emptyRec.accepted, false);
    assert.equal(state.canReveal(), false);

    // SpeechRecognition transcript alone does NOT unlock reveal and adds NO score/grade
    const transcriptRes = state.setTranscript('de tafel');
    assert.equal(transcriptRes.canReveal, false);
    assert.equal('score' in transcriptRes, false);
    assert.equal('passed' in transcriptRes, false);
    assert.equal(state.canReveal(), false);

    // Path 1: genuine submitted non-empty typed attempt enables reveal
    const validSubmit = state.submitTypedGuess('de tafel');
    assert.equal(validSubmit.accepted, true);
    assert.equal(state.canReveal(), true);
    assert.equal(state.reveal().revealed, true);
    assert.equal(state.canPlayModelAudio(), true);

    snap = state.getSnapshot();
    assert.ok(snap.revealedContent);
    assert.ok(snap.revealedContent.dutch);
    assert.ok(snap.revealedContent.english);
    assert.ok(snap.revealedContent.exampleNL);

    // Navigating Next resets reveal/attempts completely
    state.next();
    snap = state.getSnapshot();
    assert.equal(snap.attempt.revealed, false);
    assert.equal(snap.attempt.canReveal, false);
    assert.equal(snap.attempt.submittedTypedGuess, null);
    assert.equal(snap.attempt.transcript, '');
    assert.equal(snap.revealedContent, null);
    assert.equal(state.canPlayModelAudio(), false);

    // Path 2: recording with non-empty data unlocks reveal
    const goodRec = state.markRecordingComplete({
        hasData: true,
        byteSize: 2048,
        audioUrl: 'blob:rec-1',
        mimeType: 'audio/webm'
    });
    assert.equal(goodRec.accepted, true);
    assert.equal(state.canReveal(), true);

    // Navigating Back resets recording/attempt/reveal
    const prevRes = state.prev();
    assert.equal(prevRes.prevAudioUrl, 'blob:rec-1');
    assert.equal(state.canReveal(), false);
    assert.equal(state.getSnapshot().attempt.hasRecordingWithData, false);

    // Path 3: explicit 'I tried aloud' unlocks reveal; retry resets it
    assert.equal(state.markTriedAloud().accepted, true);
    assert.equal(state.canReveal(), true);
    assert.equal(state.reveal().revealed, true);
    state.retryCurrent();
    assert.equal(state.canReveal(), false);
    assert.equal(state.getSnapshot().attempt.revealed, false);

    // Domain change resets state
    state.markTriedAloud();
    state.setDomain('transport');
    assert.equal(state.canReveal(), false);
    assert.equal(state.getSnapshot().total, 1);
    assert.equal(state.getSnapshot().card.domain, 'transport');
});

test('Safe storage handles corrupt JSON and failing writes without throwing', () => {
    const corrupt = createMemoryStorage({ initial: { pictureWordsProgressV1: '{not-json' } });
    assert.deepEqual(loadPictureWordsProgress(corrupt), { version: 1, items: {} });

    const failing = createMemoryStorage({ throwOnWrite: true });
    const res = savePictureWordsProgress(failing, 'tafel', { incrementReveal: true, attemptMethod: 'typed' });
    assert.equal(res.saved, false);

    const ok = createMemoryStorage();
    savePictureWordsProgress(ok, 'tafel', { incrementReveal: true, attemptMethod: 'aloud' });
    assert.equal(loadPictureWordsProgress(ok).items.tafel.reveals, 1);
    clearPictureWordsProgress(ok);
    assert.deepEqual(loadPictureWordsProgress(ok), { version: 1, items: {} });
});

test('Controller lifecycle guards handle pending getUserMedia races, blob cleanup, and missing speech/voice APIs', async () => {
    const dom = createFakeDom();
    const revokedUrls = [];
    let createdBlobSeq = 0;
    const stoppedTracks = [];
    let recorderConstructed = 0;
    let speechCancelled = 0;
    const spokenTexts = [];

    let resolveGetUserMedia;
    const fakeMediaDevices = {
        getUserMedia: () => new Promise((resolve) => {
            resolveGetUserMedia = resolve;
        })
    };

    class FakeMediaRecorder {
        constructor(stream) {
            recorderConstructed++;
            this.stream = stream;
            this.state = 'inactive';
            this.mimeType = 'audio/webm';
        }
        start() {
            this.state = 'recording';
        }
        stop() {
            this.state = 'inactive';
            this.ondataavailable?.({ data: { size: 512 } });
            this.onstop?.();
        }
    }

    class FakeUtterance {
        constructor(text) {
            this.text = text;
            this.lang = '';
            this.rate = 1;
            this.voice = null;
        }
    }

    const fakeSpeechSynthesis = {
        getVoices: () => [{ lang: 'en-US', name: 'English Only' }],
        speak: (u) => spokenTexts.push(u.text),
        cancel: () => { speechCancelled++; },
        addEventListener: () => {},
        removeEventListener: () => {}
    };

    const controller = new PictureWordsController({
        document: dom,
        navigator: { mediaDevices: fakeMediaDevices },
        MediaRecorder: FakeMediaRecorder,
        SpeechRecognition: null,
        speechSynthesis: fakeSpeechSynthesis,
        SpeechSynthesisUtterance: FakeUtterance,
        URL: {
            createObjectURL: () => `blob:test-${++createdBlobSeq}`,
            revokeObjectURL: (u) => revokedUrls.push(u)
        },
        Blob: function FakeBlob(parts, opts) {
            this.parts = parts;
            this.type = opts?.type;
        },
        storage: createMemoryStorage(),
        initialWords: [makeWord('tafel', 'household'), makeWord('stoel', 'household')]
    });

    await controller.activate();

    // Model audio blocked before reveal
    const preSpeak = controller.speakModelWord(1.0);
    assert.equal(preSpeak.spoken, false);
    assert.equal(preSpeak.reason, 'not-revealed');
    assert.equal(spokenTexts.length, 0);

    // Start recording (getUserMedia is pending), then navigate Next BEFORE permission resolves
    const pendingStartPromise = controller.startRecording();
    controller.next();

    // Resolve the stale getUserMedia with a fake stream -> tracks MUST be stopped and recorder NOT created
    const staleTrack = { stop: () => stoppedTracks.push('stale-track') };
    resolveGetUserMedia({ getTracks: () => [staleTrack] });
    const startOutcome = await pendingStartPromise;
    assert.equal(startOutcome.started, false);
    assert.equal(startOutcome.reason, 'stale-cancelled');
    assert.deepEqual(stoppedTracks, ['stale-track']);
    assert.equal(recorderConstructed, 0);

    // Now test real recording -> stop -> blob created -> reveal -> TTS missing Dutch voice warning -> next revokes blob
    controller.nav = {
        mediaDevices: {
            getUserMedia: async () => ({
                getTracks: () => [{ stop: () => stoppedTracks.push('active-track') }]
            })
        }
    };
    const started = await controller.startRecording();
    assert.equal(started.started, true);
    assert.equal(recorderConstructed, 1);

    controller.stopRecording();
    assert.equal(controller.state.canReveal(), true);
    assert.equal(createdBlobSeq, 1);

    const revealRes = controller.handleReveal();
    assert.equal(revealRes.revealed, true);

    // Dutch voice missing warning must be explicit
    const voiceStatus = checkDutchTtsStatus(fakeSpeechSynthesis);
    assert.equal(voiceStatus.hasDutchVoice, false);
    assert.ok(voiceStatus.warning.length > 0);
    assert.equal(dom.getElementById('pwVoiceWarning').classList.contains('hidden'), false);

    // Model audio works after reveal
    const postSpeak = controller.speakModelWord(0.75);
    assert.equal(postSpeak.spoken, false);
    assert.equal(postSpeak.reason, 'no-dutch-voice');
    assert.equal(postSpeak.hasDutchVoice, false);
    assert.equal(spokenTexts.length, 0);

    // Next cancels TTS and revokes blob URL
    const cancelCountBefore = speechCancelled;
    controller.next();
    assert.deepEqual(revokedUrls, ['blob:test-1']);
    assert.ok(speechCancelled > cancelCountBefore);

    // Permission denied handling does not throw and sets fallback message
    controller.nav = {
        mediaDevices: {
            getUserMedia: async () => {
                const err = new Error('Permission denied');
                err.name = 'NotAllowedError';
                throw err;
            }
        }
    };
    const denied = await controller.startRecording();
    assert.equal(denied.started, false);
    assert.equal(denied.reason, 'denied');
    assert.ok(dom.getElementById('pwMicNotice').textContent.length > 0);
    assert.equal(dom.getElementById('pwMicNotice').classList.contains('hidden'), false);

    // Missing MediaRecorder handled gracefully
    controller.MediaRecorderCtor = null;
    const unsupported = await controller.startRecording();
    assert.equal(unsupported.started, false);
    assert.equal(unsupported.reason, 'unsupported');
});

test('All Picture Words DOM IDs exist in index.html and image markup does not leak answers via title', () => {
    const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
    const pwJs = fs.readFileSync(path.join(ROOT_DIR, 'scripts/pictureWords.js'), 'utf8');
    const appJs = fs.readFileSync(path.join(ROOT_DIR, 'scripts/app.js'), 'utf8');

    const pwIds = Array.from(
        new Set([...pwJs.matchAll(/get\(['"]((pw|pictureWords)[^'"]*)['"]\)/g)].map(m => m[1]))
    );
    assert.ok(pwIds.length >= 30, 'Expected Picture Words DOM IDs in pictureWords.js');
    for (const id of pwIds) {
        assert.ok(html.includes(`id="${id}"`), `Missing DOM element id="${id}" in index.html`);
    }

    assert.ok(appJs.includes("getElementById('modePictureWords')"));
    assert.ok(appJs.includes("getElementById('pictureWordsSection')"));
    assert.ok(html.includes('id="modePictureWords"'));
    assert.ok(html.includes('id="pictureWordsSection"'));

    // Verify pwImage does not have a title attribute in index.html
    const imgMatch = html.match(/<img[^>]*id="pwImage"[^>]*>/);
    assert.ok(imgMatch, 'Expected #pwImage in index.html');
    assert.equal(/\btitle\s*=/.test(imgMatch[0]), false);
});

test('Shipped picture vocabulary loads completely with existing safe image assets', async () => {
    const { pictureHouseholdWords } = await import('../scripts/pictureHouseholdData.js');
    const { picturePlacesWords } = await import('../scripts/picturePlacesData.js');
    const rows = [...pictureHouseholdWords, ...picturePlacesWords];
    assert.equal(rows.length, 122);
    assert.equal(new Set(rows.map(row => row.id)).size, rows.length);
    for (const row of rows) {
        assert.match(row.dutch, /^(de|het) /);
        assert.ok(row.acceptedAnswers.includes(row.dutch), row.id);
        const imagePath = path.resolve(__dirname, '..', row.image);
        const svg = fs.readFileSync(imagePath, 'utf8');
        assert.match(svg, /<svg/);
        assert.doesNotMatch(svg, /<script|<foreignObject|<title|onload=/i);
        assert.ok(row.exampleNL && row.pronunciationTip && row.sourceUrls.length, row.id);
    }
    const loaded = await loadPictureWordsBank();
    assert.equal(loaded.words.length, 122);
    assert.equal(loaded.missingSources.length, 0);
});
