#!/usr/bin/env node
// Generate conversationsVulinData.js — blanked conversation exchanges for inline fill-in-the-blank
// Each Dutch speaker line gets 1-2 blanks on key vocabulary words, with answers and hints

import { readFileSync, readdirSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const scenariosDir = join(__dirname, '..', 'dutch-learning', 'medical', 'scenarios');
const outputFile = join(__dirname, 'conversationsVulinData.js');

const files = readdirSync(scenariosDir).filter(f => f.endsWith('.md')).sort();

// Priority words to blank — key medical/nursing vocabulary
const priorityWords = new Set([
    'slapen', 'geslapen', 'pijn', 'omgeving', 'bloeddruk', 'ontbijt', 'beschuit',
    'boterhammen', 'gewoonte', 'fysiotherapie', 'bloeddrukmeter', 'narcose',
    'wond', 'hechtingen', 'pijnstilling', 'chirurg', 'verband', 'gevoelig',
    'zwelling', 'paracetamol', 'koorts', 'longen', 'antibioticakuur', 'hoesten',
    'kortademig', 'slijm', 'luchtweginfectie', 'gordijnen', 'opstaan',
    'steunkousen', 'knie', 'enkels', 'geduldig', 'dochter', 'smaak',
    'hartslag', 'pols', 'wittejassenhypertensie', 'zuurstof', 'infuus',
    'insteekplaats', 'vochtbalans', 'pillendoosje', 'innemen', 'duizelig',
    'bijwerking', 'vergeten', 'schildklier', 'cholesterol', 'rollator',
    'valrisico', 'onvast ter been', 'pantoffels', 'antislipzolen', 'gevallen',
    'trots', 'diagnose', 'aandoening', 'diabetes', 'leefstijl', 'diëtist',
    'nieren', 'lever', 'bloedsuiker', 'ontslagbrief', 'polikliniek',
    'bloedverdunners', 'recept', 'huisartsenpost', 'avondronde', 'nachtrust',
    'onrustig', 'nachtlampje', 'nachtjapon', 'bloedonderzoek', 'cholesterolverlager',
    'prikken', 'afwijkend', 'intakegesprek', 'allergie', 'medicatielijst',
    'identiteitsbewijs', 'polsbandje', 'familiebezoek', 'teruggetrokken',
    'evaluatie', 'zorgplanbespreking', 'betrokkenheid', 'activiteitenbegeleiding',
    'bloemschikken', 'levenslustige', 'dossier', 'temperatuur', 'arts',
    'dokter', 'operatie', 'misselijkheid', 'oefeningen', 'recepten',
    'ontslag', 'eetzaal', 'spoed', 'maag', 'maaltijd', 'zoutarm',
    'eetlust', 'kruiden', 'flauw', 'dienblad'
]);

const STOP_WORDS = new Set([
    'de', 'het', 'een', 'ik', 'je', 'u', 'we', 'ze', 'hij', 'zij', 'mij', 'mijn',
    'uw', 'zijn', 'haar', 'ons', 'onze', 'niet', 'wel', 'ook', 'nog', 'al',
    'maar', 'en', 'of', 'dat', 'die', 'dit', 'deze', 'wat', 'hoe', 'waar',
    'dan', 'toen', 'nu', 'hier', 'daar', 'er', 'aan', 'in', 'op', 'met',
    'bij', 'voor', 'naar', 'van', 'uit', 'tot', 'over', 'door', 'om',
    'te', 'is', 'was', 'zijn', 'heeft', 'heb', 'hebt', 'had', 'word',
    'wordt', 'werd', 'zal', 'kunt', 'kan', 'mag', 'moet', 'wil', 'wilt',
    'doet', 'doen', 'ga', 'gaat', 'kom', 'komt', 'ja', 'nee', 'graag',
    'zo', 'even', 'goed', 'heel', 'erg', 'veel', 'weer', 'toch', 'soms',
    'dan', 'want', 'dus', 'maar', 'als', 'toen', 'daar', 'dat', 'hier'
]);

function selectBlankCandidates(words, line) {
    // Filter out stop words, short words, and numbers
    const candidates = [];
    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        const clean = word.replace(/[.,!?:;()]$/, '');
        if (clean.length < 3) continue;
        if (/^\d/.test(clean)) continue;
        if (STOP_WORDS.has(clean.toLowerCase())) continue;
        candidates.push({ index: i, word: clean });
    }

    // Prefer priority words
    const priority = candidates.filter(c => priorityWords.has(c.word.toLowerCase()) || priorityWords.has(c.word));
    const nonPriority = candidates.filter(c => !priority.includes(c));

    // Pick 1-2 blanks per line
    const selected = [];
    if (priority.length > 0) {
        // Pick 1-2 from priority
        const count = Math.min(priority.length, 2);
        for (let i = 0; i < count; i++) {
            selected.push(priority[i]);
        }
    } else if (nonPriority.length > 0) {
        // Pick 1-2 from non-priority
        const count = Math.min(nonPriority.length, 2);
        const shuffled = nonPriority.sort(() => Math.random() - 0.5);
        for (let i = 0; i < count; i++) {
            selected.push(shuffled[i]);
        }
    }

    return selected;
}

