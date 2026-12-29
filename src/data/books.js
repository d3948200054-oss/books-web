// Portal Pages — Structured catalogue data extracted from content/Portal_Pages_Complete_Catalogue.pdf
// Images live in public/images/covers/{id}.webp and public/images/stickers/sticker-{id}.webp

export const BOOKS = [
  {
    id: 'last-signal',
    number: '01',
    title: 'The Last Signal',
    category: 'sci-fi',
    categoryLabel: 'Sci-Fi',
    subgenre: 'Space Mystery',
    tagline: 'One signal can change everything.',
    price: '$12.99',
    priceValue: 12.99,
    effect: 'signal-rings',
    effectLabel: 'Signal rings',
    accent: '#7ec8e3',
    accentSoft: 'rgba(126, 200, 227, 0.16)',
    accentGlow: 'rgba(126, 200, 227, 0.28)',
    bgTint: '#09111f',
    coverAlt: 'The Last Signal graphic novel cover showing an astronaut facing deep-space radio dishes beneath a cosmic nebula',
    stickerAlt: 'The Last Signal die-cut sticker featuring a deep-space signal dish emitting cyan and gold radio waves',
    stickerName: 'Signal Array',
    stickerNote: 'Relay Station Nine vinyl die-cut collectible',
    hasComicImage: true,
    scenes: {
      s1: '/images/comics/last-signal-scene1.webp',
      s1Alt: 'Deep-space radio dishes aligned across a frozen lunar ridge under a starry sky as Relay Station Nine listens in silence',
      s2: '/images/comics/last-signal-scene2.webp',
      s2Alt: 'Exterior of Relay Station Nine floating in orbit with the derelict starship Astra-9 emerging in shadow behind a glowing red airlock light',
      sfx: ['…STATIC', 'PING!', '', '99.8%', '', 'SKIP—', '', 'CLICK!'],
    },
    chapterTitle: 'Chapter 1 — The Voice from Nowhere',
    summary:
      'Seventeen years after the exploration ship Astra-9 vanished, radio operator Elena receives a transmission from its old flight channel. The signal carries a warning—and a voice that sounds exactly like her own. As Elena traces the message, she discovers that Astra-9 may not be lost in space at all. It may be trapped somewhere time cannot reach, and someone on board knows what Elena will do next.',
    stickerCollection: [
      { name: 'Astra-9 Insignia', desc: 'A worn mission patch: a small starship crossing a narrow silver signal arc.', featured: false },
      { name: 'Signal Array', desc: 'A precise deep-space antenna dish with thin concentric transmission rings.', featured: true },
      { name: 'Helmet Reflection', desc: 'A realistic astronaut visor reflecting a distant ship and a cold blue starfield.', featured: false },
      { name: 'Coordinates 09', desc: 'A minimal black-and-gold navigation marker stamped with the Astra-9 coordinates.', featured: false },
    ],
    panels: [
      {
        num: 1,
        title: 'The Silent Station',
        scene: 'The year is 2189. Elena keeps watch at Relay Station Nine, far beyond the busy routes of Earth. The stars fill the windows, but the receiver has been silent for weeks.',
        dialogue: [
          { speaker: 'Elena', line: '“Another quiet shift. I wonder if anyone is still out there.”' },
        ],
      },
      {
        num: 2,
        title: 'A Signal in the Static',
        scene: 'A thin pulse cuts through the station speakers. The console lights up with an old mission code.',
        dialogue: [
          { speaker: 'Computer', line: '“Incoming transmission. Source: Astra-9.”' },
          { speaker: 'Elena', line: '“That ship disappeared seventeen years ago.”' },
        ],
      },
      {
        num: 3,
        title: 'The Broken Recording',
        scene: 'Elena cleans the signal. A damaged voice emerges between bursts of static, repeating a set of coordinates.',
        dialogue: [
          { speaker: 'Unknown Voice', line: '“Do not follow the coordinates. They are not where we are.”' },
          { speaker: 'Elena', line: '“Then where are you?”' },
        ],
      },
      {
        num: 4,
        title: 'A Familiar Voice',
        scene: 'The recording clears for one second. Elena hears her own voice, older and frightened.',
        dialogue: [
          { speaker: 'Computer', line: '“Voice match: Elena Voss. Confidence: 99.8 percent.”' },
          { speaker: 'Elena', line: '“Run that test again.”' },
        ],
      },
      {
        num: 5,
        title: 'The Photograph',
        scene: 'A blurred image appears: Astra-9 drifting beside a planet absent from every star chart. A figure stands in its observation window.',
        dialogue: [
          { speaker: 'Elena', line: '“Someone is looking straight at the camera.”' },
        ],
      },
      {
        num: 6,
        title: 'The Reply',
        scene: 'Elena sends a short response. The station clock skips forward by eleven seconds, then returns to normal.',
        dialogue: [
          { speaker: 'Elena', line: '“Astra-9, this is Relay Nine. Identify yourself.”' },
          { speaker: 'Unknown Voice', line: '“You already know.”' },
        ],
      },
      {
        num: 7,
        title: 'The Warning',
        scene: 'A second message arrives, this time without static. It is calm, clear, and addressed only to her.',
        dialogue: [
          { speaker: 'Unknown Voice', line: '“Elena, do not let them open the signal gate.”' },
          { speaker: 'Elena', line: '“Who is ‘them’?”' },
        ],
      },
      {
        num: 8,
        title: 'The Last Frame',
        scene: 'The transmission ends with a live image of Relay Station Nine—seen from outside. Behind Elena, the locked airlock indicator turns green.',
        dialogue: [
          { speaker: 'Computer', line: '“External approach detected.”' },
          { speaker: 'Elena', line: '“But nobody is supposed to know this station exists.”' },
        ],
      },
    ],
  },
  {
    id: 'orbit-of-glass',
    number: '02',
    title: 'Orbit Zero',
    category: 'sci-fi',
    categoryLabel: 'Sci-Fi',
    subgenre: 'Space Exploration',
    tagline: 'Beyond the stars lies another beginning.',
    price: '$14.99',
    priceValue: 14.99,
    effect: 'drifting-stars',
    effectLabel: 'Drifting stars',
    accent: '#b8a4e8',
    accentSoft: 'rgba(184, 164, 232, 0.16)',
    accentGlow: 'rgba(184, 164, 232, 0.28)',
    bgTint: '#0d0f22',
    coverAlt: 'Orbit Zero graphic novel cover showing a lone astronaut standing on a rocky ridge before an immense ringed planet and violet nebula',
    stickerAlt: 'Orbit Zero die-cut sticker featuring a lone astronaut reaching forward in a detailed spacesuit',
    stickerName: 'Lone Astronaut',
    stickerNote: 'Meridian mission vinyl die-cut collectible',
    hasComicImage: true,
    scenes: {
      s1: '/images/comics/orbit-of-glass-scene1.webp',
      s1Alt: 'Astronaut Alex inside the Meridian cockpit approaching an immense uncharted ringed planet glowing across the viewport',
      s2: '/images/comics/orbit-of-glass-scene2.webp',
      s2Alt: 'A lone astronaut standing on a crimson ridge beneath towering icy planetary rings and a luminous violet nebula',
      sfx: ['HUMM…', 'ERR—', 'BEEP!', '—FZZT', '', 'STEP…', 'ECHO', 'WARN!'],
    },
    chapterTitle: 'Chapter 1 — The Uncharted Planet',
    summary:
      'Astronaut Alex receives coordinates to a planet that does not exist on any official chart. Its immense rings glow like bands of frozen light, and an abandoned structure can be seen beneath the clouds. When Alex enters orbit, the planet sends a message using his own mission credentials. The message says he has arrived late—and that the first expedition is still waiting.',
    stickerCollection: [
      { name: 'Ringworld Study', desc: 'A detailed ringed planet with layered atmospheric bands and fine orbital lines.', featured: false },
      { name: 'Meridian Mission Patch', desc: 'A restrained spacecraft emblem with a single star and mission number.', featured: false },
      { name: 'Orbit Zero Mark', desc: 'A clean astronomical symbol: a small dark planet centered inside a gold orbital ellipse.', featured: false },
      { name: 'Lone Astronaut', desc: 'A realistic space-suit silhouette facing an immense ringed world.', featured: true },
    ],
    panels: [
      {
        num: 1,
        title: 'Beyond the Chart',
        scene: 'After months alone aboard the survey craft Meridian, Alex reaches the coordinates hidden inside an old data file. A ringed planet fills the forward window.',
        dialogue: [
          { speaker: 'Alex', line: '“Mission Control, I have visual contact. This world isn’t on our charts.”' },
        ],
      },
      {
        num: 2,
        title: 'An Impossible Reading',
        scene: 'The navigation system searches its database and returns no match. The planet’s rings cast long shadows across its atmosphere.',
        dialogue: [
          { speaker: 'Computer', line: '“Planetary classification unavailable.”' },
          { speaker: 'Alex', line: '“Then we’ll give it a name after we understand it.”' },
        ],
      },
      {
        num: 3,
        title: 'The Signal Below',
        scene: 'A narrow beam rises from the planet and touches the ship’s antenna. A sequence of numbers appears on the console.',
        dialogue: [
          { speaker: 'Computer', line: '“Signal received. Authentication: Meridian mission.”' },
          { speaker: 'Alex', line: '“That’s our own access code.”' },
        ],
      },
      {
        num: 4,
        title: 'A Warning from Control',
        scene: 'Mission Control orders Alex to hold position. The transmission breaks apart before the instruction is complete.',
        dialogue: [
          { speaker: 'Mission Control', line: '“Do not descend. Repeat, do not—”' },
          { speaker: 'Alex', line: '“Control, you’re fading.”' },
        ],
      },
      {
        num: 5,
        title: 'The Shape in the Clouds',
        scene: 'A gap opens in the cloud cover. Far below, Alex sees a circular structure built into the planet’s surface.',
        dialogue: [
          { speaker: 'Alex', line: '“That’s not a crater. It’s architecture.”' },
        ],
      },
      {
        num: 6,
        title: 'The Empty Landing Site',
        scene: 'Alex guides a probe toward the structure. It finds a landing platform, old footprints and a flag bearing the same emblem as the Meridian.',
        dialogue: [
          { speaker: 'Alex', line: '“Someone from our mission has been here.”' },
        ],
      },
      {
        num: 7,
        title: 'Orbit Zero',
        scene: 'The planet’s rings brighten. A voice fills the cabin, speaking through every speaker at once.',
        dialogue: [
          { speaker: 'Unknown Voice', line: '“Welcome to Orbit Zero.”' },
          { speaker: 'Alex', line: '“Who is this?”' },
          { speaker: 'Unknown Voice', line: '“The first crew. We have been waiting.”' },
        ],
      },
      {
        num: 8,
        title: 'The Second Shadow',
        scene: 'A second spacecraft appears on the radar, matching the Meridian down to its smallest detail. Its signal is coming from directly behind Alex.',
        dialogue: [
          { speaker: 'Computer', line: '“Warning. Duplicate vessel detected.”' },
          { speaker: 'Alex', line: '“There is no room for another ship in this orbit.”' },
        ],
      },
    ],
  },
  {
    id: 'mars-library',
    number: '03',
    title: 'Mars Has a Library',
    category: 'sci-fi',
    categoryLabel: 'Sci-Fi',
    subgenre: 'Ancient Civilization',
    tagline: 'The greatest stories were never lost.',
    price: '$11.99',
    priceValue: 11.99,
    effect: 'red-dust',
    effectLabel: 'Red dust',
    accent: '#e38b52',
    accentSoft: 'rgba(227, 139, 82, 0.16)',
    accentGlow: 'rgba(227, 139, 82, 0.28)',
    bgTint: '#190e0c',
    coverAlt: 'Mars Has a Library graphic novel cover depicting a lantern-bearing explorer entering a towering vaulted library carved inside rust-red Martian cliffs',
    stickerAlt: 'Mars Has a Library die-cut sticker showing an open glowing constellation book resting on red Martian rocks',
    stickerName: 'Archive Volume',
    stickerNote: 'Subterranean Mars vinyl die-cut collectible',
    hasComicImage: true,
    scenes: {
      s1: '/images/comics/mars-library-scene1.webp',
      s1Alt: 'Noah kneeling on rust-red Martian sand brushing dust off a monumental buried metal circular hatch with a glowing scanner and lantern',
      s2: '/images/comics/mars-library-scene2.webp',
      s2Alt: 'A lantern-bearing explorer entering an immense vaulted ancient library carved deep inside red Martian canyon cliffs',
      sfx: ['CRUNCH', 'BEEP!', 'SCRAPE', 'WHOOSH', '', 'SLIDE…', 'RUSTLE', 'DING!'],
    },
    chapterTitle: 'Chapter 1 — Beneath the Red Sand',
    summary:
      'On a routine survey beyond the edge of a Martian research zone, Noah’s scanner detects a structure buried under the red sand. Behind its sealed door lies a vast library, untouched by dust and filled with books written in unknown languages. One volume opens to a page bearing Noah’s name. The library is not simply preserving the past—it seems to know who will discover it.',
    stickerCollection: [
      { name: 'Archive Volume', desc: 'An aged, open book with fine engraved page edges and a subtle blue glow.', featured: true },
      { name: 'Martian Archive Seal', desc: 'A circular library seal set against a textured red-planet surface.', featured: false },
      { name: 'Buried Entrance', desc: 'A monumental stone-and-metal doorway emerging from rust-red sand.', featured: false },
      { name: 'Survey Rover', desc: 'A realistic compact exploration rover with a small archive emblem.', featured: false },
    ],
    panels: [
      {
        num: 1,
        title: 'Another Red Horizon',
        scene: 'Noah crosses a wide Martian plain with a scanner clipped to his suit. The research base is only a pale dot behind him.',
        dialogue: [
          { speaker: 'Noah', line: '“Six months on Mars, and the most exciting thing I’ve found is a rock shaped like a potato.”' },
        ],
      },
      {
        num: 2,
        title: 'A Shape Underground',
        scene: 'The scanner gives a sharp tone. Beneath the sand is a perfect rectangle, too regular to be a natural formation.',
        dialogue: [
          { speaker: 'Computer', line: '“Artificial geometry detected, depth: four metres.”' },
          { speaker: 'Noah', line: '“Now that’s worth a closer look.”' },
        ],
      },
      {
        num: 3,
        title: 'The Buried Door',
        scene: 'Noah brushes red dust from a dark metal surface. A line of symbols runs around a circular handle.',
        dialogue: [
          { speaker: 'Noah', line: '“No human survey has ever recorded this.”' },
        ],
      },
      {
        num: 4,
        title: 'A Room Without Dust',
        scene: 'The door opens. Beyond it, a staircase descends into warm amber light. The air is still, and the floor is perfectly clean.',
        dialogue: [
          { speaker: 'Noah', line: '“This place has been sealed for centuries. Maybe longer.”' },
        ],
      },
      {
        num: 5,
        title: 'The Endless Shelves',
        scene: 'At the bottom, Noah finds a library larger than the research base. Thousands of books rest on stone shelves beneath a vaulted ceiling.',
        dialogue: [
          { speaker: 'Noah', line: '“Who built a library under Mars?”' },
          { speaker: 'Computer', line: '“No known record matches this architecture.”' },
        ],
      },
      {
        num: 6,
        title: 'The Book That Opens',
        scene: 'One book slides from its shelf and lands on a reading stand. Its cover has no title, only a small silver mark.',
        dialogue: [
          { speaker: 'Noah', line: '“I didn’t touch it.”' },
        ],
      },
      {
        num: 7,
        title: 'A Name on the Page',
        scene: 'The pages turn by themselves. On the first page, a name appears in dark ink: NOAH REED.',
        dialogue: [
          { speaker: 'Noah', line: '“How does it know my name?”' },
        ],
      },
      {
        num: 8,
        title: 'The Librarian’s Note',
        scene: 'A final line forms beneath his name. Somewhere deeper in the library, a bell rings once.',
        dialogue: [
          { speaker: 'Text on Page', line: '“You are late. The librarian has been waiting.”' },
          { speaker: 'Noah', line: '“I’m not alone down here, am I?”' },
        ],
      },
    ],
  },
  {
    id: 'moving-map',
    number: '04',
    title: 'The Map That Moved',
    category: 'adventure',
    categoryLabel: 'Adventure',
    subgenre: 'Fantasy Mystery',
    tagline: 'Every night, the world changes.',
    price: '$10.99',
    priceValue: 10.99,
    effect: 'golden-path',
    effectLabel: 'Golden path drawing',
    accent: '#e2bc6b',
    accentSoft: 'rgba(226, 188, 107, 0.16)',
    accentGlow: 'rgba(226, 188, 107, 0.28)',
    bgTint: '#14120c',
    coverAlt: 'The Map That Moved graphic novel cover showing an explorer holding a parchment map beside a brass compass overlooking golden desert canyons',
    stickerAlt: 'The Map That Moved die-cut sticker featuring an unrolled parchment map with a glowing golden dotted trail',
    stickerName: 'Cartographer’s Map',
    stickerNote: 'Whispering Woods vinyl die-cut collectible',
    hasComicImage: true,
    scenes: {
      s1: '/images/comics/moving-map-scene1.webp',
      s1Alt: 'Leo leaning over an open antique attic chest in silver moonlight as golden ink rivers glow across a parchment map beside a brass key and compass',
      s2: '/images/comics/moving-map-scene2.webp',
      s2Alt: 'Leo holding the glowing map and compass outside a vine-covered carved stone hillside doorway with Mia’s red scarf left on the steps',
      sfx: ['CREAK…', '', 'SHIMMER', 'TAP!', '', 'GRIND', 'TREMBLE', 'ECHO…'],
    },
    chapterTitle: 'Chapter 1 — The Map in the Attic',
    summary:
      'After his grandfather disappears, Leo finds a hand-drawn map hidden in an attic chest. Each night at midnight, its rivers, roads and landmarks redraw themselves. With his friend Mia, Leo follows the changing routes into places missing from every modern atlas. The map seems to lead them toward Leo’s grandfather—but it also appears to be changing in response to their choices.',
    stickerCollection: [
      { name: 'Cartographer’s Map', desc: 'A finely detailed parchment map with hand-inked coastlines and one gold route.', featured: true },
      { name: 'Brass Star Compass', desc: 'An antique navigation compass with engraved celestial points.', featured: false },
      { name: 'Whispering Woods Marker', desc: 'A carved stone trail marker wrapped in a small vine.', featured: false },
      { name: 'The Attic Key', desc: 'A weathered brass key with a tiny map symbol on its bow.', featured: false },
    ],
    panels: [
      {
        num: 1,
        title: 'The Locked Attic',
        scene: 'Leo finds a small brass key beneath an old clock and opens the attic his grandfather kept locked. Dust floats in the moonlight.',
        dialogue: [
          { speaker: 'Leo', line: '“What were you keeping up here, Grandpa?”' },
        ],
      },
      {
        num: 2,
        title: 'The Chest',
        scene: 'Inside a wooden chest lie a folded map, a silver compass and a note in familiar handwriting.',
        dialogue: [
          { speaker: 'Note', line: '“If the roads move, do not assume they are inviting you.”' },
          { speaker: 'Leo', line: '“That’s not exactly helpful.”' },
        ],
      },
      {
        num: 3,
        title: 'Midnight',
        scene: 'At twelve, ink begins to travel across the parchment. A river bends; a mountain range shifts; a new road appears.',
        dialogue: [
          { speaker: 'Leo', line: '“Maps don’t do that.”' },
        ],
      },
      {
        num: 4,
        title: 'A Place Called Whispering Woods',
        scene: 'A label appears at the end of the new road. Leo searches his phone, but no place with that name exists.',
        dialogue: [
          { speaker: 'Leo', line: '“Mia has to see this.”' },
        ],
      },
      {
        num: 5,
        title: 'The First Journey',
        scene: 'The next morning, Leo and Mia follow the route to a forest beyond the old quarry. The path is marked by small stones bearing the same symbol as the map.',
        dialogue: [
          { speaker: 'Mia', line: '“Either this is the strangest treasure hunt ever, or we’re lost already.”' },
        ],
      },
      {
        num: 6,
        title: 'The Stone Door',
        scene: 'Behind hanging roots they find a doorway cut into the hillside. Its carvings match the compass markings.',
        dialogue: [
          { speaker: 'Leo', line: '“This must be where the map wanted us to go.”' },
          { speaker: 'Mia', line: '“Or where someone wanted us to go.”' },
        ],
      },
      {
        num: 7,
        title: 'A Changed Message',
        scene: 'The map trembles in Leo’s hands. A new sentence appears where the forest had been drawn.',
        dialogue: [
          { speaker: 'Map', line: '“ONE OF YOU HAS BEEN HERE BEFORE.”' },
          { speaker: 'Leo', line: '“Mia?”' },
        ],
      },
      {
        num: 8,
        title: 'The Missing Friend',
        scene: 'Leo turns. Mia has vanished, leaving only her scarf beside the doorway. The compass needle points into the dark passage.',
        dialogue: [
          { speaker: 'Leo', line: '“Mia! Answer me!”' },
          { speaker: 'From Inside', line: '“Leo, don’t come in. It’s not me.”' },
        ],
      },
    ],
  },
  {
    id: 'river-lanterns',
    number: '05',
    title: 'River of Lanterns',
    category: 'adventure',
    categoryLabel: 'Adventure',
    subgenre: 'Fantasy Mystery',
    tagline: 'Follow the lights. Find the forgotten world.',
    price: '$12.49',
    priceValue: 12.49,
    effect: 'floating-lanterns',
    effectLabel: 'Floating lanterns',
    accent: '#f3a847',
    accentSoft: 'rgba(243, 168, 71, 0.16)',
    accentGlow: 'rgba(243, 168, 71, 0.28)',
    bgTint: '#091418',
    coverAlt: 'River of Lanterns graphic novel cover showing a traveler in a wooden boat gliding along a misty river glowing with floating amber lanterns toward stilt houses',
    stickerAlt: 'River of Lanterns die-cut sticker showing a glowing warm amber paper lantern with a tassel',
    stickerName: 'Brass River Lantern',
    stickerNote: 'Hidden Town vinyl die-cut collectible',
    hasComicImage: true,
    scenes: {
      s1: '/images/comics/river-lanterns-scene1.webp',
      s1Alt: 'Warm amber lanterns floating above a dark misty river beneath silhouetted jungle mountains at dusk',
      s2: '/images/comics/river-lanterns-scene2.webp',
      s2Alt: 'A traveler rowing a wooden boat down a still river surrounded by glowing floating lanterns heading toward illuminated stilt houses',
      sfx: ['LAPPING', 'DRIFT…', 'CLICK', 'SPLASH', '', 'HUSH…', '', 'BONG!'],
    },
    chapterTitle: 'Chapter 1 — The Floating Light',
    summary:
      'Sam and Aria find a brass lantern drifting upstream on a river that has been quiet for years. Inside is a note bearing the name of a town erased from every map. They borrow a small boat and follow a chain of lights through the mist. At the river’s end, a hidden settlement appears—and its gatekeeper greets Aria as someone who has been expected for a very long time.',
    stickerCollection: [
      { name: 'Brass River Lantern', desc: 'A detailed antique lantern with warm glass, engraved metal and a small flame.', featured: true },
      { name: 'The Night Crossing', desc: 'A weathered wooden boat viewed on dark water beneath hanging lights.', featured: false },
      { name: 'Hidden Town Crest', desc: 'A stone bridge and old rooftops framed by a single lantern.', featured: false },
      { name: 'Keeper’s Token', desc: 'A round brass token engraved with a river bend and lantern mark.', featured: false },
    ],
    panels: [
      {
        num: 1,
        title: 'The Old Dock',
        scene: 'Sam and Aria meet at the river after sunset. The water is unusually still, reflecting the dark line of trees.',
        dialogue: [
          { speaker: 'Sam', line: '“It feels as if the river is holding its breath.”' },
          { speaker: 'Aria', line: '“Look at the water.”' },
        ],
      },
      {
        num: 2,
        title: 'Against the Current',
        scene: 'A brass lantern drifts toward them, moving against the current. Its flame burns steadily despite the wind.',
        dialogue: [
          { speaker: 'Sam', line: '“That’s impossible.”' },
          { speaker: 'Aria', line: '“Maybe. But it’s coming straight to us.”' },
        ],
      },
      {
        num: 3,
        title: 'The Note Inside',
        scene: 'Aria opens the lantern’s small latch and finds a strip of paper tucked beneath the glass.',
        dialogue: [
          { speaker: 'Note', line: '“THE TOWN REMEMBERS.”' },
          { speaker: 'Sam', line: '“What town?”' },
          { speaker: 'Aria', line: '“The one nobody talks about.”' },
        ],
      },
      {
        num: 4,
        title: 'A Boat at Dusk',
        scene: 'They take an old wooden boat from the dock and follow the lanterns appearing one by one along the river.',
        dialogue: [
          { speaker: 'Sam', line: '“We should tell someone where we’re going.”' },
          { speaker: 'Aria', line: '“And explain the lantern that swims upstream?”' },
        ],
      },
      {
        num: 5,
        title: 'The Mist Corridor',
        scene: 'The river narrows. Mist closes around the boat, and the familiar banks disappear.',
        dialogue: [
          { speaker: 'Sam', line: '“I can’t see the shore.”' },
          { speaker: 'Aria', line: '“Keep watching the lights. They’re showing us the way.”' },
        ],
      },
      {
        num: 6,
        title: 'The Town Appears',
        scene: 'The mist parts to reveal a settlement of old stone houses, bridges and hundreds of lanterns hanging above the water.',
        dialogue: [
          { speaker: 'Sam', line: '“There’s no town here on any map.”' },
          { speaker: 'Aria', line: '“Then perhaps the maps are wrong.”' },
        ],
      },
      {
        num: 7,
        title: 'The Gatekeeper',
        scene: 'A figure waits at the landing. He carries a lantern identical to theirs and seems unsurprised to see them.',
        dialogue: [
          { speaker: 'Gatekeeper', line: '“You’re late.”' },
          { speaker: 'Sam', line: '“Who are you?”' },
        ],
      },
      {
        num: 8,
        title: 'A Familiar Name',
        scene: 'The gatekeeper looks directly at Aria. Behind him, a bell begins to ring across the silent town.',
        dialogue: [
          { speaker: 'Gatekeeper', line: '“Welcome home, Aria.”' },
          { speaker: 'Aria', line: '“I’ve never been here.”' },
          { speaker: 'Gatekeeper', line: '“Not in the life you remember.”' },
        ],
      },
    ],
  },
  {
    id: 'lost-kings',
    number: '06',
    title: 'The Canyon of Lost Kings',
    category: 'adventure',
    categoryLabel: 'Adventure',
    subgenre: 'Lost Civilization',
    tagline: 'Some treasures should remain buried.',
    price: '$13.99',
    priceValue: 13.99,
    effect: 'parting-clouds',
    effectLabel: 'Parting clouds',
    accent: '#97bd7d',
    accentSoft: 'rgba(151, 189, 125, 0.16)',
    accentGlow: 'rgba(151, 189, 125, 0.28)',
    bgTint: '#0b140f',
    coverAlt: 'The Canyon of Lost Kings graphic novel cover showing an explorer on a misty jungle trail facing a roaring waterfall and ancient overgrown temple ruins',
    stickerAlt: 'The Canyon of Lost Kings die-cut sticker depicting an aged gold crown entwined with jungle vines',
    stickerName: 'Lost King’s Crown',
    stickerNote: 'Forgotten Palace vinyl die-cut collectible',
    hasComicImage: true,
    scenes: {
      s1: '/images/comics/lost-kings-scene1.webp',
      s1Alt: 'Explorer Daniel standing on a misty jungle ridge overlooking a roaring waterfall and ancient vine-covered temple ruins',
      s2: '/images/comics/lost-kings-scene2.webp',
      s2Alt: 'Daniel and his guide inside the vast forgotten stone throne chamber as a towering guardian statue glows ominously while massive doors seal shut',
      sfx: ['ROAR—', 'STEP…', '', 'SCRATCH', 'RUMBLE!', '', 'CRUMBLE', 'THOOM!'],
    },
    chapterTitle: 'Chapter 1 — The Forgotten Kingdom',
    summary:
      'Explorer Daniel discovers a field journal describing a forgotten kingdom hidden in a jungle canyon. Its route leads through collapsed stairways, carved guardians and a palace swallowed by vines. Daniel hopes to uncover the truth behind the vanished kings, but the ruins are not empty. An unseen guardian challenges him with a question that may decide whether the ancient kingdom stays buried.',
    stickerCollection: [
      { name: 'Lost King’s Crown', desc: 'An aged gold crown with engraved stonework and worn edges.', featured: true },
      { name: 'Jungle Relic', desc: 'A carved stone artifact wrapped in fine roots and moss.', featured: false },
      { name: 'Canyon Guardian', desc: 'A weathered guardian mask inspired by the palace carvings.', featured: false },
      { name: 'Royal Seal', desc: 'A dark green and bronze emblem showing the lost kingdom’s canyon crest.', featured: false },
    ],
    panels: [
      {
        num: 1,
        title: 'The Journal',
        scene: 'Daniel studies a weathered journal at the edge of a vast green canyon. A hand-drawn symbol marks a narrow route below the cliffs.',
        dialogue: [
          { speaker: 'Daniel', line: '“The palace should be somewhere beyond that ridge.”' },
          { speaker: 'Guide', line: '“The jungle has hidden it for a reason.”' },
        ],
      },
      {
        num: 2,
        title: 'The Old Trail',
        scene: 'They follow broken stone steps beneath thick vines. Fresh footprints cross the dust beside the trail.',
        dialogue: [
          { speaker: 'Daniel', line: '“Someone has been here recently.”' },
          { speaker: 'Guide', line: '“Or something has.”' },
        ],
      },
      {
        num: 3,
        title: 'The Carved Entrance',
        scene: 'A monumental doorway emerges from the vegetation. Its stone surface shows a line of crowned figures facing a dark sun.',
        dialogue: [
          { speaker: 'Daniel', line: '“These carvings tell the story of the kings.”' },
          { speaker: 'Guide', line: '“Then why is every face turned away?”' },
        ],
      },
      {
        num: 4,
        title: 'The Hall of Names',
        scene: 'Inside, columns lead to a chamber filled with royal names. One space has been carefully scratched clean.',
        dialogue: [
          { speaker: 'Daniel', line: '“One king has been erased.”' },
          { speaker: 'Guide', line: '“Perhaps he was the one they feared.”' },
        ],
      },
      {
        num: 5,
        title: 'The Hidden Stair',
        scene: 'A low rumble reveals a staircase beneath a fallen statue. Warm air rises from the passage.',
        dialogue: [
          { speaker: 'Daniel', line: '“The journal never mentions a lower chamber.”' },
        ],
      },
      {
        num: 6,
        title: 'The Forgotten Throne',
        scene: 'They enter a vast room. A stone throne stands beneath a carved canopy, untouched by the vines outside.',
        dialogue: [
          { speaker: 'Guide', line: '“Don’t go near it.”' },
          { speaker: 'Daniel', line: '“It’s only a chair.”' },
        ],
      },
      {
        num: 7,
        title: 'The Guardian’s Question',
        scene: 'A deep voice fills the chamber. Dust falls from the statue beside the throne as its eyes begin to glow.',
        dialogue: [
          { speaker: 'Unknown Voice', line: '“Who enters the house of the lost kings?”' },
          { speaker: 'Daniel', line: '“An explorer seeking the truth.”' },
        ],
      },
      {
        num: 8,
        title: 'The Doors Close',
        scene: 'The entrance begins to seal. Words appear across the throne in a language Daniel can suddenly understand.',
        dialogue: [
          { speaker: 'Unknown Voice', line: '“What is worth more than a crown?”' },
          { speaker: 'Daniel', line: '“I don’t know.”' },
          { speaker: 'Unknown Voice', line: '“Then you are not ready to leave.”' },
        ],
      },
    ],
  },
]

