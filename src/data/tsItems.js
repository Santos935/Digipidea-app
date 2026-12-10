// Time Stranger: Digi-Eggs (Armor) and Spirits (Hybrid). Crafted once, reusable forever.

export const craftingUnlock = [
  'Beat Vulcanusmon in main mission 15 (Incoming Conflict), then go back to his arena (elevator near the Factorial Area entrance). He becomes a crafting shop.',
  'Later in the story, when Vulcanusmon is away, a Guardromon in the Factorial Area does the crafting instead.',
  'Each Digi-Egg and Spirit is crafted ONCE and never used up: one egg works for every eligible Digimon.',
  'Every craft costs 10,000 yen plus the materials below.',
];

export const digiEggs = [
  { name: 'Digi-Egg of Courage', mats: 'Fluid Animation Data x5 · Wolkenapalm I', evo: 'Veemon → Flamedramon', rank: 3 },
  { name: 'Digi-Egg of Friendship', mats: 'Blackish Texture x1 · Nanomachine Break I', evo: 'Veemon → Lighdramon', rank: 3 },
  { name: 'Digi-Egg of Love', mats: 'Spherical Model x5 · Wind Claw I', evo: 'Hawkmon → Halsemon', rank: 3 },
  { name: 'Digi-Egg of Sincerity', mats: 'Tree Model x5 · Iron Slash I', evo: 'Hawkmon → Shurimon', rank: 3 },
  { name: 'Digi-Egg of Knowledge', mats: 'Gravel Dataset x10 · Iron Slash I', evo: 'Armadillomon → Digmon', rank: 3 },
  { name: 'Digi-Egg of Reliability', mats: 'Crystalline Structure Model x10 · Tidal Stream I', evo: 'Armadillomon → Submarimon', rank: 3 },
  { name: 'Digi-Egg of Hope', mats: 'Brown Texture x10 · Holy Light I', evo: 'Patamon → Pegasusmon', rank: 3 },
  { name: 'Digi-Egg of Light', mats: 'Rusty Iron Texture x5 · Comet Hammer I', evo: 'Gatomon → Nefertimon', rank: 3 },
  { name: 'Digi-Egg of Miracles', mats: 'Immortal Egg x1 · Digi-Jewel x3', evo: 'Veemon → Magnamon', rank: 7 },
  { name: 'Digi-Egg of Destiny', mats: 'Immortal Egg x1 · Safety Guard x1', evo: 'Terriermon → Rapidmon (Armor)', rank: 7 },
];

export const spirits = [
  { name: 'Human Spirit of Flame', mats: 'Barbecue Skewer Set x4 · Wolkenapalm I', evo: 'Coronamon → Agunimon', where: 'Skewers: Shinjuku convenience stores' },
  { name: 'Beast Spirit of Flame', mats: 'Digimeat x5 · Ignition Flare I', evo: 'Agunimon → BurningGreymon · Agunimon/BurningGreymon → Aldamon', where: 'Digimeat: Mushroomon\'s shop in Central Town' },
  { name: 'Human Spirit of Light', mats: 'Fruit Tart x3 · Saint Knuckle I', evo: 'Kudamon → Lobomon 🐺', where: 'Tarts: Shinjuku convenience stores · Saint Knuckle I: skill disc shop at Akihabara Electric Town South Exit' },
  { name: 'Beast Spirit of Light', mats: 'DigiApple x5 · Crush Blade I', evo: 'Lobomon → KendoGarurumon · Lobomon/KendoGarurumon → Beowolfmon', where: 'DigiApples: Mushroomon\'s shop in Central Town' },
];

// [name, stage, from[], to[], requirement]
export const armorHybrid = [
  ['Flamedramon', 'Armor', ['Veemon'], [], 'Agent Rank 3 · Digi-Egg of Courage'],
  ['Lighdramon', 'Armor', ['Veemon'], [], 'Agent Rank 3 · Digi-Egg of Friendship'],
  ['Halsemon', 'Armor', ['Hawkmon'], [], 'Agent Rank 3 · Digi-Egg of Love'],
  ['Shurimon', 'Armor', ['Hawkmon'], [], 'Agent Rank 3 · Digi-Egg of Sincerity'],
  ['Digmon', 'Armor', ['Armadillomon'], [], 'Agent Rank 3 · Digi-Egg of Knowledge'],
  ['Submarimon', 'Armor', ['Armadillomon'], [], 'Agent Rank 3 · Digi-Egg of Reliability'],
  ['Pegasusmon', 'Armor', ['Patamon'], [], 'Agent Rank 3 · Digi-Egg of Hope'],
  ['Nefertimon', 'Armor', ['Gatomon'], [], 'Agent Rank 3 · Digi-Egg of Light'],
  ['Magnamon', 'Armor', ['Veemon'], [], 'Agent Rank 7 · Digi-Egg of Miracles'],
  ['Rapidmon (Armor)', 'Armor', ['Terriermon'], [], 'Agent Rank 7 · Digi-Egg of Destiny'],
  ['Agunimon', 'Hybrid', ['Coronamon'], ['BurningGreymon', 'Aldamon'], 'Agent Rank 3 · Human Spirit of Flame'],
  ['BurningGreymon', 'Hybrid', ['Agunimon'], ['Aldamon'], 'Mode change from Agunimon · Beast Spirit of Flame'],
  ['Aldamon', 'Hybrid', ['Agunimon', 'BurningGreymon'], ['EmperorGreymon'], 'Agent Rank 5 · Beast Spirit of Flame'],
  ['EmperorGreymon', 'Hybrid', ['Aldamon'], [], 'Agent Rank 7'],
  ['Lobomon', 'Hybrid', ['Kudamon'], ['KendoGarurumon', 'Beowolfmon'], 'Agent Rank 3 · Human Spirit of Light'],
  ['KendoGarurumon', 'Hybrid', ['Lobomon'], ['Beowolfmon'], 'Mode change from Lobomon · Beast Spirit of Light'],
  ['Beowolfmon', 'Hybrid', ['Lobomon', 'KendoGarurumon'], ['MagnaGarurumon'], 'Agent Rank 5 · Beast Spirit of Light'],
  ['MagnaGarurumon', 'Hybrid', ['Beowolfmon'], ['MagnaGarurumon (Detached)'], 'Agent Rank 7 (also the Speed is Victory 4 reward)'],
  ['MagnaGarurumon (Detached)', 'Hybrid', ['MagnaGarurumon'], [], 'Mode change from MagnaGarurumon'],
  ['Lanamon', 'Hybrid', ['Gizamon'], ['Calmaramon'], 'Agent Rank 3 · Max SP 1,580 · INT 1,130'],
  ['Calmaramon', 'Hybrid', ['Lanamon'], [], 'Mode change from Lanamon'],
];