function generateHint(word) {
    const first = word.charAt(0);
    return `Begint met '${first}' — ${word.length} letters`;
}

const allData = {};

files.forEach(filename => {
    const content = readFileSync(join(scenariosDir, filename), 'utf-8');
    const lines = content.split('\n');

    // Extract title
    let title = '';
    for (const line of lines) {
        if (line.trim().startsWith('# ')) {
            title = line.trim().replace(/^#\s*/, '').replace(/^Scenario \d+: /, '');
            break;
        }
    }

    // Find conversation section
    let i = 0;
    for (i = 0; i < lines.length; i++) {
        if (lines[i].trim() === '## Conversation') { i++; break; }
    }

    const exchanges = [];
    let currentExchange = null;

    while (i < lines.length) {
        const line = lines[i].trim();
        if (line === '## Vocabulary Glossary' || line === '## Cultural Notes') break;

        const s1Match = line.match(/^\*\*Speaker 1 \((.+?)\):\*\*\s*(.+)/);
        if (s1Match) {
            const label = s1Match[1];
            const dutch = s1Match[2].trim();
            if (dutch && !dutch.startsWith('(')) {
                const words = dutch.split(/\s+/);
                const blanks = selectBlankCandidates(words, dutch);
                if (blanks.length > 0 && currentExchange) {
                    const blankedWords = [...words];
                    const answers = [];
                    const hints = [];
                    // Replace from end to preserve indices
                    const sorted = [...blanks].sort((a, b) => b.index - a.index);
                    for (const b of sorted) {
                        const clean = blankedWords[b.index].replace(/[.,!?:;()]$/, '');
                        const punct = blankedWords[b.index].match(/[.,!?:;()]+$/)?.[0] || '';
                        blankedWords[b.index] = `${'_____'}${punct}`;
                        answers.unshift(clean);
                        hints.unshift(generateHint(clean));
                    }
                    currentExchange.speaker1Blanked = blankedWords.join(' ');
                    currentExchange.speaker1Answers = answers;
                    currentExchange.speaker1Hints = hints;
                }
            }
            i++;
            continue;
        }

        const s2Match = line.match(/^\*\*Speaker 2 \((.+?)\):\*\*\s*(.+)/);
        if (s2Match) {
            const label = s2Match[1];
            const dutch = s2Match[2].trim();
            if (dutch && !dutch.startsWith('(')) {
                const words = dutch.split(/\s+/);
                const blanks = selectBlankCandidates(words, dutch);

                // Push previous exchange first
                if (currentExchange) {
                    exchanges.push(currentExchange);
                    currentExchange = null;
                }

                currentExchange = {
                    speaker2Label: label,
                    speaker2Dutch: dutch,
                    speaker2Blanked: '',
                    speaker2Answers: [],
                    speaker2Hints: []
                };

                if (blanks.length > 0) {
                    const blankedWords = [...words];
                    const answers = [];
                    const hints = [];
                    const sorted = [...blanks].sort((a, b) => b.index - a.index);
                    for (const b of sorted) {
                        const clean = blankedWords[b.index].replace(/[.,!?:;()]$/, '');
                        const punct = blankedWords[b.index].match(/[.,!?:;()]+$/)?.[0] || '';
                        blankedWords[b.index] = `${'_____'}${punct}`;
                        answers.unshift(clean);
                        hints.unshift(generateHint(clean));
                    }
                    currentExchange.speaker2Blanked = blankedWords.join(' ');
                    currentExchange.speaker2Answers = answers;
                    currentExchange.speaker2Hints = hints;
                }
            } else {
                // Non-speech line (action, stage direction) — push previous and skip
                if (currentExchange) {
                    exchanges.push(currentExchange);
                    currentExchange = null;
                }
            }
            i++;
            continue;
        }

        i++;
    }

    // Push final exchange
    if (currentExchange) {
        exchanges.push(currentExchange);
    }

    // Look up corresponding conversationsData to get the missing speaker1 info
    // We'll load conversationsData at runtime, but for now just store what we have
    // The speaker1 info (label, dutch, blanked, answers, hints) needs to come from
    // the previous line's speaker1 match

    const scenarioNum = filename.match(/^(\d+)-/)?.[1] || '00';
    const key = `scenario_${scenarioNum}`;

    allData[key] = {
        title,
        exchanges
    };

    console.log(`${filename}: ${exchanges.length} exchanges with blanks`);
});

// Now we need to merge with conversationsData to add speaker1 info + english translations
// We'll do a second pass or import at build time
const output = `// Auto-generated — conversation exchanges with inline fill-in-the-blank data
// Each exchange has blanked versions of Dutch speaker lines + answers + hints
export const conversationsVulinData = ${JSON.stringify(allData, null, 2)};
`;

writeFileSync(outputFile, output, 'utf-8');
console.log(`\nWrote to ${outputFile}`);