export const FAQ_ITEMS = [
  {
    q: 'Are these complete books or opening chapter previews?',
    a: 'Every title on Portal Pages currently includes a complete story summary and an illustrated 8-panel Chapter 1 preview drawn directly from our catalogue. Full print and digital editions are listed for order inquiry.',
  },
  {
    q: 'How are the six books organized?',
    a: 'The collection is split evenly into three Sci-Fi graphic novels (The Last Signal, Orbit Zero, Mars Has a Library) and three Adventure graphic novels (The Map That Moved, River of Lanterns, The Canyon of Lost Kings), designed for readers aged 16+.',
  },
  {
    q: 'What comes in each themed sticker collection?',
    a: 'Each book has its own dedicated four-piece die-cut vinyl sticker direction—antique gold, bronze, deep navy, and atmospheric comic ink. The primary collectible sticker for every book is already live on this page.',
  },
  {
    q: 'How do the scrolling book previews work?',
    a: 'As you scroll naturally down the page, each chapter reveals its opening weather atmosphere, swings open its 3D book cover, drifts its themed sticker into view, and unfolds all eight comic panels. You can also toggle any cover with the keyboard or click any cover card in the grid to jump straight there.',
  },
  {
    q: 'Do you support reduced motion and mobile devices?',
    a: 'Yes. The entire site is mobile-first, uses zero horizontal overflow, supports keyboard navigation and screen readers, and automatically turns off ambient motion whenever your device enables prefers-reduced-motion.',
  },
  {
    q: 'How can I ask a question or order a book?',
    a: 'Use the shopping bag to preview your order or connect directly with Om Shankar via LinkedIn, Instagram, Facebook, or GitHub in the contact section at the bottom of the page.',
  },
]

export const CONTACT_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'omshankar-bhardwaj',
    href: 'https://linkedin.com/in/omshankar-bhardwaj-ba8ba4386',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: 'omshankar_27',
    href: 'https://www.instagram.com/omshankar_27',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'omshankar_27',
    href: 'https://www.facebook.com/omshankar_27',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'd3948200054-oss/book web',
    href: 'https://github.com/d3948200054-oss/book%20web',
  },
]
