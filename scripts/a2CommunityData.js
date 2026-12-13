// ============================================================
//  A2 COMMUNITY & EVERYDAY PATIENT SPEAKING PRACTICE DATA
//  72 original A2 Dutch speaking practice prompts across 6 everyday
//  community domains and 4 speaking task formats.
//  Practice material for everyday patient & community communication
//  (not official exam questions or official scoring).
// ============================================================

export const a2CommunityQuestions = [
  {
    "id": "community-va-01",
    "type": "vraagAntwoord",
    "domain": "Hospital Visits",
    "promptNL": "Mijn opa ligt in het ziekenhuis en ik ga hem vanavond bezoeken. Wanneer gaat u meestal op bezoek bij iemand in het ziekenhuis? Vertel ook wat u meeneemt en waarom.",
    "promptNLShort": "Op bezoek in het ziekenhuis",
    "modelAnswer": "Meestal ga ik aan het einde van de middag op bezoek, want dan is het rustig op de afdeling. Ik neem vaak verse bloemen of wat fruit mee, omdat mijn familie dat leuk vindt.",
    "alternativeAnswer": "Ik ga het liefst in de avond na mijn werk op bezoek. Dan neem ik een boek of een tijdschrift mee, want de dagen in het ziekenhuis duren soms lang.",
    "answerPoints": [
      "Say when you usually visit someone in the hospital",
      "Say what you bring with you",
      "Give a reason for your choice or gift"
    ],
    "sentenceStarter": "Meestal ga ik ... op bezoek, en ik neem ... mee, want ...",
    "grammarTip": "When you start with a time phrase like 'Meestal' or 'In de avond', put the verb second (inversion): 'Meestal ga ik...'. Use 'omdat' to send the verb to the end of the clause ('omdat mijn familie dat leuk vindt').",
    "pronunciationTip": "Listen to 'ziekenhuis' and 'huis' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "bezoek",
      "ziekenhuis",
      "middag",
      "avond",
      "meenemen",
      "neem",
      "bloemen",
      "fruit",
      "boek",
      "rustig"
    ],
    "minWords": 14,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-va-02",
    "type": "vraagAntwoord",
    "domain": "Hospital Visits",
    "promptNL": "U bent in het ziekenhuis voor een controle, maar u weet de weg naar de afdeling niet. Wat vraagt u bij de receptie? Vertel ook wat u bij de balie laat zien.",
    "promptNLShort": "De weg vragen in het ziekenhuis",
    "modelAnswer": "Ik vraag beleefd: Kunt u mij vertellen waar de afdeling is? Bij de balie laat ik mijn identiteitskaart en mijn afsprakenbrief zien, want de medewerker moet mijn gegevens controleren.",
    "alternativeAnswer": "Hallo, ik heb om tien uur een afspraak, maar ik kan de kamer niet vinden. Kunt u mij de weg wijzen? Ik laat bij de balie ook mijn paspoort en zorgpas zien.",
    "answerPoints": [
      "Ask a polite question at the reception desk for directions",
      "Say what documents you show at the desk"
    ],
    "sentenceStarter": "Kunt u mij vertellen waar ...? Bij de balie laat ik mijn ... zien.",
    "grammarTip": "In polite questions starting with 'Kunt u...', the verb comes first and the infinitive goes to the end ('Kunt u mij vertellen...'). Notice the separable verb 'laten zien': 'Ik laat mijn kaart zien.'",
    "pronunciationTip": "Listen to 'afspraak' and 'balie' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "receptie",
      "balie",
      "afdeling",
      "afspraak",
      "kunt",
      "waar",
      "laat",
      "zien",
      "paspoort",
      "identiteitskaart",
      "zorgpas"
    ],
    "minWords": 12,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-va-03",
    "type": "vraagAntwoord",
    "domain": "Hospital Visits",
    "promptNL": "Morgen heeft u een afspraak in het ziekenhuis. Hoe bereidt u zich voor? Vertel welke spullen u in uw tas stopt en hoe laat u vertrekt.",
    "promptNLShort": "Voorbereiden op ziekenhuisbezoek",
    "modelAnswer": "Ik stop mijn zorgpas, mijn identiteitskaart en een flesje water in mijn tas. Morgen vertrek ik een half uur van tevoren, want ik wil zeker op tijd zijn.",
    "alternativeAnswer": "Eerst leg ik mijn paspoort, mijn telefoon en een lijstje met vragen klaar. Daarna zet ik mijn wekker vroeg en ik vertrek om acht uur, omdat de bus soms vertraging heeft.",
    "answerPoints": [
      "Name the items you pack in your bag for the appointment",
      "State what time or how early you leave"
    ],
    "sentenceStarter": "Ik stop ... in mijn tas. Morgen vertrek ik om ..., want ...",
    "grammarTip": "Time expressions at the start of a sentence trigger V2 inversion: 'Morgen vertrek ik...' instead of 'Morgen ik vertrek...'.",
    "pronunciationTip": "Listen to 'morgen' and 'acht' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "tas",
      "paspoort",
      "zorgpas",
      "vragen",
      "vertrek",
      "op tijd",
      "morgen",
      "uur"
    ],
    "minWords": 12,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-pb-01",
    "type": "plaatjesBeschrijven",
    "domain": "Hospital Visits",
    "promptNL": "Kijk naar het plaatje. Dit is Nadia. Waar is zij en wat is er met haar arm gebeurd? Vertel ook wat zij aan het doen is. Gebruik het plaatje.",
    "promptNLShort": "Nadia in de wachtkamer",
    "modelAnswer": "Nadia zit in de wachtkamer van het ziekenhuis. Haar linkerarm zit in het gips, want zij heeft haar arm waarschijnlijk gebroken. Zij houdt een nummerbriefje vast en wacht op haar beurt.",
    "alternativeAnswer": "Op het plaatje zie ik een vrouw in een wachtkamer. Zij heeft gips om haar arm omdat ze pijn had of gevallen is. Nu zit ze rustig op een stoel en kijkt naar de klok, want het is kwart over tien.",
    "answerPoints": [
      "Say where Nadia is (hospital waiting room)",
      "Describe what is wrong with her arm (in a cast / broken)",
      "Describe what she is doing while waiting"
    ],
    "sentenceStarter": "Nadia is in ... Haar arm zit in ... Zij is aan het ...",
    "grammarTip": "To describe an ongoing action, use 'zijn + aan het + infinitive' ('Zij is aan het wachten') or simple present ('Zij houdt een briefje vast').",
    "pronunciationTip": "Listen to 'wachtkamer' and 'gips' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "wachtkamer",
      "ziekenhuis",
      "arm",
      "gips",
      "gebroken",
      "wacht",
      "wachten",
      "stoel",
      "nummer",
      "klok"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-hospital-waiting-cast.svg",
        "src": "images/a2-community/pb-hospital-waiting-cast.svg",
        "alt": "Nadia zit in de wachtkamer van het ziekenhuis met haar arm in het gips en een nummerbriefje in haar hand, terwijl de klok op kwart over tien staat."
      }
    ]
  },
  {
    "id": "community-pb-02",
    "type": "plaatjesBeschrijven",
    "domain": "Hospital Visits",
    "promptNL": "Kijk naar het plaatje. Meneer De Boer staat bij de ingang van het ziekenhuis. Wat doet hij? Vertel ook wat hij in zijn hand heeft en wie hem helpt. Gebruik het plaatje.",
    "promptNLShort": "Aanmelden bij de ziekenhuisbalie",
    "modelAnswer": "Meneer De Boer meldt zich aan bij de receptie van het ziekenhuis. Hij heeft zijn identiteitskaart en een brief in zijn hand. Een vriendelijke medewerker achter de balie helpt hem.",
    "alternativeAnswer": "Op het plaatje staat een man bij een balie in het ziekenhuis. Hij laat zijn pasje en een brief zien aan de medewerker achter de computer. De vrouw helpt hem zodat hij naar zijn afspraak kan gaan.",
    "answerPoints": [
      "Say what Mr. De Boer is doing at the hospital desk",
      "Name what he is holding in his hand",
      "Say who is helping him"
    ],
    "sentenceStarter": "Meneer De Boer staat bij ... Hij heeft ... in zijn hand. Een ... helpt hem.",
    "grammarTip": "Reflexive verb 'zich aanmelden': 'Hij meldt zich aan.' Notice 'aan' goes to the end of the main clause because 'aanmelden' is separable.",
    "pronunciationTip": "Listen to 'medewerker' and 'vriendelijke' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "balie",
      "ziekenhuis",
      "brief",
      "medewerker",
      "helpt",
      "hand",
      "pasje",
      "kaart"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-hospital-reception.svg",
        "src": "images/a2-community/pb-hospital-reception.svg",
        "alt": "Een man staat bij de ziekenhuisbalie met een identiteitskaart en brief voor een medewerker."
      }
    ]
  },
  {
    "id": "community-pb-03",
    "type": "plaatjesBeschrijven",
    "domain": "Hospital Visits",
    "promptNL": "Kijk naar het plaatje. Samir is op bezoek in het ziekenhuis. Wie bezoekt hij en wat neemt hij mee? Vertel ook hoe het volgens u met de patiënt gaat. Gebruik het plaatje.",
    "promptNLShort": "Samir bezoekt een patiënt",
    "modelAnswer": "Samir bezoekt een man die in een ziekenhuisbed ligt met een verband om zijn been. Samir neemt gele bloemen en een kopje thee mee. De patiënt glimlacht, dus hij is blij met het bezoek.",
    "alternativeAnswer": "Op de afbeelding zie ik een bezoeker naast een bed in het ziekenhuis. De patiënt in bed heeft een verband om zijn been. Hij kijkt vrolijk, want Samir heeft bloemen voor hem meegebracht.",
    "answerPoints": [
      "Say who Samir is visiting (a patient in bed with a bandaged leg)",
      "Say what Samir brings (yellow flowers / tea)",
      "Describe how the patient seems to feel"
    ],
    "sentenceStarter": "Samir bezoekt ... Hij neemt ... mee. De patiënt kijkt ...",
    "grammarTip": "Use 'dus' (so/therefore) or 'omdat' (because) to connect observation and conclusion: 'De patiënt glimlacht, dus hij is blij.'",
    "pronunciationTip": "Listen to 'patiënt' and 'sjeh' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "bezoek",
      "ziekenhuis",
      "bed",
      "been",
      "verband",
      "bloemen",
      "patiënt",
      "vrolijk"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-hospital-visitor-flowers.svg",
        "src": "images/a2-community/pb-hospital-visitor-flowers.svg",
        "alt": "Een bezoeker staat met gele bloemen en thee naast een glimlachende patiënt met een verbonden been in een ziekenhuisbed."
      }
    ]
  },
  {
    "id": "community-ku-01",
    "type": "kiezenUitleggen",
    "domain": "Hospital Visits",
    "promptNL": "Kijk naar de plaatjes. U heeft overdag een afspraak in het ziekenhuis. Hoe gaat u liever naar het ziekenhuis? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Met de bus of fiets naar het ziekenhuis?",
    "choicePrompt": "Kies: met de bus of met de fiets",
    "modelAnswer": "Ik ga liever met de bus naar het ziekenhuis. Dat is makkelijker als ik mij niet helemaal fit voel, en ik hoef niet te zoeken naar een plek voor mijn fiets.",
    "alternativeAnswer": "Ik ga liever met de fiets, want het ziekenhuis is dichtbij en de fiets is gratis. Bovendien hoef ik dan niet bij de bushalte te wachten.",
    "answerPoints": [
      "Choose either the bus or the bicycle",
      "Explain clearly why you prefer this transport to the hospital"
    ],
    "sentenceStarter": "Ik ga liever met ..., want ...",
    "grammarTip": "Express preference with 'Ik ga liever met...' ('I prefer to go by...'). Remember 'want' keeps normal subject-verb order: 'want de fiets is gratis'.",
    "pronunciationTip": "Listen to 'liever' and 'fiets' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "bus",
      "fiets",
      "ziekenhuis",
      "liever",
      "makkelijk",
      "dichtbij",
      "wachten",
      "fit",
      "gratis",
      "want"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-hospital-bus.svg",
        "src": "images/a2-community/ku-hospital-bus.svg",
        "alt": "Een stadsbus bij een bushalte op weg naar het ziekenhuis."
      },
      {
        "svg": "images/a2-community/ku-hospital-bike.svg",
        "src": "images/a2-community/ku-hospital-bike.svg",
        "alt": "Iemand fietst over een fietspad."
      }
    ]
  },
  {
    "id": "community-ku-02",
    "type": "kiezenUitleggen",
    "domain": "Hospital Visits",
    "promptNL": "Kijk naar de plaatjes. U wilt een zieke vriend bezoeken in het ziekenhuis. Wanneer gaat u liever op bezoek? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Bezoek in de middag of avond?",
    "choicePrompt": "Kies: om drie uur in de middag of om half acht in de avond",
    "modelAnswer": "Ik ga liever in de middag om drie uur op bezoek. Dan is mijn vriend nog wakker en fit, zodat wij rustig kunnen praten.",
    "alternativeAnswer": "Ik bezoek mijn vriend liever in de avond om half acht, omdat ik overdag moet werken. In de avond heb ik meer tijd om rustig te blijven.",
    "answerPoints": [
      "Choose either afternoon (15:00) or evening (19:30)",
      "Give a clear reason why that visiting time works better"
    ],
    "sentenceStarter": "Ik ga liever in de ... op bezoek, omdat ...",
    "grammarTip": "In Dutch, 'half acht' means 7:30 (halfway TO eight), not 8:30! Contrast 'want' ('want ik werk overdag') with 'omdat' ('omdat ik overdag werk').",
    "pronunciationTip": "Listen to 'bezoek' and 'boot' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "middag",
      "avond",
      "bezoek",
      "liever",
      "werken",
      "tijd",
      "praten",
      "wakker",
      "rustig",
      "uur"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-visit-afternoon.svg",
        "src": "images/a2-community/ku-visit-afternoon.svg",
        "alt": "Een zonnig raam met een klok op drie uur in de middag."
      },
      {
        "svg": "images/a2-community/ku-visit-evening.svg",
        "src": "images/a2-community/ku-visit-evening.svg",
        "alt": "Een avondraam met maan en warme lamp, met een klok op half acht."
      }
    ]
  },
  {
    "id": "community-ku-03",
    "type": "kiezenUitleggen",
    "domain": "Hospital Visits",
    "promptNL": "Kijk naar de plaatjes. Uw tante ligt een paar dagen in het ziekenhuis. Wat neemt u liever voor haar mee? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Fruit of bloemen meenemen?",
    "choicePrompt": "Kies: een mand met fruit of een bos bloemen",
    "modelAnswer": "Ik neem liever een mand met vers fruit mee. Fruit is gezond en mijn tante kan het opeten als zij trek heeft.",
    "alternativeAnswer": "Ik kies liever voor een bos bloemen, want bloemen geven veel kleur in de kamer. Daar wordt mijn tante meteen vrolijk van.",
    "answerPoints": [
      "Choose either the fruit basket or the bouquet of flowers",
      "Explain why you think this gift is better"
    ],
    "sentenceStarter": "Ik neem liever ... mee, want ...",
    "grammarTip": "Use 'daar ... van' to react to something: 'Daar wordt zij vrolijk van' (That makes her cheerful). Notice 'liever' comes right after the conjugated verb.",
    "pronunciationTip": "Listen to 'fruit' and 'bloemen' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "fruit",
      "bloemen",
      "liever",
      "meenemen",
      "neem",
      "gezond",
      "kleur",
      "kamer",
      "vrolijk",
      "eten"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-gift-fruit.svg",
        "src": "images/a2-community/ku-gift-fruit.svg",
        "alt": "Een mand vol appels, bananen en sinaasappels."
      },
      {
        "svg": "images/a2-community/ku-gift-flowers.svg",
        "src": "images/a2-community/ku-gift-flowers.svg",
        "alt": "Een kleurrijke bos bloemen in een glazen vaas."
      }
    ]
  },
  {
    "id": "community-vv-01",
    "type": "verhaalVertellen",
    "domain": "Hospital Visits",
    "promptNL": "Kijk naar de plaatjes. Omar heeft vandaag een controle in het ziekenhuis. Vertel wat er op de plaatjes gebeurt. Gebruik alle plaatjes.",
    "promptNLShort": "Controle van Omar in het ziekenhuis",
    "modelAnswer": "Eerst meldt Omar zich aan bij de balie in het ziekenhuis. Daarna zit hij in de wachtkamer en leest hij een tijdschrift. Tot slot roept de verpleegkundige hem binnen en meet zij zijn bloeddruk.",
    "alternativeAnswer": "Op het eerste plaatje checkt Omar in bij de receptie. Vervolgens wacht hij rustig op een stoel met een boekje. Op het derde plaatje zit hij in de spreekkamer en wordt zijn bloeddruk gemeten.",
    "answerPoints": [
      "Describe Omar checking in at the hospital desk (picture 1)",
      "Describe Omar waiting and reading a magazine (picture 2)",
      "Describe the nurse checking his blood pressure (picture 3)"
    ],
    "sentenceStarter": "Eerst meldt Omar zich aan ... Daarna wacht hij ... Tot slot ...",
    "grammarTip": "Sequence markers ('Eerst', 'Daarna', 'Tot slot') go at the front of the sentence and pull the finite verb into position 2: 'Daarna zit hij...', 'Tot slot roept de verpleegkundige...'.",
    "pronunciationTip": "Listen to 'bloeddruk' and 'bloed' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "balie",
      "wacht",
      "ziekenhuis",
      "bloeddruk",
      "spreekkamer",
      "stoel",
      "tijdschrift",
      "verpleegkundige"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-checkup-1-checkin.svg",
        "src": "images/a2-community/vv-checkup-1-checkin.svg",
        "alt": "Omar meldt zich aan bij de balie van het ziekenhuis."
      },
      {
        "svg": "images/a2-community/vv-checkup-2-waiting.svg",
        "src": "images/a2-community/vv-checkup-2-waiting.svg",
        "alt": "Omar zit in de wachtkamer en leest een tijdschrift."
      },
      {
        "svg": "images/a2-community/vv-checkup-3-bp.svg",
        "src": "images/a2-community/vv-checkup-3-bp.svg",
        "alt": "Een verpleegkundige meet de bloeddruk van Omar aan zijn arm."
      }
    ]
  },
  {
    "id": "community-vv-02",
    "type": "verhaalVertellen",
    "domain": "Hospital Visits",
    "promptNL": "Kijk naar de plaatjes. Sara moet bloed laten prikken in het ziekenhuis. Vertel wat Sara doet van begin tot eind. Gebruik alle plaatjes.",
    "promptNLShort": "Sara laat bloed prikken",
    "modelAnswer": "Eerst komt Sara bij de ingang van het ziekenhuis aan met haar brief. Daarna pakt zij een nummertje bij de automaat en gaat zij zitten. Als laatste prikt een medewerker bloed en plakt een pleister op haar arm.",
    "alternativeAnswer": "Op het eerste plaatje loopt Sara het ziekenhuis binnen met een afsprakenbrief. Vervolgens trekt ze een bonnetje en wacht op haar beurt. Daarna is zij klaar en zit er een kleine pleister op haar arm.",
    "answerPoints": [
      "Describe Sara arriving at the hospital with her letter (picture 1)",
      "Describe taking a queue number ticket and sitting down (picture 2)",
      "Describe getting a small bandage/plaster on her arm after the blood test (picture 3)"
    ],
    "sentenceStarter": "Eerst komt Sara ... Daarna pakt zij ... Als laatste ...",
    "grammarTip": "Watch the separable verb 'aankomen': 'Sara komt bij de ingang aan.' Put 'aan' at the very end of the main clause.",
    "pronunciationTip": "Listen to 'bloed' and 'pleister' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "eerst",
      "daarna",
      "als laatste",
      "ziekenhuis",
      "brief",
      "nummertje",
      "wacht",
      "bloed",
      "pleister",
      "arm"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-blood-1-arrive.svg",
        "src": "images/a2-community/vv-blood-1-arrive.svg",
        "alt": "Sara loopt de ingang van het ziekenhuis binnen met een brief in haar hand."
      },
      {
        "svg": "images/a2-community/vv-blood-2-ticket.svg",
        "src": "images/a2-community/vv-blood-2-ticket.svg",
        "alt": "Sara pakt een nummerbriefje uit de automaat naast een wachtstoel."
      },
      {
        "svg": "images/a2-community/vv-blood-3-bandage.svg",
        "src": "images/a2-community/vv-blood-3-bandage.svg",
        "alt": "Een medewerker plakt na het bloedprikken een pleister op de arm van Sara."
      }
    ]
  },
  {
    "id": "community-vv-03",
    "type": "verhaalVertellen",
    "domain": "Hospital Visits",
    "promptNL": "Kijk naar de plaatjes. Mila en haar vader bezoeken opa in het ziekenhuis. Vertel het hele verhaal. Gebruik alle plaatjes.",
    "promptNLShort": "Op bezoek bij opa",
    "modelAnswer": "Eerst kopen Mila en haar vader mooie bloemen in een bloemenwinkel. Daarna lopen zij de ziekenhuiskamer binnen en begroeten opa blij. Tot slot zitten zij naast het bed, drinken thee en praten gezellig samen.",
    "alternativeAnswer": "Op het eerste plaatje halen vader en dochter een bos bloemen. Vervolgens komen ze bij opa in het ziekenhuis aan. Op het derde plaatje drinken ze samen een kopje thee terwijl opa in bed zit.",
    "answerPoints": [
      "Describe buying flowers at the flower shop (picture 1)",
      "Describe entering the hospital room and greeting grandpa (picture 2)",
      "Describe sitting by the bed, drinking tea, and talking together (picture 3)"
    ],
    "sentenceStarter": "Eerst kopen zij ... Daarna lopen zij ... Tot slot ...",
    "grammarTip": "Plural subject ('Mila en haar vader' / 'zij') always takes the full verb ending '-en': 'kopen', 'lopen', 'drinken', 'praten'.",
    "pronunciationTip": "Listen to 'gezellig' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "eerst",
      "daarna",
      "tot slot",
      "bloemen",
      "winkel",
      "ziekenhuis",
      "opa",
      "bed",
      "thee",
      "praten",
      "samen"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-grandpa-1-flowers.svg",
        "src": "images/a2-community/vv-grandpa-1-flowers.svg",
        "alt": "Mila en haar vader kopen bloemen bij een bloemenwinkel."
      },
      {
        "svg": "images/a2-community/vv-grandpa-2-greet.svg",
        "src": "images/a2-community/vv-grandpa-2-greet.svg",
        "alt": "Zij lopen de ziekenhuiskamer binnen en begroeten opa in bed."
      },
      {
        "svg": "images/a2-community/vv-grandpa-3-tea.svg",
        "src": "images/a2-community/vv-grandpa-3-tea.svg",
        "alt": "Zij zitten naast opa's bed, drinken thee en praten gezellig."
      }
    ]
  },
  {
    "id": "community-va-04",
    "type": "vraagAntwoord",
    "domain": "GP Appointments",
    "promptNL": "Ik bel altijd om acht uur 's ochtends als ik ziek ben. Wanneer belt u de huisarts voor een afspraak? Vertel ook wat u tegen de assistente zegt.",
    "promptNLShort": "De huisarts bellen",
    "modelAnswer": "Ik bel de huisarts ook vroeg in de ochtend, omdat ik dan meestal dezelfde dag terechtkan. Tegen de assistente zeg ik mijn naam, mijn geboortedatum en welke klachten ik heb.",
    "alternativeAnswer": "Meestal bel ik om half negen naar de praktijk. Ik leg aan de assistente uit dat ik koorts en keelpijn heb, en ik vraag of ik vandaag kan langskomen.",
    "answerPoints": [
      "Say when you call the GP for an appointment",
      "Say what information you tell the assistant on the phone"
    ],
    "sentenceStarter": "Ik bel de huisarts om ..., want ... Tegen de assistente zeg ik ...",
    "grammarTip": "Use 'omdat' to push the verb to the end ('omdat ik dan terechtkan'). Notice inversion after 'Tegen de assistente': 'Tegen de assistente zeg ik...'.",
    "pronunciationTip": "Listen to 'huisarts' and 'huis' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "bel",
      "huisarts",
      "assistente",
      "ochtend",
      "half negen",
      "klachten",
      "afspraak",
      "praktijk"
    ],
    "minWords": 12,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-va-05",
    "type": "vraagAntwoord",
    "domain": "GP Appointments",
    "promptNL": "U zit bij de huisarts en u heeft al drie dagen hoofdpijn en hoest. Wat vertelt u aan de huisarts? Stel ook een vraag aan de huisarts.",
    "promptNLShort": "Klachten vertellen aan de huisarts",
    "modelAnswer": "Ik vertel dat ik al drie dagen veel hoofdpijn heb en 's nachts slecht slaap door het hoesten. Daarna vraag ik: Kunt u kijken wat er aan de hand is, en wat kan ik het beste doen?",
    "alternativeAnswer": "Dokter, ik heb sinds maandag erge hoofdpijn en ik moet steeds hoesten. Moet ik veel water drinken en rusten, of heb ik een medicijn nodig?",
    "answerPoints": [
      "Tell the GP your symptoms and how long you have had them",
      "Ask the GP a clear question about what to do or expect"
    ],
    "sentenceStarter": "Ik heb al drie dagen ... Kunt u mij vertellen ...?",
    "grammarTip": "To say how long a symptom has lasted up to now, Dutch uses present tense + 'al': 'Ik heb al drie dagen hoofdpijn' (not past tense!).",
    "pronunciationTip": "Listen to 'hoesten' and 'boot' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "huisarts",
      "dokter",
      "hoofdpijn",
      "hoesten",
      "kunt",
      "doen",
      "medicijn",
      "dagen"
    ],
    "minWords": 12,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-va-06",
    "type": "vraagAntwoord",
    "domain": "GP Appointments",
    "promptNL": "In Nederland gaat u eerst naar de huisarts voordat u naar het ziekenhuis gaat. Waarom is dat zo denkt u? Vertel ook hoe u een afspraak bij uw huisarts maakt.",
    "promptNLShort": "Verwijzing en afspraak bij de huisarts",
    "modelAnswer": "Mensen gaan eerst naar de huisarts, omdat de huisarts kan kijken of een ziekenhuis echt nodig is. Als het nodig is, geeft de dokter een verwijsbrief. Ik maak zelf meestal een afspraak via de telefoon.",
    "alternativeAnswer": "De huisarts helpt vaak direct bij kleine klachten, want dan blijft het ziekenhuis vrij voor spoedgevallen. Ik maak een afspraak via internet op de website van mijn praktijk.",
    "answerPoints": [
      "Explain why patients visit the GP before going to the hospital",
      "Say how you make an appointment with your GP"
    ],
    "sentenceStarter": "Mensen gaan eerst naar de huisarts, omdat ... Ik maak een afspraak ...",
    "grammarTip": "Contrast 'eerst' (first) and 'als het nodig is' (if needed) with V2 inversion: 'Als het nodig is, geeft de dokter...'.",
    "pronunciationTip": "Listen to 'verwijsbrief' and 'ver-' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "eerst",
      "huisarts",
      "ziekenhuis",
      "nodig",
      "verwijsbrief",
      "afspraak",
      "telefoon",
      "website",
      "internet",
      "klachten"
    ],
    "minWords": 14,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-pb-04",
    "type": "plaatjesBeschrijven",
    "domain": "GP Appointments",
    "promptNL": "Kijk naar het plaatje. Dit is Thomas. Hoe voelt Thomas zich en wat ziet u op de tafel? Vertel ook wat hij nu het beste kan doen. Gebruik het plaatje.",
    "promptNLShort": "Thomas is ziek thuis",
    "modelAnswer": "Thomas voelt zich ziek, want hij zit onder een deken en heeft een thermometer met koorts. Op de tafel staan een doos zakdoekjes en een warme kop thee. Hij kan nu het beste uitrusten en eventueel de huisarts bellen.",
    "alternativeAnswer": "Op het plaatje is Thomas verkouden en heeft hij koorts. Naast hem op de tafel liggen tissues en warme thee. Omdat hij zich niet lekker voelt, moet hij thuis blijven en veel drinken.",
    "answerPoints": [
      "Describe how Thomas feels (sick, fever with thermometer, under a blanket)",
      "Describe what is on the table (tissues and hot tea)",
      "Suggest what he should do (rest, drink tea, or call the GP)"
    ],
    "sentenceStarter": "Thomas voelt zich ... Op de tafel staan ... Hij kan nu het beste ...",
    "grammarTip": "Reflexive verb 'zich voelen': 'Thomas voelt zich ziek.' Notice 'op de tafel staan...' puts the plural verb 'staan' before the subjects ('een doos... en een kop...').",
    "pronunciationTip": "Listen to 'koorts' and 'zakdoekjes' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "ziek",
      "koorts",
      "tafel",
      "thee",
      "thuis",
      "drinken",
      "rusten",
      "thermometer"
    ],
    "minWords": 14,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-gp-sick-couch.svg",
        "src": "images/a2-community/pb-gp-sick-couch.svg",
        "alt": "Thomas zit op de bank onder een deken met een thermometer met hoge koorts, en op de tafel staan zakdoekjes en warme thee."
      }
    ]
  },
  {
    "id": "community-pb-05",
    "type": "plaatjesBeschrijven",
    "domain": "GP Appointments",
    "promptNL": "Kijk naar het plaatje. Dit is Layla. Waar is zij en wat vertelt zij aan de dokter? Vertel ook wat de dokter doet. Gebruik het plaatje.",
    "promptNLShort": "Layla bij de huisarts",
    "modelAnswer": "Layla is in de spreekkamer bij de huisarts. Zij wijst naar haar keel, want zij heeft waarschijnlijk keelpijn. De dokter luistert aandachtig en typt informatie op zijn laptop.",
    "alternativeAnswer": "Op het plaatje praat Layla met haar huisarts aan het bureau. Ze laat zien dat haar keel pijn doet. De huisarts kijkt naar haar en schrijft aantekeningen op de computer.",
    "answerPoints": [
      "Say where Layla is (in the GP's consulting room)",
      "Say what problem she is showing (pointing to her throat / sore throat)",
      "Say what the doctor is doing (listening / typing on laptop)"
    ],
    "sentenceStarter": "Layla is bij ... Zij wijst naar ... De dokter ...",
    "grammarTip": "Notice the preposition with body pain: 'pijn aan haar keel' or compound noun 'keelpijn'. Use 'waarschijnlijk' (probably) to describe what you infer from a picture.",
    "pronunciationTip": "Listen to 'keelpijn' and 'keel' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "huisarts",
      "dokter",
      "keel",
      "keelpijn",
      "spreekkamer",
      "laptop",
      "computer",
      "praat"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-gp-consultation.svg",
        "src": "images/a2-community/pb-gp-consultation.svg",
        "alt": "Layla zit in de spreekkamer en wijst naar haar keel terwijl de huisarts aan een bureau met een laptop luistert."
      }
    ]
  },
  {
    "id": "community-pb-06",
    "type": "plaatjesBeschrijven",
    "domain": "GP Appointments",
    "promptNL": "Kijk naar het plaatje. Wat doet Karim en hoe laat is het? Vertel ook waarom hij waarschijnlijk belt. Gebruik het plaatje.",
    "promptNLShort": "Karim belt voor een afspraak",
    "modelAnswer": "Karim zit thuis op een stoel en belt met zijn telefoon terwijl hij naar een kalender kijkt. Op de klok is het kwart over acht in de ochtend. Hij belt waarschijnlijk de huisarts om een afspraak te maken.",
    "alternativeAnswer": "Op het plaatje is het kwart over acht en Karim heeft zijn telefoon aan zijn oor. Hij kijkt naar de maandag op de kalender. Hij belt waarschijnlijk de huisarts, omdat hij een dag voor een controle of afspraak wil kiezen.",
    "answerPoints": [
      "Say what Karim is doing (calling on the phone while looking at a calendar)",
      "State the time shown on the clock (8:15)",
      "Give a plausible reason why he is calling (booking a GP appointment)"
    ],
    "sentenceStarter": "Karim belt ... Op de klok is het ... Hij belt waarschijnlijk om ...",
    "grammarTip": "Use 'om ... te + infinitive' to express purpose: 'Hij belt om een afspraak te maken.' Notice 'te' goes right before the final verb.",
    "pronunciationTip": "Listen to 'kwart over acht' and 'kalender' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "belt",
      "telefoon",
      "kalender",
      "kwart over acht",
      "huisarts",
      "afspraak",
      "kijkt",
      "klok"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-gp-phone-calendar.svg",
        "src": "images/a2-community/pb-gp-phone-calendar.svg",
        "alt": "Karim zit met een telefoon aan zijn oor en kijkt naar een kalender naast een klok die op kwart over acht staat."
      }
    ]
  },
  {
    "id": "community-ku-04",
    "type": "kiezenUitleggen",
    "domain": "GP Appointments",
    "promptNL": "Kijk naar de plaatjes. U wilt een afspraak maken bij de huisarts. Hoe maakt u het liefst een afspraak? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Bellen of online afspreken?",
    "choicePrompt": "Kies: bellen met de telefoon of online via de laptop",
    "modelAnswer": "Ik maak liever een afspraak door te bellen. Als ik direct met de assistente praat, kan ik mijn klachten uitleggen en meteen een goede tijd kiezen.",
    "alternativeAnswer": "Ik maak liever online een afspraak op de laptop, want dan hoef ik niet aan de telefoon te wachten. Ik zie op het scherm meteen welke tijden vrij zijn.",
    "answerPoints": [
      "Choose either phone call or online booking",
      "Explain why you prefer that method"
    ],
    "sentenceStarter": "Ik maak liever een afspraak via ..., want ...",
    "grammarTip": "Notice 'hoeven + niet + te + infinitive' for 'don't have to': 'Ik hoef niet te wachten.' Never use 'moeten' for 'don't have to'—use 'hoeven niet te'!",
    "pronunciationTip": "Listen to 'telefoon' and 'online' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "bellen",
      "telefoon",
      "online",
      "laptop",
      "afspraak",
      "assistente",
      "wachten",
      "tijd",
      "liever",
      "scherm"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-gp-phone.svg",
        "src": "images/a2-community/ku-gp-phone.svg",
        "alt": "Een hand houdt een telefoon vast om te bellen."
      },
      {
        "svg": "images/a2-community/ku-gp-online.svg",
        "src": "images/a2-community/ku-gp-online.svg",
        "alt": "Een laptop met een kalender om online een afspraak te kiezen."
      }
    ]
  },
  {
    "id": "community-ku-05",
    "type": "kiezenUitleggen",
    "domain": "GP Appointments",
    "promptNL": "Kijk naar de plaatjes. U kunt kiezen tussen twee tijden bij de huisarts. Welke tijd kiest u liever? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Afspraak om half negen of vier uur?",
    "choicePrompt": "Kies: om half negen 's ochtends of om vier uur 's middags",
    "modelAnswer": "Ik kies liever de afspraak om half negen in de ochtend. Dan hoef ik niet de hele dag te wachten, en daarna kan ik nog naar mijn werk gaan.",
    "alternativeAnswer": "Ik ga liever om vier uur in de middag naar de huisarts, omdat ik 's ochtends druk ben met de kinderen. Om vier uur is de school al uit.",
    "answerPoints": [
      "Choose either 08:30 in the morning or 16:00 in the afternoon",
      "Explain why that time fits your day better"
    ],
    "sentenceStarter": "Ik kies liever voor ..., omdat ...",
    "grammarTip": "Remember Dutch clock time: 'half negen' = 08:30 (halfway to 9). Use ''s ochtends' (in the morning) and ''s middags' (in the afternoon) for habitual or general times.",
    "pronunciationTip": "Listen to 's ochtends' and 'ochtends' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "half negen",
      "vier uur",
      "ochtend",
      "middag",
      "afspraak",
      "liever",
      "werk",
      "wachten",
      "kinderen",
      "kies"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-gp-time-morning.svg",
        "src": "images/a2-community/ku-gp-time-morning.svg",
        "alt": "Een klok op half negen met een opkomende ochtendzon."
      },
      {
        "svg": "images/a2-community/ku-gp-time-afternoon.svg",
        "src": "images/a2-community/ku-gp-time-afternoon.svg",
        "alt": "Een klok op vier uur in de namiddag."
      }
    ]
  },
  {
    "id": "community-ku-06",
    "type": "kiezenUitleggen",
    "domain": "GP Appointments",
    "promptNL": "Kijk naar de plaatjes. U bent een beetje verkouden en heeft lichte keelpijn. Wat doet u liever eerst? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Thuis uitrusten of naar de huisarts?",
    "choicePrompt": "Kies: thuis uitrusten met thee of naar de huisarts gaan",
    "modelAnswer": "Ik rust liever eerst thuis uit met warme thee. Een gewone verkoudheid gaat na een paar dagen vaak vanzelf over, dus ik hoef niet meteen naar de dokter.",
    "alternativeAnswer": "Ik ga liever toch naar de huisarts als ik pijn heb, want ik wil zeker weten dat het niet erger wordt. De dokter kan even naar mijn keel kijken.",
    "answerPoints": [
      "Choose either resting at home with tea or going directly to the GP",
      "Give a sensible reason for your choice"
    ],
    "sentenceStarter": "Ik ... liever eerst, want ...",
    "grammarTip": "Separable verb 'uitrusten': 'Ik rust thuis uit.' Use 'vanzelf overgaan' (go away on its own) for mild everyday complaints.",
    "pronunciationTip": "Listen to 'verkoudheid' and 'keel' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "thuis",
      "thee",
      "uitrusten",
      "rust",
      "huisarts",
      "dokter",
      "verkouden",
      "keel",
      "liever",
      "dagen"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-gp-rest-tea.svg",
        "src": "images/a2-community/ku-gp-rest-tea.svg",
        "alt": "Thuis uitrusten op de bank met een warme kop thee."
      },
      {
        "svg": "images/a2-community/ku-gp-clinic-door.svg",
        "src": "images/a2-community/ku-gp-clinic-door.svg",
        "alt": "Naar de deur van de huisartsenpraktijk lopen."
      }
    ]
  },
  {
    "id": "community-vv-04",
    "type": "verhaalVertellen",
    "domain": "GP Appointments",
    "promptNL": "Kijk naar de plaatjes. Yasmin wordt 's ochtends ziek wakker. Vertel wat zij doet van het begin tot het einde. Gebruik alle plaatjes.",
    "promptNLShort": "Yasmin gaat naar de huisarts",
    "modelAnswer": "Eerst wordt Yasmin wakker met keelpijn en koorts op de thermometer. Daarna belt zij de huisartsenpraktijk om een afspraak te maken. Tot slot zit zij in de spreekkamer en praat zij met de huisarts.",
    "alternativeAnswer": "Op het eerste plaatje voelt Yasmin zich ziek en meet haar koorts. Vervolgens belt ze de dokter met haar telefoon. Op het laatste plaatje onderzoekt de huisarts haar in de praktijk.",
    "answerPoints": [
      "Describe Yasmin waking up sick with fever (picture 1)",
      "Describe calling the GP clinic on her phone (picture 2)",
      "Describe talking with the GP in the consulting room (picture 3)"
    ],
    "sentenceStarter": "Eerst wordt Yasmin wakker ... Daarna belt zij ... Tot slot ...",
    "grammarTip": "Use present tense consistently for picture stories: 'wordt wakker', 'belt', 'praat'. Notice 'wakker worden' splits in main clauses: 'Yasmin wordt wakker.'",
    "pronunciationTip": "Listen to 'thermometer' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "wakker",
      "koorts",
      "belt",
      "telefoon",
      "huisarts",
      "dokter",
      "spreekkamer",
      "praktijk"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-gp-1-fever.svg",
        "src": "images/a2-community/vv-gp-1-fever.svg",
        "alt": "Yasmin zit in bed met een deken, een thermometer en rode wangen van de koorts."
      },
      {
        "svg": "images/a2-community/vv-gp-2-call.svg",
        "src": "images/a2-community/vv-gp-2-call.svg",
        "alt": "Yasmin belt de huisarts met haar telefoon."
      },
      {
        "svg": "images/a2-community/vv-gp-3-doctor.svg",
        "src": "images/a2-community/vv-gp-3-doctor.svg",
        "alt": "Yasmin zit op een stoel bij de huisarts en praat over haar klachten."
      }
    ]
  },
  {
    "id": "community-vv-05",
    "type": "verhaalVertellen",
    "domain": "GP Appointments",
    "promptNL": "Kijk naar de plaatjes. De kleine Adam heeft oorpijn. Vertel wat er op de drie plaatjes gebeurt. Gebruik alle plaatjes.",
    "promptNLShort": "Adam heeft oorpijn",
    "modelAnswer": "Eerst zit Adam aan tafel en houdt zijn hand tegen zijn oor, want hij heeft oorpijn. Daarna gaat hij samen met zijn moeder naar de wachtkamer van de huisarts. Als laatste kijkt de dokter met een lampje in zijn oor en lacht Adam weer opgelucht.",
    "alternativeAnswer": "Op het eerste plaatje heeft het jongetje veel pijn aan zijn oor. Vervolgens loopt zijn moeder met hem naar de praktijk. Op het derde plaatje controleert de huisarts het oor van Adam.",
    "answerPoints": [
      "Describe Adam holding his ear in pain at the table (picture 1)",
      "Describe mother and Adam arriving in the GP waiting room (picture 2)",
      "Describe the GP checking Adam's ear with a light and Adam feeling relieved (picture 3)"
    ],
    "sentenceStarter": "Eerst heeft Adam ... Daarna gaat hij met ... Als laatste ...",
    "grammarTip": "Notice 'pijn aan zijn oor' vs compound 'oorpijn'. After 'daarna' and 'als laatste', invert subject and verb: 'gaat hij', 'kijkt de dokter'.",
    "pronunciationTip": "Listen to 'oorpijn' and 'moeder' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "oor",
      "pijn",
      "moeder",
      "praktijk",
      "wachtkamer",
      "dokter",
      "huisarts",
      "lampje"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-ear-1-pain.svg",
        "src": "images/a2-community/vv-ear-1-pain.svg",
        "alt": "Een jongen zit aan tafel en houdt zijn hand op zijn pijnlijke oor."
      },
      {
        "svg": "images/a2-community/vv-ear-2-waiting.svg",
        "src": "images/a2-community/vv-ear-2-waiting.svg",
        "alt": "Moeder en zoon lopen samen de wachtkamer van de huisarts binnen."
      },
      {
        "svg": "images/a2-community/vv-ear-3-check.svg",
        "src": "images/a2-community/vv-ear-3-check.svg",
        "alt": "De huisarts kijkt met een lampje in het oor van de jongen die opgelucht glimlacht."
      }
    ]
  },
  {
    "id": "community-vv-06",
    "type": "verhaalVertellen",
    "domain": "GP Appointments",
    "promptNL": "Kijk naar de plaatjes. Eva is net bij de huisarts geweest. Vertel wat zij doet. Gebruik alle plaatjes.",
    "promptNLShort": "Na het bezoek aan de huisarts",
    "modelAnswer": "Eerst krijgt Eva een briefje met advies van de huisarts in de spreekkamer. Daarna loopt zij naar buiten in de frisse lucht. Tot slot rust zij thuis op de bank uit met een warme kop thee.",
    "alternativeAnswer": "Op het eerste plaatje geeft de dokter Eva informatie mee. Vervolgens wandelt zij rustig over straat terug naar huis. Op het derde plaatje zit ze onder een deken en drinkt thee.",
    "answerPoints": [
      "Describe receiving advice/paper note from the GP (picture 1)",
      "Describe walking outside from the clinic (picture 2)",
      "Describe resting on the couch at home with tea (picture 3)"
    ],
    "sentenceStarter": "Eerst krijgt Eva ... Daarna loopt zij ... Tot slot ...",
    "grammarTip": "Use 'naar buiten lopen' (walk outside) and 'naar huis gaan' (go home). Notice 'uitrusten' separates: 'rust zij ... uit'.",
    "pronunciationTip": "Listen to 'advies' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "huisarts",
      "dokter",
      "briefje",
      "straat",
      "thuis",
      "bank",
      "thee",
      "rust"
    ],
    "minWords": 15,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-aftergp-1-note.svg",
        "src": "images/a2-community/vv-aftergp-1-note.svg",
        "alt": "De huisarts geeft een briefje met advies aan Eva."
      },
      {
        "svg": "images/a2-community/vv-aftergp-2-walk.svg",
        "src": "images/a2-community/vv-aftergp-2-walk.svg",
        "alt": "Eva loopt uit de praktijk de zonnige straat op."
      },
      {
        "svg": "images/a2-community/vv-aftergp-3-rest.svg",
        "src": "images/a2-community/vv-aftergp-3-rest.svg",
        "alt": "Eva rust thuis op de bank uit met een kop thee."
      }
    ]
  },
  {
    "id": "community-va-07",
    "type": "vraagAntwoord",
    "domain": "Pharmacy",
    "promptNL": "Ik ga straks mijn medicijnen ophalen bij de apotheek. Wat neemt u mee als u medicijnen ophaalt? Vertel ook welke vraag u aan de apotheker stelt.",
    "promptNLShort": "Medicijnen ophalen bij de apotheek",
    "modelAnswer": "Als ik naar de apotheek ga, neem ik altijd mijn identiteitskaart en mijn zorgpas mee. Aan de apotheker vraag ik: Hoe vaak per dag moet ik dit medicijn innemen en moet ik dat voor of na het eten doen?",
    "alternativeAnswer": "Ik neem mijn paspoort, mijn zorgpas en soms het papieren recept mee naar de apotheek. Ik vraag meestal aan de medewerker hoe lang ik de tabletten moet gebruiken.",
    "answerPoints": [
      "Say what you bring when picking up medicine at the pharmacy",
      "State a practical question you ask the pharmacist"
    ],
    "sentenceStarter": "Als ik naar de apotheek ga, neem ik ... mee. Ik vraag aan de apotheker: ...",
    "grammarTip": "Notice 'Als ik naar de apotheek ga, neem ik...': the 'als'-clause sends 'ga' to the end, and the main clause starts immediately with the verb 'neem' (inversion!).",
    "pronunciationTip": "Listen to 'apotheek' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "apotheek",
      "medicijnen",
      "medicijn",
      "zorgpas",
      "meenemen",
      "neem",
      "vraag",
      "tabletten"
    ],
    "minWords": 14,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-va-08",
    "type": "vraagAntwoord",
    "domain": "Pharmacy",
    "promptNL": "Thuis bewaar ik mijn medicijnen in een hoge kast in de badkamer. Waar bewaart u uw medicijnen thuis? Vertel ook waarom u ze daar bewaart.",
    "promptNLShort": "Medicijnen veilig bewaren",
    "modelAnswer": "Thuis bewaar ik mijn medicijnen in een afgesloten kast in de keuken. Ik leg ze hoog weg, omdat kleine kinderen er dan niet bij kunnen.",
    "alternativeAnswer": "Ik bewaar mijn medicijnen op een droge en donkere plek in de slaapkamer, want daar is het niet te warm en niet vochtig. Zo blijven de tabletten goed.",
    "answerPoints": [
      "Say where you keep your medicines at home",
      "Explain why you keep them in that place"
    ],
    "sentenceStarter": "Thuis bewaar ik mijn medicijnen in ..., omdat ...",
    "grammarTip": "Fronting a place adverb ('Thuis') triggers V2 inversion: 'Thuis bewaar ik...'. Remember 'bewaren' means to store/keep in a place.",
    "pronunciationTip": "Listen to 'bewaren' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "bewaar",
      "medicijnen",
      "kast",
      "keuken",
      "slaapkamer",
      "kinderen",
      "tabletten",
      "warm"
    ],
    "minWords": 12,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-va-09",
    "type": "vraagAntwoord",
    "domain": "Pharmacy",
    "promptNL": "U bent in de apotheek en u heeft last van een verstopte neus. U heeft geen recept. Wat zegt en vraagt u tegen de medewerker?",
    "promptNLShort": "Advies vragen bij de apotheek",
    "modelAnswer": "Goedemiddag, ik ben verkouden en mijn neus zit helemaal dicht. Heeft u misschien een neusspray zonder recept, en hoe vaak mag ik die per dag gebruiken?",
    "alternativeAnswer": "Hallo, ik heb veel last van een verstopte neus. Kunt u mij vertellen welk middel ik kan kopen en of dat goed samenwerkt met andere tabletten?",
    "answerPoints": [
      "Explain your symptom (blocked/stuffy nose) without a prescription",
      "Ask the pharmacy worker for a suitable over-the-counter option or how to use it"
    ],
    "sentenceStarter": "Goedemiddag, ik heb last van ... Heeft u ... en hoe vaak ...?",
    "grammarTip": "Yes/no questions start directly with the verb: 'Heeft u...?' and 'Mag ik...?'. Question-word questions put the verb second: 'Hoe vaak mag ik...?'",
    "pronunciationTip": "Listen to 'neus' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "neus",
      "last",
      "verstopte",
      "verkouden",
      "recept",
      "neusspray",
      "kunt",
      "heeft",
      "kopen",
      "gebruiken"
    ],
    "minWords": 12,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-pb-07",
    "type": "plaatjesBeschrijven",
    "domain": "Pharmacy",
    "promptNL": "Kijk naar het plaatje. Dit is meneer Bakker bij de apotheek. Wat krijgt hij van de apotheker en wat laat hij zien? Vertel ook waar u ziet dat dit een apotheek is. Gebruik het plaatje.",
    "promptNLShort": "Aan de balie van de apotheek",
    "modelAnswer": "Meneer Bakker krijgt een wit papieren zakje en een doosje medicijnen van de apotheker. Hij houdt zijn identiteitskaart omhoog om zijn naam te laten zien. Op de muur achter de balie hangt een groen kruis en staan veel doosjes op de planken.",
    "alternativeAnswer": "Op het plaatje geeft de medewerker achter de balie een medicijndoosje in een zakje aan de klant. De klant toont zijn pasje. Je ziet aan het groene kruis en de kasten vol medicijnen dat ze in de apotheek zijn.",
    "answerPoints": [
      "Say what Mr. Bakker receives (white bag and medicine box)",
      "Say what he shows (ID card)",
      "Describe visual clues showing it is a pharmacy (green cross, shelves of medicine boxes)"
    ],
    "sentenceStarter": "Meneer Bakker krijgt ... Hij laat zijn ... zien. Je ziet aan het ... dat ...",
    "grammarTip": "Notice V2 inversion after 'Op de muur achter de balie': 'Op de muur ... hangt een groen kruis'. One verb serves both items or repeat cleanly.",
    "pronunciationTip": "Listen to 'doosje' and 'kruis' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "apotheek",
      "apotheker",
      "zakje",
      "doosje",
      "medicijnen",
      "identiteitskaart",
      "pasje",
      "groen kruis",
      "planken",
      "balie"
    ],
    "minWords": 14,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-pharmacy-counter.svg",
        "src": "images/a2-community/pb-pharmacy-counter.svg",
        "alt": "Een apotheker achter een balie met groen kruis en medicijnkasten geeft een wit zakje en een doosje aan een man met een identiteitskaart."
      }
    ]
  },
  {
    "id": "community-pb-08",
    "type": "plaatjesBeschrijven",
    "domain": "Pharmacy",
    "promptNL": "Kijk naar het plaatje. Dit is Fatima. Waar is zij, wat heeft zij in haar hand en wat ziet zij op het scherm? Gebruik het plaatje.",
    "promptNLShort": "Wachten op nummer 24",
    "modelAnswer": "Fatima zit in de wachtruimte van de apotheek. Zij heeft een bonnetje met nummer vierentwintig in haar hand. Op het scherm aan de muur staat ook nummer vierentwintig, dus het is nu haar beurt.",
    "alternativeAnswer": "Op het plaatje wacht een vrouw op een bankje bij de apotheek. Ze kijkt omhoog naar het bord waar het getal vierentwintig brandt. Omdat hetzelfde nummer op haar kaartje staat, mag ze naar de balie lopen.",
    "answerPoints": [
      "Say where Fatima is (pharmacy waiting area)",
      "Say what she is holding (ticket number 24)",
      "Say what is on the screen (number 24, so it is her turn)"
    ],
    "sentenceStarter": "Fatima zit in ... Zij heeft ... in haar hand. Op het scherm staat ...",
    "grammarTip": "Dutch numbers above 20 put the ones digit BEFORE the tens: 'vier-en-twintig' (24 = four-and-twenty). Use 'het is haar beurt' for 'it's her turn'.",
    "pronunciationTip": "Listen to 'beurt' and 'vierentwintig' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "apotheek",
      "wacht",
      "bonnetje",
      "kaartje",
      "nummer",
      "vierentwintig",
      "24",
      "scherm",
      "beurt",
      "bankje"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-pharmacy-queue.svg",
        "src": "images/a2-community/pb-pharmacy-queue.svg",
        "alt": "Fatima zit op een bankje in de apotheek met kaartje 24 in haar hand terwijl op het scherm nummer 24 verschijnt."
      }
    ]
  },
  {
    "id": "community-pb-09",
    "type": "plaatjesBeschrijven",
    "domain": "Pharmacy",
    "promptNL": "Kijk naar het plaatje. Dit is Lucas in zijn keuken. Wat doet hij en wat staat er op tafel? Vertel ook waarom dat belangrijk is. Gebruik het plaatje.",
    "promptNLShort": "Etiket lezen voor het innemen",
    "modelAnswer": "Lucas leest het etiket op een flesje of doosje medicijnen aan de keukentafel. Op tafel staan ook een glas water en een bord met brood. Het etiket lezen is belangrijk, want dan weet hij precies hoeveel en wanneer hij het medicijn moet nemen.",
    "alternativeAnswer": "Op de afbeelding kijkt een man goed naar het doosje van zijn medicijn naast zijn ontbijt. Op de tafel staan ook brood en een glas water. Hij controleert het etiket, omdat het belangrijk is om de juiste hoeveelheid in te nemen.",
    "answerPoints": [
      "Say what Lucas is doing (reading the medicine label)",
      "Name the items on the table (glass of water and plate with bread)",
      "Explain why reading the label is important"
    ],
    "sentenceStarter": "Lucas leest ... Op tafel staan ... Dat is belangrijk, want ...",
    "grammarTip": "Notice infinitive with 'om ... te': 'om de juiste hoeveelheid in te nemen'. With separable verbs like 'innemen', 'te' sits right between 'in' and 'nemen'!",
    "pronunciationTip": "Listen to 'etiket' and 'belangrijk' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "etiket",
      "medicijn",
      "doosje",
      "water",
      "brood",
      "tafel",
      "belangrijk",
      "leest"
    ],
    "minWords": 14,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-pharmacy-label-table.svg",
        "src": "images/a2-community/pb-pharmacy-label-table.svg",
        "alt": "Lucas leest aan de keukentafel het etiket op een medicijndoosje naast een glas water en brood op een bord."
      }
    ]
  },
  {
    "id": "community-ku-07",
    "type": "kiezenUitleggen",
    "domain": "Pharmacy",
    "promptNL": "Kijk naar de plaatjes. U heeft nieuwe medicijnen nodig van de apotheek. Hoe krijgt u uw medicijnen liever? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Ophalen of thuisbezorgen?",
    "choicePrompt": "Kies: zelf ophalen bij de apotheek of thuis laten bezorgen",
    "modelAnswer": "Ik haal mijn medicijnen liever zelf op bij de apotheek. Dan kan ik meteen een vraag stellen aan de apotheker als iets niet duidelijk is.",
    "alternativeAnswer": "Ik laat mijn medicijnen liever thuis bezorgen, omdat ik dan niet de deur uit hoef als ik ziek ben. Dat is heel handig en scheelt veel tijd.",
    "answerPoints": [
      "Choose either picking up at the pharmacy or home delivery",
      "Give a clear reason why you prefer that option"
    ],
    "sentenceStarter": "Ik ... mijn medicijnen liever ..., want ...",
    "grammarTip": "Compare 'ophalen' (pick up—separable: 'Ik haal ... op') with 'laten bezorgen' (have delivered: 'Ik laat ... bezorgen').",
    "pronunciationTip": "Listen to 'bezorgen' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "ophalen",
      "haal",
      "apotheek",
      "thuis",
      "bezorgen",
      "medicijnen",
      "liever",
      "vraag",
      "ziek",
      "handig"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-pharm-pickup.svg",
        "src": "images/a2-community/ku-pharm-pickup.svg",
        "alt": "Zelf naar de apotheek lopen om een tasje medicijnen op te halen."
      },
      {
        "svg": "images/a2-community/ku-pharm-delivery.svg",
        "src": "images/a2-community/ku-pharm-delivery.svg",
        "alt": "Een bezorger geeft een apotheekpakje aan de voordeur."
      }
    ]
  },
  {
    "id": "community-ku-08",
    "type": "kiezenUitleggen",
    "domain": "Pharmacy",
    "promptNL": "Kijk naar de plaatjes. U heeft last van keelpijn en hoest. Wat gebruikt u liever: hoestsiroop of tabletten? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Siroop of tabletten?",
    "choicePrompt": "Kies: siroop met een lepel of tabletten met water",
    "modelAnswer": "Ik neem liever tabletten met een glas water. Dat is snel en makkelijk om mee te nemen in mijn tas als ik werk.",
    "alternativeAnswer": "Ik neem liever siroop met een lepel, omdat ik grote pillen moeilijk kan doorslikken. Siroop voelt ook zacht voor mijn keel.",
    "answerPoints": [
      "Choose either cough syrup or tablets",
      "Explain why you prefer that form"
    ],
    "sentenceStarter": "Ik neem liever ..., want ...",
    "grammarTip": "Use 'om ... te + infinitive' for purpose/description: 'makkelijk om mee te nemen' (easy to take along). Notice 'te' splits 'meenemen' into 'mee te nemen'!",
    "pronunciationTip": "Listen to 'siroop' and 'tabletten' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "siroop",
      "lepel",
      "tabletten",
      "pillen",
      "water",
      "liever",
      "makkelijk",
      "keel",
      "slikken",
      "tas"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-pharm-syrup.svg",
        "src": "images/a2-community/ku-pharm-syrup.svg",
        "alt": "Een flesje siroop naast een volle lepel."
      },
      {
        "svg": "images/a2-community/ku-pharm-tablets.svg",
        "src": "images/a2-community/ku-pharm-tablets.svg",
        "alt": "Een strip tabletten naast een glas water."
      }
    ]
  },
  {
    "id": "community-ku-09",
    "type": "kiezenUitleggen",
    "domain": "Pharmacy",
    "promptNL": "Kijk naar de plaatjes. Wanneer gaat u liever naar de apotheek: op een rustige ochtend of aan het einde van de middag? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Rustige ochtend of drukke middag?",
    "choicePrompt": "Kies: 's ochtends als het rustig is of om kwart over vijf na het werk",
    "modelAnswer": "Ik ga liever op een rustige ochtend naar de apotheek. Dan staan er bijna geen mensen in de rij en ben ik heel snel aan de beurt.",
    "alternativeAnswer": "Ik ga meestal aan het einde van de middag om kwart over vijf, want overdag ben ik op mijn werk. Ook als het wat drukker is, vind ik dat geen probleem.",
    "answerPoints": [
      "Choose either the quiet morning or late afternoon (17:15)",
      "Explain why you prefer going at that time"
    ],
    "sentenceStarter": "Ik ga liever ... naar de apotheek, omdat ...",
    "grammarTip": "Presentative 'er': 'Er staan bijna geen mensen' (Almost no people are standing). When 'dan' is placed first, 'er' moves after the verb: 'Dan staan er...'.",
    "pronunciationTip": "Listen to 'drukker' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "ochtend",
      "middag",
      "rustig",
      "druk",
      "rij",
      "apotheek",
      "beurt",
      "werk",
      "liever",
      "kwart over vijf"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-pharm-quiet-morning.svg",
        "src": "images/a2-community/ku-pharm-quiet-morning.svg",
        "alt": "Een rustige apotheek in de ochtend met één klant aan de balie en klok op tien uur."
      },
      {
        "svg": "images/a2-community/ku-pharm-busy-evening.svg",
        "src": "images/a2-community/ku-pharm-busy-evening.svg",
        "alt": "Een drukke apotheek met een rij wachtende mensen en klok op kwart over vijf."
      }
    ]
  },
  {
    "id": "community-vv-07",
    "type": "verhaalVertellen",
    "domain": "Pharmacy",
    "promptNL": "Kijk naar de plaatjes. Amir haalt een recept op bij de apotheek. Vertel wat er op de plaatjes gebeurt. Gebruik alle plaatjes.",
    "promptNLShort": "Amir bij de apotheek",
    "modelAnswer": "Eerst loopt Amir de apotheek binnen met zijn recept in zijn hand. Daarna pakt hij een bonnetje en wacht hij even op een stoel. Tot slot legt de apotheker uit wanneer hij de pillen moet nemen en geeft hem het tasje mee.",
    "alternativeAnswer": "Op het eerste plaatje gaat Amir naar binnen bij de apotheek. Vervolgens zit hij in de wachthoek met een nummertje. Op het derde plaatje staat hij aan de balie en krijgt uitleg over zijn medicijn.",
    "answerPoints": [
      "Describe Amir entering the pharmacy with his prescription (picture 1)",
      "Describe waiting on a chair with a ticket (picture 2)",
      "Describe the pharmacist explaining the medicine box and handing over the bag (picture 3)"
    ],
    "sentenceStarter": "Eerst loopt Amir ... Daarna wacht hij ... Tot slot ...",
    "grammarTip": "Separable verb 'uitleggen' (to explain): 'De apotheker legt uit...' and 'meegeven' (to give along): 'geeft hem het tasje mee'.",
    "pronunciationTip": "Listen to 'recept' and 'uitleg' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "apotheek",
      "recept",
      "wacht",
      "balie",
      "uitleg",
      "medicijn",
      "stoel",
      "pillen"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-pharm-1-enter.svg",
        "src": "images/a2-community/vv-pharm-1-enter.svg",
        "alt": "Amir loopt met een recept de ingang van de apotheek met groen kruis binnen."
      },
      {
        "svg": "images/a2-community/vv-pharm-2-wait.svg",
        "src": "images/a2-community/vv-pharm-2-wait.svg",
        "alt": "Amir zit op een stoel te wachten met een nummerbriefje."
      },
      {
        "svg": "images/a2-community/vv-pharm-3-explain.svg",
        "src": "images/a2-community/vv-pharm-3-explain.svg",
        "alt": "De apotheker wijst naar een medicijndoosje en geeft een tasje aan Amir."
      }
    ]
  },
  {
    "id": "community-vv-08",
    "type": "verhaalVertellen",
    "domain": "Pharmacy",
    "promptNL": "Kijk naar de plaatjes. Yara neemt thuis haar medicijn. Vertel wat zij doet van het begin tot het einde. Gebruik alle plaatjes.",
    "promptNLShort": "Yara neemt haar medicijn",
    "modelAnswer": "Eerst eet Yara haar ontbijt met brood en thee aan tafel. Daarna neemt zij één tablet in met een vol glas water. Als laatste zet zij het doosje weer veilig hoog in de badkamerkast.",
    "alternativeAnswer": "Op het eerste plaatje ontbijt Yara rustig. Vervolgens slikt ze haar medicijn met water. Op het laatste plaatje bergt ze de medicijnen netjes op in een hoge kast.",
    "answerPoints": [
      "Describe Yara eating breakfast at the table (picture 1)",
      "Describe taking one tablet with a glass of water (picture 2)",
      "Describe putting the medicine box away in a high cabinet (picture 3)"
    ],
    "sentenceStarter": "Eerst eet Yara ... Daarna neemt zij ... Als laatste ...",
    "grammarTip": "Watch the two separable verbs here: 'innemen' ('neemt zij een tablet in') and 'opbergen' or 'wegzetten' ('zet zij het doosje weg').",
    "pronunciationTip": "Listen to 'ontbijt' and 'badkamerkast' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "ontbijt",
      "medicijn",
      "tablet",
      "water",
      "kast",
      "hoge",
      "hoog",
      "doosje"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-meds-1-breakfast.svg",
        "src": "images/a2-community/vv-meds-1-breakfast.svg",
        "alt": "Yara eet brood en drinkt thee aan de ontbijttafel."
      },
      {
        "svg": "images/a2-community/vv-meds-2-water.svg",
        "src": "images/a2-community/vv-meds-2-water.svg",
        "alt": "Yara neemt één tablet in met een vol glas water."
      },
      {
        "svg": "images/a2-community/vv-meds-3-cabinet.svg",
        "src": "images/a2-community/vv-meds-3-cabinet.svg",
        "alt": "Yara zet het medicijndoosje hoog in een kastje in de badkamer."
      }
    ]
  },
  {
    "id": "community-vv-09",
    "type": "verhaalVertellen",
    "domain": "Pharmacy",
    "promptNL": "Kijk naar de plaatjes. De heer Visser vindt oude medicijnen thuis. Vertel wat hij doet. Gebruik alle plaatjes.",
    "promptNLShort": "Oude medicijnen terugbrengen",
    "modelAnswer": "Eerst kijkt de heer Visser in zijn lade en vindt oude strips met pillen. Daarna stopt hij de oude medicijnen in een tas en fietst hij naar de apotheek. Tot slot levert hij de tas in bij de apotheker, zodat het netjes wordt opgeruimd.",
    "alternativeAnswer": "Op het eerste plaatje ziet meneer Visser medicijnen die niet meer goed zijn. Vervolgens gaat hij op de fiets naar de apotheek. Op het derde plaatje geeft hij de oude pillen terug aan de medewerker achter de balie.",
    "answerPoints": [
      "Describe finding old medicine strips in a drawer (picture 1)",
      "Describe putting them in a bag and cycling to the pharmacy (picture 2)",
      "Describe handing the old medicine over at the pharmacy counter (picture 3)"
    ],
    "sentenceStarter": "Eerst vindt hij ... Daarna fietst hij ... Tot slot ...",
    "grammarTip": "Separable verb 'inleveren' (hand in / return): 'Hij levert de tas in.' In the Netherlands, old medicines should be returned to the pharmacy, not thrown in regular trash.",
    "pronunciationTip": "Listen to 'oude' and 'medicijnen' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "eerst",
      "daarna",
      "tot slot",
      "oude",
      "lade",
      "pillen",
      "medicijnen",
      "tas",
      "fietst",
      "apotheek",
      "inleveren",
      "terug"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-return-1-drawer.svg",
        "src": "images/a2-community/vv-return-1-drawer.svg",
        "alt": "De heer Visser opent een lade en vindt oude pillenstrips."
      },
      {
        "svg": "images/a2-community/vv-return-2-bike.svg",
        "src": "images/a2-community/vv-return-2-bike.svg",
        "alt": "Hij fietst met een tas oude medicijnen in zijn fietsmand."
      },
      {
        "svg": "images/a2-community/vv-return-3-counter.svg",
        "src": "images/a2-community/vv-return-3-counter.svg",
        "alt": "Hij geeft de tas met oude medicijnen af bij de balie van de apotheek."
      }
    ]
  },
  {
    "id": "community-va-10",
    "type": "vraagAntwoord",
    "domain": "Dentist",
    "promptNL": "Ik ga twee keer per jaar naar de tandarts voor controle. Hoe vaak gaat u naar de tandarts? Vertel ook wat u elke dag doet voor gezonde tanden.",
    "promptNLShort": "Tandartscontrole en tanden poetsen",
    "modelAnswer": "Ik ga ook twee keer per jaar naar de tandarts voor een controle, omdat ik gaatjes wil voorkomen. Elke dag poets ik twee keer mijn tanden en drink ik vooral water.",
    "alternativeAnswer": "Ik ga één keer per jaar naar de tandarts voor controle. 's Ochtends en 's avonds poets ik twee minuten mijn tanden, en soms gebruik ik ook tandenstokers.",
    "answerPoints": [
      "Say how often you visit the dentist",
      "Say what you do every day to keep your teeth healthy"
    ],
    "sentenceStarter": "Ik ga ... keer per jaar naar de tandarts, want ... Elke dag ...",
    "grammarTip": "Notice V2 inversion after 'Elke dag': 'Elke dag poets ik mijn tanden' (not 'Elke dag ik poets'). Frequency uses 'keer per jaar' (times per year).",
    "pronunciationTip": "Listen to 'tandarts' and 'poetsen' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "tandarts",
      "keer",
      "jaar",
      "controle",
      "poets",
      "tanden",
      "elke dag",
      "water",
      "gezond",
      "gaatjes"
    ],
    "minWords": 12,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-va-11",
    "type": "vraagAntwoord",
    "domain": "Dentist",
    "promptNL": "U heeft sinds gisteren erge kiespijn en u wilt snel naar de tandarts. Wat zegt u als u belt? Stel ook een vraag over de afspraak.",
    "promptNLShort": "Bellen voor kiespijn",
    "modelAnswer": "Hallo, ik heb sinds gisteren veel kiespijn aan mijn rechterkant, want ik kan bijna niet eten. Wanneer kan ik vandaag of morgen langskomen voor een afspraak?",
    "alternativeAnswer": "Goedemorgen, ik heb erg veel last van mijn kies en het doet heel veel pijn. Heeft de tandarts vandaag nog een plek vrij, en moet ik mijn zorgpas meenemen?",
    "answerPoints": [
      "Explain on the phone that you have a toothache and since when",
      "Ask a question about when you can come in or what to bring"
    ],
    "sentenceStarter": "Hallo, ik heb sinds gisteren ... Wanneer kan ik ...?",
    "grammarTip": "Combine present tense with 'sinds gisteren' (since yesterday) for a pain that started yesterday and is still there: 'Ik heb sinds gisteren kiespijn.'",
    "pronunciationTip": "Listen to 'kiespijn' and 'kies' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "kiespijn",
      "kies",
      "pijn",
      "gisteren",
      "tandarts",
      "vandaag",
      "wanneer",
      "afspraak"
    ],
    "minWords": 12,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-va-12",
    "type": "vraagAntwoord",
    "domain": "Dentist",
    "promptNL": "U zit in de stoel bij de tandarts. Wat zegt u voordat de tandarts begint? En wat vraagt u als de controle klaar is?",
    "promptNLShort": "In de stoel bij de tandarts",
    "modelAnswer": "Voordat de tandarts begint, zeg ik dat ik een beetje zenuwachtig ben en pijn heb bij koud drinken. Als de controle klaar is, vraag ik: Zien mijn tanden er goed uit en wanneer moet ik terugkomen?",
    "alternativeAnswer": "Eerst vertel ik de tandarts dat alles goed gaat, maar dat ik soms gevoelige tanden heb. Daarna vraag ik of ik extra goed moet poetsen en wanneer de volgende controle is.",
    "answerPoints": [
      "Say what you tell the dentist before they begin",
      "Ask a question after the check-up is finished"
    ],
    "sentenceStarter": "Eerst zeg ik ... Daarna vraag ik ...",
    "grammarTip": "In subordinate clauses starting with 'Voordat...' or 'Als...', the verb goes to the end, and the main clause right after the comma starts with the verb: 'Voordat de tandarts begint, zeg ik...'.",
    "pronunciationTip": "Listen to 'zenuwachtig' and 'zenuw' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "tandarts",
      "pijn",
      "tanden",
      "vraag",
      "wanneer",
      "controle",
      "klaar",
      "poetsen"
    ],
    "minWords": 14,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-pb-10",
    "type": "plaatjesBeschrijven",
    "domain": "Dentist",
    "promptNL": "Kijk naar het plaatje. Wat is het probleem van deze man en wat doet hij? Vertel ook wie hij volgens u belt. Gebruik het plaatje.",
    "promptNLShort": "Man met kiespijn belt",
    "modelAnswer": "De man houdt zijn hand tegen zijn wang, want hij heeft erge kiespijn. Hij zit aan een bureau met zijn telefoon in zijn hand. Hij belt waarschijnlijk de tandarts om snel een afspraak te maken.",
    "alternativeAnswer": "Op het plaatje heeft een man veel pijn in zijn mond of kies. Hij pakt de telefoon van het bureau. Daarna belt hij zijn tandartspraktijk, omdat hij snel hulp nodig heeft.",
    "answerPoints": [
      "Describe the man's problem (toothache / holding his cheek in pain)",
      "Describe what he is doing (holding a telephone at a desk)",
      "Say who he is probably calling (the dentist)"
    ],
    "sentenceStarter": "De man heeft ... Hij houdt ... Hij belt waarschijnlijk ...",
    "grammarTip": "Use 'want' for a direct explanation ('want hij heeft erge kiespijn') or 'omdat' to send the verb to the end ('omdat hij pijn heeft').",
    "pronunciationTip": "Listen to 'wang' and 'sing' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "man",
      "kiespijn",
      "pijn",
      "telefoon",
      "belt",
      "tandarts",
      "bureau",
      "wang"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-dentist-toothache-call.svg",
        "src": "images/a2-community/pb-dentist-toothache-call.svg",
        "alt": "Een man met pijnlijke uitdrukking houdt zijn hand tegen zijn wang terwijl hij aan een bureau met zijn telefoon belt."
      }
    ]
  },
  {
    "id": "community-pb-11",
    "type": "plaatjesBeschrijven",
    "domain": "Dentist",
    "promptNL": "Kijk naar het plaatje. Waar is de vrouw, wie staat er naast haar en wat gebeurt er? Gebruik het plaatje.",
    "promptNLShort": "Controle in de tandartsstoel",
    "modelAnswer": "De vrouw zit in de stoel bij de tandarts onder een grote lamp. Naast haar staat een tandarts met een mondkapje en een klein spiegeltje. De tandarts controleert rustig haar tanden.",
    "alternativeAnswer": "Op de afbeelding is een patiënt in de behandelkamer van de tandarts. Zij zit in de stoel en doet haar mond open. De tandarts kijkt met een klein spiegeltje naar haar tanden.",
    "answerPoints": [
      "Say where the woman is (in the dentist's chair under the lamp)",
      "Say who is next to her (a dentist wearing a mask)",
      "Say what is happening (checking her teeth with a small mirror)"
    ],
    "sentenceStarter": "De vrouw zit in ... Naast haar staat ... De tandarts ...",
    "grammarTip": "Notice V2 inversion after 'Naast haar': 'Naast haar staat een tandarts...'. Diminutive '-tje' in 'spiegeltje' (little mirror) is very common in Dutch!",
    "pronunciationTip": "Listen to 'spiegeltje' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "stoel",
      "tandarts",
      "spiegeltje",
      "tanden",
      "mond",
      "vrouw",
      "lamp",
      "kijkt"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-dentist-chair-check.svg",
        "src": "images/a2-community/pb-dentist-chair-check.svg",
        "alt": "Een vrouw ligt in een tandartsstoel onder een ronde lamp terwijl de tandarts met mondkapje en spiegeltje haar tanden controleert."
      }
    ]
  },
  {
    "id": "community-pb-12",
    "type": "plaatjesBeschrijven",
    "domain": "Dentist",
    "promptNL": "Kijk naar het plaatje. Wat doet het kind en welke spullen ziet u in de badkamer? Vertel ook hoe lang u tanden moet poetsen. Gebruik het plaatje.",
    "promptNLShort": "Tanden poetsen in de badkamer",
    "modelAnswer": "Het kind poetst zijn tanden voor de spiegel in de badkamer. Ik zie een blauwe tandenborstel, een tube tandpasta en een zandloper bij de wastafel. Je moet ongeveer twee minuten poetsen.",
    "alternativeAnswer": "Op het plaatje staat een kind bij de wastafel te poetsen met een blauwe borstel. Naast de kraan liggen tandpasta en een klokje voor twee minuten. Zo lang moet je elke dag je tanden schoonmaken.",
    "answerPoints": [
      "Say what the child is doing (brushing teeth in the bathroom)",
      "Name the objects visible (toothbrush, toothpaste, hourglass/timer, sink/mirror)",
      "Say how long you should brush (two minutes)"
    ],
    "sentenceStarter": "Het kind poetst ... Ik zie ... Je moet ... minuten poetsen.",
    "grammarTip": "Singular nouns after numbers > 1 for time units like 'minuut'/'uur'/'jaar': 'twee minuten' (plural for minuten), but 'twee uur' and 'twee jaar' stay singular!",
    "pronunciationTip": "Listen to 'tandenborstel' and 'tandpasta' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "kind",
      "poetst",
      "tanden",
      "badkamer",
      "spiegel",
      "tandenborstel",
      "tandpasta",
      "zandloper",
      "twee minuten",
      "wastafel"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-dentist-brushing-sink.svg",
        "src": "images/a2-community/pb-dentist-brushing-sink.svg",
        "alt": "Een kind poetst tanden bij een wastafel met spiegel, blauwe tandenborstel, tandpasta en een zandloper."
      }
    ]
  },
  {
    "id": "community-ku-10",
    "type": "kiezenUitleggen",
    "domain": "Dentist",
    "promptNL": "Kijk naar de plaatjes. Welke tandenborstel gebruikt u liever? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Elektrische of gewone tandenborstel?",
    "choicePrompt": "Kies: elektrische tandenborstel of gewone handtandenborstel",
    "modelAnswer": "Ik gebruik liever een elektrische tandenborstel. Daarmee worden mijn tanden heel goed schoon en het geeft ook de tijd aan.",
    "alternativeAnswer": "Ik gebruik liever een gewone tandenborstel, want die is goedkoop en makkelijk mee te nemen op reis. Bovendien heb ik daar geen oplader voor nodig.",
    "answerPoints": [
      "Choose either the electric toothbrush or the manual toothbrush",
      "Explain why you prefer that toothbrush"
    ],
    "sentenceStarter": "Ik gebruik liever een ..., want ...",
    "grammarTip": "Use 'daarmee' (with it) to refer back to a tool or object instead of repeating it: 'Daarmee worden mijn tanden schoon.'",
    "pronunciationTip": "Listen to 'elektrische' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "elektrische",
      "gewone",
      "tandenborstel",
      "liever",
      "schoon",
      "tanden",
      "goedkoop",
      "makkelijk",
      "tijd",
      "gebruik"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-dentist-electric.svg",
        "src": "images/a2-community/ku-dentist-electric.svg",
        "alt": "Een elektrische tandenborstel op een oplaadstation."
      },
      {
        "svg": "images/a2-community/ku-dentist-manual.svg",
        "src": "images/a2-community/ku-dentist-manual.svg",
        "alt": "Een gewone handtandenborstel in een beker."
      }
    ]
  },
  {
    "id": "community-ku-11",
    "type": "kiezenUitleggen",
    "domain": "Dentist",
    "promptNL": "Kijk naar de plaatjes. U wilt een afspraak maken bij de tandarts. Welke dag kiest u liever? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Woensdagochtend of vrijdagmiddag?",
    "choicePrompt": "Kies: woensdagochtend om 10:00 of vrijdagmiddag om 15:00",
    "modelAnswer": "Ik kies liever woensdagochtend om tien uur. Dan ben ik vrij van mijn werk en is de praktijk meestal lekker rustig.",
    "alternativeAnswer": "Ik ga liever op vrijdagmiddag om drie uur, omdat ik dan bijna weekend heb. Als ik daarna naar huis ga, hoef ik niet meer te werken.",
    "answerPoints": [
      "Choose either Wednesday morning or Friday afternoon",
      "Give a personal or practical reason for your choice"
    ],
    "sentenceStarter": "Ik kies liever ..., omdat ...",
    "grammarTip": "Days of the week in Dutch are NOT capitalized ('woensdag', 'vrijdag') unless they start a sentence! Use 'op vrijdagmiddag' or bare 'vrijdagmiddag'.",
    "pronunciationTip": "Listen to 'woensdag' and 'moon' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "woensdag",
      "vrijdag",
      "ochtend",
      "middag",
      "liever",
      "tandarts",
      "werk",
      "vrij",
      "weekend",
      "rustig"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-dentist-wed-am.svg",
        "src": "images/a2-community/ku-dentist-wed-am.svg",
        "alt": "Een agenda met woensdagochtend om tien uur omcirkeld en een zonnetje."
      },
      {
        "svg": "images/a2-community/ku-dentist-fri-pm.svg",
        "src": "images/a2-community/ku-dentist-fri-pm.svg",
        "alt": "Een agenda met vrijdagmiddag om drie uur omcirkeld."
      }
    ]
  },
  {
    "id": "community-ku-12",
    "type": "kiezenUitleggen",
    "domain": "Dentist",
    "promptNL": "Kijk naar de plaatjes. Wat drinkt u liever overdag voor gezonde tanden? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Water of frisdrank drinken?",
    "choicePrompt": "Kies: een glas water of een blikje zoete frisdrank",
    "modelAnswer": "Ik drink liever een glas water. In water zit helemaal geen suiker, dus dat is veel beter voor mijn tanden.",
    "alternativeAnswer": "Ik drink overdag liever water, omdat zoete frisdrank gaatjes kan maken. Water is gezond en maakt mijn tanden niet vies.",
    "answerPoints": [
      "Choose water (or explain your choice between water and sweet soda)",
      "Explain why it is better for your teeth"
    ],
    "sentenceStarter": "Ik drink liever ..., want ...",
    "grammarTip": "Use comparative adjectives with 'dan': 'beter dan frisdrank', 'gezonder dan cola'. Use 'geen' before nouns without an article: 'geen suiker'.",
    "pronunciationTip": "Listen to 'suiker' and 'frisdrank' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "water",
      "frisdrank",
      "suiker",
      "tanden",
      "gezond",
      "beter",
      "gaatjes",
      "liever",
      "glas",
      "drink"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-dentist-water.svg",
        "src": "images/a2-community/ku-dentist-water.svg",
        "alt": "Een helder glas koel water."
      },
      {
        "svg": "images/a2-community/ku-dentist-soda.svg",
        "src": "images/a2-community/ku-dentist-soda.svg",
        "alt": "Een rood blikje zoete frisdrank met een rietje."
      }
    ]
  },
  {
    "id": "community-vv-10",
    "type": "verhaalVertellen",
    "domain": "Dentist",
    "promptNL": "Kijk naar de plaatjes. Nadia gaat voor haar halfjaarlijkse controle naar de tandarts. Vertel wat er gebeurt. Gebruik alle plaatjes.",
    "promptNLShort": "Nadia op controle bij de tandarts",
    "modelAnswer": "Eerst komt Nadia binnen bij de balie van de tandarts en zegt haar naam. Daarna zit zij in de behandelstoel terwijl de tandarts haar tanden controleert. Tot slot glimlacht Nadia en maakt zij meteen een nieuwe afspraak op de kalender.",
    "alternativeAnswer": "Op het eerste plaatje meldt Nadia zich aan bij de tandartspraktijk. Vervolgens kijkt de tandarts met een lamp en spiegeltje naar haar gebit. Op het derde plaatje is alles goed en plant ze de volgende controle.",
    "answerPoints": [
      "Describe Nadia checking in at the dentist reception desk (picture 1)",
      "Describe the dentist checking her teeth in the chair (picture 2)",
      "Describe Nadia smiling and booking her next appointment (picture 3)"
    ],
    "sentenceStarter": "Eerst meldt Nadia zich aan ... Daarna ... Tot slot ...",
    "grammarTip": "Notice 'terwijl' (while) acts like 'omdat' and sends the verb to the end: 'terwijl de tandarts haar tanden controleert'.",
    "pronunciationTip": "Listen to 'controle' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "balie",
      "tandarts",
      "tanden",
      "gebit",
      "controleert",
      "controle",
      "afspraak",
      "spiegeltje"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-dent-1-checkin.svg",
        "src": "images/a2-community/vv-dent-1-checkin.svg",
        "alt": "Nadia geeft haar naam bij de balie van de tandarts."
      },
      {
        "svg": "images/a2-community/vv-dent-2-exam.svg",
        "src": "images/a2-community/vv-dent-2-exam.svg",
        "alt": "De tandarts controleert de tanden van Nadia in de tandartsstoel."
      },
      {
        "svg": "images/a2-community/vv-dent-3-rebook.svg",
        "src": "images/a2-community/vv-dent-3-rebook.svg",
        "alt": "Nadia glimlacht en maakt een volgende afspraak bij een kalender."
      }
    ]
  },
  {
    "id": "community-vv-11",
    "type": "verhaalVertellen",
    "domain": "Dentist",
    "promptNL": "Kijk naar de plaatjes. De kleine Milan krijgt kiespijn. Vertel het verhaal van begin tot eind. Gebruik alle plaatjes.",
    "promptNLShort": "Milan en zijn kiespijn",
    "modelAnswer": "Eerst eet Milan veel snoep en krijgt hij daarna pijn aan zijn wang en kies. Vervolgens gaat hij met zijn vader naar de tandarts, die zijn kies goed nakijkt. Als laatste poetst Milan thuis weer vrolijk zijn tanden in de badkamer.",
    "alternativeAnswer": "Op het eerste plaatje heeft Milan kiespijn na het eten van snoepjes. Daarna brengt zijn vader hem naar de tandartspraktijk voor controle. Tot slot zorgt Milan beter voor zijn gebit en poetst hij netjes zijn tanden.",
    "answerPoints": [
      "Describe Milan eating sweets and getting toothache (picture 1)",
      "Describe going with his father to the dentist (picture 2)",
      "Describe Milan happily brushing his teeth at home (picture 3)"
    ],
    "sentenceStarter": "Eerst eet Milan ... Daarna gaat hij ... Als laatste ...",
    "grammarTip": "Separable verb 'nakijken' (to check/examine): in a relative clause ('die zijn kies goed nakijkt'), the parts stay joined together at the end!",
    "pronunciationTip": "Listen to 'snoep' and 'boot' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "eerst",
      "daarna",
      "als laatste",
      "snoep",
      "kiespijn",
      "vader",
      "tandarts",
      "kies",
      "thuis",
      "poetst",
      "tanden"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-milan-1-candy.svg",
        "src": "images/a2-community/vv-milan-1-candy.svg",
        "alt": "Milan zit naast snoeppapiertjes en houdt zijn wang vast van de kiespijn."
      },
      {
        "svg": "images/a2-community/vv-milan-2-dentist.svg",
        "src": "images/a2-community/vv-milan-2-dentist.svg",
        "alt": "Milan zit met zijn vader erbij bij de tandarts die naar zijn kies kijkt."
      },
      {
        "svg": "images/a2-community/vv-milan-3-brush.svg",
        "src": "images/a2-community/vv-milan-3-brush.svg",
        "alt": "Milan poetst thuis blij zijn tanden voor de badkamerspiegel."
      }
    ]
  },
  {
    "id": "community-vv-12",
    "type": "verhaalVertellen",
    "domain": "Dentist",
    "promptNL": "Kijk naar de plaatjes. Sophie begint haar ochtend. Vertel wat zij doet voor haar tanden. Gebruik alle plaatjes.",
    "promptNLShort": "De ochtendroutine van Sophie",
    "modelAnswer": "Eerst eet Sophie een gezond ontbijt met brood en een appel. Daarna doet zij tandpasta op haar tandenborstel in de badkamer. Tot slot poetst zij haar tanden en spoelt zij haar mond met water.",
    "alternativeAnswer": "Op het eerste plaatje ontbijt Sophie aan tafel. Vervolgens pakt zij de tandpasta en borstel bij de wastafel. Op het derde plaatje maakt ze haar tanden goed schoon met water.",
    "answerPoints": [
      "Describe Sophie eating breakfast (picture 1)",
      "Describe putting toothpaste on her toothbrush (picture 2)",
      "Describe brushing her teeth and rinsing with water (picture 3)"
    ],
    "sentenceStarter": "Eerst eet Sophie ... Daarna doet zij ... Tot slot ...",
    "grammarTip": "Use 'eerst', 'daarna', and 'tot slot' to clearly separate each step of a routine, keeping the finite verb in position 2 every time.",
    "pronunciationTip": "Listen to 'spoelt' and 'moon' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "ontbijt",
      "brood",
      "tandpasta",
      "borstel",
      "tanden",
      "water",
      "tafel",
      "wastafel"
    ],
    "minWords": 15,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-routine-1-breakfast.svg",
        "src": "images/a2-community/vv-routine-1-breakfast.svg",
        "alt": "Sophie eet brood en een appel aan de ontbijttafel."
      },
      {
        "svg": "images/a2-community/vv-routine-2-paste.svg",
        "src": "images/a2-community/vv-routine-2-paste.svg",
        "alt": "Sophie knijpt tandpasta op haar tandenborstel bij de wastafel."
      },
      {
        "svg": "images/a2-community/vv-routine-3-rinse.svg",
        "src": "images/a2-community/vv-routine-3-rinse.svg",
        "alt": "Sophie poetst haar tanden en spoelt met een beker water."
      }
    ]
  },
  {
    "id": "community-va-13",
    "type": "vraagAntwoord",
    "domain": "Neighborhood",
    "promptNL": "Ik maak elke week een praatje met mijn buren en soms help ik met pakketjes. Hoe is het contact met uw buren? Vertel ook hoe u elkaar helpt in de buurt.",
    "promptNLShort": "Contact met uw buren",
    "modelAnswer": "Het contact met mijn buren is heel goed, want we groeten elkaar elke dag op straat. Soms neem ik een pakketje voor hen aan, en als ik op vakantie ga, geven zij mijn planten water.",
    "alternativeAnswer": "Ik ken mijn buren goed en we drinken af en toe samen een kopje koffie. Als een oudere buurvrouw zware boodschappen heeft, help ik haar om de tassen naar binnen te dragen.",
    "answerPoints": [
      "Describe how your contact with your neighbors is",
      "Give an example of how you help each other in the neighborhood"
    ],
    "sentenceStarter": "Het contact met mijn buren is ..., want ... Soms help ik ...",
    "grammarTip": "Separable verb 'aannemen' (accept a package): 'Ik neem een pakketje aan.' Notice V2 inversion after 'Soms': 'Soms neem ik...'.",
    "pronunciationTip": "Listen to 'buren' and 'buurt' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "buren",
      "contact",
      "pakketje",
      "goed",
      "helpen",
      "help",
      "boodschappen",
      "planten"
    ],
    "minWords": 14,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-va-14",
    "type": "vraagAntwoord",
    "domain": "Neighborhood",
    "promptNL": "In mijn straat zetten we op woensdag het afval buiten. Hoe scheidt u het afval in uw buurt? Vertel ook op welke dag u het buiten zet.",
    "promptNLShort": "Afval scheiden in de buurt",
    "modelAnswer": "In mijn buurt scheiden we papier, glas, plastic en restafval in aparte bakken. Op dinsdagavond zet ik de groene container buiten, omdat de vuilniswagen vroeg op woensdagochtend komt.",
    "alternativeAnswer": "Ik doe oud papier in de blauwe bak en flessen breng ik naar de glasbak bij de supermarkt. Elke donderdagochtend zet ik de vuilniszak op tijd aan de straat.",
    "answerPoints": [
      "Say how you separate waste in your neighborhood",
      "Say which day or time you put the trash/bins outside"
    ],
    "sentenceStarter": "In mijn buurt scheiden we ... Op ... zet ik het buiten, omdat ...",
    "grammarTip": "Fronting 'In mijn buurt' or 'Op dinsdagavond' puts the verb in position 2: 'Op dinsdagavond zet ik...'. Separable verb 'buitenzetten': 'zet ik ... buiten'.",
    "pronunciationTip": "Listen to 'scheiden' and 'vuilnis' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "afval",
      "scheiden",
      "papier",
      "glas",
      "plastic",
      "bak",
      "container",
      "buiten",
      "straat",
      "dag",
      "vuilnis"
    ],
    "minWords": 14,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-va-15",
    "type": "vraagAntwoord",
    "domain": "Neighborhood",
    "promptNL": "De lantaarnpaal voor uw huis is kapot en het is 's avonds heel donker op straat. Wat doet u en wat vraagt u aan de gemeente?",
    "promptNLShort": "Kapotte lantaarnpaal melden",
    "modelAnswer": "Ik maak een melding bij de gemeente via de website of ik bel even op. Ik zeg precies in welke straat de lamp kapot is en vraag: Kunt u de lantaarnpaal snel repareren, want het is gevaarlijk donker?",
    "alternativeAnswer": "Als een straatlantaarn niet meer werkt, stuur ik een berichtje naar de gemeente. Ik geef het huisnummer door en vraag wanneer een monteur langskomt om het licht te maken.",
    "answerPoints": [
      "Say how you report the broken streetlight to the municipality",
      "State what details you give and what you ask the municipality"
    ],
    "sentenceStarter": "Ik meld het probleem bij ... en ik vraag: Kunt u ...?",
    "grammarTip": "Use 'als' for conditional situations: 'Als een straatlantaarn niet werkt, stuur ik...'. Verb at the end of the 'als'-clause, then verb first in the main clause!",
    "pronunciationTip": "Listen to 'gemeente' and 'donker' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "gemeente",
      "kapot",
      "straat",
      "licht",
      "melding",
      "berichtje",
      "lantaarnpaal",
      "huisnummer"
    ],
    "minWords": 14,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-pb-13",
    "type": "plaatjesBeschrijven",
    "domain": "Neighborhood",
    "promptNL": "Kijk naar het plaatje. Wat doen deze twee buren? Vertel ook wat de ene buurman geeft en hoe de sfeer is. Gebruik het plaatje.",
    "promptNLShort": "Buren praten bij de schutting",
    "modelAnswer": "Twee buren staan buiten in de tuin en praten gezellig over de houten schutting. De buurman aan de linkerkant geeft een bruin pakketje aan zijn buurvrouw. Ze lachen allebei, dus de sfeer in de buurt is vriendelijk.",
    "alternativeAnswer": "Op het plaatje geeft een man een doosje over het hek aan de buurvrouw. Waarschijnlijk heeft hij het pakketje voor haar aangenomen toen ze niet thuis was. Ze zijn erg blij met elkaar.",
    "answerPoints": [
      "Say what the two neighbors are doing (talking over the wooden fence)",
      "Say what one neighbor is handing over (a brown delivery package)",
      "Describe the friendly mood/atmosphere"
    ],
    "sentenceStarter": "Twee buren staan ... De buurman geeft ... De sfeer is ...",
    "grammarTip": "Use 'allebei' (both) after the verb: 'Ze lachen allebei.' Distinguish 'de buurman' (male neighbor) and 'de buurvrouw' (female neighbor).",
    "pronunciationTip": "Listen to 'schutting' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "buren",
      "buurman",
      "buurvrouw",
      "schutting",
      "hek",
      "pakketje",
      "doosje",
      "blij"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-neigh-fence-package.svg",
        "src": "images/a2-community/pb-neigh-fence-package.svg",
        "alt": "Twee glimlachende buren praten over een houten schutting terwijl een van hen een bruin pakketje aangeeft."
      }
    ]
  },
  {
    "id": "community-pb-14",
    "type": "plaatjesBeschrijven",
    "domain": "Neighborhood",
    "promptNL": "Kijk naar het plaatje. Er zijn twee problemen in deze straat. Welke twee problemen ziet u en wat kunnen de bewoners doen? Gebruik het plaatje.",
    "promptNLShort": "Problemen op straat melden",
    "modelAnswer": "Ik zie twee problemen in deze straat. De lantaarnpaal staat scheef en geeft geen licht, en de prullenbak is te vol met twee zwarte vuilniszakken ernaast. De bewoners kunnen een melding doen bij de gemeente.",
    "alternativeAnswer": "Op het plaatje is een straatlantaarn kapot en is het donker. Er ligt ook afval op de stoep naast een volle bak. Daarom moeten de buren de gemeente bellen of een bericht sturen.",
    "answerPoints": [
      "Identify problem 1: the broken/tilted streetlight",
      "Identify problem 2: the overflowing bin with extra black garbage bags",
      "Say what residents can do (report to the municipality)"
    ],
    "sentenceStarter": "Ik zie twee problemen: ... en ... De bewoners kunnen ...",
    "grammarTip": "Use 'ernaast' (next to it) to avoid repeating 'naast de prullenbak'. Notice 'te vol' means 'too full'.",
    "pronunciationTip": "Listen to 'vuilniszakken' and 'vuil-' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "lantaarnpaal",
      "kapot",
      "licht",
      "prullenbak",
      "vol",
      "vuilniszakken",
      "afval",
      "straat",
      "gemeente",
      "melding"
    ],
    "minWords": 14,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-neigh-street-issues.svg",
        "src": "images/a2-community/pb-neigh-street-issues.svg",
        "alt": "Een straat met een scheve kapotte lantaarnpaal en een overvolle prullenbak met zwarte vuilniszakken op de stoep."
      }
    ]
  },
  {
    "id": "community-pb-15",
    "type": "plaatjesBeschrijven",
    "domain": "Neighborhood",
    "promptNL": "Kijk naar het plaatje. Wat gebeurt er voor de voordeur? Vertel wie u ziet en wat u van deze hulp vindt. Gebruik het plaatje.",
    "promptNLShort": "Buurvrouw helpen met boodschappen",
    "modelAnswer": "Een jongere vrouw helpt een oudere buurvrouw door twee volle tassen boodschappen naar de voordeur te dragen. Ze staan voor huisnummer veertien en glimlachen allebei. Ik vind het heel aardig als buren elkaar zo helpen.",
    "alternativeAnswer": "Op de afbeelding draagt een vrouw boodschappentassen voor een oudere mevrouw naar de deur. De oudere buurvrouw staat bij het huisnummer veertien. Dat is heel lief en sociaal, want zware tassen zijn moeilijk om zelf te dragen.",
    "answerPoints": [
      "Describe the younger woman helping carry grocery bags to the front door",
      "Mention the older neighbor / house entrance",
      "Give your opinion on this helpful behavior"
    ],
    "sentenceStarter": "Een vrouw helpt ... Ze staan voor ... Ik vind het ... dat ...",
    "grammarTip": "Use 'door ... te + infinitive' to say 'by doing something': 'door twee tassen te dragen' (by carrying two bags).",
    "pronunciationTip": "Listen to 'boodschappen' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "helpt",
      "buurvrouw",
      "oudere",
      "tassen",
      "boodschappen",
      "voordeur",
      "deur",
      "aardig",
      "lief",
      "dragen"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-neigh-help-groceries.svg",
        "src": "images/a2-community/pb-neigh-help-groceries.svg",
        "alt": "Een jongere vrouw draagt twee volle boodschappentassen voor een oudere buurvrouw naar voordeur nummer 14."
      }
    ]
  },
  {
    "id": "community-ku-13",
    "type": "kiezenUitleggen",
    "domain": "Neighborhood",
    "promptNL": "Kijk naar de plaatjes. In welke buurt woont u liever: in een rustige straat bij een park of in een drukke straat met winkels? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Rustige straat of drukke winkelstraat?",
    "choicePrompt": "Kies: een rustige straat bij het park of een drukke straat met winkels",
    "modelAnswer": "Ik woon liever in een rustige straat bij het park. Daar is minder verkeer en veel groen, zodat ik goed kan slapen en wandelen.",
    "alternativeAnswer": "Ik woon liever in een drukke straat met winkels, want dan kan ik lopend naar de bakker en de supermarkt. Er is altijd iets te zien en alles is dichtbij.",
    "answerPoints": [
      "Choose either the quiet street near the park or the busy shopping street",
      "Explain why you prefer living there"
    ],
    "sentenceStarter": "Ik woon liever in een ..., want ...",
    "grammarTip": "Use 'daar' (there) to connect sentences smoothly: 'Daar is minder verkeer.' Notice 'minder' (less) vs 'meer' (more).",
    "pronunciationTip": "Listen to 'verkeer' and 'ver-' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "rustige",
      "drukke",
      "straat",
      "park",
      "winkels",
      "woon",
      "liever",
      "groen",
      "verkeer",
      "dichtbij"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-neigh-quiet-park.svg",
        "src": "images/a2-community/ku-neigh-quiet-park.svg",
        "alt": "Een rustige woonstraat met bomen en een groen park."
      },
      {
        "svg": "images/a2-community/ku-neigh-busy-shops.svg",
        "src": "images/a2-community/ku-neigh-busy-shops.svg",
        "alt": "Een drukke straat met winkels, fietsers en mensen op de stoep."
      }
    ]
  },
  {
    "id": "community-ku-14",
    "type": "kiezenUitleggen",
    "domain": "Neighborhood",
    "promptNL": "Kijk naar de plaatjes. U doet boodschappen in uw eigen buurt. Hoe gaat u liever: lopend of met de fiets? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Lopend of fietsend in de buurt?",
    "choicePrompt": "Kies: lopend met een tas of met de fiets",
    "modelAnswer": "Ik doe de boodschappen liever met de fiets. Op de fiets kan ik zware tassen in mijn fietstassen zetten en ik ben veel sneller thuis.",
    "alternativeAnswer": "Ik ga liever lopend naar de winkel, omdat de supermarkt maar vijf minuten lopen is. Wandelen is gezond en onderweg kom ik vaak buren tegen.",
    "answerPoints": [
      "Choose either walking or cycling for neighborhood errands",
      "Give a clear reason why you prefer it"
    ],
    "sentenceStarter": "Ik ga liever ... naar de winkel, want ...",
    "grammarTip": "Separable verb 'tegenkomen' (run into someone): 'Ik kom vaak buren tegen.' Notice 'lopend' (on foot / walking) vs 'op de fiets' / 'met de fiets'.",
    "pronunciationTip": "Listen to 'boodschappen' and 'lopend' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "lopend",
      "wandelen",
      "fiets",
      "boodschappen",
      "winkel",
      "tassen",
      "snel",
      "gezond",
      "liever",
      "buurt"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-neigh-walk.svg",
        "src": "images/a2-community/ku-neigh-walk.svg",
        "alt": "Iemand loopt met een boodschappentas over de stoep."
      },
      {
        "svg": "images/a2-community/ku-neigh-cycle.svg",
        "src": "images/a2-community/ku-neigh-cycle.svg",
        "alt": "Iemand fietst met fietstassen door de buurt."
      }
    ]
  },
  {
    "id": "community-ku-15",
    "type": "kiezenUitleggen",
    "domain": "Neighborhood",
    "promptNL": "Kijk naar de plaatjes. Zaterdag is er een activiteit in de buurt. Waar doet u liever aan mee: het park schoonmaken of koffie drinken met buren? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Buurtactie: opruimen of koffiedrinken?",
    "choicePrompt": "Kies: het park schoonmaken of koffie drinken met buren",
    "modelAnswer": "Ik help liever mee om het park schoon te maken. Een schone buurt is fijn voor alle kinderen en daarna voel je je trots op het resultaat.",
    "alternativeAnswer": "Ik ga liever koffie drinken met de buren, want ik wil nieuwe mensen in de straat leren kennen. Zo wordt de buurt gezelliger.",
    "answerPoints": [
      "Choose either cleaning the park or attending the neighborhood coffee morning",
      "Explain why you prefer that neighborhood activity"
    ],
    "sentenceStarter": "Ik doe liever mee met ..., omdat ...",
    "grammarTip": "Notice 'meedoen met' / 'meehelpen met': 'Ik help mee om het park schoon te maken.' Note how 'om ... te' splits 'schoonmaken' into 'schoon te maken'.",
    "pronunciationTip": "Listen to 'schoonmaken' and 'gezelliger' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "park",
      "schoonmaken",
      "schoon",
      "koffie",
      "buren",
      "buurt",
      "liever",
      "kinderen",
      "gezellig",
      "mensen"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-neigh-cleanup.svg",
        "src": "images/a2-community/ku-neigh-cleanup.svg",
        "alt": "Twee buren ruimen samen afval op in het buurtpark."
      },
      {
        "svg": "images/a2-community/ku-neigh-coffee.svg",
        "src": "images/a2-community/ku-neigh-coffee.svg",
        "alt": "Buren zitten rond een tafel koffie te drinken en te praten."
      }
    ]
  },
  {
    "id": "community-vv-13",
    "type": "verhaalVertellen",
    "domain": "Neighborhood",
    "promptNL": "Kijk naar de plaatjes. De buurman van Hasan is niet thuis als er een pakketje komt. Vertel wat Hasan doet. Gebruik alle plaatjes.",
    "promptNLShort": "Pakketje voor de buurman",
    "modelAnswer": "Eerst belt de bezorger aan en neemt Hasan het pakketje voor zijn buurman aan. Daarna schrijft Hasan een briefje en doet het door de brievenbus van de buurman. 's Avonds haalt de buurman het pakketje op en bedankt Hasan hartelijk.",
    "alternativeAnswer": "Op het eerste plaatje krijgt Hasan een doos van de postbode. Vervolgens stopt hij een klein kaartje in de brievenbus naast hem. Op het derde plaatje komt de buurman aan de deur om het pakket op te halen.",
    "answerPoints": [
      "Describe receiving the neighbor's package from the delivery driver (picture 1)",
      "Describe putting a note in the neighbor's mailbox (picture 2)",
      "Describe the neighbor picking up the package and thanking him in the evening (picture 3)"
    ],
    "sentenceStarter": "Eerst neemt Hasan ... Daarna doet hij ... 's Avonds ...",
    "grammarTip": "Separable verbs in this story: 'aanbellen' ('belt ... aan'), 'aannemen' ('neemt ... aan'), and 'ophalen' ('haalt ... op').",
    "pronunciationTip": "Listen to 'brievenbus' and 'brie-' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "pakket",
      "pakketje",
      "buurman",
      "brievenbus",
      "deur",
      "bezorger",
      "postbode",
      "kaartje",
      "briefje"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-pkg-1-deliver.svg",
        "src": "images/a2-community/vv-pkg-1-deliver.svg",
        "alt": "Een bezorger geeft een pakketje aan Hasan bij zijn voordeur."
      },
      {
        "svg": "images/a2-community/vv-pkg-2-note.svg",
        "src": "images/a2-community/vv-pkg-2-note.svg",
        "alt": "Hasan doet een briefje door de brievenbus van de buurman."
      },
      {
        "svg": "images/a2-community/vv-pkg-3-thanks.svg",
        "src": "images/a2-community/vv-pkg-3-thanks.svg",
        "alt": "'s Avonds haalt de buurman het pakketje op en bedankt Hasan vriendelijk."
      }
    ]
  },
  {
    "id": "community-vv-14",
    "type": "verhaalVertellen",
    "domain": "Neighborhood",
    "promptNL": "Kijk naar de plaatjes. De buren maken vandaag samen de straat schoon. Vertel het hele verhaal. Gebruik alle plaatjes.",
    "promptNLShort": "Schoonmaakdag in de straat",
    "modelAnswer": "Eerst komen de buren samen op straat met handschoenen en vuilniszakken. Daarna rapen zij het afval op en doen plastic en papier in aparte zakken. Tot slot zitten zij samen op een bankje koffie te drinken en te lachen.",
    "alternativeAnswer": "Op het eerste plaatje staan drie buren klaar om op te ruimen. Vervolgens scheiden ze het zwerfafval netjes in verschillende kleuren zakken. Op het laatste plaatje rusten ze tevreden uit met een kopje koffie.",
    "answerPoints": [
      "Describe neighbors gathering with gloves and garbage bags (picture 1)",
      "Describe picking up litter and separating plastic/paper into different bags (picture 2)",
      "Describe sitting on a bench together drinking coffee and smiling (picture 3)"
    ],
    "sentenceStarter": "Eerst komen de buren ... Daarna ... Tot slot ...",
    "grammarTip": "Notice the Dutch construction for sitting while doing an activity: 'zitten ... te drinken' (literally 'sit ... to drink', meaning 'are sitting and drinking').",
    "pronunciationTip": "Listen to 'handschoenen' and 'hand-schoenen' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "buren",
      "afval",
      "zakken",
      "koffie",
      "opruimen",
      "scheiden",
      "bankje",
      "straat"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-clean-1-meet.svg",
        "src": "images/a2-community/vv-clean-1-meet.svg",
        "alt": "Buren ontmoeten elkaar op straat met werkhandschoenen en vuilniszakken."
      },
      {
        "svg": "images/a2-community/vv-clean-2-sort.svg",
        "src": "images/a2-community/vv-clean-2-sort.svg",
        "alt": "Zij rapen afval op en scheiden plastic en papier in aparte zakken."
      },
      {
        "svg": "images/a2-community/vv-clean-3-coffee.svg",
        "src": "images/a2-community/vv-clean-3-coffee.svg",
        "alt": "De buren zitten glimlachend op een bankje met koffie."
      }
    ]
  },
  {
    "id": "community-vv-15",
    "type": "verhaalVertellen",
    "domain": "Neighborhood",
    "promptNL": "Kijk naar de plaatjes. Er komt een nieuwe buurvrouw in de straat wonen. Vertel wat er gebeurt. Gebruik alle plaatjes.",
    "promptNLShort": "Een nieuwe buurvrouw welkom heten",
    "modelAnswer": "Eerst staat er een verhuiswagen voor de deur en draagt de nieuwe buurvrouw verhuisdozen naar binnen. Daarna loopt de buurman naar haar toe met een mooi plantje om haar welkom te heten. Als laatste praten zij vrolijk met elkaar voor het huis.",
    "alternativeAnswer": "Op het eerste plaatje is een vrouw bezig met verhuizen. Vervolgens brengt haar nieuwe buurman een klein plantje als cadeau. Op het derde plaatje maken ze kennis en lachen samen op de stoep.",
    "answerPoints": [
      "Describe the moving van and carrying moving boxes inside (picture 1)",
      "Describe a neighbor bringing a small plant as a welcome gift (picture 2)",
      "Describe both neighbors chatting happily in front of the house (picture 3)"
    ],
    "sentenceStarter": "Eerst draagt de nieuwe buurvrouw ... Daarna brengt ... Als laatste ...",
    "grammarTip": "Presentative 'er' introduces an indefinite subject: 'Er staat een verhuiswagen voor de deur' (There is a moving van in front of the door).",
    "pronunciationTip": "Listen to 'verhuiswagen' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "verhuizen",
      "verhuiswagen",
      "buurvrouw",
      "buurman",
      "plantje",
      "huis",
      "stoep",
      "lachen"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-welcome-1-moving.svg",
        "src": "images/a2-community/vv-welcome-1-moving.svg",
        "alt": "Een verhuiswagen staat voor het huis terwijl een vrouw verhuisdozen naar binnen draagt."
      },
      {
        "svg": "images/a2-community/vv-welcome-2-plant.svg",
        "src": "images/a2-community/vv-welcome-2-plant.svg",
        "alt": "Een buurman loopt met een groen plantje naar het huis toe."
      },
      {
        "svg": "images/a2-community/vv-welcome-3-chat.svg",
        "src": "images/a2-community/vv-welcome-3-chat.svg",
        "alt": "De twee buren praten en lachen samen voor de voordeur."
      }
    ]
  },
  {
    "id": "community-va-16",
    "type": "vraagAntwoord",
    "domain": "Family & Social Plans",
    "promptNL": "In het weekend spreek ik graag af met mijn familie. Wat doet u graag in het weekend met uw familie of vrienden? Vertel ook waarom u dat leuk vindt.",
    "promptNLShort": "Weekendplannen met familie of vrienden",
    "modelAnswer": "In het weekend ga ik graag wandelen in het bos of samen koken met mijn vrienden. Ik vind dat heel leuk, want doordeweeks heb ik weinig tijd en in het weekend kunnen we rustig bijpraten.",
    "alternativeAnswer": "Op zondag ga ik vaak op bezoek bij mijn ouders en eten we samen warm. Dat vind ik fijn, omdat we elkaar dan weer zien en gezellig lachen.",
    "answerPoints": [
      "Say what you like to do on the weekend with family or friends",
      "Explain why you enjoy doing that"
    ],
    "sentenceStarter": "In het weekend ga ik graag ... met ... Ik vind dat leuk, want ...",
    "grammarTip": "Fronting 'In het weekend' requires V2 inversion: 'In het weekend ga ik graag...'. Separable verb 'afspreken' (meet up): 'Ik spreek met vrienden af.'",
    "pronunciationTip": "Listen to 'vrienden' and 'weekend' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "weekend",
      "zondag",
      "vrienden",
      "ouders",
      "samen",
      "koken",
      "eten",
      "gezellig"
    ],
    "minWords": 14,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-va-17",
    "type": "vraagAntwoord",
    "domain": "Family & Social Plans",
    "promptNL": "U wilt een goede vriend uitnodigen voor het avondeten op zaterdag. Wat vraagt u aan de telefoon? Vertel ook wat u eerst en daarna voorbereidt.",
    "promptNLShort": "Vriend uitnodigen voor het eten",
    "modelAnswer": "Ik vraag aan de telefoon: Heb je zaterdag zin en tijd om bij mij te komen eten, en lust je alles? Eerst doe ik boodschappen op de markt en daarna kook ik een lekkere maaltijd.",
    "alternativeAnswer": "Hallo, wil je zaterdagavond om zeven uur langskomen voor het diner? Ik haal eerst verse groenten in de winkel, en daarna maak ik de tafel netjes klaar.",
    "answerPoints": [
      "Ask your friend a clear invitation question on the phone",
      "Say what you prepare first and afterwards"
    ],
    "sentenceStarter": "Heb je zaterdag zin om ...? Eerst ... en daarna ...",
    "grammarTip": "Informal questions with friends use 'je/jij' and drop the '-t' on the verb when the verb comes BEFORE 'je': 'Heb je zin?' and 'Wil je komen?' (not 'Hebt je').",
    "pronunciationTip": "Listen to 'uitnodigen' and 'uit-' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "zaterdag",
      "eten",
      "eerst",
      "daarna",
      "groenten",
      "boodschappen",
      "kook",
      "diner"
    ],
    "minWords": 14,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-va-18",
    "type": "vraagAntwoord",
    "domain": "Family & Social Plans",
    "promptNL": "U heeft met uw zus afgesproken in de stad, maar uw trein heeft een kwartier vertraging. Wie belt u en wat zegt u? Vertel ook hoe laat u er denkt te zijn.",
    "promptNLShort": "Te laat komen door vertraging",
    "modelAnswer": "Ik bel meteen mijn zus op om het te vertellen. Ik zeg: Sorry, ik kom iets later, omdat mijn trein vijftien minuten vertraging heeft. Ik denk dat ik er rond kwart over twee ben.",
    "alternativeAnswer": "Ik bel of stuur een berichtje naar mijn zus. Ik leg uit dat de trein niet op tijd rijdt, dus ik ben ongeveer vijftien minuten later bij het café.",
    "answerPoints": [
      "Say who you call or message (your sister)",
      "Explain the reason why you are running late (train delay)",
      "Give an estimated arrival time"
    ],
    "sentenceStarter": "Ik bel mijn zus en zeg: Sorry, ik kom later omdat ... Ik ben er om ...",
    "grammarTip": "A 'kwartier' means 15 minutes (a quarter of an hour). In 'omdat mijn trein vertraging heeft', the conjugated verb 'heeft' moves to the end.",
    "pronunciationTip": "Listen to 'vertraging' and 'ver-' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "zus",
      "bel",
      "trein",
      "vertraging",
      "later",
      "te laat",
      "sorry",
      "minuten",
      "kwartier",
      "rond"
    ],
    "minWords": 14,
    "minSentences": 2,
    "images": []
  },
  {
    "id": "community-pb-16",
    "type": "plaatjesBeschrijven",
    "domain": "Family & Social Plans",
    "promptNL": "Kijk naar het plaatje. Wie ziet u en wat doen zij samen? Vertel ook wat er op tafel staat. Gebruik het plaatje.",
    "promptNLShort": "Samen eten met het gezin",
    "modelAnswer": "Ik zie een gezin met twee ouders en twee kinderen aan tafel. Zij eten samen het avondeten en praten vrolijk met elkaar. Op de tafel staan borden met eten, een schaal salade en glazen water.",
    "alternativeAnswer": "Op het plaatje zitten vader, moeder en hun kinderen gezellig aan tafel. Op de tafel staan borden met eten, salade en glazen water. Samen eten is een fijn moment van de dag.",
    "answerPoints": [
      "Describe who is at the table (parents and two children / a family)",
      "Describe what they are doing together (eating dinner and talking happily)",
      "Name items on the table (plates of food, salad, glasses of water)"
    ],
    "sentenceStarter": "Ik zie een gezin met ... Zij eten ... Op de tafel staan ...",
    "grammarTip": "Use 'het gezin' for parents + children living together, and 'de familie' for wider relatives (grandparents, aunts, uncles). Both take singular verbs ('Het gezin eet').",
    "pronunciationTip": "Listen to 'gezin' and 'kinderen' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "gezin",
      "kinderen",
      "tafel",
      "eten",
      "samen",
      "borden",
      "salade",
      "water",
      "gezellig"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-social-family-dinner.svg",
        "src": "images/a2-community/pb-social-family-dinner.svg",
        "alt": "Een gezin van vier zit glimlachend aan een eettafel met borden eten, salade en glazen water."
      }
    ]
  },
  {
    "id": "community-pb-17",
    "type": "plaatjesBeschrijven",
    "domain": "Family & Social Plans",
    "promptNL": "Kijk naar het plaatje. Waar zijn deze twee vrienden en wat eten en drinken zij? Vertel ook hoe het weer is. Gebruik het plaatje.",
    "promptNLShort": "Koffie en taart op het terras",
    "modelAnswer": "Deze twee vrienden zitten buiten op het terras van een café. Zij drinken allebei een kopje koffie en eten een stukje taart. De zon schijnt, dus het is heel mooi weer om buiten te zitten.",
    "alternativeAnswer": "Op de afbeelding zitten twee vriendinnen aan een klein tafeltje buiten bij een park. Op de tafel staan kopjes koffie en gebak. Het is zonnig en mooi weer.",
    "answerPoints": [
      "Say where the two friends are (at an outdoor café terrace)",
      "Say what they are eating and drinking (coffee and cake)",
      "Describe the weather (sunny / nice weather)"
    ],
    "sentenceStarter": "Deze twee vrienden zitten ... Zij drinken ... en eten ... Het weer is ...",
    "grammarTip": "Notice 'het weer' (the weather) vs 'weer' (again): 'Het is mooi weer' uses no article before 'weer' in this expression.",
    "pronunciationTip": "Listen to 'terras' and 'taart' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "vrienden",
      "buiten",
      "terras",
      "café",
      "koffie",
      "taart",
      "gebak",
      "zon",
      "mooi weer",
      "tafel"
    ],
    "minWords": 12,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-social-cafe-terrace.svg",
        "src": "images/a2-community/pb-social-cafe-terrace.svg",
        "alt": "Twee vrienden zitten buiten aan een cafétafeltje met koffie en taart terwijl de zon schijnt."
      }
    ]
  },
  {
    "id": "community-pb-18",
    "type": "plaatjesBeschrijven",
    "domain": "Family & Social Plans",
    "promptNL": "Kijk naar het plaatje. Welk feest wordt hier gevierd en wat ziet u in de kamer? Vertel ook wat mensen meestal op zo'n feest doen. Gebruik het plaatje.",
    "promptNLShort": "Een verjaardagsfeestje",
    "modelAnswer": "Hier wordt een verjaardag gevierd in de woonkamer. Ik zie kleurrijke ballonnen aan de muur, een verjaardagstaart met kaarsjes en een ingepakt cadeau met een strik. Op een verjaardag feliciteert iedereen elkaar, zingen mensen en eten ze taart.",
    "alternativeAnswer": "Op het plaatje is alles versierd voor een verjaardagsfeest. Op tafel staan een taart met kaarsen en een mooi cadeautje, en er hangen ballonnen. Gasten komen dan langs met cadeaus en drinken samen koffie.",
    "answerPoints": [
      "Identify the occasion (a birthday party)",
      "Name the decorations and items visible (balloons, birthday cake with candles, wrapped gift)",
      "Say what people usually do at a birthday party"
    ],
    "sentenceStarter": "Hier vieren ze een ... Ik zie ... Op zo'n feest ...",
    "grammarTip": "In Dutch, you congratulate everyone in the room on a birthday, not just the birthday person: 'Iedereen feliciteert elkaar!'",
    "pronunciationTip": "Listen to 'verjaardag' and 'cadeau' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "verjaardag",
      "feest",
      "ballonnen",
      "taart",
      "kaarsjes",
      "cadeau",
      "feliciteert",
      "zingen",
      "kamer",
      "tafel"
    ],
    "minWords": 14,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/pb-social-birthday-room.svg",
        "src": "images/a2-community/pb-social-birthday-room.svg",
        "alt": "Een woonkamer versierd voor een verjaardag met ballonnen, een taart met kaarsjes en een ingepakt cadeau met strik."
      }
    ]
  },
  {
    "id": "community-ku-16",
    "type": "kiezenUitleggen",
    "domain": "Family & Social Plans",
    "promptNL": "Kijk naar de plaatjes. Zondag heeft u vrij en wilt u iets leuks doen met vrienden. Wat kiest u liever? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Picknicken of spelletjes thuis?",
    "choicePrompt": "Kies: picknicken in het park of spelletjes doen thuis",
    "modelAnswer": "Ik ga liever picknicken in het park met mijn vrienden. Als de zon schijnt, is het heerlijk om buiten in het gras te zitten en lekkere broodjes te delen.",
    "alternativeAnswer": "Ik doe liever thuis een bordspel met vrienden, want thuis is het altijd warm en we hoeven niet op het weer te letten. We kunnen daarbij lekker thee en koekjes pakken.",
    "answerPoints": [
      "Choose either a picnic in the park or board games at home",
      "Explain why you prefer that weekend plan"
    ],
    "sentenceStarter": "Ik ... liever met vrienden, want ...",
    "grammarTip": "Use 'om ... te + infinitive' after adjectives like 'heerlijk': 'het is heerlijk om buiten te zitten'. Notice 'te' comes right before 'zitten'.",
    "pronunciationTip": "Listen to 'picknicken' and 'spelletjes' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "picknicken",
      "park",
      "spelletjes",
      "bordspel",
      "thuis",
      "vrienden",
      "liever",
      "buiten",
      "zon",
      "weer"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-social-picnic.svg",
        "src": "images/a2-community/ku-social-picnic.svg",
        "alt": "Een picknickkleed met mand, fruit en broodjes in een zonnig park."
      },
      {
        "svg": "images/a2-community/ku-social-boardgame.svg",
        "src": "images/a2-community/ku-social-boardgame.svg",
        "alt": "Een gezellig bordspel en kopjes thee op een tafel bij een bank thuis."
      }
    ]
  },
  {
    "id": "community-ku-17",
    "type": "kiezenUitleggen",
    "domain": "Family & Social Plans",
    "promptNL": "Kijk naar de plaatjes. Een deel van uw familie woont ver weg. Hoe houdt u het liefst contact met hen? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Videobellen of berichtjes sturen?",
    "choicePrompt": "Kies: videobellen of tekstberichtjes sturen",
    "modelAnswer": "Ik ga liever videobellen met mijn familie. Dan kan ik hun gezichten zien terwijl we praten, en dat voelt alsof we dichtbij elkaar zijn.",
    "alternativeAnswer": "Ik stuur liever korte berichtjes op mijn telefoon, omdat we soms in een andere tijdzone wonen. Dan kan iedereen antwoorden wanneer hij tijd heeft.",
    "answerPoints": [
      "Choose either video calling or sending text messages",
      "Give a clear reason why you prefer staying in touch that way"
    ],
    "sentenceStarter": "Ik ... liever met mijn familie, want ...",
    "grammarTip": "Separable verb 'contact houden' / compound verb 'videobellen': 'Ik videobel graag.' Notice 'hun gezichten' means 'their faces' (plural possessive).",
    "pronunciationTip": "Listen to 'gezichten' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "videobellen",
      "berichtjes",
      "familie",
      "telefoon",
      "liever",
      "zien",
      "praten",
      "tijd",
      "contact",
      "dichtbij"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-social-videocall.svg",
        "src": "images/a2-community/ku-social-videocall.svg",
        "alt": "Een telefoon tijdens een videogesprek met twee glimlachende familieleden op het scherm."
      },
      {
        "svg": "images/a2-community/ku-social-messages.svg",
        "src": "images/a2-community/ku-social-messages.svg",
        "alt": "Een telefoon met chatberichtjes tussen familieleden."
      }
    ]
  },
  {
    "id": "community-ku-18",
    "type": "kiezenUitleggen",
    "domain": "Family & Social Plans",
    "promptNL": "Kijk naar de plaatjes. U bent binnenkort jarig. Waar viert u uw verjaardag liever: thuis of in een restaurant? Vertel ook waarom. Kies één van de plaatjes.",
    "promptNLShort": "Verjaardag thuis of in restaurant?",
    "choicePrompt": "Kies: thuis met de familie of in een restaurant",
    "modelAnswer": "Ik vier mijn verjaardag liever thuis met mijn familie. Thuis is het goedkoper, rustiger en we kunnen zo lang blijven zitten als we willen.",
    "alternativeAnswer": "Ik ga liever naar een restaurant voor mijn verjaardag. Dan hoeft niemand uren in de keuken te staan of af te wassen.",
    "answerPoints": [
      "Choose either celebrating at home or in a restaurant",
      "Explain why you prefer that location"
    ],
    "sentenceStarter": "Ik vier mijn verjaardag liever ..., omdat ...",
    "grammarTip": "Notice 'hoeft niemand ... te staan' (nobody has to stand) and 'af te wassen' ('te' splits separable 'afwassen'). Both infinitives go to the end!",
    "pronunciationTip": "Listen to 'jarig' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "verjaardag",
      "jarig",
      "thuis",
      "restaurant",
      "familie",
      "liever",
      "goedkoper",
      "keuken",
      "afwassen",
      "rustig"
    ],
    "minWords": 10,
    "minSentences": 2,
    "images": [
      {
        "svg": "images/a2-community/ku-social-party-home.svg",
        "src": "images/a2-community/ku-social-party-home.svg",
        "alt": "Een gezellige woonkamer thuis versierd voor een verjaardagsfeest."
      },
      {
        "svg": "images/a2-community/ku-social-party-restaurant.svg",
        "src": "images/a2-community/ku-social-party-restaurant.svg",
        "alt": "Een feestelijk gedekte tafel in een restaurant met kaarslicht."
      }
    ]
  },
  {
    "id": "community-vv-16",
    "type": "verhaalVertellen",
    "domain": "Family & Social Plans",
    "promptNL": "Kijk naar de plaatjes. Sara nodigt haar vriendin uit voor het avondeten. Vertel wat Sara doet van begin tot eind. Gebruik alle plaatjes.",
    "promptNLShort": "Sara kookt voor haar vriendin",
    "modelAnswer": "Eerst belt Sara haar vriendin op om haar uit te nodigen voor het eten. Daarna koopt zij verse groenten en kookt zij een lekkere soep in de keuken. Tot slot zitten de twee vriendinnen aan tafel samen te eten en te lachen.",
    "alternativeAnswer": "Op het eerste plaatje spreekt Sara via de telefoon af met haar vriendin. Vervolgens staat ze bij het fornuis te koken met verse ingrediënten. Op het derde plaatje genieten ze samen van de maaltijd.",
    "answerPoints": [
      "Describe calling her friend to invite her (picture 1)",
      "Describe cooking with fresh vegetables in the kitchen (picture 2)",
      "Describe both friends eating dinner and laughing at the table (picture 3)"
    ],
    "sentenceStarter": "Eerst belt Sara ... Daarna kookt zij ... Tot slot ...",
    "grammarTip": "Remember 'om ... uit te nodigen': 'te' always goes between the prefix 'uit' and the verb 'nodigen' in separable verbs.",
    "pronunciationTip": "Listen to 'vriendin' and 'vrienden' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "vriendin",
      "telefoon",
      "groenten",
      "koken",
      "kookt",
      "keuken",
      "tafel",
      "eten",
      "samen"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-dinner-1-call.svg",
        "src": "images/a2-community/vv-dinner-1-call.svg",
        "alt": "Sara belt haar vriendin op naast een kalender om haar uit te nodigen."
      },
      {
        "svg": "images/a2-community/vv-dinner-2-cook.svg",
        "src": "images/a2-community/vv-dinner-2-cook.svg",
        "alt": "Sara kookt verse groenten in een pan in de keuken."
      },
      {
        "svg": "images/a2-community/vv-dinner-3-eat.svg",
        "src": "images/a2-community/vv-dinner-3-eat.svg",
        "alt": "Sara en haar vriendin zitten samen lachend aan tafel te eten."
      }
    ]
  },
  {
    "id": "community-vv-17",
    "type": "verhaalVertellen",
    "domain": "Family & Social Plans",
    "promptNL": "Kijk naar de plaatjes. Vader en dochter maken op een zonnige dag een fietstochtje. Vertel het hele verhaal. Gebruik alle plaatjes.",
    "promptNLShort": "Fietstochtje naar het park",
    "modelAnswer": "Eerst pakken vader en dochter thuis broodjes en water in een rugzak, want de zon schijnt buiten. Daarna fietsen zij samen vrolijk over een fietspad door het groene park. Als laatste zitten zij op een kleed in het gras en lunchen samen.",
    "alternativeAnswer": "Op het eerste plaatje maken vader en kind een lunchpakket klaar. Vervolgens stappen ze op de fiets en rijden naar het park. Op het derde plaatje picknicken ze lekker samen op een deken in de zon.",
    "answerPoints": [
      "Describe packing sandwiches and water in a backpack on a sunny day (picture 1)",
      "Describe father and daughter cycling on a green park path (picture 2)",
      "Describe sitting on a blanket eating lunch together in the park (picture 3)"
    ],
    "sentenceStarter": "Eerst pakken zij ... Daarna fietsen zij ... Als laatste ...",
    "grammarTip": "Separable verb 'inpakken' (pack up): 'Zij pakken broodjes in.' Plural subjects ('vader en dochter', 'zij') take '-en' verbs.",
    "pronunciationTip": "Listen to 'rugzak' and 'rug-' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "vader",
      "broodjes",
      "fiets",
      "fietsen",
      "park",
      "kleed",
      "deken",
      "zon",
      "samen"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-trip-1-pack.svg",
        "src": "images/a2-community/vv-trip-1-pack.svg",
        "alt": "Vader en dochter pakken broodjes en water in een rugzak terwijl de zon door het raam schijnt."
      },
      {
        "svg": "images/a2-community/vv-trip-2-ride.svg",
        "src": "images/a2-community/vv-trip-2-ride.svg",
        "alt": "Vader en dochter fietsen samen over een fietspad in het park."
      },
      {
        "svg": "images/a2-community/vv-trip-3-picnic.svg",
        "src": "images/a2-community/vv-trip-3-picnic.svg",
        "alt": "Zij zitten samen op een kleedje in het park te eten."
      }
    ]
  },
  {
    "id": "community-vv-18",
    "type": "verhaalVertellen",
    "domain": "Family & Social Plans",
    "promptNL": "Kijk naar de plaatjes. Een gezin gaat op zondag op bezoek bij opa en oma. Vertel wat er gebeurt. Gebruik alle plaatjes.",
    "promptNLShort": "Met de trein naar opa en oma",
    "modelAnswer": "Eerst stapt het gezin op het station in de trein. Daarna doen opa en oma blij de voordeur open en geven iedereen een knuffel. Tot slot zitten zij allemaal in de woonkamer, drinken thee en kijken samen in een fotoalbum.",
    "alternativeAnswer": "Op het eerste plaatje reist de familie met de trein naar grootouders. Vervolgens worden ze bij de deur warm verwelkomd. Op het laatste plaatje zitten ze gezellig op de bank met thee en oude foto's.",
    "answerPoints": [
      "Describe the family boarding the train at the station (picture 1)",
      "Describe grandparents opening the door and hugging them (picture 2)",
      "Describe sitting together in the living room with tea and a photo album (picture 3)"
    ],
    "sentenceStarter": "Eerst stapt het gezin ... Daarna doen opa en oma ... Tot slot ...",
    "grammarTip": "Separable verbs 'instappen' ('stapt ... in') and 'opendoen' ('doen de voordeur open'). Notice 'het gezin' is singular ('stapt'), whereas 'opa en oma' is plural ('doen').",
    "pronunciationTip": "Listen to 'station' and 'fotoalbum' in the Dutch model audio. Repeat slowly, then record the whole sentence at a natural pace. Compare word stress, vowel sounds, and pauses; aim to be understandable.",
    "keywords": [
      "trein",
      "familie",
      "gezin",
      "opa",
      "oma",
      "deur",
      "voordeur",
      "thee",
      "foto"
    ],
    "minWords": 16,
    "minSentences": 3,
    "images": [
      {
        "svg": "images/a2-community/vv-visit-1-train.svg",
        "src": "images/a2-community/vv-visit-1-train.svg",
        "alt": "Een gezin stapt op het perron van het station in de trein."
      },
      {
        "svg": "images/a2-community/vv-visit-2-door.svg",
        "src": "images/a2-community/vv-visit-2-door.svg",
        "alt": "Opa en oma openen de voordeur en geven het gezin een knuffel."
      },
      {
        "svg": "images/a2-community/vv-visit-3-album.svg",
        "src": "images/a2-community/vv-visit-3-album.svg",
        "alt": "De familie zit in de woonkamer thee te drinken en bekijkt samen een fotoalbum."
      }
    ]
  }
];
