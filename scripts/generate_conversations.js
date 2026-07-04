#!/usr/bin/env node
// Generate conversationsData.js with blindable inline fill-in-the-blank
// Each speaker line gets blanked version + answers + hints
// Output format: clean for study mode, blanked for practice mode

import { readFileSync, readdirSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const scenariosDir = join(__dirname, '..', 'dutch-learning', 'medical', 'scenarios');
const outputFile = join(__dirname, 'conversationsData.js');

const priorityWords = new Set([
  'slapen','geslapen','pijn','omgeving','bloeddruk','ontbijt','beschuit','boterhammen','gewoonte',
  'fysiotherapie','bloeddrukmeter','narcose','wond','hechtingen','pijnstilling','chirurg','verband',
  'gevoelig','zwelling','paracetamol','koorts','longen','antibioticakuur','hoesten','kortademig',
  'slijm','luchtweginfectie','gordijnen','opstaan','steunkousen','knie','enkels','geduldig','dochter',
  'smaak','hartslag','pols','wittejassenhypertensie','zuurstof','infuus','insteekplaats','vochtbalans',
  'pillendoosje','innemen','duizelig','bijwerking','vergeten','schildklier','cholesterol','rollator',
  'valrisico','pantoffels','antislipzolen','gevallen','trots','diagnose','aandoening','diabetes',
  'leefstijl','diëtist','nieren','lever','bloedsuiker','ontslagbrief','polikliniek','bloedverdunners',
  'recept','huisartsenpost','avondronde','nachtrust','onrustig','nachtlampje','nachtjapon',
  'bloedonderzoek','cholesterolverlager','prikken','afwijkend','intakegesprek','allergie',
  'medicatielijst','identiteitsbewijs','polsbandje','familiebezoek','teruggetrokken','evaluatie',
  'zorgplanbespreking','betrokkenheid','activiteitenbegeleiding','bloemschikken','levenslustige',
  'dossier','temperatuur','arts','dokter','operatie','misselijkheid','ontslag','eetzaal','spoed',
  'maag','maaltijd','zoutarm','eetlust','kruiden','flauw','dienblad','stekend','zeurend',
  'dosering','kortademig','bewegen','forceren','verversen','recept','afspraak','spoed'
]);

const STOP_WORDS = new Set([
  'de','het','een','ik','je','u','we','ze','hij','zij','mij','mijn','uw','zijn','haar','ons','onze',
  'niet','wel','ook','nog','al','maar','en','of','dat','die','dit','deze','wat','hoe','waar',
  'dan','toen','nu','hier','daar','er','aan','in','op','met','bij','voor','naar','van','uit','tot',
  'over','door','om','te','is','was','waren','heeft','heb','hebt','had','word','wordt','werd',
  'zal','kunt','kan','mag','moet','wil','wilt','doet','doen','ga','gaat','kom','komt','ja','nee',
  'graag','zo','even','goed','heel','erg','veel','weer','toch','soms','dan','want','dus','als','toen',
  'goedemorgen','goedemiddag','goedenavond','goedendag',
  'meneer','mevrouw','dank','hallo','hoi',
  'fijn','mooi','gelukkig','natuurlijk','prima',
  'zegt','zei','vroeg','vraagt','antwoordt','klinkt','begrepen','precies',
  'inderdaad','misschien','ongeveer','bijvoorbeeld','tenminste','tenminste',
  'natuurlijk','allereerst','ten','eerste','tweede'
]);

function pickBlanks(words) {
  const candidates = [];
  for (let i = 0; i < words.length; i++) {
    const clean = words[i].replace(/[.,!?:;()]$/, '');
    if (clean.length < 3) continue;
    if (/^\d/.test(clean)) continue;
    if (STOP_WORDS.has(clean.toLowerCase())) continue;
    candidates.push({ index: i, word: clean });
  }
  const priority = candidates.filter(c => priorityWords.has(c.word) || priorityWords.has(c.word.toLowerCase()));
  const rest = candidates.filter(c => !priority.includes(c));
  if (priority.length > 0) return [priority[0]]; // pick 1
  if (rest.length > 0) return [rest[0]];
  return [];
}

function blankLine(dutch) {
  const words = dutch.split(/\s+/);
  const blanks = pickBlanks(words);
  if (blanks.length === 0) return null;
  const blankedWords = [...words];
  const answers = [];
  const hints = [];
  for (const b of blanks.slice().sort((a, b) => b.index - a.index)) {
    const clean = blankedWords[b.index].replace(/[.,!?:;()]$/, '');
    const punct = blankedWords[b.index].match(/[.,!?:;()]+$/)?.[0] || '';
    blankedWords[b.index] = `__________${punct}`;
    answers.unshift(clean);
    hints.unshift(`Begint met '${clean.charAt(0)}' — ${clean.length} letters`);
  }
  return { blanked: blankedWords.join(' '), answers, hints };
}

const files = readdirSync(scenariosDir).filter(f => f.endsWith('.md')).sort();
const data = {};

files.forEach(filename => {
  const content = readFileSync(join(scenariosDir, filename), 'utf-8');
  const lines = content.split('\n');

  let title = '', setting = '', speakers = '', level = '', focusVocab = '';
  for (const line of lines) {
    const t = line.trim();
    if (t.startsWith('# ')) title = t.replace(/^#\s*/, '').replace(/^Scenario \d+: /, '');
    if (t.startsWith('**Setting:**')) setting = t.replace(/^\*\*Setting:\*\*\s*/, '');
    if (t.startsWith('**Speakers:**')) speakers = t.replace(/^\*\*Speakers:\*\*\s*/, '');
    if (t.startsWith('**Level:**')) {
      const parts = t.replace(/^\*\*Level:\*\*\s*/, '').split(/\s*\|\s*\*\*Focus vocabulary:\*\*\s*/);
      level = parts[0];
      focusVocab = parts[1] || '';
    }
    if (t.startsWith('**Focus vocabulary:**') && !focusVocab) {
      focusVocab = t.replace(/^\*\*Focus vocabulary:\*\*\s*/, '');
    }
  }

  // Find conversation section
  let i = 0;
  for (i = 0; i < lines.length; i++) { if (lines[i].trim() === '## Conversation') { i++; break; } }

  const exchanges = [];
  let pendingS1 = null;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (line === '## Vocabulary Glossary' || line === '## Cultural Notes') break;

    const s1Match = line.match(/^\*\*Speaker 1 \((.+?)\):\*\*\s*(.+)/);
    if (s1Match) {
      const label = s1Match[1];
      const dutch = s1Match[2].trim();
      i++;
      let english = '';
      if (i < lines.length) {
        const en = lines[i].trim().match(/^\*Speaker 1 \(.+?\):\s*(.+)/);
        if (en) english = en[1].replace(/\*$/, '').trim();
      }
      if (dutch && !dutch.startsWith('(')) {
        const b = blankLine(dutch);
        pendingS1 = { label, dutch, english, ...(b ? {
          blanked: b.blanked, answers: b.answers, hints: b.hints
        } : { blanked: dutch, answers: [], hints: [] })};
      } else {
        pendingS1 = { label, dutch, english };
      }
      i++; continue;
    }

    const s2Match = line.match(/^\*\*Speaker 2 \((.+?)\):\*\*\s*(.+)/);
    if (s2Match) {
      const label = s2Match[1];
      const dutch = s2Match[2].trim();
      i++;
      let english = '';
      if (i < lines.length) {
        const en = lines[i].trim().match(/^\*Speaker 2 \(.+?\):\s*(.+)/);
        if (en) english = en[1].replace(/\*$/, '').trim();
      }
      const b = dutch && !dutch.startsWith('(') ? blankLine(dutch) : null;
      const s2 = { label, dutch, english, ...(b ? {
        blanked: b.blanked, answers: b.answers, hints: b.hints
      } : { blanked: dutch, answers: [], hints: [] })};
      if (pendingS1) {
        exchanges.push({ speaker1: pendingS1, speaker2: s2 });
        pendingS1 = null;
      }
      i++; continue;
    }
    // Action lines / stage directions — skip
    i++;
  }
  if (pendingS1) { exchanges.push({ speaker1: pendingS1, speaker2: null }); pendingS1 = null; }

  const num = filename.match(/^(\d+)-/)?.[1] || '00';
  data[`scenario_${num}`] = { title, setting, level, focusVocabulary: focusVocab, speakers, exchanges };
  console.log(`${filename}: ${exchanges.length} exchanges`);
});

const output = `// Auto-generated medical conversation data
// Each speaker line has: dutch (clean), english, blanked (with __________), answers[], hints[]
// Study mode shows clean; Practice mode shows blanked with text inputs
// Total scenarios: ${Object.keys(data).length}
export const conversationsData = ${JSON.stringify(data, null, 2)};
`;

writeFileSync(outputFile, output, 'utf-8');
console.log(`\nWrote ${Object.keys(data).length} scenarios to ${outputFile}`);
