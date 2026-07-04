#!/usr/bin/env node
// Extract conversation data from medical scenario markdown files
// Output: conversationsData.js as an ES module export

import { readFileSync, readdirSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const scenariosDir = join(__dirname, '..', 'dutch-learning', 'medical', 'scenarios');
const outputFile = join(__dirname, 'conversationsData.js');

const files = readdirSync(scenariosDir).filter(f => f.endsWith('.md')).sort();
const conversations = {};

files.forEach(filename => {
    const content = readFileSync(join(scenariosDir, filename), 'utf-8');
    const lines = content.split('\n');

    // Extract metadata from the header
    const meta = {
        title: '',
        setting: '',
        speakers: '',
        level: '',
        focusVocabulary: ''
    };

    let inHeader = false;
    let titleLine = '';
    for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith('# ')) {
            titleLine = trimmed.replace(/^#\s*/, '').replace(/^Scenario \d+: /, '');
            meta.title = titleLine;
        }
        if (trimmed.startsWith('**Setting:**')) {
            meta.setting = trimmed.replace(/^\*\*Setting:\*\*\s*/, '');
        }
        if (trimmed.startsWith('**Speakers:**')) {
            meta.speakers = trimmed.replace(/^\*\*Speakers:\*\*\s*/, '');
        }
        if (trimmed.startsWith('**Level:**')) {
            const raw = trimmed.replace(/^\*\*Level:\*\*\s*/, '');
            // Split into level and focus vocab
            const parts = raw.split(/\s*\|\s*\*\*Focus vocabulary:\*\*\s*/);
            meta.level = parts[0];
            meta.focusVocabulary = parts[1] || '';
        }
        if (trimmed.startsWith('**Focus vocabulary:**')) {
            if (!meta.focusVocabulary) {
                meta.focusVocabulary = trimmed.replace(/^\*\*Focus vocabulary:\*\*\s*/, '');
            }
        }
        if (trimmed === '## Conversation') {
            inHeader = false;
        }
    }

    // Parse conversation exchanges
    const exchanges = [];
    let i = 0;
    // Find the conversation section
    for (i = 0; i < lines.length; i++) {
        if (lines[i].trim() === '## Conversation') {
            i++;
            break;
        }
    }

    let currentSpeaker1 = null;
    let currentSpeaker2 = null;

    while (i < lines.length) {
        const line = lines[i].trim();

        if (line === '## Vocabulary Glossary' || line === '## Cultural Notes' || line === '') {
            // We've hit metadata or empty. But empty lines between exchanges are fine.
            if (line === '## Vocabulary Glossary' || line === '## Cultural Notes') break;
        }

        // Match Speaker 1 line
        const s1Match = line.match(/^\*\*Speaker 1 \((.+?)\):\*\*\s*(.+)/);
        if (s1Match) {
            const label = s1Match[1];
            const dutch = s1Match[2];
            // Next line should be the English translation
            i++;
            let english = '';
            if (i < lines.length) {
                const engMatch = lines[i].trim().match(/^\*Speaker 1 \((.+?)\):\s*(.+)/);
                if (engMatch) {
                    english = engMatch[2].replace(/\*$/, '').trim();
                }
            }
            currentSpeaker1 = { label, dutch, english };
            // If we already have speaker2 pending, push the pair and reset
            if (currentSpeaker2) {
                exchanges.push({
                    speaker1: { ...currentSpeaker1 },
                    speaker2: { ...currentSpeaker2 }
                });
                currentSpeaker1 = null;
                currentSpeaker2 = null;
            }
            i++;
            continue;
        }

        // Match Speaker 2 line
        const s2Match = line.match(/^\*\*Speaker 2 \((.+?)\):\*\*\s*(.+)/);
        if (s2Match) {
            const label = s2Match[1];
            const dutch = s2Match[2];
            i++;
            let english = '';
            if (i < lines.length) {
                const engMatch = lines[i].trim().match(/^\*Speaker 2 \((.+?)\):\s*(.+)/);
                if (engMatch) {
                    english = engMatch[2].replace(/\*$/, '').trim();
                }
            }
            currentSpeaker2 = { label, dutch, english };
            if (currentSpeaker1) {
                exchanges.push({
                    speaker1: { ...currentSpeaker1 },
                    speaker2: { ...currentSpeaker2 }
                });
                currentSpeaker1 = null;
                currentSpeaker2 = null;
            }
            i++;
            continue;
        }

        i++;
    }

    // Push any remaining unpaired exchange
    if (currentSpeaker1 && currentSpeaker2) {
        exchanges.push({
            speaker1: { ...currentSpeaker1 },
            speaker2: { ...currentSpeaker2 }
        });
    }

    // Use scenario number as key
    const scenarioNum = filename.match(/^(\d+)-/)?.[1] || '00';
    const key = `scenario_${scenarioNum}`;

    conversations[key] = {
        title: meta.title,
        setting: meta.setting,
        level: meta.level,
        focusVocabulary: meta.focusVocabulary,
        exchanges
    };

    console.log(`${filename}: ${exchanges.length} exchanges`);
});

// Generate the ES module file
const output = `// Auto-generated medical conversation data
// Extracted from Medical Dutch Conversation Scenarios 01-15
// Total scenarios: ${Object.keys(conversations).length}
export const conversationsData = ${JSON.stringify(conversations, null, 2)};
`;

writeFileSync(outputFile, output, 'utf-8');
console.log(`\nWrote ${Object.keys(conversations).length} scenarios to ${outputFile}`);
