// Original supermarket and transport vocabulary. Research: plans/picture-places-research.md
import { extraWords } from './pictureExtraData.js';

import { scenarioWords } from './pictureScenarioData.js';

import { colourAnimalWords } from './pictureColourAnimalData.js';

export const picturePlacesWords = [
  ...extraWords,
  ...colourAnimalWords,
  ...scenarioWords,
  {
    "id": "places-winkelwagen",
    "domain": "supermarket",
    "dutch": "de winkelwagen",
    "english": "shopping cart",
    "acceptedAnswers": [
      "winkelwagen",
      "de winkelwagen",
      "winkelwagentje",
      "het winkelwagentje"
    ],
    "exampleNL": "Ik pak bij de ingang een winkelwagen voor mijn weekboodschappen.",
    "pronunciationTip": "Stress falls on the first syllable 'win-'; keep 'w' soft with your upper teeth lightly near your lower lip and pronounce 'aa' in '-wa-' long.",
    "image": "images/picture-places/places-winkelwagen.svg",
    "imageAlt": "Metal wire rolling cart with a red push handle and four small wheels",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-winkelmandje",
    "domain": "supermarket",
    "dutch": "het winkelmandje",
    "english": "shopping basket",
    "acceptedAnswers": [
      "winkelmandje",
      "het winkelmandje",
      "winkelmand",
      "de winkelmand"
    ],
    "exampleNL": "Ik heb maar drie producten nodig, dus ik neem een winkelmandje.",
    "pronunciationTip": "Listen to the diminutive ending '-je' in the Dutch audio; keep the stress on 'win-' and pronounce '-mandje' smoothly without a hard pause before '-je'.",
    "image": "images/picture-places/places-winkelmandje.svg",
    "imageAlt": "Blue plastic handheld basket with vertical slots and two dark curved handles",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-boodschappentas",
    "domain": "supermarket",
    "dutch": "de boodschappentas",
    "english": "shopping bag",
    "acceptedAnswers": [
      "boodschappentas",
      "de boodschappentas",
      "tas",
      "de tas"
    ],
    "exampleNL": "Ik neem altijd mijn eigen boodschappentas mee van huis.",
    "pronunciationTip": "Hold the 'oo' in 'bood-' long and clear; pronounce 'sch' with a crisp 's' followed by the soft throat fricative 'ch'.",
    "image": "images/picture-places/places-boodschappentas.svg",
    "imageAlt": "Yellow-orange reusable tote bag with curved brown handles and a green leaf emblem",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://nt2taalmenu.nl/",
      "https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp"
    ]
  },
  {
    "id": "places-kassa",
    "domain": "supermarket",
    "dutch": "de kassa",
    "english": "checkout counter",
    "acceptedAnswers": [
      "kassa",
      "de kassa"
    ],
    "exampleNL": "Er staat maar één klant voor mij bij de kassa.",
    "pronunciationTip": "Listen to the word in the Dutch model audio. Repeat it slowly, paying attention to the stressed syllable and vowel sounds. Then record the example sentence and compare.",
    "image": "images/picture-places/places-kassa.svg",
    "imageAlt": "Store checkout lane with a black conveyor belt, divider bar, register screen, and card terminal",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://nt2taalmenu.nl/",
      "https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp"
    ]
  },
  {
    "id": "places-zelfscankassa",
    "domain": "supermarket",
    "dutch": "de zelfscankassa",
    "english": "self-checkout kiosk",
    "acceptedAnswers": [
      "zelfscankassa",
      "de zelfscankassa",
      "zelfscan",
      "de zelfscan"
    ],
    "exampleNL": "Bij de zelfscankassa scan ik mijn appels en betaal ik met mijn pas.",
    "pronunciationTip": "Pronounce the compound smoothly with main stress on 'zelf-' and secondary stress on '-kas-'; say the 'z' clearly voiced.",
    "image": "images/picture-places/places-zelfscankassa.svg",
    "imageAlt": "Upright touchscreen payment terminal with a red handheld scanner, bagging shelf, and green light",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp"
    ]
  },
  {
    "id": "places-pinpas",
    "domain": "supermarket",
    "dutch": "de pinpas",
    "english": "debit card",
    "acceptedAnswers": [
      "pinpas",
      "de pinpas",
      "bankpas",
      "de bankpas"
    ],
    "exampleNL": "Mag ik bij deze kassa betalen met mijn pinpas?",
    "pronunciationTip": "Both syllables use short Dutch vowels ('i' and 'a'); listen to the Dutch audio for equal, crisp pacing.",
    "image": "images/picture-places/places-pinpas.svg",
    "imageAlt": "Tilted blue and orange plastic payment card showing a gold chip and contactless wave icon",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-kassabon",
    "domain": "supermarket",
    "dutch": "de kassabon",
    "english": "receipt",
    "acceptedAnswers": [
      "kassabon",
      "de kassabon",
      "bon",
      "de bon",
      "bonnetje",
      "het bonnetje"
    ],
    "exampleNL": "Wilt u de kassabon meenemen of weggooien?",
    "pronunciationTip": "Listen to the word in the Dutch model audio. Repeat it slowly, paying attention to the stressed syllable and vowel sounds. Then record the example sentence and compare.",
    "image": "images/picture-places/places-kassabon.svg",
    "imageAlt": "White paper slip with serrated edges, horizontal printed lines, and a barcode at the bottom",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-prijskaartje",
    "domain": "supermarket",
    "dutch": "het prijskaartje",
    "english": "price tag",
    "acceptedAnswers": [
      "prijskaartje",
      "het prijskaartje",
      "prijslabel",
      "het prijslabel"
    ],
    "exampleNL": "Op het prijskaartje staat dat de kaas twee euro vijftig kost.",
    "pronunciationTip": "Start with the Dutch diphthong 'ij' in 'prijs-', hold the long 'aa' in '-kaart-', and soften the final '-je'.",
    "image": "images/picture-places/places-prijskaartje.svg",
    "imageAlt": "Yellow hanging price label with brown string showing a euro symbol and numeric cost",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp"
    ]
  },
  {
    "id": "places-weegschaal",
    "domain": "supermarket",
    "dutch": "de weegschaal",
    "english": "produce scale",
    "acceptedAnswers": [
      "weegschaal",
      "de weegschaal"
    ],
    "exampleNL": "Ik leg de tomaten op de weegschaal om het gewicht te meten.",
    "pronunciationTip": "Keep the 'ee' in 'weeg-' and the 'aa' in '-schaal' both long; pronounce 'sch' as 's' plus throat fricative 'ch'.",
    "image": "images/picture-places/places-weegschaal.svg",
    "imageAlt": "Countertop digital weighing machine with a flat metal tray, numeric display, and round dial",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-boodschappenlijst",
    "domain": "supermarket",
    "dutch": "de boodschappenlijst",
    "english": "shopping list",
    "acceptedAnswers": [
      "boodschappenlijst",
      "de boodschappenlijst",
      "boodschappenlijstje",
      "het boodschappenlijstje"
    ],
    "exampleNL": "Ik schrijf alle producten eerst op mijn boodschappenlijst.",
    "pronunciationTip": "Stress the first syllable 'bood-' with a long 'oo'; finish '-lijst' clearly with the Dutch 'ij' diphthong and final '-st'.",
    "image": "images/picture-places/places-boodschappenlijst.svg",
    "imageAlt": "Yellow notepad with checkboxes and dark lines beside a blue pen",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-schap",
    "domain": "supermarket",
    "dutch": "het schap",
    "english": "store shelf",
    "acceptedAnswers": [
      "schap",
      "het schap",
      "winkelschap",
      "het winkelschap"
    ],
    "exampleNL": "De koffie staat op het bovenste schap naast de thee.",
    "pronunciationTip": "Practice the initial 'sch' sound ('s' + throat fricative 'ch') followed by a short open 'a' and crisp final 'p'.",
    "image": "images/picture-places/places-schap.svg",
    "imageAlt": "Three-tier store display rack stocked with colorful jars, bottles, and boxed goods",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-fles",
    "domain": "supermarket",
    "dutch": "de fles",
    "english": "bottle",
    "acceptedAnswers": [
      "fles",
      "de fles",
      "waterfles",
      "de waterfles"
    ],
    "exampleNL": "Ik koop een grote fles water voor onderweg.",
    "pronunciationTip": "Keep the 'f' crisp and unvoiced, followed by a short 'e' and sharp final 's'.",
    "image": "images/picture-places/places-fles.svg",
    "imageAlt": "Clear tall beverage container with a blue screw cap and blue wave band",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-blik",
    "domain": "supermarket",
    "dutch": "het blik",
    "english": "tin can",
    "acceptedAnswers": [
      "blik",
      "het blik",
      "blikje",
      "het blikje"
    ],
    "exampleNL": "In dit schap staan het blik soep en de glazen potten.",
    "pronunciationTip": "Pronounce the 'i' short and tense, and end cleanly on a crisp 'k'.",
    "image": "images/picture-places/places-blik.svg",
    "imageAlt": "Cylindrical silver metal food container with a red and white wraparound label and pull ring",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-pot",
    "domain": "supermarket",
    "dutch": "de pot",
    "english": "glass jar",
    "acceptedAnswers": [
      "pot",
      "de pot",
      "jampot",
      "de jampot"
    ],
    "exampleNL": "Ik pak een nieuwe pot jam voor bij het ontbijt.",
    "pronunciationTip": "Keep the 'o' short and rounded, and release the final 't' clearly.",
    "image": "images/picture-places/places-pot.svg",
    "imageAlt": "Clear glass jar filled with red berry spread and topped with a red-and-white striped screw lid",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-doos",
    "domain": "supermarket",
    "dutch": "de doos",
    "english": "cardboard box",
    "acceptedAnswers": [
      "doos",
      "de doos",
      "kartonnen doos",
      "de kartonnen doos"
    ],
    "exampleNL": "Alle pakken rijst zitten samen in een grote doos.",
    "pronunciationTip": "Hold the long 'oo' steady without turning it into a glide; end with a crisp unvoiced 's'.",
    "image": "images/picture-places/places-doos.svg",
    "imageAlt": "Brown cardboard parcel sealed with beige tape and marked with two small upward arrows",
    "sourceUrls": [
      "https://www.woorden.org/"
    ]
  },
  {
    "id": "places-brood",
    "domain": "supermarket",
    "dutch": "het brood",
    "english": "loaf of bread",
    "acceptedAnswers": [
      "brood",
      "het brood",
      "bruin brood",
      "het bruin brood"
    ],
    "exampleNL": "Op zaterdag haal ik vers brood bij de bakkerij-afdeling.",
    "pronunciationTip": "Roll or tap the 'r' lightly, hold the 'oo' long, and pronounce the final 'd' like a 't' at the end of the word.",
    "image": "images/picture-places/places-brood.svg",
    "imageAlt": "Golden-brown baked loaf with two cut slices resting on a wooden board",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-kaas",
    "domain": "supermarket",
    "dutch": "de kaas",
    "english": "cheese",
    "acceptedAnswers": [
      "kaas",
      "de kaas"
    ],
    "exampleNL": "Ik koop elke week een stuk jonge kaas.",
    "pronunciationTip": "Hold the 'aa' pure and long without gliding; finish with a clean unvoiced 's'.",
    "image": "images/picture-places/places-kaas.svg",
    "imageAlt": "Yellow wedge of semi-hard cheese with small round holes and a red outer wax rind",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-melk",
    "domain": "supermarket",
    "dutch": "de melk",
    "english": "milk",
    "acceptedAnswers": [
      "melk",
      "de melk"
    ],
    "exampleNL": "De koude melk staat in de koeling achter in de winkel.",
    "pronunciationTip": "Say the short 'e' cleanly and avoid inserting an extra vowel sound between 'l' and 'k' in fast speech.",
    "image": "images/picture-places/places-melk.svg",
    "imageAlt": "Blue-and-white gable-top dairy carton beside a full glass of white liquid",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-boter",
    "domain": "supermarket",
    "dutch": "de boter",
    "english": "butter",
    "acceptedAnswers": [
      "boter",
      "de boter",
      "roomboter",
      "de roomboter"
    ],
    "exampleNL": "Ik smeer een beetje boter op mijn boterham.",
    "pronunciationTip": "Stress the first syllable 'bo-' with a long 'oo' sound, and keep the second syllable '-ter' short and relaxed.",
    "image": "images/picture-places/places-boter.svg",
    "imageAlt": "Yellow block of dairy spread on a white ceramic dish with a small cut slice and spreader knife",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-ei",
    "domain": "supermarket",
    "dutch": "het ei",
    "english": "egg",
    "acceptedAnswers": [
      "ei",
      "het ei"
    ],
    "exampleNL": "Ik kook 's ochtends één ei voor bij het ontbijt.",
    "pronunciationTip": "Practice the open Dutch diphthong 'ei', starting with an open 'e/a' mouth position and gliding gently toward 'i'.",
    "image": "images/picture-places/places-ei.svg",
    "imageAlt": "Single light-brown oval egg standing upright in a sky-blue ceramic cup",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-yoghurt",
    "domain": "supermarket",
    "dutch": "de yoghurt",
    "english": "yogurt",
    "acceptedAnswers": [
      "yoghurt",
      "de yoghurt"
    ],
    "exampleNL": "Ik eet 's morgens graag een schaaltje yoghurt met fruit.",
    "pronunciationTip": "Listen to the word in the Dutch model audio. Repeat it slowly, paying attention to the stressed syllable and vowel sounds. Then record the example sentence and compare.",
    "image": "images/picture-places/places-yoghurt.svg",
    "imageAlt": "Blue bowl filled with creamy white cultured dairy, berries, and a metal spoon",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-koffie",
    "domain": "supermarket",
    "dutch": "de koffie",
    "english": "coffee",
    "acceptedAnswers": [
      "koffie",
      "de koffie"
    ],
    "exampleNL": "Mijn pak koffie is bijna leeg, dus ik koop vandaag nieuwe.",
    "pronunciationTip": "Stress the first syllable 'kof-' with a short 'o' and clean 'f'; keep the ending '-ie' short and crisp.",
    "image": "images/picture-places/places-koffie.svg",
    "imageAlt": "White cup and saucer filled with steaming dark roasted brew beside two brown beans",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-thee",
    "domain": "supermarket",
    "dutch": "de thee",
    "english": "tea",
    "acceptedAnswers": [
      "thee",
      "de thee"
    ],
    "exampleNL": "In de winter drink ik 's avonds vaak een kop warme thee.",
    "pronunciationTip": "Pronounce initial 'th' as a simple crisp 't' (not English 'th'), followed by a long pure 'ee'.",
    "image": "images/picture-places/places-thee.svg",
    "imageAlt": "Green ceramic mug of steaming amber infusion with a yellow string tag and small side box",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-appel",
    "domain": "supermarket",
    "dutch": "de appel",
    "english": "apple",
    "acceptedAnswers": [
      "appel",
      "de appel"
    ],
    "exampleNL": "Ik neem een rode appel mee naar mijn werk.",
    "pronunciationTip": "Stress the first syllable 'ap-' with a short open 'a', and keep '-pel' light with a reduced vowel.",
    "image": "images/picture-places/places-appel.svg",
    "imageAlt": "Glossy bright red orchard fruit with a short brown stem and a single green leaf",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-banaan",
    "domain": "supermarket",
    "dutch": "de banaan",
    "english": "banana",
    "acceptedAnswers": [
      "banaan",
      "de banaan"
    ],
    "exampleNL": "Deze gele banaan is rijp en lekker zoet.",
    "pronunciationTip": "Stress falls on the second syllable '-naan': keep 'ba-' short and hold the 'aa' in '-naan' long.",
    "image": "images/picture-places/places-banaan.svg",
    "imageAlt": "Curved bright yellow tropical fruit with brown tips at both ends",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-sinaasappel",
    "domain": "supermarket",
    "dutch": "de sinaasappel",
    "english": "orange",
    "acceptedAnswers": [
      "sinaasappel",
      "de sinaasappel"
    ],
    "exampleNL": "Ik pers elke zondag een verse sinaasappel uit.",
    "pronunciationTip": "Listen to the word in the Dutch model audio. Repeat it slowly, paying attention to the stressed syllable and vowel sounds. Then record the example sentence and compare.",
    "image": "images/picture-places/places-sinaasappel.svg",
    "imageAlt": "Round bright orange citrus fruit with a green leaf beside a segmented round slice",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-peer",
    "domain": "supermarket",
    "dutch": "de peer",
    "english": "pear",
    "acceptedAnswers": [
      "peer",
      "de peer"
    ],
    "exampleNL": "Ik kies een zachte groene peer bij de fruitafdeling.",
    "pronunciationTip": "Hold the 'ee' long before the gentle final 'r'; notice how the 'r' slightly lengthens the vowel.",
    "image": "images/picture-places/places-peer.svg",
    "imageAlt": "Teardrop-shaped lime-green fruit with a short brown stem and small green leaf",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-aardbei",
    "domain": "supermarket",
    "dutch": "de aardbei",
    "english": "strawberry",
    "acceptedAnswers": [
      "aardbei",
      "de aardbei"
    ],
    "exampleNL": "In de zomer smaakt een verse aardbei heel zoet.",
    "pronunciationTip": "Hold the initial 'aa' long before 'rd', and end clearly on the Dutch 'ei' diphthong in '-bei'.",
    "image": "images/picture-places/places-aardbei.svg",
    "imageAlt": "Heart-shaped bright red berry dotted with tiny yellow seeds and topped with a green leafy cap",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-tomaat",
    "domain": "supermarket",
    "dutch": "de tomaat",
    "english": "tomato",
    "acceptedAnswers": [
      "tomaat",
      "de tomaat"
    ],
    "exampleNL": "Ik snijd een rijpe tomaat voor in de salade.",
    "pronunciationTip": "Stress the second syllable '-maat' with a long 'aa'; keep the first syllable 'to-' short and light.",
    "image": "images/picture-places/places-tomaat.svg",
    "imageAlt": "Plump glossy red vegetable fruit topped with a five-pointed green star stem",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-komkommer",
    "domain": "supermarket",
    "dutch": "de komkommer",
    "english": "cucumber",
    "acceptedAnswers": [
      "komkommer",
      "de komkommer"
    ],
    "exampleNL": "Een verse komkommer kost vandaag maar negentig cent.",
    "pronunciationTip": "Stress the middle syllable '-kom-'; both 'o' vowels are short and rounded, and '-mer' is unstressed.",
    "image": "images/picture-places/places-komkommer.svg",
    "imageAlt": "Long dark-green vegetable with a pale-green round cut slice resting beside it",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-wortel",
    "domain": "supermarket",
    "dutch": "de wortel",
    "english": "carrot",
    "acceptedAnswers": [
      "wortel",
      "de wortel"
    ],
    "exampleNL": "Ik doe vaak een geraspte wortel in de soep.",
    "pronunciationTip": "Begin with a gentle Dutch 'w' (upper teeth lightly near lower lip), stress 'wor-', and keep '-tel' relaxed.",
    "image": "images/picture-places/places-wortel.svg",
    "imageAlt": "Tapered bright orange root vegetable with feathery green leaves at the wide end",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-ui",
    "domain": "supermarket",
    "dutch": "de ui",
    "english": "onion",
    "acceptedAnswers": [
      "ui",
      "de ui"
    ],
    "exampleNL": "Voor dit recept snijd ik eerst een gele ui fijn.",
    "pronunciationTip": "Round your lips slightly for the Dutch diphthong 'ui'; listen closely to the model audio and imitate the glide.",
    "image": "images/picture-places/places-ui.svg",
    "imageAlt": "Golden-brown papery bulb with tiny roots beside a round layered cross-section",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-aardappel",
    "domain": "supermarket",
    "dutch": "de aardappel",
    "english": "potato",
    "acceptedAnswers": [
      "aardappel",
      "de aardappel"
    ],
    "exampleNL": "Ik kook een grote aardappel bij de groente.",
    "pronunciationTip": "Keep the main stress on 'aard-' with a long 'aa', then say '-ap-pel' crisply with a short 'a'.",
    "image": "images/picture-places/places-aardappel.svg",
    "imageAlt": "Oval golden-tan tuber with subtle surface dimples resting on a cream surface",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-paprika",
    "domain": "supermarket",
    "dutch": "de paprika",
    "english": "bell pepper",
    "acceptedAnswers": [
      "paprika",
      "de paprika"
    ],
    "exampleNL": "Ik koop een rode paprika voor in het avondeten.",
    "pronunciationTip": "Listen to the word in the Dutch model audio. Repeat it slowly, paying attention to the stressed syllable and vowel sounds. Then record the example sentence and compare.",
    "image": "images/picture-places/places-paprika.svg",
    "imageAlt": "Glossy three-lobed bright red vegetable with a curved green stalk on top",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-sla",
    "domain": "supermarket",
    "dutch": "de sla",
    "english": "lettuce",
    "acceptedAnswers": [
      "sla",
      "de sla"
    ],
    "exampleNL": "Ik was de groene sla goed voordat ik de salade maak.",
    "pronunciationTip": "Note that a single final '-a' in open syllable 'sla' is pronounced long, like 'aa'.",
    "image": "images/picture-places/places-sla.svg",
    "imageAlt": "Layered crisp green leafy head with ruffled outer and pale inner leaves",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-vis",
    "domain": "supermarket",
    "dutch": "de vis",
    "english": "fish",
    "acceptedAnswers": [
      "vis",
      "de vis"
    ],
    "exampleNL": "Op vrijdag koop ik soms verse vis in de supermarkt.",
    "pronunciationTip": "Start with a soft voiced 'v' (gentler than 'f'), keep the 'i' short, and end cleanly on 's'.",
    "image": "images/picture-places/places-vis.svg",
    "imageAlt": "Whole light-blue fish with dorsal and tail fins, gill line, and scale pattern",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-trein",
    "domain": "transport",
    "dutch": "de trein",
    "english": "train",
    "acceptedAnswers": [
      "trein",
      "de trein"
    ],
    "exampleNL": "De trein naar Utrecht vertrekt over vijf minuten.",
    "pronunciationTip": "Pronounce the diphthong 'ei' clearly in one smooth syllable, with a light tapped 'r' and crisp 't' and 'n'.",
    "image": "images/picture-places/places-trein.svg",
    "imageAlt": "Yellow-and-blue multi-car electric passenger rail vehicle beneath an overhead power line",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.ns.nl/reizen/in-en-uitchecken",
      "https://9292.nl/"
    ]
  },
  {
    "id": "places-bus",
    "domain": "transport",
    "dutch": "de bus",
    "english": "bus",
    "acceptedAnswers": [
      "bus",
      "de bus"
    ],
    "exampleNL": "Ik neem elke ochtend de bus naar het centrum.",
    "pronunciationTip": "Keep the Dutch short 'u' tight and slightly rounded (different from English 'u' in 'bus'), ending with a sharp 's'.",
    "image": "images/picture-places/places-bus.svg",
    "imageAlt": "Teal-and-white city transit vehicle with wide windows, double boarding doors, and rubber tires",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://9292.nl/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-tram",
    "domain": "transport",
    "dutch": "de tram",
    "english": "tram",
    "acceptedAnswers": [
      "tram",
      "de tram"
    ],
    "exampleNL": "In de stad rijd ik vaak met de tram naar het museum.",
    "pronunciationTip": "In Dutch, 'tram' is pronounced with a short open 'e'-like vowel (like the 'e' in 'bed'), not a flat 'a'.",
    "image": "images/picture-places/places-tram.svg",
    "imageAlt": "Red-and-white articulated streetcar on street rails with a roof pantograph",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://9292.nl/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-metro",
    "domain": "transport",
    "dutch": "de metro",
    "english": "subway train",
    "acceptedAnswers": [
      "metro",
      "de metro"
    ],
    "exampleNL": "De metro rijdt snel onder de stad door.",
    "pronunciationTip": "Listen to the word in the Dutch model audio. Repeat it slowly, paying attention to the stressed syllable and vowel sounds. Then record the example sentence and compare.",
    "image": "images/picture-places/places-metro.svg",
    "imageAlt": "Front view of a white-and-orange rapid-transit railcar emerging from an arched dark tunnel",
    "sourceUrls": [
      "https://9292.nl/",
      "https://nt2taalmenu.nl/",
      "https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp"
    ]
  },
  {
    "id": "places-veerpont",
    "domain": "transport",
    "dutch": "de veerpont",
    "english": "ferry",
    "acceptedAnswers": [
      "veerpont",
      "de veerpont",
      "pont",
      "de pont",
      "veerboot",
      "de veerboot"
    ],
    "exampleNL": "Met de veerpont steek ik gratis met mijn fiets het water over.",
    "pronunciationTip": "Hold the 'ee' in 'veer-' long before the 'r', and stress 'veer-' cleanly ahead of short '-pont' (final 't').",
    "image": "images/picture-places/places-veerpont.svg",
    "imageAlt": "Blue-and-white passenger boat with loading ramps crossing wavy blue water",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://9292.nl/"
    ]
  },
  {
    "id": "places-fiets",
    "domain": "transport",
    "dutch": "de fiets",
    "english": "bicycle",
    "acceptedAnswers": [
      "fiets",
      "de fiets",
      "OV-fiets",
      "de OV-fiets"
    ],
    "exampleNL": "Na de treinreis pak ik vaak een fiets vanaf het station.",
    "pronunciationTip": "Start with a crisp unvoiced 'f', say 'ie' short and bright, and release the final '-ts' cluster together.",
    "image": "images/picture-places/places-fiets.svg",
    "imageAlt": "Blue upright two-wheeled pedal cycle with spoked wheels, rear luggage rack, and headlight",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://9292.nl/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-ov-chipkaart",
    "domain": "transport",
    "dutch": "de OV-chipkaart",
    "english": "public transport card",
    "acceptedAnswers": [
      "OV-chipkaart",
      "de OV-chipkaart",
      "ov-chipkaart",
      "de ov-chipkaart",
      "chipkaart",
      "de chipkaart"
    ],
    "exampleNL": "Ik houd mijn OV-chipkaart tegen het scherm om in te checken.",
    "pronunciationTip": "Pronounce the initials 'O' and 'V' with clear Dutch letter names, then keep 'chip-' short and hold the 'aa' in '-kaart' long.",
    "image": "images/picture-places/places-ov-chipkaart.svg",
    "imageAlt": "White, pink, and blue contactless smart travel card with a gold chip and transit icons",
    "sourceUrls": [
      "https://www.ov-chipkaart.nl/nl/reizen-met-ov-chipkaart/in-%20en%20uitchecken",
      "https://www.ns.nl/reizen/in-en-uitchecken",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-treinkaartje",
    "domain": "transport",
    "dutch": "het treinkaartje",
    "english": "train ticket",
    "acceptedAnswers": [
      "treinkaartje",
      "het treinkaartje",
      "kaartje",
      "het kaartje"
    ],
    "exampleNL": "Ik koop een los treinkaartje bij de automaat in de hal.",
    "pronunciationTip": "Combine clear 'ei' in 'trein-' with long 'aa' in '-kaart-' and a light '-je' ending.",
    "image": "images/picture-places/places-treinkaartje.svg",
    "imageAlt": "Cream-and-yellow paper travel stub with a rail icon, directional arrow, and QR code block",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://www.ns.nl/reizen/in-en-uitchecken",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-kaartautomaat",
    "domain": "transport",
    "dutch": "de kaartautomaat",
    "english": "ticket machine",
    "acceptedAnswers": [
      "kaartautomaat",
      "de kaartautomaat",
      "automaat",
      "de automaat"
    ],
    "exampleNL": "Bij de gele kaartautomaat kan ik mijn saldo opladen.",
    "pronunciationTip": "Hold 'aa' long in 'kaart-' and '-maat', and pronounce 'au' in 'au-to-' by gliding smoothly from 'a' toward rounded 'u'.",
    "image": "images/picture-places/places-kaartautomaat.svg",
    "imageAlt": "Tall yellow-and-blue station kiosk with a touchscreen, card tap pad, and pickup slot",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.ns.nl/reizen/in-en-uitchecken"
    ]
  },
  {
    "id": "places-koffer",
    "domain": "transport",
    "dutch": "de koffer",
    "english": "suitcase",
    "acceptedAnswers": [
      "koffer",
      "de koffer"
    ],
    "exampleNL": "Mijn zware koffer zet ik in het bagagerek van de trein.",
    "pronunciationTip": "Stress the first syllable 'kof-' with a short 'o' and crisp 'f'; keep '-fer' soft and unstressed.",
    "image": "images/picture-places/places-koffer.svg",
    "imageAlt": "Blue hardshell rolling luggage bag with an extended pull handle and small bottom wheels",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp"
    ]
  },
  {
    "id": "places-rugzak",
    "domain": "transport",
    "dutch": "de rugzak",
    "english": "backpack",
    "acceptedAnswers": [
      "rugzak",
      "de rugzak"
    ],
    "exampleNL": "Mijn flesje water en mijn boek zitten in mijn rugzak.",
    "pronunciationTip": "Keep the 'u' in 'rug-' short and tight, pronounce 'g' with a gentle throat friction, and voice the 'z' in '-zak'.",
    "image": "images/picture-places/places-rugzak.svg",
    "imageAlt": "Green fabric travel pack with dark shoulder straps and a zippered front pocket",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp"
    ]
  },
  {
    "id": "places-station",
    "domain": "transport",
    "dutch": "het station",
    "english": "train station",
    "acceptedAnswers": [
      "station",
      "het station",
      "treinstation",
      "het treinstation"
    ],
    "exampleNL": "We spreken om negen uur af voor de ingang van het station.",
    "pronunciationTip": "Stress falls on the second syllable; keep 'sta-' crisp, hold the vowel in '-tion' steady, and listen to the Dutch audio to match the ending.",
    "image": "images/picture-places/places-station.svg",
    "imageAlt": "Modern transit terminal building featuring an arched glass roof, wall clock, and wide blue doors",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://9292.nl/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-perron",
    "domain": "transport",
    "dutch": "het perron",
    "english": "platform",
    "acceptedAnswers": [
      "perron",
      "het perron"
    ],
    "exampleNL": "De reizigers wachten op het perron achter de gele lijn.",
    "pronunciationTip": "Listen to the word in the Dutch model audio. Repeat it slowly, paying attention to the stressed syllable and vowel sounds. Then record the example sentence and compare.",
    "image": "images/picture-places/places-perron.svg",
    "imageAlt": "Covered concrete boarding area with a yellow edge line, blue bench, clock, and adjacent steel rails",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.ns.nl/reizen/in-en-uitchecken",
      "https://9292.nl/"
    ]
  },
  {
    "id": "places-bushalte",
    "domain": "transport",
    "dutch": "de bushalte",
    "english": "bus stop",
    "acceptedAnswers": [
      "bushalte",
      "de bushalte",
      "halte",
      "de halte"
    ],
    "exampleNL": "De bushalte is vlak voor de supermarkt op de hoek.",
    "pronunciationTip": "Keep the short Dutch 'u' in 'bus-' and short 'a' in '-hal-', finishing cleanly with an unstressed '-te'.",
    "image": "images/picture-places/places-bushalte.svg",
    "imageAlt": "Glass roadside waiting shelter with an orange bench beside a blue round pole sign",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://9292.nl/",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-spoor",
    "domain": "transport",
    "dutch": "het spoor",
    "english": "railway track",
    "acceptedAnswers": [
      "spoor",
      "het spoor"
    ],
    "exampleNL": "De trein naar Rotterdam vertrekt vanaf spoor vier.",
    "pronunciationTip": "Hold the 'oo' long before the final 'r', keeping your lips rounded smoothly.",
    "image": "images/picture-places/places-spoor.svg",
    "imageAlt": "Parallel steel rails over concrete sleepers and gravel receding into the distance",
    "sourceUrls": [
      "https://9292.nl/",
      "https://www.ns.nl/reizen/in-en-uitchecken",
      "https://nt2taalmenu.nl/"
    ]
  },
  {
    "id": "places-poortje",
    "domain": "transport",
    "dutch": "het poortje",
    "english": "ticket gate",
    "acceptedAnswers": [
      "poortje",
      "het poortje",
      "toegangspoortje",
      "het toegangspoortje"
    ],
    "exampleNL": "Na het scannen van mijn pas gaat het poortje meteen open.",
    "pronunciationTip": "Hold the 'oo' in 'poor-' long before 'r', and blend '-tje' smoothly into a soft ending.",
    "image": "images/picture-places/places-poortje.svg",
    "imageAlt": "Pair of blue station turnstile pillars with translucent red barrier flaps and glowing green arrows",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.ns.nl/reizen/in-en-uitchecken"
    ]
  },
  {
    "id": "places-incheckpaal",
    "domain": "transport",
    "dutch": "de incheckpaal",
    "english": "check-in post",
    "acceptedAnswers": [
      "incheckpaal",
      "de incheckpaal",
      "paaltje",
      "het paaltje"
    ],
    "exampleNL": "Op dit kleine perron staat een losse incheckpaal bij de trap.",
    "pronunciationTip": "Listen to the three parts: short 'in-', crisp 'check-', and long 'aa' in '-paal'.",
    "image": "images/picture-places/places-incheckpaal.svg",
    "imageAlt": "Freestanding blue-and-pink contactless card-reader pillar on a paved platform",
    "sourceUrls": [
      "https://www.mijnwoordenboek.nl/",
      "https://www.ns.nl/reizen/in-en-uitchecken",
      "https://www.ov-chipkaart.nl/nl/reizen-met-ov-chipkaart/in-%20en%20uitchecken"
    ]
  },
  {
    "id": "places-loket",
    "domain": "transport",
    "dutch": "het loket",
    "english": "ticket counter",
    "acceptedAnswers": [
      "loket",
      "het loket"
    ],
    "exampleNL": "Als u een vraag over uw kaartje heeft, kunt u naar het loket gaan.",
    "pronunciationTip": "Stress falls on the second syllable '-ket' with a short 'e' and crisp final 't'.",
    "image": "images/picture-places/places-loket.svg",
    "imageAlt": "Glass service window with a circular speaker grille and a staff member seated behind a blue counter",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp"
    ]
  },
  {
    "id": "places-roltrap",
    "domain": "transport",
    "dutch": "de roltrap",
    "english": "escalator",
    "acceptedAnswers": [
      "roltrap",
      "de roltrap"
    ],
    "exampleNL": "Ik ga met de roltrap naar boven om naar het perron te lopen.",
    "pronunciationTip": "Listen to the word in the Dutch model audio. Repeat it slowly, paying attention to the stressed syllable and vowel sounds. Then record the example sentence and compare.",
    "image": "images/picture-places/places-roltrap.svg",
    "imageAlt": "Diagonal moving staircase with dark handrails, glass side panels, and a green upward arrow",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp"
    ]
  },
  {
    "id": "places-lift",
    "domain": "transport",
    "dutch": "de lift",
    "english": "elevator",
    "acceptedAnswers": [
      "lift",
      "de lift"
    ],
    "exampleNL": "Met een zware koffer neem ik liever de lift dan de trap.",
    "pronunciationTip": "Keep the 'i' short and pronounce the final '-ft' cluster cleanly without dropping the 't'.",
    "image": "images/picture-places/places-lift.svg",
    "imageAlt": "Brushed steel sliding double doors with glowing directional triangles above and wall call buttons",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp"
    ]
  },
  {
    "id": "places-wachtruimte",
    "domain": "transport",
    "dutch": "de wachtruimte",
    "english": "waiting room",
    "acceptedAnswers": [
      "wachtruimte",
      "de wachtruimte",
      "wachtkamer",
      "de wachtkamer"
    ],
    "exampleNL": "Het is koud buiten, dus ik wacht binnen in de wachtruimte.",
    "pronunciationTip": "Pronounce 'cht' in 'wacht-' with throat friction, then round your lips for the Dutch 'ui' diphthong in '-ruim-te'.",
    "image": "images/picture-places/places-wachtruimte.svg",
    "imageAlt": "Bright glass-walled indoor lounge containing a row of four blue seats and a wall clock",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp"
    ]
  },
  {
    "id": "places-fietsenstalling",
    "domain": "transport",
    "dutch": "de fietsenstalling",
    "english": "bicycle parking",
    "acceptedAnswers": [
      "fietsenstalling",
      "de fietsenstalling",
      "fietsstalling",
      "de fietsstalling"
    ],
    "exampleNL": "Ik zet mijn fiets elke ochtend in de overdekte fietsenstalling.",
    "pronunciationTip": "Stress the first syllable 'fiets-', keep '-en-' soft, and pronounce '-stal-ling' crisply with a clean 'ng' ending.",
    "image": "images/picture-places/places-fietsenstalling.svg",
    "imageAlt": "Covered blue roof shelter with metal wheel-stand hoops holding two parked two-wheelers",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://www.woorden.org/"
    ]
  },
  {
    "id": "places-vertrekbord",
    "domain": "transport",
    "dutch": "het vertrekbord",
    "english": "departure board",
    "acceptedAnswers": [
      "vertrekbord",
      "het vertrekbord",
      "informatiebord",
      "het informatiebord"
    ],
    "exampleNL": "Op het vertrekbord zie ik hoe laat en van welk spoor de trein gaat.",
    "pronunciationTip": "Stress '-trek-' with a short 'e', keep 'ver-' light, and pronounce the final 'd' in '-bord' like a 't'.",
    "image": "images/picture-places/places-vertrekbord.svg",
    "imageAlt": "Suspended blue digital station display showing yellow clock times and numbered track badges",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://www.ns.nl/reizen/in-en-uitchecken"
    ]
  },
  {
    "id": "places-dienstregeling",
    "domain": "transport",
    "dutch": "de dienstregeling",
    "english": "timetable",
    "acceptedAnswers": [
      "dienstregeling",
      "de dienstregeling"
    ],
    "exampleNL": "Bij de halte hangt de dienstregeling met alle vertrektijden van de bus.",
    "pronunciationTip": "Stress 'dienst-' ('ie' vowel + '-st'), then hold the first 'e' in '-re-ge-ling' long while keeping '-ge-ling' light.",
    "image": "images/picture-places/places-dienstregeling.svg",
    "imageAlt": "Glass-framed pole-mounted schedule panel displaying a clock icon, blue route dots, and columns of times",
    "sourceUrls": [
      "https://woordenlijst.org/",
      "https://9292.nl/"
    ]
  },
  {
    "id": "places-uitgang",
    "domain": "transport",
    "dutch": "de uitgang",
    "english": "exit sign",
    "acceptedAnswers": [
      "uitgang",
      "de uitgang"
    ],
    "exampleNL": "Volg de groene borden naar de uitgang van het station.",
    "pronunciationTip": "Start with the rounded 'ui' diphthong in 'uit-', keep 'g' as a gentle throat fricative in '-gang', and finish on 'ng'.",
    "image": "images/picture-places/places-uitgang.svg",
    "imageAlt": "Illuminated green directional sign above doors showing a white figure moving toward an arrow",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://www.inburgeren.nl/examen-doen/inhoud-taalexamens-a2-b1-b2.jsp"
    ]
  },
  {
    "id": "places-stoplicht",
    "domain": "transport",
    "dutch": "het stoplicht",
    "english": "traffic light",
    "acceptedAnswers": [
      "stoplicht",
      "het stoplicht",
      "verkeerslicht",
      "het verkeerslicht"
    ],
    "exampleNL": "De bus stopt voor het rode stoplicht bij het kruispunt.",
    "pronunciationTip": "Keep both vowels short ('o' and 'i') and pronounce 'cht' in '-licht' with soft throat friction before the final 't'.",
    "image": "images/picture-places/places-stoplicht.svg",
    "imageAlt": "Dark vertical roadside signal housing on a pole with a lit red top lamp and dim middle and lower lamps",
    "sourceUrls": [
      "https://www.woorden.org/",
      "https://nt2taalmenu.nl/"
    ]
  }
];
