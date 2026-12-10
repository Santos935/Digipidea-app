// Time Stranger area guide: which Digimon live where, chests, and bosses.
// Lists are from community area guides. Spawns can shift with story progress, so treat them as a guide.

export const areas = [
  {
    id: 'rails', name: 'Forgotten Rails', when: 'Mission 1 (ADAMAS)',
    note: 'You pick your starter here. Scanning isn\'t unlocked yet on this first visit.',
    subs: [
      { name: 'Sections 1–2', digimon: ['Gotsumon', 'Impmon', 'Koromon', 'Monodramon'], items: ['SP Capsule I x2', 'HP Attachment I', 'Icicle Edge I', 'HP Capsule I x3'] },
    ],
  },
  {
    id: 'govt', name: 'Tokyo Metropolitan Government Building', when: 'Early story',
    subs: [
      { name: 'Entrance', digimon: ['Botamon', 'Dracomon', 'Gazimon', 'Gotsumon', 'Impmon', 'Kotemon', 'Monodramon', 'Punimon', 'Tentomon', 'ToyAgumon', 'Wanyamon'], items: ['HP Capsule I x3', 'HP Spray I', 'Plant Guard', 'Wolkenapalm I', 'SP Spray I', 'SP Capsule I x2'] },
      { name: '36F North Tower', digimon: ['Impmon', 'Keramon', 'Kuramon', 'Mushroomon', 'ToyAgumon'], items: ['Character Reversal', 'SP Spray I', 'DEF Attachment I'] },
      { name: '24F South Wing', digimon: ['Gazimon', 'Gotsumon', 'Keramon', 'Kuramon', 'Kurisarimon', 'Motimon', 'Tentomon'], items: ['HP Capsule I x5', 'Revival Capsule x2', 'HP Augment Chip I'] },
      { name: '36F South Tower', digimon: ['Impmon', 'Keramon', 'Kuramon', 'Kurisarimon', 'Monodramon', 'Mushroomon', 'Tentomon', 'ToyAgumon'], items: ['SPD Augment Chip I', 'Topaz x3 (sell it)', 'Hydro Water I', 'ATK Augment Chip I'] },
    ],
    bosses: [
      { name: 'Kuwagamon (Roof)', info: 'Champion · Virus. Weak to Vaccine, Fire and Electricity. Agumon, Tentomon or ToyAgumon do about 3x damage.' },
      { name: 'Chaosdramon (optional, Lv 65, wandering the Entrance)', info: 'A super-strong roaming enemy. Its Hyper Infinity Cannon hits the whole party with Electricity. Come back much later. Drops Talent Awakening Boost DX. Monodramon resists its attack.' },
    ],
  },
  {
    id: 'waterway', name: 'Shinjuku Underground Waterway', when: '8 Years Ago',
    subs: [
      { name: 'South Block (first visit)', digimon: ['Betamon', 'Biyomon', 'Bukamon', 'Muchomon', 'Numemon', 'Nyaromon', 'Pagumon', 'Tapirmon', 'Wormmon'], items: ['Pearl (sell it)', 'HP Capsule I', 'SP Capsule I', 'Multi Boost', 'HP Spray I', 'Revival Capsule', 'Courage Revival', 'SPI Attachment I', 'SPI Augment Chip I'] },
      { name: 'North Block (later visit)', digimon: ['Betamon', 'Chuumon', 'Dracmon', 'Falcomon', 'Geremon', 'Lopmon', 'Tokomon', 'Tsunomon'], items: ['HP Spray I x2', 'HP Capsule', 'SP Capsule I', 'SP Augment Chip I', 'Stat Recovery', 'Dispel', 'Poison Wall I', 'Sprite Recovery', 'Attack Attachment I', 'CRT Boost', 'Attack Bind'] },
    ],
    bosses: [
      { name: 'Raremon (Lv 7)', info: 'Champion · Virus. Weak to Vaccine and Fire. Acts twice a round, poisons, lowers DEF/SPI and can block items. Bring Agumon and a Digimon with Mediator to clear statuses.' },
    ],
  },
  {
    id: 'spiral', name: 'Central Town: Spiral Waterway', when: 'Digital World: 8 Years Ago & Present Day',
    subs: [
      { name: '8 Years Ago', digimon: ['Dokugumon', 'Drimogemon', 'Gazimon', 'Keramon', 'Otamamon', 'Penmon', 'Snimon'], items: ['DEF Augment Chip I', 'EVA Attachment I', 'Magma Fall I', 'Revival Capsule', 'SPI Augment Chip I', 'ATK Augment Chip I', 'Death Wall'] },
      { name: 'Present Day', digimon: ['Arukenimon', 'Deltamon', 'Dokugumon', 'Gekomon', 'Kurisarimon', 'Otamamon', 'Parrotmon', 'SkullMeramon'], items: [] },
    ],
    bosses: [
      { name: 'Ogremon + Hyogamon + Fugamon (Lv 16)', info: 'Ogremon: weak Fire/Earth. Hyogamon: weak Fire/Steel. Fugamon: weak Water/Ice. Bring Vaccine Digimon with Fire and Water/Ice skills. Minervamon joins after a few turns. Beating them opens Fight the Ultimate Digimon 1.' },
    ],
  },
  {
    id: 'isle', name: 'Central Isle', when: 'After Central Town',
    subs: [
      { name: 'Central Isle', digimon: ['Centarumon', 'Dokugumon', 'FunBeemon', 'Gazimon', 'Otamamon', 'Shoutmon', 'Snimon', 'ToyAgumon'], items: ['SPI Attachment I', 'ACU Boost', 'DEF Augment Chip I', 'HP Capsule I x2', 'Training Set (Boombox A)', 'SP Capsule I', 'INT Augment Chip I', 'Stat Recovery'] },
    ],
  },
  {
    id: 'tower', name: 'Central Tower', when: 'Digital World',
    subs: [
      { name: 'Steel Maze', digimon: ['Airdramon', 'FunBeemon', 'Goblimon', 'Kotemon', 'Kudamon', 'Solarmon'], items: ['HP Capsule I', 'INT Boost I', 'SPD Augment Chip I', 'EVA Boost', 'Training Set (Punching Bag A)', 'SP Spray I', 'Mental Field'] },
      { name: 'Steel Periphery', digimon: ['FunBeemon', 'Goblimon', 'Kotemon', 'Kudamon', 'Shoutmon', 'Waspmon'], items: ['HP Augment Chip I', 'INT Attachment I', 'SP Capsule II', 'Revival Capsule', 'Full Revival Spray', 'SP Augment Chip I'] },
      { name: 'Steel Maze (Upper)', digimon: ['Airdramon', 'FunBeemon', 'Goblimon', 'Kudamon', 'Solarmon'], items: ['SP Spray I', 'INT Augment Chip I', 'Mediator', 'Electric Guard', 'CRT Boost'] },
      { name: 'Steel Point', digimon: ['FunBeemon', 'Goblimon', 'Kapurimon', 'Solarmon', 'Tyrannomon', 'Waspmon'], items: ['ATK Boost', 'Paralysis Recovery x2', 'SPI Boost', 'Multi-Boost', 'Aqua Pressure II', 'Revival Capsule DX'] },
    ],
    bosses: [
      { name: 'Parrotmon (Lv 18)', info: 'Ultimate · Virus. Weak to Fire and Water, resists Wind, IMMUNE to Electricity. When it hides in its wings, hit its head (weak to Water). Acts twice and heals with Thunder Charge. Merukimon joins at 33% HP.' },
    ],
  },
  {
    id: 'factorial', name: 'Factorial Area', when: 'Mission 15 (Incoming Conflict)',
    subs: [
      { name: '8 Years Ago', digimon: ['BlackKingNumemon (rare)', 'Choromon', 'Clockmon', 'Gargomon', 'Guardromon', 'Hagurumon', 'Kamemon', 'Mekanorimon', 'Shamanmon'], items: ['Panic Recovery', 'Pain Recovery', 'ACU Attachment I', 'HP Capsule I', 'DEF Boost', 'Revive', 'Multi-Boost', 'Medical Spray DX', 'HP Capsule II x2', 'Noise Guard'] },
      { name: 'Factorial Core (Present Day)', digimon: [], items: ['CRT Attachment II', 'Physical Attachment II'] },
    ],
    bosses: [
      { name: 'UltimateBrachiomon & Vulcanusmon', info: 'Fought during Incoming Conflict. UltimateBrachiomon is weak to Wind (Gazimon\'s Wind Claw works). Vegiemon\'s Crescent Leaf II and Guard Bind help. Vulcanusmon\'s mechanical arms have no weaknesses.' },
    ],
  },
  {
    id: 'abyss', name: 'Abyss Area', when: '8 Years Ago & Present Day',
    subs: [
      { name: 'Abyss Surface (8 Years Ago)', digimon: ['BlackKingNumemon (rare)', 'Coelamon', 'Crabmon', 'Penmon', 'ShellNumemon', 'Syakomon'], items: ['Training Set (Classroom A)', 'Courage Revival', 'ATK Attachment II', 'DEF Augment Chip II', 'Curse Attachment I', 'Ignition Flare II'] },
      { name: 'Abyss Depths (8 Years Ago)', digimon: ['Coelamon', 'Dragomon', 'Gomamon', 'Octomon', 'Penmon', 'Poyomon', 'Seadramon', 'ShellNumemon'], items: ['SPI Augment Chip II', 'HP Attachment II', 'Status Barrier'] },
      { name: 'Abyss Sanctuary (Present Day)', digimon: ['Gizamon', 'MegaSeadramon', 'Plesiomon', 'Scorpiomon', 'Zudomon'], items: ['Power Energy II', 'ATK Augment Chip II', 'Revival Capsule DX', 'Medical Spray', 'Spirit Bind', 'SPI Augment Chip II', 'Full Revival Spray', 'HP Augment Chip II', 'Holy Light II', 'Multi Wall'] },
      { name: 'Abyss Surface (Present Day)', digimon: ['Raremon', 'Sukamon'], items: [] },
    ],
    bosses: [
      { name: 'SkullSeadramon', info: 'Weak to Fire and Light. Coredramon (Blue) and Angemon are great. Its Core is a separate target.' },
      { name: 'ZombiePlutomon (Throne of the Underworld)', info: 'Virus, Lv 40+. Use Vaccine Digimon. Cerberusmon, Parrotmon and Whamon do well. Use Cross Art: Burst on its minions.' },
    ],
  },
  {
    id: 'gear', name: 'Gear Forest', when: '8 Years Ago & Present Day',
    subs: [
      { name: 'Floating Island Plains (8 Years Ago)', digimon: ['Deramon', 'Flymon', 'Gekomon', 'Kabuterimon', 'Muchomon', 'Pabumon', 'Sunflowmon', 'Tentomon', 'Unimon'], items: ['CRT Attachment I', 'Burst Flame II', 'INT Augment Chip II', 'SPD Augment Chip II', 'Plant Guard', 'Panic Wall I'] },
      { name: 'Floating Island Plains (Present)', digimon: ['Birdramon', 'CannonBeemon', 'Deramon', 'Etemon', 'Lilamon', 'MegaKabuterimon', 'Muchomon', 'ShogunGekomon', 'Vegiemon'], items: ['DEF Augment Chip II', 'HP Spray II', 'Destruction Attachment I', 'SP Capsule III', 'Aqua Pressure III', 'Emerald x3'] },
      { name: 'Shaded Woods (8 Years Ago)', digimon: ['Deramon', 'Flymon', 'Kabuterimon', 'Muchomon', 'Pabumon', 'Sunflowmon', 'Tentomon', 'Unimon', 'Woodmon'], items: ['Magma Fall II', 'Full Revival Spray', 'Attacker Attachment I', 'INT Augment Chip II', 'SP Attachment II'] },
      { name: 'Shaded Woods (Present)', digimon: ['Birdramon', 'Deramon', 'Floramon', 'Flymon', 'Lilamon', 'Muchomon', 'Woodmon'], items: ['Revival Capsule DX', 'SP Augment Chip II', 'Feather Attachment I'] },
      { name: 'Shade Tree Pier (8 Years Ago)', digimon: ['Flymon', 'FunBeemon', 'MegaKabuterimon', 'Muchomon', 'PlatinumNumemon (rare)', 'Sunflowmon', 'Unimon', 'Waspmon', 'Woodmon'], items: ['Vigor Attachment I', 'Revival Capsule', 'Multi-Recovery DX', 'Sleep Attack', 'Sleep Wall I', 'HP Capsule II'] },
      { name: 'Shade Tree Pier (Present)', digimon: ['Birdramon', 'Etemon', 'Kiwimon', 'Lilamon', 'MegaKabuterimon', 'Vegiemon'], items: ['SP Capsule II', 'SP Spray II', 'HP Spray II', 'Ripping Net'] },
      { name: 'Floating Rock Islands (8 Years Ago)', digimon: ['Deramon', 'Floramon', 'Gekomon', 'Kabuterimon', 'Muchomon', 'Pabumon', 'Tentomon'], items: ['Revival Capsule DX', 'HP Capsule III', 'Soul Attachment I'] },
      { name: 'Floating Rock Islands (Present)', digimon: ['Deramon', 'Floramon', 'Garudamon', 'Kiwimon', 'Lalamon', 'Vegiemon', 'Waspmon'], items: ['SP Spray II', 'Critical Break', 'INT Augment Chip II'] },
    ],
    bosses: [
      { name: 'Witchmon (The Titans\' Grudge)', info: 'Data, Lv 34+. Weak to Plant; its left arm is weak to Steel. Water-resistant Digimon help.' },
      { name: 'TyrantKabuterimon', info: 'Weak to Vaccine, Water, Ice. Resists Data, Fire, Earth.' },
    ],
  },
  {
    id: 'dark', name: 'Dark Field', when: 'Present Day',
    note: 'Gekomon ask you questions to let you through. Wrong answers open side paths that hold extra chests, so try both to loot everything.',
    subs: [
      { name: 'Dark Crevasse (1st visit)', digimon: ['Infermon', 'Kurisarimon', 'SkullGreymon'], items: ['DEF Attachment II', 'Crush Blade II', 'Wind Guard', 'ATK Augment Chip III'] },
      { name: 'Dark Crevasse (2nd visit)', digimon: ['Crowmon', 'DemiDevimon', 'Myotismon', 'Sangloupmon'], items: ['SPD Augment Chip III', 'Deadly Attachment I', 'X-Heal'] },
      { name: 'Dark Castle (1st visit)', digimon: ['Infermon', 'Kurisarimon', 'SkullGreymon'], items: ['Panic Attack', 'INT Augment Chip III', 'EVA Attachment I'] },
      { name: 'Dark Castle (2nd visit)', digimon: ['Myotismon', 'Piedmon', 'Sangloupmon'], items: ['Gaia Blaster II', 'Soul Attachment II', 'Multi-Recovery DX', 'Medical Spray DX (after time jump)', 'Magic Charge (after time jump)'] },
      { name: 'Dark Garden', digimon: ['Infermon', 'Kurisarimon', 'SkullGreymon'], items: ['SP Augment Chip III', 'Guarder Attachment II', 'Attack Bind'] },
    ],
  },
  {
    id: 'base', name: 'Special Forces Underground Base', when: 'Story',
    subs: [
      { name: 'Research Division', digimon: ['Andromon', 'Datamon', 'Ebemon', 'HiAndromon', 'MetalTyrannomon', 'Vademon'], items: ['SPI Augment Chip III (Room C4)', 'Revival Capsule DX (Room D1)', 'Guard Bind (Room E4)'] },
    ],
  },
  {
    id: 'cosmic', name: 'Cosmic Area (Heat & Chill)', when: 'Endgame',
    note: 'The Heat/Chill seeds from the main story open hidden paths with more chests.',
    subs: [
      { name: 'Heat Cosmic: Redflame', digimon: ['Meramon', 'Meteormon', 'Solarmon'], items: ['Ignition Flare III', 'DEF Augment Chip III', 'Medical Spray (needs Chill Seed)'] },
      { name: 'Heat Cosmic: Yellowflame', digimon: ['Meramon', 'Meteormon', 'RizeGreymon', 'Solarmon', 'Volcanomon'], items: ['HP Augment Chip III', 'Magma Fall III', 'INT Augment Chip III', 'Revival Capsule DX', 'Curse Barrier', 'Sleep Wall I', 'Wolkenapalm III', 'Destruction Attachment II'] },
      { name: 'Heat Cosmic: Whiteflame', digimon: ['Mudfrigimon'], items: ['SP Augment Chip III', 'Feather Attachment II', 'Full Revival Spray'] },
      { name: 'Chill Cosmic: New Moon', digimon: ['Coredramon (Blue)', 'Frigimon', 'Mammothmon', 'Penmon'], items: ['Frozen Bullet III', 'INT Augment Chip III', 'Magic Bind', 'SPI Attachment III'] },
      { name: 'Chill Cosmic: Crescent Moon', digimon: ['BlueMeramon', 'Coredramon (Blue)', 'IceLeomon', 'Vikemon'], items: ['Icicle Edge III', 'Curse Attachment II', 'SPD Augment Chip III', 'Energy Attachment I', 'Medical Spray DX', 'DEF Augment Chip III'] },
      { name: 'Chill Cosmic: Half Moon', digimon: ['Penmon'], items: ['Hydro Water III', 'Sleep Wall I', 'Curse Barrier'] },
    ],
    bosses: [
      { name: 'Dianamon', info: 'Uses Ice and Sleep. Weak to Dark while charging its big attack. Bring Sleep cures.' },
    ],
  },
  {
    id: 'palace', name: 'Palace Otherside', when: 'Mission 40 (The Mad Oracle)',
    subs: [
      { name: 'East Passage', digimon: ['Unimon', 'Wisemon'], items: ['Needle Plant II', 'Full Revival Spray'] },
      { name: 'Palace (middle)', digimon: [], items: ['SPI Augment Chip III'] },
      { name: 'West Passage', digimon: [], items: ['HP Augment Chip III', 'Medical Spray', 'Shadow Fang III'] },
    ],
  },
];
