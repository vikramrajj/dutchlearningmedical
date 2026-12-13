import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { speakingExamData } from '../scripts/speakingExamData.js';
import {
    SPEAKING_TYPE_ORDER,
    mergeSpeakingBanks,
    loadMergedSpeakingBank,
    buildBalancedSpeakingSet,
    getTopicPracticeSet,
    filterQuestionsByDomain,
    getChecklistPoints,
    getFallbackTypeHints,
    getSpeakingVisibility,
    analyzeIndicativeResponse,
    loadSpeakingProgress,
    saveSpeakingQuestionProgress,
    clearSpeakingProgress,
    summarizeSpeakingProgress
} from '../scripts/speakingExamHelper.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

function makeQuestion(id, type, domain, overrides = {}) {
    return {
        id,
        type,
        domain,
        promptNL: `Vraag ${id} over ${domain}`,
        promptNLShort: `Korte vraag ${id}`,
        modelAnswer: `Modelantwoord voor ${id}. Het is duidelijk.`,
        alternativeAnswer: `Alternatief antwoord voor ${id}.`,
        answerPoints: [`Punt 1 voor ${id}`, `Punt 2 voor ${id}`],
        sentenceStarter: `Ik denk dat ${id}...`,
        grammarTip: `Gebruik inversie bij ${id}.`,
        pronunciationTip: `Let op de 'ui' in ${id}.`,
        keywords: ['huis', 'werk'],
        minWords: 6,
        minSentences: 2,
        images: type === 'vraagAntwoord' ? [] : [{ svg: 'shower', alt: `Plaatje ${id}` }],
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

test('mergeSpeakingBanks merges base bank and extra A2 arrays into the 4 existing types with deduplication', () => {
    const everyday = [
        makeQuestion('ed-1', 'vraagAntwoord', 'Dagelijks leven'),
        makeQuestion('ed-2', 'plaatjesBeschrijven', 'Dagelijks leven'),
        makeQuestion('ed-3', 'kiezenUitleggen', 'Wonen & Boodschappen'),
        makeQuestion('ed-4', 'verhaalVertellen', 'Dagelijks leven'),
        // Duplicate ID should not be duplicated in merged bank
        makeQuestion('va-1', 'vraagAntwoord', 'Dagelijks leven')
    ];
    const community = [
        makeQuestion('cm-1', 'vraagAntwoord', 'Buurt & Gemeenschap'),
        makeQuestion('cm-2', 'verhaalVertellen', 'Buurt & Gemeenschap')
    ];

    const merged = mergeSpeakingBanks(speakingExamData, everyday, community);

    assert.equal(Object.keys(merged.byTopic).length, 4);
    assert.equal(merged.all.length, 42 + 6); // 42 base + 6 unique new

    const ids = merged.all.map(q => q.id);
    assert.equal(new Set(ids).size, ids.length);

    const ed1 = merged.all.find(q => q.id === 'ed-1');
    assert.equal(ed1.domain, 'Dagelijks leven');
    assert.equal(ed1.alternativeAnswer, 'Alternatief antwoord voor ed-1.');
    assert.deepEqual(ed1.answerPoints, ['Punt 1 voor ed-1', 'Punt 2 voor ed-1']);
    assert.equal(ed1.sentenceStarter, 'Ik denk dat ed-1...');
    assert.equal(ed1.grammarTip, 'Gebruik inversie bij ed-1.');
    assert.equal(ed1.pronunciationTip, "Let op de 'ui' in ed-1.");

    const ed2 = merged.all.find(q => q.id === 'ed-2');
    assert.deepEqual(ed2.images, [{ svg: 'shower', alt: 'Plaatje ed-2' }]);

    const domainNames = merged.domains.map(d => d.name);
    assert.ok(domainNames.includes('Algemene oefenvragen'));
    assert.ok(domainNames.includes('Dagelijks leven'));
    assert.ok(domainNames.includes('Buurt & Gemeenschap'));
    assert.ok(domainNames.includes('Wonen & Boodschappen'));
});

test('loadMergedSpeakingBank handles both loaded and missing optional A2 modules gracefully', async () => {
    const everyday = [makeQuestion('ed-10', 'vraagAntwoord', 'Dagelijks leven')];

    const partial = await loadMergedSpeakingBank({
        baseBank: speakingExamData,
        loadEveryday: async () => ({ a2EverydayQuestions: everyday }),
        loadCommunity: async () => {
            throw new Error('ERR_MODULE_NOT_FOUND');
        }
    });

    assert.equal(partial.all.length, 43);
    assert.deepEqual(partial.loadedSources, ['speakingExamData', 'a2EverydayData']);
    assert.deepEqual(partial.missingSources, ['a2CommunityData']);

    const full = await loadMergedSpeakingBank({
        baseBank: speakingExamData,
        loadEveryday: async () => ({ a2EverydayQuestions: everyday }),
        loadCommunity: async () => ({
            a2CommunityQuestions: [makeQuestion('cm-10', 'kiezenUitleggen', 'Buurt')]
        })
    });

    assert.equal(full.all.length, 44);
    assert.equal(full.missingSources.length, 0);

    // Default dynamic import loader falls back cleanly when optional files are absent
    const realEnvResult = await loadMergedSpeakingBank({ baseBank: speakingExamData });
    assert.ok(realEnvResult.all.length >= 42);
    assert.ok(realEnvResult.loadedSources.includes('speakingExamData'));
});

test('buildBalancedSpeakingSet builds balanced 16-question set (4/type, no repeats)', () => {
    const merged = mergeSpeakingBanks(speakingExamData);

    for (let run = 0; run < 20; run++) {
        const set = buildBalancedSpeakingSet(merged.all, { domain: 'all', totalCount: 16, perType: 4 });
        assert.equal(set.length, 16);

        // No duplicate question IDs
        const ids = set.map(q => q.id);
        assert.equal(new Set(ids).size, 16);

        // Exactly 4 of each of the 4 types
        SPEAKING_TYPE_ORDER.forEach(type => {
            assert.equal(set.filter(q => q.type === type).length, 4);
        });
    }
});

test('buildBalancedSpeakingSet handles domain filters and uneven type buckets without repeats', () => {
    // Domain A has 18 questions, but type 'verhaalVertellen' only has 2 -> should still reach 16 without repeats
    const pool = [
        ...Array.from({ length: 6 }, (_, i) => makeQuestion(`a-va-${i}`, 'vraagAntwoord', 'Wonen')),
        ...Array.from({ length: 5 }, (_, i) => makeQuestion(`a-pb-${i}`, 'plaatjesBeschrijven', 'Wonen')),
        ...Array.from({ length: 5 }, (_, i) => makeQuestion(`a-ku-${i}`, 'kiezenUitleggen', 'Wonen')),
        ...Array.from({ length: 2 }, (_, i) => makeQuestion(`a-vv-${i}`, 'verhaalVertellen', 'Wonen')),
        ...Array.from({ length: 4 }, (_, i) => makeQuestion(`b-va-${i}`, 'vraagAntwoord', 'Werk'))
    ];

    const wonenSet = buildBalancedSpeakingSet(pool, { domain: 'Wonen', totalCount: 16, perType: 4 });
    assert.equal(wonenSet.length, 16);
    assert.equal(new Set(wonenSet.map(q => q.id)).size, 16);
    assert.ok(wonenSet.every(q => q.domain === 'Wonen'));
    assert.equal(wonenSet.filter(q => q.type === 'verhaalVertellen').length, 2);

    const werkSet = buildBalancedSpeakingSet(pool, { domain: 'Werk', totalCount: 16, perType: 4 });
    assert.equal(werkSet.length, 4);
    assert.ok(werkSet.every(q => q.domain === 'Werk'));

    const topicSet = getTopicPracticeSet(pool, 'Vraag & Antwoord', { domain: 'Wonen' });
    assert.equal(topicSet.length, 6);
    assert.equal(filterQuestionsByDomain(pool, 'Werk').length, 4);
});

test('Learn vs Practice visibility rules and checklist fallbacks work as specified', () => {
    // Learn mode shows hints before attempt, hides model/checklist until attempt
    const learnBefore = getSpeakingVisibility('learn', false);
    assert.equal(learnBefore.showHints, true);
    assert.equal(learnBefore.showModelAnswer, false);
    assert.equal(learnBefore.showChecklist, false);
    assert.equal(learnBefore.showTimerCountdown, false);

    const learnAfter = getSpeakingVisibility('learn', true);
    assert.equal(learnAfter.showHints, true);
    assert.equal(learnAfter.showModelAnswer, true);
    assert.equal(learnAfter.showAlternativeAnswer, true);
    assert.equal(learnAfter.showChecklist, true);

    // Practice mode hides hints & models until attempt
    const practiceBefore = getSpeakingVisibility('practice', false);
    assert.equal(practiceBefore.showHints, false);
    assert.equal(practiceBefore.showModelAnswer, false);
    assert.equal(practiceBefore.showAlternativeAnswer, false);
    assert.equal(practiceBefore.showChecklist, false);
    assert.equal(practiceBefore.showTimerCountdown, true);

    const practiceAfter = getSpeakingVisibility('practice', true);
    assert.equal(practiceAfter.showHints, true);
    assert.equal(practiceAfter.showModelAnswer, true);
    assert.equal(practiceAfter.showAlternativeAnswer, true);
    assert.equal(practiceAfter.showChecklist, true);

    // Checklist uses answerPoints when provided, and generates fallback points for base questions
    const customQ = makeQuestion('ed-99', 'kiezenUitleggen', 'Dagelijks leven');
    assert.deepEqual(getChecklistPoints(customQ), ['Punt 1 voor ed-99', 'Punt 2 voor ed-99']);

    const baseQ = speakingExamData['Kiezen & Uitleggen'][0];
    const fallbackPoints = getChecklistPoints(baseQ);
    assert.ok(fallbackPoints.length >= 3);

    const fallbackHints = getFallbackTypeHints(baseQ);
    assert.ok(fallbackHints.sentenceStarter.length > 0);
    assert.ok(fallbackHints.grammarTip.length > 0);
    assert.ok(fallbackHints.pronunciationTip.length > 0);
    assert.equal(fallbackHints.isGenericFallback, true);
});

test('analyzeIndicativeResponse provides indicative word/keyword stats without pass/fail or pronunciation scores', () => {
    const q = makeQuestion('ed-5', 'vraagAntwoord', 'Werk');
    const result = analyzeIndicativeResponse('Ik ga met de fiets naar mijn werk.', q, null);

    assert.equal(result.hasText, true);
    assert.equal(result.wordCount, 8);
    assert.deepEqual(result.matchedKeywords, ['werk']);
    assert.deepEqual(result.missedKeywords, ['huis']);
    assert.equal('passed' in result, false);
    assert.equal('score' in result, false);
    assert.equal('pronunciationScore' in result, false);

    const empty = analyzeIndicativeResponse('   ', q, null);
    assert.equal(empty.hasText, false);
    assert.equal(empty.wordCount, 0);
});

test('Speaking progress is persisted by stable ID with safe storage handling', () => {
    const storage = createMemoryStorage();
    saveSpeakingQuestionProgress(storage, 'ed-1', {
        incrementAttempt: true,
        selfRating: 'good',
        checkedPoints: [0, 1]
    });
    saveSpeakingQuestionProgress(storage, 'va-1', {
        incrementAttempt: true,
        selfRating: 'practice',
        checkedPoints: [0]
    });

    const loaded = loadSpeakingProgress(storage);
    assert.equal(loaded.questions['ed-1'].attempts, 1);
    assert.equal(loaded.questions['ed-1'].selfRating, 'good');
    assert.deepEqual(loaded.questions['ed-1'].checkedPoints, [0, 1]);
    assert.equal(loaded.questions['va-1'].selfRating, 'practice');

    const summary = summarizeSpeakingProgress(
        [
            makeQuestion('ed-1', 'vraagAntwoord', 'Dagelijks leven'),
            makeQuestion('va-1', 'vraagAntwoord', 'Algemene oefenvragen'),
            makeQuestion('pb-1', 'plaatjesBeschrijven', 'Algemene oefenvragen')
        ],
        loaded
    );
    assert.equal(summary.totalQuestions, 3);
    assert.equal(summary.practicedCount, 2);
    assert.equal(summary.goodCount, 1);
    assert.equal(summary.needsPracticeCount, 1);

    // Corrupted JSON recovers cleanly
    const corruptStorage = createMemoryStorage({ initial: { a2SpeakingProgressV1: '{bad json' } });
    assert.deepEqual(loadSpeakingProgress(corruptStorage), { version: 1, questions: {} });

    // Throwing storage does not throw
    const failingWrite = createMemoryStorage({ throwOnWrite: true });
    const res = saveSpeakingQuestionProgress(failingWrite, 'ed-1', { incrementAttempt: true });
    assert.equal(res.saved, false);

    clearSpeakingProgress(storage);
    assert.deepEqual(loadSpeakingProgress(storage), { version: 1, questions: {} });
});

test('All Speaking Exam DOM element IDs referenced in scripts/app.js exist in index.html', () => {
    const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
    const appJs = fs.readFileSync(path.join(ROOT_DIR, 'scripts/app.js'), 'utf8');

    const seIdsInJs = Array.from(
        new Set(
            [...appJs.matchAll(/document\.getElementById\(['"]((se|modeSpeakingExam|speakingExamSection)[^'"]*)['"]\)/g)]
                .map(m => m[1])
        )
    );

    assert.ok(seIdsInJs.length > 30, 'Expected Speaking Exam DOM IDs to be wired in app.js');
    for (const id of seIdsInJs) {
        assert.ok(
            html.includes(`id="${id}"`),
            `Missing DOM element id="${id}" in index.html`
        );
    }
});
