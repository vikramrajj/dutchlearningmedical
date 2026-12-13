// ============================================================
//  A2 EVERYDAY SPEAKING DATA — 84 Original DUO-Style A2 Tasks
//  7 everyday domains x 4 exam formats x 3 questions each
//  Original practice items (not official DUO exam questions)
// ============================================================

export const a2EverydayQuestions = [
  // ==========================================================
  //  DOMAIN 1: HOME (12 vragen)
  // ==========================================================
  {
    id: "everyday-home-va-1",
    type: "vraagAntwoord",
    domain: "home",
    promptNL: "Ik stofzuig mijn woonkamer elke zaterdag. Welke klusjes doet u in huis? Vertel ook hoe vaak u dat doet.",
    promptNLShort: "Welke klusjes doet u in huis?",
    modelAnswer: "Ik maak de keuken schoon en ik doe de afwas. Dat doe ik bijna elke dag.",
    alternativeAnswer: "Ik stofzuig de vloer en ik was de kleren. Ik doe dat twee keer per week.",
    answerPoints: [
      "Name at least one household chore you do at home",
      "Say how often you do that chore"
    ],
    sentenceStarter: "Thuis doe ik ... Ik doe dat ...",
    grammarTip: "Put the frequency phrase at the end or start with inversion: 'Elke dag maak ik de keuken schoon.'",
    pronunciationTip: "Pronounce 'ui' in 'huis' by rounding your lips slightly; keep 'sch' in 'schoon' sharp (s + ch).",
    keywords: ["schoonmaken", "schoon", "afwas", "stofzuigen", "stofzuig", "wassen", "was", "kleren", "elke dag", "week", "keuken", "huis"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-home-va-2",
    type: "vraagAntwoord",
    domain: "home",
    promptNL: "Als mijn buren niet thuis zijn, neem ik soms hun pakketje aan. Hoe helpt u uw buren? Vertel ook of u dat leuk vindt.",
    promptNLShort: "Hoe helpt u uw buren?",
    modelAnswer: "Ik neem ook pakketjes aan voor mijn buren en soms geef ik hun planten water. Ik vind dat leuk om te doen.",
    alternativeAnswer: "Ik help mijn buurvrouw soms met zware boodschappen dragen. Ik vind het fijn om vriendelijk te helpen.",
    answerPoints: [
      "Explain one way you help your neighbors",
      "Say whether you enjoy helping them"
    ],
    sentenceStarter: "Ik help mijn buren door ... Ik vind dat ...",
    grammarTip: "After 'ik vind', use 'dat' or 'het' + adjective: 'Ik vind het fijn om te helpen.'",
    pronunciationTip: "Listen to 'buren' and 'hun' in the model audio. Repeat each word, then say the full sentence at a comfortable pace.",
    keywords: ["buren", "buurvrouw", "helpen", "pakket", "pakketje", "planten", "boodschappen", "leuk", "fijn", "aardig"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-home-va-3",
    type: "vraagAntwoord",
    domain: "home",
    promptNL: "Ik zet de verwarming 's avonds altijd laag om energie te sparen. Wat doet u thuis om energie of water te sparen? Vertel ook waarom.",
    promptNLShort: "Energie of water sparen thuis",
    modelAnswer: "Ik doe het licht uit als ik wegga en ik douche niet zo lang. Dat is beter voor het milieu en goedkoper.",
    alternativeAnswer: "Ik zet de verwarming laag als ik ga slapen. Dan betaal ik minder geld voor gas en stroom.",
    answerPoints: [
      "Give an example of how you save energy or water at home",
      "Give a reason why you do this"
    ],
    sentenceStarter: "Om energie te sparen ... Ik doe dat omdat ...",
    grammarTip: "Separable verbs split in the present tense: 'Ik doe het licht uit' and 'Ik zet de verwarming laag.'",
    pronunciationTip: "Keep 'aa' in 'sparen' long and clear, and watch the soft 'g' in 'laag' and 'wegga'.",
    keywords: ["energie", "water", "licht", "douche", "verwarming", "laag", "slapen", "sparen", "goedkoper", "geld", "milieu", "beter"],
    minWords: 10,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-home-pb-1",
    type: "plaatjesBeschrijven",
    domain: "home",
    promptNL: "Kijk naar het plaatje. Er is een probleem in de keuken. Wat ziet u op het plaatje? Vertel ook wat de bewoner nu moet doen. Gebruik het plaatje.",
    promptNLShort: "Probleem in de keuken",
    modelAnswer: "Ik zie een keukenkraan die lekt en er ligt veel water op de vloer. De bewoner moet de vloer drogen en een loodgieter bellen.",
    alternativeAnswer: "De kraan in de keuken is kapot en er druppelt water uit. De bewoner moet een doek pakken en de kraan laten repareren.",
    answerPoints: [
      "Describe what you see in the picture (leaking kitchen faucet and water puddle)",
      "Say what the resident should do now"
    ],
    sentenceStarter: "Op het plaatje zie ik ... De bewoner moet nu ...",
    grammarTip: "Use 'moeten' + infinitive at the end of the clause: 'De bewoner moet de loodgieter bellen.'",
    pronunciationTip: "In 'keukenkraan', stress the first syllable ('KEU-ken-kraan') with a rounded 'eu' sound.",
    keywords: ["keuken", "kraan", "water", "lekt", "kapot", "vloer", "drogen", "bellen", "loodgieter", "repareren"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-home-pb-1.svg", alt: "Een lekkende keukenkraan met een plas water op de vloer" }
    ]
  },
  {
    id: "everyday-home-pb-2",
    type: "plaatjesBeschrijven",
    domain: "home",
    promptNL: "Kijk naar het plaatje. Fatima ruimt haar afval op. Wat doet zij precies? Vertel ook hoe u thuis het afval scheidt. Gebruik het plaatje.",
    promptNLShort: "Fatima scheidt haar afval",
    modelAnswer: "Fatima gooit een groene fles in de afvalbak voor glas. Thuis scheid ik ook papier, glas en plastic in aparte bakken.",
    alternativeAnswer: "Zij sorteert haar afval in drie gekleurde bakken. Bij mij thuis zet ik oud papier en plastic apart van het restafval.",
    answerPoints: [
      "Describe what Fatima is doing in the picture",
      "Explain how you sort waste at your own home"
    ],
    sentenceStarter: "Fatima gooit ... Thuis scheid ik ...",
    grammarTip: "'Scheiden' is regular in present tense: 'ik scheid, zij scheidt'.",
    pronunciationTip: "The 'ei' in 'scheiden' sounds identical to 'ij' in 'bij'; make 'glas' end with a crisp 's'.",
    keywords: ["afval", "fles", "glas", "papier", "plastic", "bak", "bakken", "scheiden", "thuis", "apart"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-home-pb-2.svg", alt: "Een vrouw die een groene fles bij drie afvalbakken weggooit" }
    ]
  },
  {
    id: "everyday-home-pb-3",
    type: "plaatjesBeschrijven",
    domain: "home",
    promptNL: "Kijk naar het plaatje. Daan heeft nieuwe meubels gekocht. Wat is hij aan het doen? Vertel ook of u zelf meubels in elkaar zet. Gebruik het plaatje.",
    promptNLShort: "Daan zet een kast in elkaar",
    modelAnswer: "Daan zit op de vloer en zet met een schroevendraaier een houten kast in elkaar. Ik zet nieuwe meubels ook meestal zelf in elkaar.",
    alternativeAnswer: "Hij maakt een boekenkast en kijkt naar het papier met de uitleg. Ik vind dat moeilijk, dus een vriend helpt mij vaak.",
    answerPoints: [
      "Describe what Daan is doing in the picture",
      "Say whether you assemble furniture yourself"
    ],
    sentenceStarter: "Daan is aan het ... Ik zet meubels ...",
    grammarTip: "Use 'aan het + infinitive' or 'in elkaar zetten' to describe an action happening right now.",
    pronunciationTip: "Say 'meubels' with a rounded 'eu', and 'kast' with a clear short 'a'.",
    keywords: ["kast", "meubels", "schroevendraaier", "vloer", "bouwen", "zelf", "helpen", "in elkaar", "uitleg", "moeilijk"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-home-pb-3.svg", alt: "Een man op de vloer die een houten kast in elkaar zet" }
    ]
  },
  {
    id: "everyday-home-ku-1",
    type: "kiezenUitleggen",
    domain: "home",
    promptNL: "Kijk naar de plaatjes. U zoekt een nieuwe woning. Woont u liever in een appartement met een balkon of in een huis met een tuin? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Appartement of huis met tuin?",
    choicePrompt: "Kies: appartement met balkon of huis met tuin",
    modelAnswer: "Ik woon liever in een huis met een tuin. In de zomer kan ik lekker buiten zitten en planten verzorgen.",
    alternativeAnswer: "Ik kies voor het appartement met een balkon. Een appartement is kleiner en makkelijker om schoon te houden.",
    answerPoints: [
      "State clearly whether you prefer the apartment or the house with a garden",
      "Explain why you prefer that option"
    ],
    sentenceStarter: "Ik woon liever in ... omdat ...",
    grammarTip: "Put 'liever' right after the conjugated verb: 'Ik woon liever in een huis.'",
    pronunciationTip: "Pronounce 'tuin' and 'buiten' with a clear 'ui' diphthong, and 'appartement' with stress on the last syllable (-MENT).",
    keywords: ["appartement", "balkon", "huis", "tuin", "liever", "buiten", "planten", "zomer", "rustig", "makkelijk"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-home-ku-1-1.svg", alt: "Een bakstenen appartement met bloemen op het balkon" },
      { src: "images/a2-everyday/everyday-home-ku-1-2.svg", alt: "Een rijtjeshuis met een groene tuin en bloemen" }
    ]
  },
  {
    id: "everyday-home-ku-2",
    type: "kiezenUitleggen",
    domain: "home",
    promptNL: "Kijk naar de plaatjes. U komt moe thuis na het werk. Kookt u liever zelf of bestelt u liever eten? Vertel ook hoe vaak u dat doet. Kies één van de plaatjes.",
    promptNLShort: "Zelf koken of eten bestellen?",
    choicePrompt: "Kies: zelf koken of eten bestellen",
    modelAnswer: "Ik kook liever zelf thuis. Ik kook bijna elke dag, want dat is gezonder en goedkoper.",
    alternativeAnswer: "Als ik moe ben, bestel ik liever een pizza. Dat doe ik ongeveer één keer per maand.",
    answerPoints: [
      "Choose between cooking yourself or ordering food",
      "Mention how often you do that"
    ],
    sentenceStarter: "Ik ... liever ... Ik doe dat ongeveer ...",
    grammarTip: "Compare 'koken' (long 'oo' in open syllable) vs 'bestellen' (short 'e' before double 'll').",
    pronunciationTip: "Listen to the ending of 'koken'. Repeat the word naturally without exaggerating the final consonant.",
    keywords: ["koken", "kook", "bestellen", "bestel", "pizza", "eten", "elke dag", "week", "maand", "gezond", "goedkoop"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-home-ku-2-1.svg", alt: "Een dampende pan op het fornuis met groenten" },
      { src: "images/a2-everyday/everyday-home-ku-2-2.svg", alt: "Een bezorger met pizzadozen bij de voordeur" }
    ]
  },
  {
    id: "everyday-home-ku-3",
    type: "kiezenUitleggen",
    domain: "home",
    promptNL: "Kijk naar de plaatjes. De was is schoon. Hangt u de kleren liever buiten aan de lijn of gebruikt u liever een droger? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Was buiten hangen of droger?",
    choicePrompt: "Kies: buiten aan de lijn of een droger",
    modelAnswer: "Ik hang de kleren liever buiten aan de lijn. Dat kost geen stroom en de kleren ruiken heel fris.",
    alternativeAnswer: "Ik gebruik liever een droger. In Nederland regent het vaak en met een droger is de was snel droog.",
    answerPoints: [
      "Choose between hanging laundry outside or using a dryer",
      "Explain why you prefer that choice"
    ],
    sentenceStarter: "Ik ... liever ... Want ...",
    grammarTip: "Use 'want' for main-clause word order (subject + verb) or 'omdat' to send the verb to the end.",
    pronunciationTip: "Watch the 'ui' in 'ruiken' and 'buiten', and keep 'oo' in 'droog' long.",
    keywords: ["was", "kleren", "buiten", "lijn", "droger", "droog", "stroom", "regen", "snel", "fris"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-home-ku-3-1.svg", alt: "Schone kleren aan een waslijn buiten in de zon" },
      { src: "images/a2-everyday/everyday-home-ku-3-2.svg", alt: "Een witte wasdroger in huis" }
    ]
  },
  {
    id: "everyday-home-vv-1",
    type: "verhaalVertellen",
    domain: "home",
    promptNL: "Kijk naar de plaatjes. Nadia is haar sleutel vergeten. Vertel wat er gebeurt op alle plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Nadia is haar sleutel vergeten",
    modelAnswer: "Op het eerste plaatje gaat Nadia naar buiten, maar haar sleutel ligt nog binnen op tafel. Daarna staat ze voor een dichte deur en ze schrikt. Gelukkig komt haar buurman met een reservesleutel en maakt hij de deur open.",
    alternativeAnswer: "Nadia loopt de deur uit zonder sleutel. Op het tweede plaatje kan ze niet naar binnen. Als laatste helpt een aardige buurman haar met de extra sleutel.",
    answerPoints: [
      "Describe picture 1: Nadia leaves home while her key is still inside",
      "Describe picture 2: Nadia is locked out in front of the closed door",
      "Describe picture 3: Her neighbor arrives with a spare key to open the door"
    ],
    sentenceStarter: "Eerst ... Op het tweede plaatje ... Gelukkig ...",
    grammarTip: "Use sequence words 'eerst', 'daarna', and 'als laatste' with verb-second inversion.",
    pronunciationTip: "In 'sleutel', pronounce 'eu' cleanly and stress the first syllable ('SLEU-tel').",
    keywords: ["sleutel", "binnen", "buiten", "deur", "dicht", "slot", "buurman", "reservesleutel", "open", "helpt"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-home-vv-1-1.svg", alt: "Nadia gaat weg terwijl de sleutel binnen bij het raam ligt" },
      { src: "images/a2-everyday/everyday-home-vv-1-2.svg", alt: "Nadia probeert bezorgd de dichte voordeur" },
      { src: "images/a2-everyday/everyday-home-vv-1-3.svg", alt: "De buurman komt met een reservesleutel en opent de deur" }
    ]
  },
  {
    id: "everyday-home-vv-2",
    type: "verhaalVertellen",
    domain: "home",
    promptNL: "Kijk naar de plaatjes. Karim maakt zijn balkon mooi voor de lente. Vertel wat Karim doet op de drie plaatjes. Vertel ook of u van planten houdt. Gebruik alle plaatjes.",
    promptNLShort: "Karim maakt zijn balkon mooi",
    modelAnswer: "Eerst koopt Karim potten en aarde in de winkel. Daarna zet hij rode en gele bloemen in de potten op zijn balkon. Als laatste geeft hij de bloemen water. Ik houd zelf ook veel van planten.",
    alternativeAnswer: "Karim haalt bloempotten en grond. Op het tweede plaatje plant hij de bloemen op het balkon. Daarna zorgt hij voor ze met een gieter. Ik vind groene planten thuis erg gezellig.",
    answerPoints: [
      "Describe picture 1: Karim buys flower pots and soil",
      "Describe picture 2: Karim plants flowers on his balcony",
      "Describe picture 3: Karim waters the blooming flowers",
      "Say whether you like plants"
    ],
    sentenceStarter: "Eerst koopt Karim ... Daarna ... Ten slotte ... Ik houd zelf ...",
    grammarTip: "Notice 'bloemen water geven' uses two objects: 'hij geeft de bloemen water.'",
    pronunciationTip: "Keep the vowels in 'koopt' and 'bloemen' distinct. Listen, pause, repeat, and compare with your recording.",
    keywords: ["potten", "aarde", "kopen", "koopt", "bloemen", "balkon", "planten", "water", "gieter", "gezellig"],
    minWords: 16,
    minSentences: 4,
    images: [
      { src: "images/a2-everyday/everyday-home-vv-2-1.svg", alt: "Karim koopt bloempotten en een zak aarde" },
      { src: "images/a2-everyday/everyday-home-vv-2-2.svg", alt: "Karim plant kleurrijke bloemen op zijn balkon" },
      { src: "images/a2-everyday/everyday-home-vv-2-3.svg", alt: "Karim geeft zijn balkonbloemen water met een gieter" }
    ]
  },
  {
    id: "everyday-home-vv-3",
    type: "verhaalVertellen",
    domain: "home",
    promptNL: "Kijk naar de plaatjes. De verwarming thuis is koud. Vertel het verhaal bij de drie plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "De verwarming is kapot",
    modelAnswer: "Op het eerste plaatje is het maar veertien graden in huis en heeft de man het koud. Daarna belt hij een monteur. Op het laatste plaatje repareert de monteur de verwarming en wordt het weer lekker warm.",
    alternativeAnswer: "Eerst werkt de verwarming niet en draagt de bewoner een dikke sjaal. Vervolgens belt hij voor hulp. Daarna maakt de monteur het probleem en is het twintig graden in huis.",
    answerPoints: [
      "Describe picture 1: The house is cold (14°C) and the radiator is not heating",
      "Describe picture 2: The resident calls a technician/repair service",
      "Describe picture 3: The technician repairs the radiator and the room becomes warm (20°C)"
    ],
    sentenceStarter: "Eerst is het ... Daarna belt hij ... Op het derde plaatje ...",
    grammarTip: "To talk about temperature/feeling cold, say 'ik heb het koud' or 'het is koud in huis', not 'ik ben koud'.",
    pronunciationTip: "In 'veertien' and 'twintig', pronounce the ending clearly ('-tien' / '-tig' with soft 'g').",
    keywords: ["koud", "verwarming", "graden", "sjaal", "bellen", "belt", "monteur", "repareert", "warm", "huis"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-home-vv-3-1.svg", alt: "Een man met een sjaal bij een koude verwarming op 14 graden" },
      { src: "images/a2-everyday/everyday-home-vv-3-2.svg", alt: "De bewoner belt de monteur op zijn telefoon" },
      { src: "images/a2-everyday/everyday-home-vv-3-3.svg", alt: "Een monteur repareert de verwarming en het wordt 20 graden" }
    ]
  },

  // ==========================================================
  //  DOMAIN 2: SUPERMARKET / SHOPPING (12 vragen)
  // ==========================================================
  {
    id: "everyday-shop-va-1",
    type: "vraagAntwoord",
    domain: "supermarket/shopping",
    promptNL: "Ik schrijf altijd een boodschappenlijstje op mijn telefoon. Hoe onthoudt u wat u moet kopen? Vertel ook wat u wel eens vergeet.",
    promptNLShort: "Hoe onthoudt u boodschappen?",
    modelAnswer: "Ik schrijf mijn boodschappen op een briefje van papier. Ik vergeet wel eens om brood of melk te kopen.",
    alternativeAnswer: "Ik maak ook een lijstje in mijn telefoon voordat ik ga winkelen. Soms vergeet ik toch toiletpapier of zeep.",
    answerPoints: [
      "Explain how you remember what you need to buy",
      "Mention something you sometimes forget to buy"
    ],
    sentenceStarter: "Ik schrijf altijd ... Soms vergeet ik ...",
    grammarTip: "When using 'vergeten' + an action, add 'om ... te': 'Ik vergeet wel eens om melk te kopen.'",
    pronunciationTip: "Pronounce 'boodschappenlijstje' in clean parts: bood-schappen-lijst-je.",
    keywords: ["lijstje", "boodschappen", "telefoon", "papier", "briefje", "onthouden", "vergeten", "vergeet", "brood", "melk"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-shop-va-2",
    type: "vraagAntwoord",
    domain: "supermarket/shopping",
    promptNL: "Op woensdag ga ik vaak naar de markt voor verse groenten. Gaat u weleens naar de markt? Vertel ook wat u daar koopt of waarom u niet gaat.",
    promptNLShort: "Gaat u weleens naar de markt?",
    modelAnswer: "Ja, ik ga op zaterdag graag naar de markt. Ik koop daar meestal vers fruit, bloemen en kaas.",
    alternativeAnswer: "Nee, ik ga bijna nooit naar de markt omdat ik overdag werk. Ik haal alles in de supermarkt.",
    answerPoints: [
      "Say whether you go to the street market",
      "Either name what you buy there OR explain why you do not go"
    ],
    sentenceStarter: "Ja, ik ga ... naar de markt. / Nee, ik ga niet omdat ...",
    grammarTip: "Use 'daar' to refer back to 'de markt': 'Ik koop daar vers fruit.'",
    pronunciationTip: "Pronounce 'markt' with both 'r', 'k', and 't' gently audible at the end, and keep 'ee' in 'weleens' natural.",
    keywords: ["markt", "groenten", "fruit", "kaas", "bloemen", "supermarkt", "kopen", "koop", "zaterdag", "werk"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-shop-va-3",
    type: "vraagAntwoord",
    domain: "supermarket/shopping",
    promptNL: "Ik betaal in de winkel bijna altijd met mijn pinpas. Hoe betaalt u meestal in Nederland? Vertel ook of u de kassabon bewaart.",
    promptNLShort: "Hoe betaalt u in de winkel?",
    modelAnswer: "Ik betaal ook meestal met mijn pinpas of met mijn telefoon. De kassabon bewaar ik alleen als ik iets duurs koop.",
    alternativeAnswer: "Soms betaal ik contant, maar meestal met mijn bankpas. Ik neem de bon bijna nooit mee naar huis.",
    answerPoints: [
      "Say how you usually pay in shops in the Netherlands",
      "Say whether you keep the receipt"
    ],
    sentenceStarter: "Ik betaal meestal met ... De kassabon ...",
    grammarTip: "Keep the verb 'pinnen' or 'betalen met' clear; 'bewaren' has an unstressed prefix 'be-' (no 'ge-' in past participle).",
    pronunciationTip: "Stress the second syllable in 'be-TAAL' and 'be-WAAR', and the first syllable in 'PIN-pas'.",
    keywords: ["pinpas", "bankpas", "contant", "telefoon", "betalen", "betaal", "kassabon", "bon", "bewaren", "bewaar"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-shop-pb-1",
    type: "plaatjesBeschrijven",
    domain: "supermarket/shopping",
    promptNL: "Kijk naar het plaatje. Samir staat bij de zelfscankassa in de supermarkt. Wat gebeurt er op het plaatje? Vertel ook of u graag bij de zelfscankassa betaalt. Gebruik het plaatje.",
    promptNLShort: "Samir bij de zelfscankassa",
    modelAnswer: "Er is een fout bij de zelfscankassa en een medewerker komt Samir helpen. Ik betaal zelf graag bij de zelfscankassa omdat het snel gaat.",
    alternativeAnswer: "Op het scherm staat een uitroepteken en de medewerker loopt naar hem toe. Ik ga liever naar een gewone kassa om met iemand te praten.",
    answerPoints: [
      "Describe what is happening in the picture (error at self-checkout and employee helping)",
      "Say whether you like paying at the self-checkout"
    ],
    sentenceStarter: "Op het plaatje is er ... Ik betaal zelf ...",
    grammarTip: "Remember: 'zelfscankassa' is a compound noun; keep 'de' with 'kassa' ('de zelfscankassa').",
    pronunciationTip: "Pronounce the double 's' in 'kassa' crisply and keep 'aa' in 'staat' long.",
    keywords: ["zelfscankassa", "kassa", "fout", "probleem", "medewerker", "helpen", "snel", "scherm", "betalen", "supermarkt"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-shop-pb-1.svg", alt: "Samir bij de zelfscankassa met een foutmelding en een medewerker" }
    ]
  },
  {
    id: "everyday-shop-pb-2",
    type: "plaatjesBeschrijven",
    domain: "supermarket/shopping",
    promptNL: "Kijk naar het plaatje. Wat doet de vrouw in de supermarkt? Vertel ook waar u zelf op let als u eten koopt. Gebruik het plaatje.",
    promptNLShort: "Datum op het pak melk bekijken",
    modelAnswer: "De vrouw houdt een pak melk vast en kijkt naar de houdbaarheidsdatum. Als ik eten koop, let ik ook altijd op de datum en de prijs.",
    alternativeAnswer: "Zij controleert tot wanneer de melk goed blijft. Zelf kijk ik vaak naar aanbiedingen en verse producten.",
    answerPoints: [
      "Describe what the woman is doing (checking the date on the milk carton)",
      "Explain what you pay attention to when buying food"
    ],
    sentenceStarter: "De vrouw kijkt naar ... Als ik eten koop, let ik op ...",
    grammarTip: "Use the fixed preposition 'letten op' ('ik let op de datum') and 'kijken naar' ('zij kijkt naar het pak').",
    pronunciationTip: "Break 'houdbaarheidsdatum' slowly: houd-baar-heids-da-tum; in A2 you can also just say 'de datum'.",
    keywords: ["vrouw", "melk", "datum", "houdbaarheidsdatum", "kijken", "kijkt", "prijs", "vers", "aanbieding", "eten"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-shop-pb-2.svg", alt: "Een vrouw die naar de datum op een pak melk kijkt" }
    ]
  },
  {
    id: "everyday-shop-pb-3",
    type: "plaatjesBeschrijven",
    domain: "supermarket/shopping",
    promptNL: "Kijk naar het plaatje. Deze klant is terug in de schoenenwinkel. Wat doet zij en waarom denkt u dat? Gebruik het plaatje.",
    promptNLShort: "Schoenen terugbrengen naar de winkel",
    modelAnswer: "Zij brengt een doos met blauwe schoenen en een bon terug naar de kassa. Misschien zijn de schoenen te klein of passen ze niet goed.",
    alternativeAnswer: "De klant wil haar schoenen ruilen bij de verkoper en laat de kassabon zien. Ik denk dat zij een andere maat nodig heeft.",
    answerPoints: [
      "Describe what the customer is doing (returning shoes with receipt at counter)",
      "Give a likely reason why she is returning them"
    ],
    sentenceStarter: "De klant brengt ... Ik denk dat ...",
    grammarTip: "After 'misschien', invert subject and verb: 'Misschien zijn de schoenen te klein.'",
    pronunciationTip: "Listen to the consonant cluster 'sch' and the vowel 'oe' in 'schoenen'. Practise the word slowly, then in a sentence.",
    keywords: ["schoenen", "winkel", "terug", "ruilen", "kassabon", "bon", "doos", "klein", "groot", "maat"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-shop-pb-3.svg", alt: "Een klant met een schoenendoos en kassabon bij de winkelbalie" }
    ]
  },
  {
    id: "everyday-shop-ku-1",
    type: "kiezenUitleggen",
    domain: "supermarket/shopping",
    promptNL: "Kijk naar de plaatjes. U wilt een nieuwe winterjas kopen. Koopt u kleren liever online of in een gewone winkel? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Online of in een winkel kopen?",
    choicePrompt: "Kies: online kopen of in een winkel",
    modelAnswer: "Ik koop een winterjas liever in een gewone winkel. Dan kan ik de jas eerst passen en voelen.",
    alternativeAnswer: "Ik bestel kleren liever online op mijn laptop. Online is er vaak meer keuze en het is makkelijk thuisbezorgd.",
    answerPoints: [
      "Choose between buying clothes online or in a physical store",
      "Explain why you prefer that way"
    ],
    sentenceStarter: "Ik koop kleren liever ... omdat ...",
    grammarTip: "Note the difference: 'kleren passen' (to try on clothes) vs 'kleren bestellen' (to order clothes).",
    pronunciationTip: "Pronounce 'jas' with a short 'a' and 'kleren' with a long 'ee' sound.",
    keywords: ["online", "winkel", "jas", "kleren", "passen", "bestellen", "kiezen", "makkelijk", "keuze", "voelen"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-shop-ku-1-1.svg", alt: "Een winterjas online bestellen op een laptop" },
      { src: "images/a2-everyday/everyday-shop-ku-1-2.svg", alt: "Jassen aan een rek en een spiegel in een kledingwinkel" }
    ]
  },
  {
    id: "everyday-shop-ku-2",
    type: "kiezenUitleggen",
    domain: "supermarket/shopping",
    promptNL: "Kijk naar de plaatjes. Waar haalt u liever uw brood en kaas? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Supermarkt of bakkerij?",
    choicePrompt: "Kies: supermarkt of bakkerij",
    modelAnswer: "Ik haal mijn brood en kaas liever in de grote supermarkt. Daar kan ik meteen al mijn andere boodschappen doen.",
    alternativeAnswer: "Ik ga liever naar de kleine bakker. Het verse brood bij de bakker smaakt veel lekkerder.",
    answerPoints: [
      "Choose between the supermarket and the local bakery",
      "Explain why you prefer that shop"
    ],
    sentenceStarter: "Ik haal brood en kaas liever ... Want ...",
    grammarTip: "Use 'daar' to refer back to the place: 'Daar kan ik alles tegelijk kopen.'",
    pronunciationTip: "Compare 'brood' (long 'oo', ends in 't' sound) and 'kaas' (long 'aa').",
    keywords: ["supermarkt", "bakker", "bakkerij", "brood", "kaas", "vers", "lekker", "goedkoop", "alles", "snel"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-shop-ku-2-1.svg", alt: "Een winkelwagen in een grote supermarkt" },
      { src: "images/a2-everyday/everyday-shop-ku-2-2.svg", alt: "Een kleine bakkerij met vers brood en kaas" }
    ]
  },
  {
    id: "everyday-shop-ku-3",
    type: "kiezenUitleggen",
    domain: "supermarket/shopping",
    promptNL: "Kijk naar de plaatjes. U gaat boodschappen doen. Welke tas neemt u liever mee? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Stevige tas of plastic tasje?",
    choicePrompt: "Kies: stevige tas of plastic tasje",
    modelAnswer: "Ik neem liever de groene herbruikbare tas mee. Die tas is heel sterk en ik hoef niet extra te betalen.",
    alternativeAnswer: "Ik kies voor de stevige tas van huis. Een plastic tasje scheurt snel en is slecht voor het milieu.",
    answerPoints: [
      "Choose between the reusable cloth bag and the plastic bag",
      "Explain your reason"
    ],
    sentenceStarter: "Ik neem liever ... mee omdat ...",
    grammarTip: "'Meenemen' splits in present tense: 'Ik neem mijn eigen tas mee.'",
    pronunciationTip: "Watch the short 'a' in 'tas' vs long 'aa' in 'betalen'.",
    keywords: ["tas", "groene", "stevig", "sterk", "plastic", "betalen", "milieu", "boodschappen", "meenemen", "scheurt"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-shop-ku-3-1.svg", alt: "Een stevige groene herbruikbare boodschappentas" },
      { src: "images/a2-everyday/everyday-shop-ku-3-2.svg", alt: "Een plastic tasje van vijftig cent" }
    ]
  },
  {
    id: "everyday-shop-vv-1",
    type: "verhaalVertellen",
    domain: "supermarket/shopping",
    promptNL: "Kijk naar de plaatjes. Omar levert lege flessen in bij de supermarkt. Vertel wat Omar doet op alle plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Omar levert statiegeldflessen in",
    modelAnswer: "Eerst brengt Omar zijn lege flessen naar de automaat in de supermarkt. Daarna krijgt hij een statiegeldbon van anderhalve euro uit de automaat. Als laatste geeft hij de bon bij de kassa en betaalt hij minder.",
    alternativeAnswer: "Omar stopt een lege fles in de machine. Op het tweede plaatje print de automaat een bon met korting. Ten slotte levert hij de bon in bij de caissière.",
    answerPoints: [
      "Describe picture 1: Omar puts empty bottles into the deposit machine",
      "Describe picture 2: The machine prints a deposit receipt (€1.50)",
      "Describe picture 3: Omar hands the receipt to the cashier at checkout"
    ],
    sentenceStarter: "Eerst doet Omar ... Daarna krijgt hij ... Ten slotte ...",
    grammarTip: "'Inleveren' separates: 'Hij levert de flessen in.'",
    pronunciationTip: "Pronounce 'statiegeld' as 'STAA-tie-gelt' (with 'ie' like English 'ee' in 'see').",
    keywords: ["flessen", "leeg", "lege", "automaat", "machine", "bon", "statiegeld", "kassa", "betalen", "inleveren"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-shop-vv-1-1.svg", alt: "Omar brengt lege flessen naar de flessenautomaat" },
      { src: "images/a2-everyday/everyday-shop-vv-1-2.svg", alt: "De automaat geeft een statiegeldbon van 1,50 euro" },
      { src: "images/a2-everyday/everyday-shop-vv-1-3.svg", alt: "Omar geeft de bon aan de medewerker bij de kassa" }
    ]
  },
  {
    id: "everyday-shop-vv-2",
    type: "verhaalVertellen",
    domain: "supermarket/shopping",
    promptNL: "Kijk naar de plaatjes. Sara zoekt een cadeau voor haar vriendin. Vertel wat Sara doet van het begin tot het eind. Gebruik alle plaatjes.",
    promptNLShort: "Sara koopt een verjaardagscadeau",
    modelAnswer: "Eerst kiest Sara een mooi cadeau uit in een winkel. Daarna laat zij het cadeau mooi inpakken met papier en een lint. Op het derde plaatje geeft ze het cadeau aan haar vriendin op haar verjaardag.",
    alternativeAnswer: "Sara bekijkt verschillende spullen in de winkel. Vervolgens pakt de verkoper de doos in voor haar. Als laatste viert Sara feest en maakt haar vriendin blij met het cadeau.",
    answerPoints: [
      "Describe picture 1: Sara looks for and chooses a gift in the store",
      "Describe picture 2: The gift box is wrapped with paper and ribbon at the counter",
      "Describe picture 3: Sara gives the wrapped gift to her friend at a birthday party"
    ],
    sentenceStarter: "Eerst zoekt Sara ... Daarna ... Op het laatste plaatje ...",
    grammarTip: "'Uitzoeken' and 'inpakken' are separable verbs: 'Zij zoekt een cadeau uit.'",
    pronunciationTip: "Listen to 'cadeau' and 'vriendin'. Stress the last syllable in each word.",
    keywords: ["cadeau", "winkel", "uitzoeken", "kiest", "inpakken", "verjaardag", "vriendin", "geeft", "blij", "feest"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-shop-vv-2-1.svg", alt: "Sara bekijkt cadeaus in een winkel" },
      { src: "images/a2-everyday/everyday-shop-vv-2-2.svg", alt: "Een medewerker pakt het cadeau in met een strik" },
      { src: "images/a2-everyday/everyday-shop-vv-2-3.svg", alt: "Sara geeft het verjaardagscadeau aan haar vriendin" }
    ]
  },
  {
    id: "everyday-shop-vv-3",
    type: "verhaalVertellen",
    domain: "supermarket/shopping",
    promptNL: "Kijk naar de plaatjes. Er gaat iets mis na het boodschappen doen. Vertel het hele verhaal. Gebruik alle plaatjes.",
    promptNLShort: "De tas scheurt op straat",
    modelAnswer: "Eerst loopt een man met een volle papieren tas uit de supermarkt. Opeens scheurt de tas en vallen alle sinaasappels op de grond. Gelukkig helpt een vriendelijke voorbijganger om het fruit in een stevige tas te stoppen.",
    alternativeAnswer: "De man draagt veel zware boodschappen in een papieren zak. Op het tweede plaatje gaat de tas kapot en rolt het fruit over straat. Als laatste raapt iemand samen met hem alles op.",
    answerPoints: [
      "Describe picture 1: A man carries an overfilled paper grocery bag outside",
      "Describe picture 2: The bag tears and oranges/apples fall onto the street",
      "Describe picture 3: A passerby helps pick up the fruit into a sturdy green bag"
    ],
    sentenceStarter: "Eerst loopt de man ... Plotseling ... Gelukkig helpt ...",
    grammarTip: "Watch plural nouns: 'de tas' -> 'tassen', 'de sinaasappel' -> 'sinaasappels'.",
    pronunciationTip: "Pronounce 'eu' in 'scheurt' with rounded lips, and keep 'z' vs 's' clear in 'sinaasappel'.",
    keywords: ["tas", "boodschappen", "papieren", "scheurt", "kapot", "fruit", "sinaasappels", "straat", "helpt", "oprapen"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-shop-vv-3-1.svg", alt: "Een man draagt een overvolle papieren boodschappentas" },
      { src: "images/a2-everyday/everyday-shop-vv-3-2.svg", alt: "De papieren tas scheurt en het fruit valt op de grond" },
      { src: "images/a2-everyday/everyday-shop-vv-3-3.svg", alt: "Een voorbijganger helpt het fruit oprapen in een stevige tas" }
    ]
  },

  // ==========================================================
  //  DOMAIN 3: TRANSPORT (12 vragen)
  // ==========================================================
  {
    id: "everyday-trans-va-1",
    type: "vraagAntwoord",
    domain: "transport",
    promptNL: "Ik check in de bus altijd in met mijn bankpas. Hoe betaalt u in de bus of de trein? Vertel ook hoe vaak u met het openbaar vervoer reist.",
    promptNLShort: "Hoe betaalt u in bus of trein?",
    modelAnswer: "Ik gebruik meestal mijn OV-chipkaart in de bus en de trein. Ik reis drie dagen per week met het openbaar vervoer naar mijn werk.",
    alternativeAnswer: "Ik check ook in en uit met mijn pinpas. Ik reis bijna nooit met de bus, want ik ga meestal op de fiets.",
    answerPoints: [
      "Explain how you pay in the bus or train",
      "Say how often you travel by public transport"
    ],
    sentenceStarter: "Ik betaal in de trein met ... Ik reis ... met het openbaar vervoer.",
    grammarTip: "Always say 'met de bus / met de trein' or 'op de fiets' when describing means of transport.",
    pronunciationTip: "Listen to 'OV-chipkaart' in the model audio. Practise its parts separately, then say the whole word smoothly.",
    keywords: ["ov-chipkaart", "bankpas", "pinpas", "bus", "trein", "openbaar vervoer", "reizen", "reis", "week", "vaak"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-trans-va-2",
    type: "vraagAntwoord",
    domain: "transport",
    promptNL: "In Nederland fietsen mensen ook als het waait. Fietst u graag in Nederland? Vertel ook wat u doet als het hard regent.",
    promptNLShort: "Fietst u graag in Nederland?",
    modelAnswer: "Ja, ik fiets heel graag omdat het snel en gezond is. Als het hard regent, trek ik mijn regenpak aan of neem ik de bus.",
    alternativeAnswer: "Ik fiets niet zo graag als er veel wind staat. Bij harde regen ga ik liever met de tram of de auto.",
    answerPoints: [
      "Say whether you like cycling in the Netherlands",
      "Explain what you do when it rains heavily"
    ],
    sentenceStarter: "Ik fiets ... Als het hard regent, ...",
    grammarTip: "In a conditional sentence starting with 'Als het hard regent,', the next clause starts with the verb: '...neem ik de bus.'",
    pronunciationTip: "Keep 'ee' in 'regent' long (REE-gunt) and 'aa' in 'waait' long.",
    keywords: ["fiets", "fietsen", "graag", "regen", "regent", "regenpak", "bus", "tram", "wind", "gezond"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-trans-va-3",
    type: "vraagAntwoord",
    domain: "transport",
    promptNL: "Als ik de weg niet weet, kijk ik op een app op mijn telefoon. Wat doet u als u ergens voor de eerste keer naartoe gaat? Vertel ook of u wel eens de weg vraagt.",
    promptNLShort: "De weg vinden op een nieuwe plek",
    modelAnswer: "Ik zoek het adres eerst op via Google Maps voordat ik vertrek. Als ik het echt niet kan vinden, vraag ik de weg aan iemand op straat.",
    alternativeAnswer: "Ik plan mijn route altijd met een reisapp voor de trein en bus. Ik vraag bijna nooit de weg, omdat de app het duidelijk laat zien.",
    answerPoints: [
      "Explain what you do when going somewhere for the first time",
      "Say whether you sometimes ask people for directions"
    ],
    sentenceStarter: "Als ik ergens voor het eerst naartoe ga, ... Ik vraag ...",
    grammarTip: "'Naartoe' goes at the end of a clause when separated from 'waar': 'waar ik naartoe ga'.",
    pronunciationTip: "Notice 'weg' has a short 'e' and soft final 'g', while 'weet' has a long 'ee'.",
    keywords: ["weg", "app", "telefoon", "adres", "route", "vragen", "vraag", "mensen", "straat", "zoeken"],
    minWords: 10,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-trans-pb-1",
    type: "plaatjesBeschrijven",
    domain: "transport",
    promptNL: "Kijk naar het plaatje. Tom wil naar het station fietsen, maar er is een probleem. Wat ziet u op het plaatje? Vertel ook wat Tom nu kan doen. Gebruik het plaatje.",
    promptNLShort: "Fiets met een lekke band",
    modelAnswer: "De voorband van de fiets van Tom is lek en hij kijkt bezorgd. Tom kan de band oppompen, naar de fietsenmaker gaan of lopend naar het station gaan.",
    alternativeAnswer: "Ik zie een man naast een blauwe fiets met een lekke band. Hij kan nu beter de bus nemen of zijn fiets laten maken.",
    answerPoints: [
      "Describe the problem visible in the picture (flat bicycle tire)",
      "Suggest what Tom can do now"
    ],
    sentenceStarter: "Op het plaatje heeft Tom ... Hij kan nu ...",
    grammarTip: "Use 'kan' + infinitive at the end: 'Hij kan de band laten repareren.'",
    pronunciationTip: "Pronounce 'station' as 'staa-SJON' and 'lekke band' with crisp short vowels.",
    keywords: ["fiets", "band", "lek", "lekke", "fietsenmaker", "oppompen", "lopen", "bus", "station", "probleem"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-trans-pb-1.svg", alt: "Tom staat bezorgd naast een blauwe fiets met een lekke voorband" }
    ]
  },
  {
    id: "everyday-trans-pb-2",
    type: "plaatjesBeschrijven",
    domain: "transport",
    promptNL: "Kijk naar het plaatje. Deze reizigers staan op het perron. Wat is er aan de hand? Vertel ook wat u zelf doet als uw trein vertraging heeft. Gebruik het plaatje.",
    promptNLShort: "Trein heeft vertraging",
    modelAnswer: "De trein naar Utrecht heeft vijftien minuten vertraging en de mensen wachten op het perron. Als mijn trein te laat is, koop ik een kop koffie en stuur ik een berichtje.",
    alternativeAnswer: "Op het bord staat plus vijftien minuten in het rood. Wanneer mijn trein vertraging heeft, kijk ik op mijn telefoon voor een andere trein.",
    answerPoints: [
      "Explain what is happening on the platform (train to Utrecht is delayed 15 minutes)",
      "Say what you do when your own train is delayed"
    ],
    sentenceStarter: "De trein naar Utrecht heeft ... Als mijn trein vertraging heeft, ...",
    grammarTip: "'Vertraging hebben' is the standard phrase: 'De trein heeft vijftien minuten vertraging.'",
    pronunciationTip: "In 'vertraging', keep the first syllable 'ver-' light and stress 'TRAA'.",
    keywords: ["trein", "perron", "vertraging", "minuten", "wachten", "bord", "koffie", "bericht", "telefoon", "te laat"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-trans-pb-2.svg", alt: "Reizigers op een perron bij een bord met Utrecht CS +15 min vertraging" }
    ]
  },
  {
    id: "everyday-trans-pb-3",
    type: "plaatjesBeschrijven",
    domain: "transport",
    promptNL: "Kijk naar het plaatje. Wat ziet u op straat? Vertel ook waarom dit veilig of belangrijk is. Gebruik het plaatje.",
    promptNLShort: "Oversteken bij het zebrapad",
    modelAnswer: "Een kind steekt over op het zebrapad en een groene auto stopt netjes. Dit is belangrijk omdat kinderen dan veilig naar school kunnen lopen.",
    alternativeAnswer: "Ik zie een zebrapad met een verkeersbord en een auto die wacht voor een voetganger. Zo gebeuren er minder ongelukken in het verkeer.",
    answerPoints: [
      "Describe what you see on the street (child crossing at zebra crossing, car stopping)",
      "Explain why this is safe or important"
    ],
    sentenceStarter: "Op het plaatje zie ik ... Dit is belangrijk omdat ...",
    grammarTip: "'Oversteken' is separable: 'Het kind steekt op het zebrapad over.'",
    pronunciationTip: "Stress 'ZEE-bra-pad' on the first syllable and 'be-LANG-rijk' on the second.",
    keywords: ["zebrapad", "kind", "oversteken", "auto", "stopt", "wacht", "veilig", "belangrijk", "ongeluk", "straat"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-trans-pb-3.svg", alt: "Een kind steekt veilig over op een zebrapad terwijl een groene auto stopt" }
    ]
  },
  {
    id: "everyday-trans-ku-1",
    type: "kiezenUitleggen",
    domain: "transport",
    promptNL: "Kijk naar de plaatjes. U moet naar het centrum. Gaat u liever lopen of met de tram? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Lopen of met de tram?",
    choicePrompt: "Kies: lopen of met de tram",
    modelAnswer: "Ik ga liever lopen naar het centrum. Lopen is gratis, gezond en in het park is het mooi.",
    alternativeAnswer: "Ik neem liever de tram. Met de tram ben ik veel sneller in de stad en word ik niet moe.",
    answerPoints: [
      "Choose between walking or taking the tram to the center",
      "Explain why you prefer that option"
    ],
    sentenceStarter: "Ik ga liever ... omdat ...",
    grammarTip: "Compare 'met de tram gaan' (with 'met') vs 'lopen' (no preposition needed).",
    pronunciationTip: "Keep the vowel in 'lopen' long and the vowel in 'tram' short. Repeat both words using the model audio.",
    keywords: ["lopen", "tram", "centrum", "stad", "gratis", "gezond", "snel", "sneller", "moe", "mooi"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-trans-ku-1-1.svg", alt: "Iemand die langs bomen wandelt naar het centrum" },
      { src: "images/a2-everyday/everyday-trans-ku-1-2.svg", alt: "Een blauw-witte stadstram" }
    ]
  },
  {
    id: "everyday-trans-ku-2",
    type: "kiezenUitleggen",
    domain: "transport",
    promptNL: "Kijk naar de plaatjes. U wilt een fiets kopen voor uw werk. Kiest u liever een gewone fiets of een elektrische fiets? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Gewone fiets of elektrische fiets?",
    choicePrompt: "Kies: gewone fiets of elektrische fiets",
    modelAnswer: "Ik kies liever een gewone fiets. Die is veel goedkoper en ik beweeg meer onderweg naar mijn werk.",
    alternativeAnswer: "Ik koop liever een elektrische fiets. Dan kom ik snel op mijn werk en word ik niet bezweet als er veel wind staat.",
    answerPoints: [
      "Choose between a regular bike and an electric bike",
      "Explain why you prefer that bike for commuting"
    ],
    sentenceStarter: "Ik kies liever een ... fiets, want ...",
    grammarTip: "Add '-e' to adjectives before 'de'-words: 'een gewone fiets', 'een elektrische fiets' (after 'een', 'fiets' is a 'de'-word).",
    pronunciationTip: "Listen to 'elektrische' and repeat it in short parts before saying the whole phrase.",
    keywords: ["gewone", "elektrische", "fiets", "goedkoop", "goedkoper", "duur", "snel", "wind", "bewegen", "werk"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-trans-ku-2-1.svg", alt: "Een groene gewone fiets met een mandje voorop" },
      { src: "images/a2-everyday/everyday-trans-ku-2-2.svg", alt: "Een moderne elektrische fiets met accu" }
    ]
  },
  {
    id: "everyday-trans-ku-3",
    type: "kiezenUitleggen",
    domain: "transport",
    promptNL: "Kijk naar de plaatjes. U maakt een lange treinreis. Reist u liever alleen of samen met anderen? Vertel ook wat u onderweg doet. Kies één van de plaatjes.",
    promptNLShort: "Alleen of samen in de trein?",
    choicePrompt: "Kies: alleen reizen of samen reizen",
    modelAnswer: "Ik reis liever alleen in de trein. Onderweg lees ik rustig een boek of luister ik naar muziek.",
    alternativeAnswer: "Ik reis liever samen met mijn vrienden. Dan kunnen we gezellig praten en samen koffie drinken.",
    answerPoints: [
      "Choose between traveling alone or with others on a long train trip",
      "Describe what you do during the journey"
    ],
    sentenceStarter: "Ik reis liever ... Onderweg ...",
    grammarTip: "After 'onderweg' at the start of a sentence, invert subject and verb: 'Onderweg lees ik een boek.'",
    pronunciationTip: "Pronounce 'alleen' with stress on '-LEEN' and 'reizen' with a crisp 'ei'.",
    keywords: ["alleen", "samen", "trein", "reizen", "boek", "lezen", "muziek", "praten", "rustig", "gezellig"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-trans-ku-3-1.svg", alt: "Een reiziger die alleen een boek leest in de trein" },
      { src: "images/a2-everyday/everyday-trans-ku-3-2.svg", alt: "Twee mensen die samen praten aan een treintafel" }
    ]
  },
  {
    id: "everyday-trans-vv-1",
    type: "verhaalVertellen",
    domain: "transport",
    promptNL: "Kijk naar de plaatjes. Ali heeft haast in de ochtend. Vertel wat er met Ali gebeurt op de drie plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Ali mist de bus",
    modelAnswer: "Eerst wordt Ali pas om half negen wakker en schrikt hij van de klok. Daarna rent hij naar de bushalte, maar de gele bus rijdt al weg. Als laatste belt hij om te vertellen dat hij later komt.",
    alternativeAnswer: "Ali verslaapt zich in de ochtend. Op het tweede plaatje mist hij de bus bij de halte. Ten slotte pakt hij zijn telefoon om zijn baas of docent te bellen.",
    answerPoints: [
      "Describe picture 1: Ali wakes up late at 08:30 and looks shocked",
      "Describe picture 2: Ali runs to the stop as the bus drives away",
      "Describe picture 3: Ali calls on his phone to say he will be late"
    ],
    sentenceStarter: "Eerst wordt Ali ... Daarna rent hij ... Als laatste ...",
    grammarTip: "Tell the time as 'half negen' (8:30, literally half toward 9).",
    pronunciationTip: "Pronounce 'haast' with a long 'aa' and 'uur/klok' cleanly.",
    keywords: ["wakker", "half negen", "klok", "te laat", "rent", "bushalte", "bus", "mist", "belt", "telefoon"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-trans-vv-1-1.svg", alt: "Ali schrikt wakker in bed terwijl de klok 08:30 aanwijst" },
      { src: "images/a2-everyday/everyday-trans-vv-1-2.svg", alt: "Ali rent naar de halte terwijl de gele bus wegrijdt" },
      { src: "images/a2-everyday/everyday-trans-vv-1-3.svg", alt: "Ali belt met zijn telefoon om te zeggen dat hij later komt" }
    ]
  },
  {
    id: "everyday-trans-vv-2",
    type: "verhaalVertellen",
    domain: "transport",
    promptNL: "Kijk naar de plaatjes. De fiets van Mila doet het niet goed. Vertel wat Mila doet op alle plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Mila gaat naar de fietsenmaker",
    modelAnswer: "Op het eerste plaatje is de ketting van de fiets kapot. Daarna brengt Mila haar fiets naar de fietsenmaker om hem te repareren. Op het laatste plaatje fietst ze weer vrolijk naar huis.",
    alternativeAnswer: "Eerst kan Mila niet fietsen omdat haar fietsketting los zit. Vervolgens laat ze de fiets maken in de winkel. Ten slotte is de fiets weer goed en rijdt zij blij weg.",
    answerPoints: [
      "Describe picture 1: The bike's chain is broken",
      "Describe picture 2: Mila takes her bike to the bike repair shop",
      "Describe picture 3: Mila rides happily home on her repaired bike"
    ],
    sentenceStarter: "Eerst is de ... Daarna brengt Mila ... Ten slotte ...",
    grammarTip: "Note 'naar de fietsenmaker gaan' and 'de fiets laten maken' (to have the bike repaired).",
    pronunciationTip: "Watch the 'k' and double 'tt' in 'ketting' (short 'e') vs 'fietsenmaker' (long 'aa').",
    keywords: ["fiets", "ketting", "kapot", "fietsenmaker", "repareren", "maken", "blij", "vrolijk", "huis", "winkel"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-trans-vv-2-1.svg", alt: "Een fiets met een kapotte, losse ketting" },
      { src: "images/a2-everyday/everyday-trans-vv-2-2.svg", alt: "Mila brengt haar fiets naar de fietsenmaker" },
      { src: "images/a2-everyday/everyday-trans-vv-2-3.svg", alt: "Mila fietst weer blij op haar gerepareerde fiets" }
    ]
  },
  {
    id: "everyday-trans-vv-3",
    type: "verhaalVertellen",
    domain: "transport",
    promptNL: "Kijk naar de plaatjes. Hassan reist met de trein, maar hij vergeet iets belangrijks. Vertel wat er gebeurt op alle plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Hassan vergeet uit te checken",
    modelAnswer: "Eerst checkt Hassan netjes in met zijn gele OV-chipkaart. Na de reis kijkt hij op zijn telefoon en vergeet hij uit te checken bij het paaltje. Thuis vraagt hij zijn geld terug op de computer.",
    alternativeAnswer: "Hassan houdt zijn kaart voor de paal op het station. Op het tweede plaatje loopt hij zonder uitchecken weg. Als laatste vult hij online een formulier in om het extra geld terug te krijgen.",
    answerPoints: [
      "Describe picture 1: Hassan checks in with his OV-chipkaart",
      "Describe picture 2: Distracted by his phone, he walks past the reader without checking out",
      "Describe picture 3: At home he uses his computer to request a refund"
    ],
    sentenceStarter: "Eerst checkt Hassan in ... Daarna vergeet hij ... Op het derde plaatje ...",
    grammarTip: "'Uitchecken' splits: 'Hij vergeet uit te checken' ('te' goes between 'uit' and 'checken').",
    pronunciationTip: "Pronounce 'paaltje' with long 'aa' and soft '-tje' at the end.",
    keywords: ["inchecken", "uitchecken", "ov-chipkaart", "kaart", "paaltje", "vergeet", "telefoon", "computer", "geld", "terug"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-trans-vv-3-1.svg", alt: "Hassan checkt in met zijn gele OV-chipkaart bij het paaltje" },
      { src: "images/a2-everyday/everyday-trans-vv-3-2.svg", alt: "Hassan kijkt op zijn telefoon en loopt zonder uitchecken langs het paaltje" },
      { src: "images/a2-everyday/everyday-trans-vv-3-3.svg", alt: "Hassan vraagt op de computer zijn geld terug" }
    ]
  },

  // ==========================================================
  //  DOMAIN 4: WORK (12 vragen)
  // ==========================================================
  {
    id: "everyday-work-va-1",
    type: "vraagAntwoord",
    domain: "work",
    promptNL: "Ik sta op werkdagen om half zeven op. Hoe laat staat u meestal op als u moet werken of naar school gaat? Vertel ook wat u voor vertrek doet.",
    promptNLShort: "Hoe laat staat u op?",
    modelAnswer: "Ik sta op werkdagen meestal om zeven uur op. Voordat ik vertrek, douche ik en maak ik een broodje klaar.",
    alternativeAnswer: "Als ik moet werken, zet ik mijn wekker om kwart over zes. Daarna drink ik koffie en pak ik mijn tas in.",
    answerPoints: [
      "Say what time you usually get up on work or school days",
      "Describe what you do before leaving home"
    ],
    sentenceStarter: "Ik sta meestal om ... op. Voordat ik vertrek, ...",
    grammarTip: "'Opstaan' separates: 'Ik sta om zeven uur op.' Put time expressions before the final 'op'.",
    pronunciationTip: "Keep 'ee' in 'zeven' and 'oo' in 'broodje' long; 'vertrek' has short 'e'.",
    keywords: ["opstaan", "sta", "uur", "wekker", "douchen", "douche", "koffie", "ontbijt", "broodje", "tas"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-work-va-2",
    type: "vraagAntwoord",
    domain: "work",
    promptNL: "Ik werk graag samen met collega's, want dat is gezellig. Werkt u liever alleen of met collega's? Vertel ook waarom.",
    promptNLShort: "Alleen of met collega's werken?",
    modelAnswer: "Ik werk liever samen met collega's. We kunnen elkaar helpen en tijdens de pauze is het heel gezellig.",
    alternativeAnswer: "Ik werk het liefst alleen als ik iets belangrijks moet afmaken. Dan is het rustig en maak ik minder fouten.",
    answerPoints: [
      "State whether you prefer working alone or with colleagues",
      "Give a clear reason why"
    ],
    sentenceStarter: "Ik werk liever ... omdat ...",
    grammarTip: "Use 'elkaar' for 'each other': 'We kunnen elkaar helpen.'",
    pronunciationTip: "Pronounce 'collega's' with stress on '-LEE-' and a soft 'g'.",
    keywords: ["alleen", "collega", "samen", "helpen", "gezellig", "rustig", "fouten", "pauze", "werken", "praten", "fijn"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-work-va-3",
    type: "vraagAntwoord",
    domain: "work",
    promptNL: "In de zomer neem ik altijd twee weken vrij. Wanneer neemt u graag vakantie van uw werk? Vertel ook hoe u dat met uw baas regelt.",
    promptNLShort: "Vakantie regelen met uw baas",
    modelAnswer: "Ik neem meestal in juli of augustus vakantie omdat het dan mooi weer is. Ik vraag altijd op tijd vrij via een e-mail aan mijn manager.",
    alternativeAnswer: "Ik ga graag in de lente op vakantie. Ik praat eerst met mijn baas op kantoor en vul daarna een formulier in.",
    answerPoints: [
      "Say when you like to take vacation from work",
      "Explain how you arrange time off with your boss/manager"
    ],
    sentenceStarter: "Ik neem graag vakantie in ... Ik regel dat door ...",
    grammarTip: "'Vrij nemen' means to take time off: 'Ik neem twee weken vrij.'",
    pronunciationTip: "In 'vakantie', '-tie' is pronounced 'tsie' (vaa-KAN-tsie).",
    keywords: ["vakantie", "vrij", "zomer", "lente", "baas", "manager", "vragen", "e-mail", "formulier", "praten"],
    minWords: 10,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-work-pb-1",
    type: "plaatjesBeschrijven",
    domain: "work",
    promptNL: "Kijk naar het plaatje. Wat is het beroep van deze man en wat doet hij? Vertel ook waarom dat bord daar staat. Gebruik het plaatje.",
    promptNLShort: "Schoonmaker op de gang",
    modelAnswer: "Deze man is schoonmaker en hij dweilt de vloer met een emmer water. Het gele bord staat er om mensen te waarschuwen dat de vloer nat en glad is.",
    alternativeAnswer: "Hij werkt als schoonmaker en maakt de gang schoon. Het bord is voor de veiligheid, zodat niemand uitglijdt.",
    answerPoints: [
      "Identify the man's job and what he is doing (cleaner mopping the floor)",
      "Explain why the yellow warning sign is there"
    ],
    sentenceStarter: "Deze man is ... en hij ... Het gele bord staat daar omdat ...",
    grammarTip: "Notice 'om ... te + infinitive' for purpose: 'om mensen te waarschuwen'.",
    pronunciationTip: "Pronounce 'dweilt' with a clean 'ei' and 'sch' in 'schoonmaker' sharply.",
    keywords: ["schoonmaker", "dweilt", "dweilen", "vloer", "emmer", "bord", "nat", "glad", "waarschuwen", "veilig"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-work-pb-1.svg", alt: "Een schoonmaker die de vloer dweilt naast een geel waarschuwingsbord" }
    ]
  },
  {
    id: "everyday-work-pb-2",
    type: "plaatjesBeschrijven",
    domain: "work",
    promptNL: "Kijk naar het plaatje. Dit is Layla op haar werk. Wat doet Layla en waar werkt zij? Vertel ook of dit werk u leuk lijkt. Gebruik het plaatje.",
    promptNLShort: "Layla werkt in de bakkerij",
    modelAnswer: "Layla werkt in een bakkerij en zet vers brood in het schap. Dit werk lijkt mij erg leuk omdat het daar altijd lekker ruikt.",
    alternativeAnswer: "Zij is bakker en legt warme broden klaar voor de klanten. Het lijkt mij wel zwaar werk omdat je vroeg moet beginnen.",
    answerPoints: [
      "Describe what Layla is doing and where she works (bakery / placing fresh bread)",
      "Say whether this job appeals to you and why"
    ],
    sentenceStarter: "Layla werkt in ... en zij ... Dit werk lijkt mij ...",
    grammarTip: "To say 'it seems nice to me', use 'het lijkt mij leuk' (not 'het ziet mij leuk').",
    pronunciationTip: "Pronounce 'brood' with long 'oo', and 'sch' in 'schap' sharply.",
    keywords: ["bakker", "bakkerij", "brood", "schap", "vers", "winkel", "leuk", "zwaar", "vroeg", "ruikt"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-work-pb-2.svg", alt: "Layla in een witte schort die vers brood in een bakkerij legt" }
    ]
  },
  {
    id: "everyday-work-pb-3",
    type: "plaatjesBeschrijven",
    domain: "work",
    promptNL: "Kijk naar het plaatje. Deze collega's zijn in een vergaderruimte. Wat doen zij? Vertel ook hoe u zich voorbereidt op een gesprek op het werk. Gebruik het plaatje.",
    promptNLShort: "Collega's in vergadering",
    modelAnswer: "De collega's praten met elkaar rond de tafel en één man wijst naar een bord met cijfers. Voor een gesprek op het werk lees ik eerst mijn papieren en schrijf ik vragen op.",
    alternativeAnswer: "Zij hebben een vergadering op kantoor. Als ik een bespreking heb, bereid ik me goed voor door aantekeningen te maken.",
    answerPoints: [
      "Describe what the colleagues are doing in the meeting room",
      "Explain how you prepare for a work meeting or conversation"
    ],
    sentenceStarter: "De collega's zijn aan het ... Voor een gesprek bereid ik mij voor door ...",
    grammarTip: "'Zich voorbereiden' is reflexive and separable: 'Ik bereid mij voor.'",
    pronunciationTip: "Stress 'ver-GAA-de-ring' on the second syllable; keep 'ij' in 'cijfers' clear.",
    keywords: ["vergadering", "bespreking", "kantoor", "collega", "praten", "tafel", "bord", "cijfers", "voorbereiden", "vragen", "lezen", "aantekeningen"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-work-pb-3.svg", alt: "Drie collega's in een vergaderruimte bij een bord met grafieken" }
    ]
  },
  {
    id: "everyday-work-ku-1",
    type: "kiezenUitleggen",
    domain: "work",
    promptNL: "Kijk naar de plaatjes. Waar werkt u liever: thuis of op kantoor? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Thuiswerken of op kantoor?",
    choicePrompt: "Kies: thuiswerken of op kantoor",
    modelAnswer: "Ik werk liever op kantoor. Daar kan ik makkelijk met collega's overleggen en ik blijf niet de hele dag alleen.",
    alternativeAnswer: "Ik werk liever thuis achter mijn eigen bureau. Dan hoef ik niet te reizen en kan ik me heel rustig concentreren.",
    answerPoints: [
      "Choose between working from home or at the office",
      "Explain why you prefer that location"
    ],
    sentenceStarter: "Ik werk liever ... Want ...",
    grammarTip: "Note: 'thuis' means 'at home' (no preposition), while 'op kantoor' uses 'op'.",
    pronunciationTip: "Watch the 'ui' in 'thuis' and long 'oo' in 'kantoor'.",
    keywords: ["thuis", "kantoor", "collega", "rustig", "reizen", "concentreren", "overleggen", "bureau", "alleen", "fijn"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-work-ku-1-1.svg", alt: "Een rustig thuisbureau met laptop en plant bij het raam" },
      { src: "images/a2-everyday/everyday-work-ku-1-2.svg", alt: "Een kantoor met collega's aan bureaus" }
    ]
  },
  {
    id: "everyday-work-ku-2",
    type: "kiezenUitleggen",
    domain: "work",
    promptNL: "Kijk naar de plaatjes. U kunt nieuwe werktijden kiezen. Werkt u liever overdag of 's avonds? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Overdag of 's avonds werken?",
    choicePrompt: "Kies: overdag werken of 's avonds werken",
    modelAnswer: "Ik werk liever overdag vanaf negen uur. Dan heb ik 's avonds vrij voor mijn familie en kan ik op tijd slapen.",
    alternativeAnswer: "Ik werk liever 's avonds. Overdag kan ik dan rustig boodschappen doen of naar een afspraak gaan.",
    answerPoints: [
      "Choose between working during the day or in the evening",
      "Explain why you prefer that schedule"
    ],
    sentenceStarter: "Ik werk liever ... omdat ...",
    grammarTip: "'s avonds' has an apostrophe before the 's' and means 'in the evening'; 'overdag' needs no apostrophe.",
    pronunciationTip: "Say ''s avonds' as 'SAA-vonts' (the final 'd' sounds like 't').",
    keywords: ["overdag", "avond", "avonds", "ochtend", "familie", "slapen", "vrij", "rustig", "negen", "werktijden"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-work-ku-2-1.svg", alt: "Een klok op negen uur met de zon buiten" },
      { src: "images/a2-everyday/everyday-work-ku-2-2.svg", alt: "Een klok op acht uur 's avonds met maan en sterren" }
    ]
  },
  {
    id: "everyday-work-ku-3",
    type: "kiezenUitleggen",
    domain: "work",
    promptNL: "Kijk naar de plaatjes. Hoeveel dagen per week wilt u het liefst werken? Vertel ook wat u op uw vrije dagen doet. Kies één van de plaatjes.",
    promptNLShort: "Drie of vijf dagen werken?",
    choicePrompt: "Kies: drie dagen of vijf dagen per week",
    modelAnswer: "Ik werk het liefst drie dagen per week. Op mijn vrije dagen doe ik het huishouden en pas ik op mijn kinderen.",
    alternativeAnswer: "Ik werk liever vijf dagen per week van maandag tot vrijdag. Op zaterdag en zondag rust ik uit en bezoek ik vrienden.",
    answerPoints: [
      "Choose between working 3 days or 5 days per week",
      "Say what you do on your free days"
    ],
    sentenceStarter: "Ik werk liever ... dagen per week. Op mijn vrije dagen ...",
    grammarTip: "Plural of 'dag' is 'dagen' (short 'a' becomes long 'aa' in the plural).",
    pronunciationTip: "Notice the vowel change: 'dag' (short 'a') vs 'dagen' (long 'aa').",
    keywords: ["drie", "vijf", "dagen", "week", "vrij", "vrije", "kinderen", "huishouden", "weekend", "rusten"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-work-ku-3-1.svg", alt: "Weekrooster met drie groene werkdagen van maandag tot woensdag" },
      { src: "images/a2-everyday/everyday-work-ku-3-2.svg", alt: "Weekrooster met vijf blauwe werkdagen van maandag tot vrijdag" }
    ]
  },
  {
    id: "everyday-work-vv-1",
    type: "verhaalVertellen",
    domain: "work",
    promptNL: "Kijk naar de plaatjes. Youssef zoekt nieuw werk. Vertel wat Youssef doet op alle plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Youssef solliciteert naar werk",
    modelAnswer: "Eerst schrijft Youssef een CV en een brief op zijn laptop. Daarna gaat hij naar een sollicitatiegesprek en geeft hij een hand. Op het laatste plaatje mag hij beginnen en werkt hij samen met een nieuwe collega.",
    alternativeAnswer: "Youssef solliciteert via de computer naar een baan. Vervolgens heeft hij een goed gesprek op kantoor. Ten slotte krijgt hij de baan en start hij op zijn nieuwe werkplek.",
    answerPoints: [
      "Describe picture 1: Youssef writes a CV / application on his laptop",
      "Describe picture 2: Youssef has a job interview and shakes hands",
      "Describe picture 3: Youssef starts working happily with a new colleague"
    ],
    sentenceStarter: "Eerst schrijft Youssef ... Daarna ... Ten slotte ...",
    grammarTip: "'Solliciteren naar' takes 'naar': 'Hij solliciteert naar een baan.'",
    pronunciationTip: "Pronounce 'sollicitatie' as 'so-lie-sie-TAA-tsie' (or use 'gesprek voor werk').",
    keywords: ["cv", "laptop", "schrijft", "sollicitatiegesprek", "gesprek", "hand", "baan", "werk", "collega", "begint"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-work-vv-1-1.svg", alt: "Youssef schrijft zijn CV op de laptop" },
      { src: "images/a2-everyday/everyday-work-vv-1-2.svg", alt: "Youssef schudt handen tijdens een sollicitatiegesprek" },
      { src: "images/a2-everyday/everyday-work-vv-1-3.svg", alt: "Youssef begint blij met een nieuwe collega" }
    ]
  },
  {
    id: "everyday-work-vv-2",
    type: "verhaalVertellen",
    domain: "work",
    promptNL: "Kijk naar de plaatjes. Noor voelt zich vanochtend niet goed. Vertel wat er gebeurt op alle plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Noor meldt zich ziek",
    modelAnswer: "Op het eerste plaatje is Noor ziek en ligt ze met koorts in bed. Daarna belt ze om acht uur naar haar werk om zich ziek te melden. Op het derde plaatje neemt een aardige collega haar werk over.",
    alternativeAnswer: "Eerst wordt Noor ziek wakker met een verstopte neus. Vervolgens belt ze vroeg haar baas op. Ten slotte werkt een collega vandaag voor haar terwijl Noor uitrust.",
    answerPoints: [
      "Describe picture 1: Noor feels sick in bed",
      "Describe picture 2: Noor calls her workplace at 08:00 to report sick",
      "Describe picture 3: A colleague covers her shift/work"
    ],
    sentenceStarter: "Eerst voelt Noor zich ... Daarna belt zij ... Op het derde plaatje ...",
    grammarTip: "'Zich ziek melden' is reflexive: 'Zij meldt zich ziek.'",
    pronunciationTip: "Keep 'ie' in 'ziek' crisp and 'oo' in 'koorts' long.",
    keywords: ["ziek", "bed", "koorts", "belt", "acht uur", "melden", "manager", "baas", "collega", "werk"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-work-vv-2-1.svg", alt: "Noor ligt ziek in bed" },
      { src: "images/a2-everyday/everyday-work-vv-2-2.svg", alt: "Noor belt om acht uur om zich ziek te melden" },
      { src: "images/a2-everyday/everyday-work-vv-2-3.svg", alt: "Een collega neemt haar werk over" }
    ]
  },
  {
    id: "everyday-work-vv-3",
    type: "verhaalVertellen",
    domain: "work",
    promptNL: "Kijk naar de plaatjes. Sam werkt als bezorger. Vertel wat Sam op een werkdag doet. Gebruik alle plaatjes.",
    promptNLShort: "Sam werkt als bezorger",
    modelAnswer: "Eerst zet Sam alle bruine dozen in zijn blauwe bestelbus. Daarna rijdt hij met de bus door de woonwijk. Als laatste belt hij aan en geeft hij het pakket aan een blije klant.",
    alternativeAnswer: "Sam laadt pakketten in de auto voor zijn werk. Vervolgens rijdt hij langs de huizen in de straat. Ten slotte bezorgt hij het pakketje bij de voordeur.",
    answerPoints: [
      "Describe picture 1: Sam loads cardboard boxes into his blue delivery van",
      "Describe picture 2: Sam drives through the residential neighborhood",
      "Describe picture 3: Sam delivers a package to a smiling customer at the door"
    ],
    sentenceStarter: "Eerst laadt Sam ... Daarna rijdt hij ... Als laatste ...",
    grammarTip: "Use 'aanbellen' as a separable verb: 'Hij belt aan bij de deur.'",
    pronunciationTip: "Stress 'be-ZOR-ger' on the second syllable; keep 'ui' in 'huizen' clear.",
    keywords: ["bezorger", "dozen", "pakket", "bus", "bestelbus", "rijdt", "wijk", "huizen", "deur", "klant"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-work-vv-3-1.svg", alt: "Sam zet dozen in een blauwe bestelbus" },
      { src: "images/a2-everyday/everyday-work-vv-3-2.svg", alt: "De bestelbus rijdt door een woonwijk" },
      { src: "images/a2-everyday/everyday-work-vv-3-3.svg", alt: "Sam geeft een pakket aan een vrouw bij de voordeur" }
    ]
  },

  // ==========================================================
  //  DOMAIN 5: SCHOOL (12 vragen)
  // ==========================================================
  {
    id: "everyday-school-va-1",
    type: "vraagAntwoord",
    domain: "school",
    promptNL: "Ik oefen Nederlands door elke dag naar de radio te luisteren. Hoe oefent u Nederlands buiten de les? Vertel ook wat u het moeilijkst vindt.",
    promptNLShort: "Nederlands oefenen buiten de les",
    modelAnswer: "Ik kijk thuis naar Nederlandse televisie en ik praat met mijn buren. Ik vind spreken en de uitspraak soms nog moeilijk.",
    alternativeAnswer: "Ik oefen buiten de les met een taalapp en ik lees makkelijke nieuwsberichten. Het moeilijkst vind ik snelle gesprekken begrijpen.",
    answerPoints: [
      "Explain how you practice Dutch outside class",
      "Say what you find the hardest part of learning Dutch"
    ],
    sentenceStarter: "Buiten de les oefen ik door ... Het moeilijkst vind ik ...",
    grammarTip: "Use 'door ... te + infinitive' for method: 'Ik oefen door naar het nieuws te kijken.'",
    pronunciationTip: "Watch 'ui' in 'buiten' and 'uitspraak', and keep 'oe' in 'moeilijk' smooth.",
    keywords: ["oefen", "oefenen", "nederlands", "televisie", "nieuws", "app", "praten", "lezen", "spreken", "luisteren", "moeilijk", "uitspraak"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-school-va-2",
    type: "vraagAntwoord",
    domain: "school",
    promptNL: "Op de basisschool praten ouders twee keer per jaar met de juf of meester. Wat vindt u belangrijk op een school? Vertel ook hoe u contact houdt met een docent.",
    promptNLShort: "Contact met school en docent",
    modelAnswer: "Ik vind het belangrijk dat een school veilig is en dat de docent goed helpt. Ik houd contact met de docent via e-mail of tijdens een gesprek op school.",
    alternativeAnswer: "Op een school vind ik aardige leraren en duidelijke lessen belangrijk. Als ik een vraag heb, stuur ik een berichtje via de schoolapp.",
    answerPoints: [
      "Say what you think is important at a school",
      "Explain how you stay in contact with a teacher"
    ],
    sentenceStarter: "Ik vind het belangrijk dat ... Ik houd contact via ...",
    grammarTip: "After 'dat', the conjugated verb moves to the end: 'dat een school veilig is'.",
    pronunciationTip: "Pronounce 'docent' with 's' sound for 'c' (doo-SENT) and 'belangrijk' with stress on '-LANG-'.",
    keywords: ["school", "belangrijk", "veilig", "docent", "leraar", "helpt", "contact", "e-mail", "gesprek", "bericht"],
    minWords: 10,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-school-va-3",
    type: "vraagAntwoord",
    domain: "school",
    promptNL: "Voor een toets maak ik altijd aantekeningen in een schrift. Hoe leert u voor een examen? Vertel ook waar u zich het beste kunt concentreren.",
    promptNLShort: "Leren voor een examen",
    modelAnswer: "Ik leer voor een examen door woorden te herhalen en oefentoetsen te maken. Ik kan me het beste concentreren aan mijn bureau op mijn slaapkamer.",
    alternativeAnswer: "Ik maak korte samenvattingen en oefen elke avond een half uur. In de bibliotheek kan ik me het beste concentreren omdat het daar stil is.",
    answerPoints: [
      "Describe how you study for an exam",
      "Say where you can concentrate best"
    ],
    sentenceStarter: "Voor een examen leer ik ... Ik kan me het beste concentreren ...",
    grammarTip: "'Zich concentreren' is reflexive: 'Ik kan me goed concentreren.'",
    pronunciationTip: "In 'concentreren', the first 'c' sounds like 'k', the second like 's': kon-sen-TREE-run.",
    keywords: ["examen", "toets", "leren", "herhalen", "oefenen", "concentreren", "bibliotheek", "slaapkamer", "stil", "rustig"],
    minWords: 10,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-school-pb-1",
    type: "plaatjesBeschrijven",
    domain: "school",
    promptNL: "Kijk naar het plaatje. Waar zijn deze mensen en wat doet de docent? Vertel ook hoe u het liefst nieuwe woorden leert. Gebruik het plaatje.",
    promptNLShort: "Nederlandse les in de klas",
    modelAnswer: "Deze mensen zijn in een klaslokaal en de docent legt nieuwe woorden op het bord uit. Ik leer nieuwe woorden het liefst met flitskaartjes en voorbeeldzinnen.",
    alternativeAnswer: "Ze volgen een les op school en de leraar wijst naar het witte bord. Zelf leer ik nieuwe woorden door ze hardop te zeggen en op te schrijven.",
    answerPoints: [
      "State where the people are and what the teacher is doing",
      "Say how you prefer to learn new words"
    ],
    sentenceStarter: "Deze mensen zijn in ... De docent ... Ik leer nieuwe woorden het liefst ...",
    grammarTip: "'Uitleggen' splits in present tense: 'De docent legt de woorden uit.'",
    pronunciationTip: "Listen to 'woorden' and 'klaslokaal'. Stress the last syllable of 'lokaal'.",
    keywords: ["klaslokaal", "school", "docent", "leraar", "bord", "woorden", "uitlegt", "leren", "kaartjes", "schrijven"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-school-pb-1.svg", alt: "Een docent die Nederlandse woorden op een bord uitlegt aan cursisten" }
    ]
  },
  {
    id: "everyday-school-pb-2",
    type: "plaatjesBeschrijven",
    domain: "school",
    promptNL: "Kijk naar het plaatje. Aya is in de bibliotheek. Wat doet zij daar? Vertel ook hoe vaak u boeken leest of leent. Gebruik het plaatje.",
    promptNLShort: "Aya in de bibliotheek",
    modelAnswer: "Aya leent boeken in de bibliotheek en scant een boek bij het apparaat. Ik lees elke avond voor het slapen en ik leen één keer per maand boeken.",
    alternativeAnswer: "Zij staat bij de automaat om een blauw boek uit te lenen. Ik ga niet zo vaak naar de bibliotheek, maar ik lees wel vaak artikelen op internet.",
    answerPoints: [
      "Describe what Aya is doing in the library",
      "Say how often you read or borrow books"
    ],
    sentenceStarter: "Aya is in de bibliotheek en zij ... Ik lees / leen ...",
    grammarTip: "Note the pair: 'lenen' can mean both 'to borrow' and 'to lend', so 'bij de bibliotheek lenen' makes it clear.",
    pronunciationTip: "Say 'bibliotheek' as 'bie-blie-oo-TEEK' (stress at the end).",
    keywords: ["bibliotheek", "boeken", "boek", "lenen", "leent", "scant", "automaat", "lezen", "lees", "maand"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-school-pb-2.svg", alt: "Aya die een boek scant bij de automaat in de bibliotheek" }
    ]
  },
  {
    id: "everyday-school-pb-3",
    type: "plaatjesBeschrijven",
    domain: "school",
    promptNL: "Kijk naar het plaatje. Wat doet deze jongen in de keuken? Vertel ook wat hij meeneemt naar school. Gebruik het plaatje.",
    promptNLShort: "Schooltas inpakken",
    modelAnswer: "Deze jongen pakt zijn gele schooltas in de keuken in. Hij neemt een rode broodtrommel, een groene appel en een flesje water mee naar school.",
    alternativeAnswer: "Hij staat bij de keukentafel en stopt zijn lunch in zijn rugzak. Hij neemt eten en drinken mee voor de pauze op school.",
    answerPoints: [
      "Describe what the boy is doing in the kitchen",
      "Name the items he is taking to school (lunchbox, apple, water bottle)"
    ],
    sentenceStarter: "De jongen pakt ... Hij neemt ... mee naar school.",
    grammarTip: "'Inpakken' and 'meenemen' are separable: 'Hij pakt zijn tas in' / 'Hij neemt een appel mee.'",
    pronunciationTip: "Pronounce 'flesje' with '-sje' sounding like 'shyuh', and 'broodtrommel' cleanly in two parts.",
    keywords: ["jongen", "schooltas", "rugzak", "keuken", "lunch", "pauze", "inpakken", "broodtrommel", "appel", "water", "fles", "meenemen"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-school-pb-3.svg", alt: "Een jongen die een broodtrommel, appel en waterfles in zijn gele rugzak stopt" }
    ]
  },
  {
    id: "everyday-school-ku-1",
    type: "kiezenUitleggen",
    domain: "school",
    promptNL: "Kijk naar de plaatjes. U wilt een taalcursus volgen. Kiest u liever een les in een klaslokaal of een online les thuis? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Klaslokaal of online les?",
    choicePrompt: "Kies: les in een klaslokaal of online les",
    modelAnswer: "Ik kies liever een les in een klaslokaal. In de klas kan ik meteen met andere cursisten oefenen en nieuwe mensen ontmoeten.",
    alternativeAnswer: "Ik volg liever een online les thuis. Dat scheelt veel reistijd en ik kan in een rustige kamer zitten.",
    answerPoints: [
      "Choose between a classroom course or an online lesson at home",
      "Explain why you prefer that format"
    ],
    sentenceStarter: "Ik kies liever ... omdat ...",
    grammarTip: "Notice 'een cursus volgen' (to take a course) uses the verb 'volgen'.",
    pronunciationTip: "Listen to 'cursisten' and 'cursus'. Stress 'SIS' in 'cursisten' and the first syllable in 'cursus'.",
    keywords: ["klaslokaal", "klas", "online", "thuis", "cursus", "oefenen", "mensen", "reistijd", "rustig", "samen"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-school-ku-1-1.svg", alt: "Een docent en cursisten in een klaslokaal" },
      { src: "images/a2-everyday/everyday-school-ku-1-2.svg", alt: "Iemand die thuis achter de laptop een online les volgt" }
    ]
  },
  {
    id: "everyday-school-ku-2",
    type: "kiezenUitleggen",
    domain: "school",
    promptNL: "Kijk naar de plaatjes. U moet een presentatie voorbereiden. Werkt u liever alleen of samen met een medecursist? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Alleen of samen studeren?",
    choicePrompt: "Kies: alleen werken of samen werken",
    modelAnswer: "Ik werk liever samen met een medecursist. We kunnen ideeën delen en elkaar helpen met moeilijke woorden.",
    alternativeAnswer: "Ik bereid een presentatie liever alleen voor. Dan kan ik mijn eigen tempo kiezen en zelf beslissen wat ik vertel.",
    answerPoints: [
      "Choose between preparing alone or with a fellow student",
      "Explain your reason"
    ],
    sentenceStarter: "Ik werk liever ... Want ...",
    grammarTip: "'Met elkaar' / 'elkaar helpen' does not need 'zich': 'We helpen elkaar.'",
    pronunciationTip: "Pronounce 'presentatie' as 'pree-zen-TAA-tsie' and 'alleen' with stress on '-LEEN'.",
    keywords: ["alleen", "samen", "medecursist", "klasgenoot", "helpen", "ideeën", "tempo", "eigen", "presentatie", "makkelijk"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-school-ku-2-1.svg", alt: "Een student die alleen bij een bureaulamp studeert" },
      { src: "images/a2-everyday/everyday-school-ku-2-2.svg", alt: "Twee studenten die samen aan een tafel studeren" }
    ]
  },
  {
    id: "everyday-school-ku-3",
    type: "kiezenUitleggen",
    domain: "school",
    promptNL: "Kijk naar de plaatjes. Hoe leert u liever Nederlands: uit een boek of met een app op de tablet? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Uit een boek of met een app?",
    choicePrompt: "Kies: boek of app op tablet",
    modelAnswer: "Ik leer liever uit een papieren boek. Ik kan aantekeningen schrijven en dat is fijner voor mijn ogen.",
    alternativeAnswer: "Ik leer liever met een app op de tablet. In de app kan ik de uitspraak horen en overal oefenen.",
    answerPoints: [
      "Choose between a paper textbook or a tablet app",
      "Explain why you prefer that study method"
    ],
    sentenceStarter: "Ik leer liever ... omdat ...",
    grammarTip: "Use 'uit een boek leren' (from a book) and 'met een app oefenen' (with an app).",
    pronunciationTip: "Compare the vowels in 'boek' and 'ogen' using the model audio. Repeat the words without substituting English vowel sounds.",
    keywords: ["boek", "papier", "app", "tablet", "schrijven", "ogen", "horen", "uitspraak", "oefenen", "overal"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-school-ku-3-1.svg", alt: "Een open papieren leerboek met gemarkeerde tekst" },
      { src: "images/a2-everyday/everyday-school-ku-3-2.svg", alt: "Een tablet met een kleurrijke taalapp" }
    ]
  },
  {
    id: "everyday-school-vv-1",
    type: "verhaalVertellen",
    domain: "school",
    promptNL: "Kijk naar de plaatjes. Tariq begint vandaag met zijn cursus Nederlands. Vertel wat er gebeurt op alle plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Eerste dag op de taalschool",
    modelAnswer: "Eerst komt Tariq aan bij de taalschool. Daarna maakt hij in de klas kennis met zijn nieuwe klasgenoten. 's Avonds oefent hij thuis aan tafel nog wat extra woorden.",
    alternativeAnswer: "Op het eerste plaatje staat Tariq voor de schooldeur. Vervolgens praat hij gezellig met andere studenten. Als laatste leert hij thuis zijn huiswerk met een kop thee.",
    answerPoints: [
      "Describe picture 1: Tariq arrives at the language school",
      "Describe picture 2: Tariq meets and talks with classmates",
      "Describe picture 3: In the evening Tariq practices at home"
    ],
    sentenceStarter: "Eerst komt Tariq ... Daarna ... 's Avonds ...",
    grammarTip: "'Kennismaken met' separates in the present: 'Hij maakt kennis met de klas.'",
    pronunciationTip: "Keep 'aa' in 'aankomt' and 'maakt' long; 'school' starts with crisp 'sch'.",
    keywords: ["school", "taalschool", "begint", "klasgenoten", "kennismaken", "praten", "avond", "thuis", "oefenen", "huiswerk"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-school-vv-1-1.svg", alt: "Tariq komt aan bij het schoolgebouw" },
      { src: "images/a2-everyday/everyday-school-vv-1-2.svg", alt: "Tariq maakt kennis met nieuwe klasgenoten" },
      { src: "images/a2-everyday/everyday-school-vv-1-3.svg", alt: "Tariq oefent 's avonds thuis aan zijn bureau" }
    ]
  },
  {
    id: "everyday-school-vv-2",
    type: "verhaalVertellen",
    domain: "school",
    promptNL: "Kijk naar de plaatjes. Elena gaat naar het taalcafé. Vertel wat Elena doet op alle plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Elena gaat naar het taalcafé",
    modelAnswer: "Eerst gaat Elena naar het taalcafé in de wijk. Daarna praat ze aan tafel met een vrijwilliger om Nederlands te oefenen. De volgende dag durft ze makkelijk te praten in de winkel.",
    alternativeAnswer: "Elena loopt het taalcafé binnen. Op het tweede plaatje drinkt zij thee en oefent zij een gesprek met een helper. Ten slotte spreekt ze vol vertrouwen met de winkelier.",
    answerPoints: [
      "Describe picture 1: Elena goes to the local language café",
      "Describe picture 2: Elena practices conversation at a table with a volunteer",
      "Describe picture 3: Elena speaks easily and happily with a shopkeeper"
    ],
    sentenceStarter: "Eerst gaat Elena ... Daarna praat zij ... Op het laatste plaatje ...",
    grammarTip: "Use 'om ... te + infinitive' to explain purpose: 'om Nederlands te oefenen'.",
    pronunciationTip: "Pronounce 'taalcafé' with long 'aa' in 'taal' and stress on '-FÉ'.",
    keywords: ["taalcafé", "vrijwilliger", "tafel", "praten", "oefenen", "nederlands", "winkel", "winkelier", "makkelijk", "blij"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-school-vv-2-1.svg", alt: "Elena arriveert bij het taalcafé in de buurt" },
      { src: "images/a2-everyday/everyday-school-vv-2-2.svg", alt: "Elena oefent een gesprek met een vrijwilliger aan tafel" },
      { src: "images/a2-everyday/everyday-school-vv-2-3.svg", alt: "Elena praat vrolijk Nederlands in een winkel" }
    ]
  },
  {
    id: "everyday-school-vv-3",
    type: "verhaalVertellen",
    domain: "school",
    promptNL: "Kijk naar de plaatjes. Noah moet een opdracht doen voor school. Vertel wat Noah doet op de drie plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Noah maakt een presentatie",
    modelAnswer: "Eerst zoekt Noah informatie op de computer voor zijn opdracht. Daarna geeft hij een presentatie voor de klas met een mooie poster. Als laatste krijgt hij een groot compliment omdat het heel goed ging.",
    alternativeAnswer: "Noah bereidt zijn schoolopdracht voor achter de computer. Vervolgens staat hij voor de klas en legt hij zijn onderwerp uit. Ten slotte is hij geslaagd en erg blij.",
    answerPoints: [
      "Describe picture 1: Noah researches on the computer",
      "Describe picture 2: Noah gives a presentation in front of the class",
      "Describe picture 3: Noah succeeds / receives praise for good work"
    ],
    sentenceStarter: "Eerst zoekt Noah ... Daarna geeft hij ... Als laatste ...",
    grammarTip: "Past tense of 'gaan' is irregular: 'het ging heel goed'.",
    pronunciationTip: "Pronounce 'opdracht' with short 'o' and 'a', ending with a clear 'cht'.",
    keywords: ["computer", "informatie", "opdracht", "presentatie", "klas", "poster", "goed", "compliment", "blij", "school"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-school-vv-3-1.svg", alt: "Noah zoekt informatie op de computer" },
      { src: "images/a2-everyday/everyday-school-vv-3-2.svg", alt: "Noah presenteert met een poster voor de klas" },
      { src: "images/a2-everyday/everyday-school-vv-3-3.svg", alt: "Een gouden kaart met een groen vinkje voor goed werk" }
    ]
  },

  // ==========================================================
  //  DOMAIN 6: LEISURE (12 vragen)
  // ==========================================================
  {
    id: "everyday-leisure-va-1",
    type: "vraagAntwoord",
    domain: "leisure",
    promptNL: "Op zondag lees ik graag de krant met een kop thee. Wat doet u het liefst in het weekend om te ontspannen? Vertel ook met wie u dat doet.",
    promptNLShort: "Ontspannen in het weekend",
    modelAnswer: "In het weekend wandel ik het liefst in het park of kijk ik een film. Dat doe ik meestal samen met mijn partner of met vrienden.",
    alternativeAnswer: "Ik slaap op zondag graag uit en ik kook iets lekkers. Dat doe ik graag samen met mijn familie thuis.",
    answerPoints: [
      "Say what you like doing most on the weekend to relax",
      "Mention who you do this activity with"
    ],
    sentenceStarter: "In het weekend ... ik het liefst ... Dat doe ik samen met ...",
    grammarTip: "Use 'het liefst' for superlative preference: 'Ik wandel het liefst in het park.'",
    pronunciationTip: "Listen to the vowels and stress in 'weekend' and 'thee'. Repeat each word, then the whole answer.",
    keywords: ["weekend", "zondag", "zaterdag", "ontspannen", "wandelen", "film", "koken", "thuis", "familie", "vrienden", "partner"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-leisure-va-2",
    type: "vraagAntwoord",
    domain: "leisure",
    promptNL: "Ik ga twee keer per week zwemmen in het zwembad. Welke sport vindt u leuk? Vertel ook hoe vaak u sport of beweegt.",
    promptNLShort: "Welke sport vindt u leuk?",
    modelAnswer: "Ik vind voetbal en fietsen heel leuk. Ik fiets elke dag naar mijn werk en in het weekend ga ik hardlopen.",
    alternativeAnswer: "Ik vind yoga en wandelen erg fijn. Ik sport twee keer per week in de sportschool bij mij in de buurt.",
    answerPoints: [
      "Name a sport or physical activity you enjoy",
      "Say how often you exercise or move"
    ],
    sentenceStarter: "Ik vind ... leuk. Ik sport / beweeg ...",
    grammarTip: "'Ik sport' and 'ik ga zwemmen' are both natural; 'twee keer per week' needs no plural on 'keer'.",
    pronunciationTip: "Practise 'zwemmen' and 'hardlopen' slowly using the model audio. Keep the consonants clear without inserting extra vowels.",
    keywords: ["sport", "sporten", "voetbal", "fietsen", "zwemmen", "wandelen", "hardlopen", "yoga", "week", "elke dag"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-leisure-va-3",
    type: "vraagAntwoord",
    domain: "leisure",
    promptNL: "Als vrienden bij mij op bezoek komen, zet ik altijd koffie en koekjes op tafel. Hoe vaak krijgt u bezoek thuis? Vertel ook wat u dan samen doet.",
    promptNLShort: "Bezoek thuis ontvangen",
    modelAnswer: "Ik krijg ongeveer twee keer per maand bezoek van vrienden. Dan drinken we thee, eten we iets lekkers en praten we gezellig.",
    alternativeAnswer: "Mijn familie komt bijna elke zondag bij mij thuis. We koken samen het avondeten en spelen daarna spelletjes.",
    answerPoints: [
      "Say how often you have visitors at home",
      "Describe what you do together when people visit"
    ],
    sentenceStarter: "Ik krijg ... bezoek. Dan ... we samen ...",
    grammarTip: "Note the expression 'op bezoek komen' (to come visit) vs 'bezoek krijgen' (to receive visitors).",
    pronunciationTip: "Pronounce 'bezoek' with a short 'oe' and 'gezellig' with stress on '-ZEL-'.",
    keywords: ["bezoek", "vrienden", "familie", "maand", "week", "zondag", "koken", "spelletjes", "koffie", "thee", "eten", "praten", "gezellig"],
    minWords: 8,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-leisure-pb-1",
    type: "plaatjesBeschrijven",
    domain: "leisure",
    promptNL: "Kijk naar het plaatje. Wat doen deze mensen in het park? Vertel ook wat u zelf graag doet als het mooi weer is. Gebruik het plaatje.",
    promptNLShort: "Picknicken in het park",
    modelAnswer: "Deze vrienden zitten op een rood kleed onder een boom te picknicken in het park. Als het mooi weer is, ga ik zelf graag wandelen of op een terrasje zitten.",
    alternativeAnswer: "Twee mensen eten samen fruit en broodjes in het gras. Bij zonnig weer fiets ik graag naar het strand of naar het bos.",
    answerPoints: [
      "Describe what the people are doing in the park (picnicking on a blanket)",
      "Say what you personally like doing in nice weather"
    ],
    sentenceStarter: "In het park zijn deze mensen aan het ... Als het mooi weer is, ...",
    grammarTip: "Use 'zitten te + infinitive' for ongoing seated actions: 'Ze zitten te picknicken.'",
    pronunciationTip: "Keep 'oo' in 'boom' and 'mooi' long; 'gras' has a crisp short 'a'.",
    keywords: ["park", "picknicken", "kleed", "boom", "eten", "zon", "mooi weer", "strand", "bos", "wandelen", "fietsen", "buiten"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-leisure-pb-1.svg", alt: "Vrienden die op een rood kleed picknicken onder een boom in het park" }
    ]
  },
  {
    id: "everyday-leisure-pb-2",
    type: "plaatjesBeschrijven",
    domain: "leisure",
    promptNL: "Kijk naar het plaatje. Wat doet dit gezin in de woonkamer? Vertel ook wat u graag op televisie kijkt. Gebruik het plaatje.",
    promptNLShort: "Voetbal kijken in de woonkamer",
    modelAnswer: "Het gezin zit samen op de bank en kijkt naar een voetbalwedstrijd op televisie. Ik kijk zelf graag naar het nieuws en natuurprogramma's.",
    alternativeAnswer: "Ze kijken thuis naar sport op tv in de woonkamer. Op televisie kijk ik het liefst naar kookprogramma's of een goede film.",
    answerPoints: [
      "Describe what the family is doing in the living room (sitting on sofa watching football)",
      "Say what you like to watch on television"
    ],
    sentenceStarter: "Het gezin zit op ... Ik kijk zelf graag naar ...",
    grammarTip: "Use 'kijken naar' (to watch): 'Ik kijk naar een film.'",
    pronunciationTip: "Pronounce 'gezin' with a light 'ge-' and short 'i'; 'televisie' ends in 'vie-zie'.",
    keywords: ["gezin", "bank", "woonkamer", "televisie", "tv", "voetbal", "kijken", "nieuws", "film", "samen"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-leisure-pb-2.svg", alt: "Een gezin op de bank dat voetbal kijkt op televisie" }
    ]
  },
  {
    id: "everyday-leisure-pb-3",
    type: "plaatjesBeschrijven",
    domain: "leisure",
    promptNL: "Kijk naar het plaatje. Dit is Tessa in haar vrije tijd. Wat doet zij en hoe voelt zij zich denkt u? Vertel ook of u van muziek houdt. Gebruik het plaatje.",
    promptNLShort: "Tessa speelt gitaar",
    modelAnswer: "Tessa zit in een stoel en speelt gitaar; ze lacht en voelt zich heel blij. Ik houd ook veel van muziek en luister elke dag naar liedjes.",
    alternativeAnswer: "Zij maakt thuis muziek op haar gitaar en geniet ervan. Ja, ik houd van vrolijke muziek tijdens het koken of schoonmaken.",
    answerPoints: [
      "Describe what Tessa is doing (playing guitar in an armchair) and how she feels (happy/relaxed)",
      "Say whether you like music"
    ],
    sentenceStarter: "Tessa speelt ... Zij voelt zich ... Ik houd ...",
    grammarTip: "'Van muziek houden' means 'to love/like music': 'Ik houd van muziek.'",
    pronunciationTip: "Pronounce 'gitaar' with a soft 'g' and stress on '-TAAR' (gie-TAAR).",
    keywords: ["gitaar", "muziek", "speelt", "stoel", "blij", "vrolijk", "lacht", "houden", "houd", "luister"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-leisure-pb-3.svg", alt: "Tessa die vrolijk gitaar speelt in een stoel met muzieknoten" }
    ]
  },
  {
    id: "everyday-leisure-ku-1",
    type: "kiezenUitleggen",
    domain: "leisure",
    promptNL: "Kijk naar de plaatjes. U heeft een vrije middag. Gaat u liever naar een museum of naar de dierentuin? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Museum of dierentuin?",
    choicePrompt: "Kies: museum of dierentuin",
    modelAnswer: "Ik ga liever naar een museum. Ik vind kunst en schilderijen bekijken heel interessant, vooral als het regent.",
    alternativeAnswer: "Ik ga liever naar de dierentuin. Ik vind het leuk om buiten te lopen en naar grote dieren zoals giraffen te kijken.",
    answerPoints: [
      "Choose between going to a museum or going to the zoo",
      "Explain why you prefer that activity"
    ],
    sentenceStarter: "Ik ga liever naar ... Want ...",
    grammarTip: "Note articles: 'het museum' (so 'een museum') vs 'de dierentuin'.",
    pronunciationTip: "Say 'museum' as 'muu-ZEE-um' and 'dierentuin' with 'ie' + 'ui'.",
    keywords: ["museum", "dierentuin", "kunst", "schilderijen", "dieren", "buiten", "lopen", "leuk", "interessant", "regen"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-leisure-ku-1-1.svg", alt: "Schilderijen aan de muur in een museum" },
      { src: "images/a2-everyday/everyday-leisure-ku-1-2.svg", alt: "Een giraf buiten in een groene dierentuin" }
    ]
  },
  {
    id: "everyday-leisure-ku-2",
    type: "kiezenUitleggen",
    domain: "leisure",
    promptNL: "Kijk naar de plaatjes. U wilt meer bewegen. Gaat u liever zwemmen of naar de sportschool? Vertel ook hoe vaak u wilt gaan. Kies één van de plaatjes.",
    promptNLShort: "Zwemmen of sportschool?",
    choicePrompt: "Kies: zwemmen of sportschool",
    modelAnswer: "Ik ga liever zwemmen in het zwembad. Zwemmen is goed voor mijn hele lichaam en ik wil twee keer per week gaan.",
    alternativeAnswer: "Ik ga liever naar de sportschool. Daar kan ik op de loopband rennen en krachttraining doen. Ik wil drie keer per week gaan.",
    answerPoints: [
      "Choose between swimming or going to the gym",
      "Say how often you want to go"
    ],
    sentenceStarter: "Ik ga liever ... Ik wil ... per week gaan.",
    grammarTip: "Combine 'gaan' + infinitive without 'te': 'Ik ga zwemmen.'",
    pronunciationTip: "Watch the 'oo' in 'sportschool' and sharp 'sch' in 'school'.",
    keywords: ["zwemmen", "zwembad", "sportschool", "bewegen", "gezond", "lichaam", "loopband", "keer", "week", "twee"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-leisure-ku-2-1.svg", alt: "Iemand die zwemt in een binnenzwembad" },
      { src: "images/a2-everyday/everyday-leisure-ku-2-2.svg", alt: "Een loopband en gewichten in de sportschool" }
    ]
  },
  {
    id: "everyday-leisure-ku-3",
    type: "kiezenUitleggen",
    domain: "leisure",
    promptNL: "Kijk naar de plaatjes. Het is mooi weer op zondag. Gaat u liever naar het strand of naar het bos? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Strand of bos op zondag?",
    choicePrompt: "Kies: het strand of het bos",
    modelAnswer: "Ik ga liever naar het strand. Ik houd van de zee, de zon en het zand onder mijn voeten.",
    alternativeAnswer: "Ik ga liever naar het bos. Onder de bomen is het heerlijk koel en heel rustig om te wandelen.",
    answerPoints: [
      "Choose between going to the beach or going to the forest",
      "Explain why you prefer that place"
    ],
    sentenceStarter: "Ik ga liever naar ... omdat ...",
    grammarTip: "Both 'strand' and 'bos' are 'het'-words: 'het strand', 'het bos'.",
    pronunciationTip: "Pronounce 'strand' cleanly without dropping the 'r' (final 'd' sounds like 't').",
    keywords: ["strand", "bos", "zee", "zon", "zand", "bomen", "wandelen", "rustig", "koel", "mooi"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-leisure-ku-3-1.svg", alt: "Zandstrand aan zee met een handdoek en de zon" },
      { src: "images/a2-everyday/everyday-leisure-ku-3-2.svg", alt: "Een wandelpad door een groen bos met hoge bomen" }
    ]
  },
  {
    id: "everyday-leisure-vv-1",
    type: "verhaalVertellen",
    domain: "leisure",
    promptNL: "Kijk naar de plaatjes. Een gezin maakt een uitstapje op zaterdag. Vertel wat zij doen op alle plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Fietstocht en een ijsje eten",
    modelAnswer: "Op het eerste plaatje fietsen de ouders en het kind samen in het groen. Daarna stoppen ze bij een roze kraam om ijs te kopen. Op het derde plaatje zitten ze blij op een bankje en eten ze hun ijsje op.",
    alternativeAnswer: "Eerst maakt het gezin een fietstocht in de zon. Vervolgens halen ze een lekker ijsje bij de ijskraam. Ten slotte rusten ze uit op een bankje terwijl ze het ijsje opeten.",
    answerPoints: [
      "Describe picture 1: The family cycles together outdoors",
      "Describe picture 2: They stop at an ice-cream kiosk",
      "Describe picture 3: They sit together on a bench eating ice-cream cones"
    ],
    sentenceStarter: "Eerst fietsen zij ... Daarna stoppen ze ... Op het laatste plaatje ...",
    grammarTip: "'Opeten' separates: 'Ze eten hun ijsje op.'",
    pronunciationTip: "Notice 'ijsje' is pronounced 'EIS-juh' and 'uitstapje' starts with 'ui'.",
    keywords: ["fietsen", "gezin", "samen", "zon", "stoppen", "ijskraam", "ijs", "ijsje", "bankje", "eten"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-leisure-vv-1-1.svg", alt: "Een gezin dat samen fietst in het groen" },
      { src: "images/a2-everyday/everyday-leisure-vv-1-2.svg", alt: "Stoppen bij een roze ijskraam" },
      { src: "images/a2-everyday/everyday-leisure-vv-1-3.svg", alt: "Samen een ijsje eten op een houten bankje" }
    ]
  },
  {
    id: "everyday-leisure-vv-2",
    type: "verhaalVertellen",
    domain: "leisure",
    promptNL: "Kijk naar de plaatjes. Bram en Lina vieren zaterdagavond met vrienden. Vertel wat zij doen op alle plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Samen koken en eten met vrienden",
    modelAnswer: "Eerst koken Bram en Lina samen een lekkere maaltijd in de keuken. Daarna komen hun vrienden aan de deur met mooie bloemen. Als laatste eten ze met zijn allen gezellig aan tafel bij kaarslicht.",
    alternativeAnswer: "Bram en Lina maken samen eten klaar. Vervolgens verwelkomen ze hun bezoek bij de voordeur. Ten slotte zitten ze samen aan tafel te eten en te praten.",
    answerPoints: [
      "Describe picture 1: Bram and Lina cook together in the kitchen",
      "Describe picture 2: Friends arrive at the door bringing flowers",
      "Describe picture 3: Everyone enjoys dinner together at the table"
    ],
    sentenceStarter: "Eerst koken Bram en Lina ... Daarna komen ... Als laatste ...",
    grammarTip: "Use 'met zijn allen' or 'samen' for 'all together'.",
    pronunciationTip: "Compare 'eu' in 'keuken' with 'ui' in 'huis'. Listen and repeat these words before practising the sentence.",
    keywords: ["koken", "keuken", "vrienden", "deur", "bloemen", "eten", "tafel", "gezellig", "samen", "avond"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-leisure-vv-2-1.svg", alt: "Bram en Lina koken samen in de keuken" },
      { src: "images/a2-everyday/everyday-leisure-vv-2-2.svg", alt: "Vrienden komen aan de deur met bloemen" },
      { src: "images/a2-everyday/everyday-leisure-vv-2-3.svg", alt: "Samen gezellig eten aan een gedekte tafel" }
    ]
  },
  {
    id: "everyday-leisure-vv-3",
    type: "verhaalVertellen",
    domain: "leisure",
    promptNL: "Kijk naar de plaatjes. Mei gaat zondag naar een museum. Vertel wat Mei doet van begin tot eind. Gebruik alle plaatjes.",
    promptNLShort: "Mei gaat naar het museum",
    modelAnswer: "Eerst kijkt Mei op haar telefoon hoe laat het museum open is. Daarna koopt ze een kaartje bij de kassa. Op het derde plaatje bekijkt ze rustig een mooi schilderij in de zaal.",
    alternativeAnswer: "Mei controleert eerst de openingstijden van het museum. Vervolgens betaalt ze voor haar toegangskaartje aan de balie. Ten slotte geniet ze van de kunst in het museum.",
    answerPoints: [
      "Describe picture 1: Mei checks museum opening hours on her phone",
      "Describe picture 2: Mei buys a ticket at the counter",
      "Describe picture 3: Mei admires a painting inside the gallery"
    ],
    sentenceStarter: "Eerst kijkt Mei ... Daarna koopt ze ... Ten slotte ...",
    grammarTip: "'Bekijken' has no 'ge-' in past participle ('bekeken') because 'be-' is unstressed.",
    pronunciationTip: "Pronounce 'openingstijden' clearly: OO-puh-nings-tij-dun.",
    keywords: ["telefoon", "openingstijden", "museum", "open", "kaartje", "kassa", "kopen", "schilderij", "kunst", "kijken"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-leisure-vv-3-1.svg", alt: "Mei bekijkt de openingstijden van het museum op haar telefoon" },
      { src: "images/a2-everyday/everyday-leisure-vv-3-2.svg", alt: "Mei koopt een kaartje bij de museumkassa" },
      { src: "images/a2-everyday/everyday-leisure-vv-3-3.svg", alt: "Mei bekijkt blij een schilderij in het museum" }
    ]
  },

  // ==========================================================
  //  DOMAIN 7: MUNICIPALITY / SERVICES (12 vragen)
  // ==========================================================
  {
    id: "everyday-services-va-1",
    type: "vraagAntwoord",
    domain: "municipality/services",
    promptNL: "Als ik mijn paspoort moet verlengen, maak ik eerst een afspraak via internet. Hoe maakt u meestal een afspraak bij de gemeente of een kantoor? Vertel ook waarom dat handig is.",
    promptNLShort: "Een afspraak maken bij de gemeente",
    modelAnswer: "Ik maak ook meestal online een afspraak via de website van de gemeente. Dat is handig omdat ik dan zelf een datum kan kiezen en niet lang hoef te wachten.",
    alternativeAnswer: "Ik bel meestal naar de gemeente om een afspraak te maken. Dat vind ik fijn, want dan kan ik meteen vragen welke papieren ik moet meenemen.",
    answerPoints: [
      "Explain how you usually book an appointment at the municipality or an office",
      "Explain why that method is convenient"
    ],
    sentenceStarter: "Ik maak meestal een afspraak via ... Dat is handig omdat ...",
    grammarTip: "Note: 'een afspraak maken' (not 'doen'), and 'hoeven te' is used with negatives: 'ik hoef niet te wachten'.",
    pronunciationTip: "Stress 'ge-MEEN-te' on the second syllable and 'af-SPRAAK' on the second syllable.",
    keywords: ["afspraak", "gemeente", "website", "internet", "online", "bellen", "vragen", "papieren", "handig", "wachten", "datum", "kiezen"],
    minWords: 10,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-services-va-2",
    type: "vraagAntwoord",
    domain: "municipality/services",
    promptNL: "Als er een lantaarnpaal kapot is in mijn straat, meld ik dat bij de gemeente. Wat doet u als er iets kapot is op straat? Vertel ook of uw buurt schoon en veilig is.",
    promptNLShort: "Probleem melden in de buurt",
    modelAnswer: "Als er iets kapot is op straat, maak ik een melding op de website of app van de gemeente. Mijn buurt is heel rustig, schoon en veilig om te wonen.",
    alternativeAnswer: "Dan bel ik de gemeente om het probleem door te geven. Ik vind mijn straat meestal schoon, maar soms ligt er wel wat afval bij de containers.",
    answerPoints: [
      "Explain what you do when something is broken on your street",
      "Say whether your neighborhood is clean and safe"
    ],
    sentenceStarter: "Als er iets kapot is, ... Mijn buurt is ...",
    grammarTip: "'Doorgeven' (to pass on/report) separates in present, or stays together with 'te': 'om het door te geven'.",
    pronunciationTip: "Compare the vowels in 'buurt' and 'rustig'. Listen to the model before recording yourself.",
    keywords: ["kapot", "straat", "melden", "melding", "gemeente", "app", "buurt", "schoon", "veilig", "afval"],
    minWords: 10,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-services-va-3",
    type: "vraagAntwoord",
    domain: "municipality/services",
    promptNL: "Ik ontvang veel berichten van de overheid in mijn Berichtenbox met DigiD. Hoe regelt u belangrijke papieren of brieven in Nederland? Vertel ook wie u helpt als u een brief niet begrijpt.",
    promptNLShort: "Belangrijke papieren en brieven regelen",
    modelAnswer: "Ik bewaar alle belangrijke brieven in een map en lees mijn digitale berichten met DigiD. Als ik een moeilijke brief niet begrijp, helpt mijn buurman of een medewerker in de bibliotheek mij.",
    alternativeAnswer: "Ik regel veel zaken online op mijn laptop en scan belangrijke papieren in. Wanneer ik iets niet snap, vraag ik hulp aan mijn partner of bij het spreekuur in de wijk.",
    answerPoints: [
      "Explain how you handle important papers or official letters",
      "Say who helps you if you do not understand a letter"
    ],
    sentenceStarter: "Ik regel belangrijke brieven door ... Als ik een brief niet begrijp, helpt ...",
    grammarTip: "'Begrijpen' (to understand): 'Als ik het niet begrijp...' (singular stem ends in 'p').",
    pronunciationTip: "Pronounce 'DigiD' as 'die-gie-DEE' and 'papieren' with long 'ie'.",
    keywords: ["brieven", "brief", "papieren", "digid", "online", "bewaren", "map", "begrijp", "helpt", "spreekuur"],
    minWords: 10,
    minSentences: 2,
    images: []
  },
  {
    id: "everyday-services-pb-1",
    type: "plaatjesBeschrijven",
    domain: "municipality/services",
    promptNL: "Kijk naar het plaatje. Meneer Demir is op het gemeentehuis. Wat doet hij daar? Vertel ook wat u zelf moet meenemen naar zo'n afspraak. Gebruik het plaatje.",
    promptNLShort: "Meneer Demir op het gemeentehuis",
    modelAnswer: "Meneer Demir staat bij balie drie in het gemeentehuis en geeft zijn paspoort aan de medewerker. Voor zo'n afspraak moet ik mijn oude paspoort, een pasfoto en mijn bankpas meenemen.",
    alternativeAnswer: "Hij is bij de gemeente om een nieuw document of paspoort aan te vragen. Als ik zelf ga, neem ik altijd mijn identiteitsbewijs en geld mee.",
    answerPoints: [
      "Describe what Mr. Demir is doing at the city hall desk",
      "Say what you must bring yourself to such an appointment"
    ],
    sentenceStarter: "Meneer Demir staat bij ... Naar zo'n afspraak moet ik ... meenemen.",
    grammarTip: "'Aanvragen' and 'meenemen' split unless preceded by 'moet' or 'om te': 'Ik moet mijn paspoort meenemen.'",
    pronunciationTip: "Pronounce 'gemeentehuis' smoothly: guh-MEEN-tuh-huis; 'balie' ends like 'ie'.",
    keywords: ["gemeentehuis", "gemeente", "balie", "paspoort", "identiteitsbewijs", "pasfoto", "meenemen", "bankpas", "medewerker", "afspraak"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-services-pb-1.svg", alt: "Meneer Demir geeft zijn paspoort aan de medewerker bij balie 3" }
    ]
  },
  {
    id: "everyday-services-pb-2",
    type: "plaatjesBeschrijven",
    domain: "municipality/services",
    promptNL: "Kijk naar het plaatje. Wat ziet u op straat? Vertel ook wat de mensen in de buurt moeten doen. Gebruik het plaatje.",
    promptNLShort: "Afval naast de container",
    modelAnswer: "Ik zie een afvalcontainer op straat met veel vuilniszakken en een doos ernaast. De mensen in de buurt moeten hun afval in een andere container gooien en niet op de stoep zetten.",
    alternativeAnswer: "Er liggen zwarte zakken en karton naast de volle container. De bewoners moeten dat opruimen of wachten tot de vuilniswagen komt.",
    answerPoints: [
      "Describe what you see on the street (full container with bags/box beside it)",
      "Explain what people in the neighborhood should do"
    ],
    sentenceStarter: "Op straat zie ik ... De mensen in de buurt moeten ...",
    grammarTip: "'Ernaast' means 'next to it': 'Er liggen zakken naast de container.'",
    pronunciationTip: "Compare 'ui' in 'vuilniszakken', 'oo' in 'doos', and 'oe' in 'stoep' using the model audio.",
    keywords: ["container", "afval", "vuilniszakken", "zakken", "doos", "straat", "stoep", "buurt", "opruimen", "gooien"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-services-pb-2.svg", alt: "Een volle afvalcontainer met vuilniszakken en een doos op de stoep" }
    ]
  },
  {
    id: "everyday-services-pb-3",
    type: "plaatjesBeschrijven",
    domain: "municipality/services",
    promptNL: "Kijk naar het plaatje. Wat doet deze vrouw bij het servicepunt? Vertel ook wanneer u zelf naar een postkantoor of pakketpunt gaat. Gebruik het plaatje.",
    promptNLShort: "Pakket ophalen bij het servicepunt",
    modelAnswer: "Deze vrouw haalt een pakket op bij het postkantoor en laat een code op haar telefoon zien. Ik ga zelf naar een pakketpunt als ik iets online heb besteld en niet thuis was.",
    alternativeAnswer: "Zij staat aan de balie bij de post om een doos op te halen. Ik ga daar soms heen om een pakketje te versturen naar mijn familie.",
    answerPoints: [
      "Describe what the woman is doing at the service counter",
      "Say when you yourself go to a post office or parcel point"
    ],
    sentenceStarter: "Deze vrouw haalt ... Ik ga naar een pakketpunt wanneer ...",
    grammarTip: "'Ophalen' splits: 'Zij haalt een pakket op', or stays together after 'om te': 'om een pakket op te halen'.",
    pronunciationTip: "Pronounce 'servicepunt' clearly in Dutch ('SUR-vis-punt') and 'pakket' with stress on '-KET'.",
    keywords: ["pakket", "postkantoor", "pakketpunt", "servicepunt", "ophalen", "versturen", "telefoon", "doos", "balie", "online"],
    minWords: 10,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-services-pb-3.svg", alt: "Een vrouw haalt een pakket op bij een postservicepunt met haar telefoon" }
    ]
  },
  {
    id: "everyday-services-ku-1",
    type: "kiezenUitleggen",
    domain: "municipality/services",
    promptNL: "Kijk naar de plaatjes. U heeft een vraag over een rekening van de gemeente. Belt u liever naar de gemeente of gaat u liever langs bij de balie? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Bellen of naar de balie gaan?",
    choicePrompt: "Kies: bellen of langsgaan bij de balie",
    modelAnswer: "Ik bel liever naar de gemeente. Dat gaat veel sneller vanuit huis en ik hoef niet te reizen naar het centrum.",
    alternativeAnswer: "Ik ga liever langs bij de balie. Dan kan ik de brief laten zien en begrijp ik het antwoord beter.",
    answerPoints: [
      "Choose between calling the municipality or visiting the desk in person",
      "Explain why you prefer that option"
    ],
    sentenceStarter: "Ik ... liever ... Want ...",
    grammarTip: "'Langsgaan bij' is separable: 'Ik ga langs bij de balie.'",
    pronunciationTip: "Keep 'aa' in 'balie' and 'gaan' long; 'rekening' has stress on 'REE-kuh-ning'.",
    keywords: ["bellen", "bel", "balie", "langsgaan", "gemeente", "rekening", "brief", "antwoord", "begrijp", "snel", "sneller", "begrijpen"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-services-ku-1-1.svg", alt: "Iemand belt over een brief op zijn telefoon" },
      { src: "images/a2-everyday/everyday-services-ku-1-2.svg", alt: "Iemand praat persoonlijk met een medewerker bij de informatiebalie" }
    ]
  },
  {
    id: "everyday-services-ku-2",
    type: "kiezenUitleggen",
    domain: "municipality/services",
    promptNL: "Kijk naar de plaatjes. Hoe krijgt u liever brieven van de gemeente of de bank: digitaal of op papier? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Digitale post of op papier?",
    choicePrompt: "Kies: digitaal of op papier",
    modelAnswer: "Ik krijg brieven liever digitaal op mijn telefoon. Dan raak ik ze nooit kwijt en het is beter voor het milieu zonder papier.",
    alternativeAnswer: "Ik ontvang belangrijke post liever op papier in de brievenbus. Een papieren brief vergeet ik minder snel te betalen.",
    answerPoints: [
      "Choose between digital letters or paper mail",
      "Explain why you prefer that option"
    ],
    sentenceStarter: "Ik krijg brieven liever ... omdat ...",
    grammarTip: "'Kwijtraken' splits: 'Ik raak ze niet kwijt' (to lose something).",
    pronunciationTip: "Pronounce 'digitaal' with stress on '-TAAL' and 'papier' with stress on '-PIER'.",
    keywords: ["digitaal", "papier", "brieven", "brievenbus", "telefoon", "kwijt", "milieu", "vergeten", "post", "makkelijk"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-services-ku-2-1.svg", alt: "Een digitaal bericht met een envelop op een telefoon" },
      { src: "images/a2-everyday/everyday-services-ku-2-2.svg", alt: "Een groene brievenbus buiten met een papieren brief" }
    ]
  },
  {
    id: "everyday-services-ku-3",
    type: "kiezenUitleggen",
    domain: "municipality/services",
    promptNL: "Kijk naar de plaatjes. U moet een formulier invullen voor huurtoeslag of zorgtoeslag. Vult u dat liever zelf thuis in of vraagt u hulp bij een spreekuur in de buurt? Vertel ook waarom. Kies één van de plaatjes.",
    promptNLShort: "Zelf invullen of hulp bij spreekuur?",
    choicePrompt: "Kies: zelf thuis invullen of hulp bij spreekuur",
    modelAnswer: "Ik vraag liever hulp bij een spreekuur in de buurt. Dan weet ik zeker dat alle gegevens kloppen en maak ik geen fouten.",
    alternativeAnswer: "Ik vul het formulier liever zelf thuis op mijn laptop in. Dat kan op elk moment en mijn gegevens blijven privé.",
    answerPoints: [
      "Choose between filling out the form yourself at home or getting help at a local consultation desk",
      "Explain why you prefer that option"
    ],
    sentenceStarter: "Ik ... liever ... omdat ...",
    grammarTip: "'Invullen' separates: 'Ik vul het formulier in.'",
    pronunciationTip: "Watch 'ee' and 'uu' in 'spreekuur' (SPREEK-uur) and stress '-LIER' in 'formulier'.",
    keywords: ["formulier", "invullen", "thuis", "zelf", "hulp", "spreekuur", "buurt", "fouten", "zeker", "laptop"],
    minWords: 8,
    minSentences: 2,
    images: [
      { src: "images/a2-everyday/everyday-services-ku-3-1.svg", alt: "Iemand vult zelf thuis een formulier in op de laptop" },
      { src: "images/a2-everyday/everyday-services-ku-3-2.svg", alt: "Een adviseur helpt bij het invullen van een formulier op het spreekuur" }
    ]
  },
  {
    id: "everyday-services-vv-1",
    type: "verhaalVertellen",
    domain: "municipality/services",
    promptNL: "Kijk naar de plaatjes. Amir is verhuisd naar een nieuwe woning. Vertel wat Amir moet regelen op alle plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Amir verhuist en geeft zijn adres door",
    modelAnswer: "Eerst verhuist Amir met dozen naar zijn nieuwe huis. Daarna logt hij in met DigiD op de computer om zijn nieuwe adres door te geven aan de gemeente. Als laatste krijgt hij een brief met de bevestiging thuis.",
    alternativeAnswer: "Op het eerste plaatje draagt Amir een verhuisdoos naar binnen. Vervolgens regelt hij zijn adreswijziging online via DigiD. Ten slotte ligt de bevestigingsbrief in zijn brievenbus.",
    answerPoints: [
      "Describe picture 1: Amir moves boxes into his new house",
      "Describe picture 2: Amir logs in with DigiD to register his new address",
      "Describe picture 3: Amir receives a confirmation letter in his mailbox"
    ],
    sentenceStarter: "Eerst verhuist Amir ... Daarna regelt hij ... Als laatste ...",
    grammarTip: "'Verhuizen' uses 'zijn' in the perfect tense: 'Amir is verhuisd.'",
    pronunciationTip: "Watch 'ui' in 'verhuisd' and 'huis', and stress 'be-VES-ti-ging' on the second syllable.",
    keywords: ["verhuisd", "verhuizen", "doos", "huis", "digid", "adres", "gemeente", "brief", "brievenbus", "bevestiging"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-services-vv-1-1.svg", alt: "Amir draagt een verhuisdoos naar zijn nieuwe woning" },
      { src: "images/a2-everyday/everyday-services-vv-1-2.svg", alt: "Amir logt in met DigiD op de computer" },
      { src: "images/a2-everyday/everyday-services-vv-1-3.svg", alt: "Een groene brievenbus met een bevestigingsbrief van de gemeente" }
    ]
  },
  {
    id: "everyday-services-vv-2",
    type: "verhaalVertellen",
    domain: "municipality/services",
    promptNL: "Kijk naar de plaatjes. In de straat van Eva is iets mis. Vertel wat er gebeurt op alle plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Kapotte lantaarnpaal melden",
    modelAnswer: "Eerst ziet Eva 's avonds dat een lantaarnpaal in haar straat kapot is en het heel donker is. Daarna maakt ze via haar telefoon een melding bij de gemeente. Ten slotte komt er een monteur van de gemeente met een wagen om de lamp te maken.",
    alternativeAnswer: "Op het eerste plaatje werkt de straatlamp niet meer. Vervolgens stuurt Eva een bericht op haar mobiel. Op het derde plaatje repareert een medewerker het licht en schijnt de lamp weer.",
    answerPoints: [
      "Describe picture 1: The streetlight in the dark street is broken",
      "Describe picture 2: Eva submits a report on her phone",
      "Describe picture 3: A municipal worker with a truck/ladder fixes the lamp"
    ],
    sentenceStarter: "Eerst is er ... Daarna meldt Eva ... Ten slotte ...",
    grammarTip: "'Er is iets mis' is a useful A2 phrase for reporting a problem.",
    pronunciationTip: "Pronounce 'lantaarnpaal' in two clean parts: lan-TAARN-paal.",
    keywords: ["lantaarnpaal", "straatlamp", "lamp", "kapot", "donker", "telefoon", "melding", "gemeente", "repareert", "licht"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-services-vv-2-1.svg", alt: "Een kapotte lantaarnpaal in een donkere straat" },
      { src: "images/a2-everyday/everyday-services-vv-2-2.svg", alt: "Eva maakt op haar telefoon een melding bij de gemeente" },
      { src: "images/a2-everyday/everyday-services-vv-2-3.svg", alt: "Een wagen met een ladder repareert de straatlamp zodat hij weer brandt" }
    ]
  },
  {
    id: "everyday-services-vv-3",
    type: "verhaalVertellen",
    domain: "municipality/services",
    promptNL: "Kijk naar de plaatjes. Jamal is zijn portemonnee kwijtgeraakt. Vertel wat Jamal doet op de drie plaatjes. Gebruik alle plaatjes.",
    promptNLShort: "Jamal is zijn portemonnee kwijt",
    modelAnswer: "Eerst merkt Jamal dat hij zijn portemonnee kwijt is en zoekt hij in zijn tas. Daarna belt hij meteen de bank om zijn bankpas te blokkeren. Op het laatste plaatje krijgt hij een nieuwe pas thuis en is hij weer opgelucht.",
    alternativeAnswer: "Jamal kan zijn portemonnee nergens vinden. Vervolgens neemt hij contact op met de bank via zijn telefoon. Ten slotte ontvangt hij een nieuwe betaalpas en lacht hij weer.",
    answerPoints: [
      "Describe picture 1: Jamal realizes his wallet is missing and looks worried",
      "Describe picture 2: Jamal calls his bank to block his card",
      "Describe picture 3: Jamal receives a new bank card at home and is relieved"
    ],
    sentenceStarter: "Eerst is Jamal ... Daarna belt hij ... Als laatste ...",
    grammarTip: "'Kwijtraken' means to lose; 'kwijt zijn' means to have lost / be missing something.",
    pronunciationTip: "Pronounce 'portemonnee' as 'por-tuh-mo-NEE' and 'blokkeren' with stress on '-KEE-'.",
    keywords: ["portemonnee", "kwijt", "tas", "bank", "belt", "bellen", "blokkeren", "nieuwe", "pas", "bankpas"],
    minWords: 16,
    minSentences: 3,
    images: [
      { src: "images/a2-everyday/everyday-services-vv-3-1.svg", alt: "Jamal kijkt bezorgd omdat hij zijn portemonnee niet in zijn tas vindt" },
      { src: "images/a2-everyday/everyday-services-vv-3-2.svg", alt: "Jamal belt de bank om zijn pas te blokkeren" },
      { src: "images/a2-everyday/everyday-services-vv-3-3.svg", alt: "Jamal krijgt een nieuwe bankpas en is weer blij" }
    ]
  }
];
