// Digimon Story: Time Stranger (2025) — guide data written for Digipidea.
// "verified: false" marks details that guides disagree on or that still need checking in-game.

export const tsOverview = {
  title: 'Digimon Story: Time Stranger',
  short: 'Time Stranger',
  year: 2025,
  platforms: 'PS5, Xbox Series X|S, PC, Switch, Switch 2',
  facts: [
    '475 entries in the Field Guide (Digimon list).',
    '451 Digimon cards to collect for the card game.',
    '42 main missions. The story alone takes roughly 40 hours; doing everything can take well over 100.',
    'Beating the game unlocks New Game+ plus the Mega and Mega+ difficulties.',
  ],
  attributeTriangle:
    'Vaccine beats Virus, Virus beats Data, Data beats Vaccine. Free, Variable, Unknown and No Data sit outside the triangle.',
};

export const tsStarters = {
  intro:
    'During the first mission (ADAMAS) you pick one of three partners in the Forgotten Rails. Don\'t stress: all three can be obtained later in the game.',
  options: [
    {
      name: 'Patamon',
      note: 'Data attribute. Weak at first but has some of the best digivolution lines, including healing/support routes with good SPI, plus DNA and Armor options. Most guides call it the safest long-term pick.',
    },
    {
      name: 'Gomamon',
      note: 'Strong early damage and powerful digivolutions that help against tougher early enemies.',
    },
    {
      name: 'DemiDevimon',
      note: 'Good early damage dealer. Some guides rate it the best starter for an aggressive playstyle.',
    },
  ],
};

// Main missions in story order.
export const tsMissions = [
  {
    n: 1,
    name: 'ADAMAS',
    steps: [
      'Follow the markers through Shinjuku: go north to the intersection, west past the café, then through the underpass to the next area.',
      'Talk to one of the protesters to get past the crowd, then head east.',
      'Take the stairs down into the Forgotten Rails.',
      'Choose your starter: Patamon, Gomamon or DemiDevimon.',
      'Keep going through the Forgotten Rails. This is where the game teaches battles and DigiAttack. Grab the loot along the way.',
      'Use DigiAttack to smash the debris blocking the path.',
      'MetalGreymon chases you: keep running away. A mysterious girl saves you in a cutscene and the mission ends.',
    ],
  },
  { n: 2, name: 'Signs of an Anomaly' },
  { n: 3, name: 'The View after the End' },
  { n: 4, name: 'Reunions Bring Trouble' },
  { n: 5, name: 'The Time Stranger' },
  { n: 6, name: 'Resonating Thoughts' },
  { n: 7, name: 'Genius or Crackpot?' },
  {
    n: 8,
    name: 'A Vow Made on a Starry Sky',
    steps: [
      'At your base, talk to Inori and Aegiomon. You\'re sent to Shinjuku Park: Waterfall Plaza.',
      'Talk to the mother, then check the marked spot for traces.',
      'Take the stairs to the Community Forest and DigiAttack the box in the clearing.',
      'Investigate the sparkling spots, then go down into the underground waterway.',
      'Follow the sparkling tracks and touch the glowing red spot to enter the Outer Dungeon.',
      'On the lower floor, rescue the missing children. DigiAttack the obstacle on the teleport point and go down.',
      'Beat Vademon (see Bosses), then return to the Misono home and take the outside stairs to the roof.',
    ],
    bosses: ['Vademon'],
    tips: [
      'Vademon: first weak to Vaccine and Fire (Agumon, Biyomon, Monodramon). After Character Reversal it flips: use Data Digimon with Plant or Ice (Gotsumon, Gaomon, Kamemon).',
      'Aegiomon\'s Attract Echo pulls Vademon\'s attacks onto it. Bring Sprite Recovery items.','Finishing this mission unlocks the card game: step outside your Shinjuku base and a boy gives you the Jogmon Ultimate Card Game Battle Set.'],
  },
  { n: 9, name: 'Shinjuku Rhapsody' },
  { n: 10, name: 'The In-Between' },
  {
    n: 11,
    name: 'Truth Born from an Egg',
    bosses: ['Titamon'],
  },
  { n: 12, name: 'To the Untrodden World' },
  {
    n: 13,
    name: 'Rumble in the Underground',
    bosses: ['Ogremon + Hyogamon + Fugamon'],
    tips: [
      'In the Odd Underground Passage (sewer), break the rubble on the left: that\'s Protect the Giant Digimeat 2.',
      'At the bottom of the Spiral Waterway you fight Ogremon, Hyogamon and Fugamon (Lv 16). Ogremon: Fire/Earth. Hyogamon: Fire/Steel. Fugamon: Water/Ice. Minervamon joins after a few turns.',
      'Beating them unlocks Fight the Ultimate Digimon 1 behind the barrels at the waterway entrance.',
    ],
  },
  {
    n: 14,
    name: 'Gathering Storm Clouds',
    tips: [
      'Return to the tavern and speak to Knightmon.',
      'Afterwards the paths in Downtown that Guardromon blocked are open. One leads up the stairs to Fight the Ultimate Digimon 3.',
    ],
  },
  {
    n: 15,
    name: 'Incoming Conflict',
    bosses: ['UltimateBrachiomon', 'Vulcanusmon'],
    tips: [
      'Unlocks the Factorial Area side zone (Speed is Victory 1 and 2 are around here).',
      'UltimateBrachiomon is weak to Wind: Gazimon\'s Wind Claw works. Vegiemon (Crescent Leaf II, Guard Bind) is also good.',
      'Vulcanusmon\'s mechanical arms have no elemental weaknesses or resistances. Just burst them down.',
    ],
  },
  { n: 16, name: 'Audience with an Oracle' },
  { n: 17, name: 'On the Shores of Another World' },
  { n: 18, name: "The World Tree's Cry" },
  { n: 19, name: 'War!' },
  { n: 20, name: 'The Beginning of the End' },
  { n: 21, name: 'The Defense of Nishi-Shinjuku' },
  { n: 22, name: 'Revelation in the White Light' },
  { n: 23, name: 'Re: The Time Stranger' },
  { n: 24, name: '8 Years' },
  { n: 25, name: 'On My Life' },
  { n: 26, name: 'Metamorphosis' },
  { n: 27, name: 'Red Seas and Regret' },
  { n: 28, name: 'A Promise on a Scarf' },
  { n: 29, name: 'Class-S Anomalies' },
  { n: 30, name: 'Too Late' },
  {
    n: 31,
    name: "The Titans' Grudge",
    bosses: ['Witchmon', 'TyrantKabuterimon'],
    tips: [
      'Includes the World of Dreams door puzzle. Its portals respawn enemies almost instantly, so it\'s a good place to level up.',
      'Mission ends back in Gear Forest Village at the festival with Bacchusmon.',
    ],
  },
  { n: 32, name: 'The Destruction of All Order' },
  {
    n: 33,
    name: 'The Paradise Colosseum',
    tips: ['Speed is Victory 4 (reward: MagnaGarurumon) is part of this mission.'],
  },
  { n: 34, name: 'The Violence of Humans' },
  { n: 35, name: 'Where Did the Ribbon Go?' },
  { n: 36, name: "The God of Speed's Wish" },
  { n: 37, name: 'Throne of the Underworld', bosses: ['ZombiePlutomon'] },
  { n: 38, name: 'No Cure for Stupidity' },
  { n: 39, name: 'Fire and Ice at War' },
  { n: 40, name: 'The Mad Oracle' },
  { n: 41, name: 'The Cycle of Time' },
  {
    n: 42,
    name: 'The Final Battle Over the Natural Order',
    bosses: ['Barbamon', 'Creepymon', 'Lilithmon', 'Leviamon', 'Beelzemon BM', 'Belphemon RM', 'Lucemon SM', 'Chronomon'],
    steps: [
      'Fight through the Seven Great Demon Lords one by one (see the Bosses list for each one\'s weaknesses).',
      'Against Barbamon, ignore the minions: it keeps summoning more. Beat Barbamon itself to end the fight.',
      'At the end of the Akashic Abyss, Neptunemon helps you defeat Leviamon.',
      'When you\'re ready for the final fight, talk to Aegiomon, then defeat Chronomon to finish the game.',
    ],
    tips: [
      'You fight the Seven Great Demon Lords back to back, so stock up on recovery items and status cures first.',
      'Vaccine Digimon with Light skills are your best all-round answer for most of this mission.',
      'After clearing it, talk to Mirei in the In-Between Theatre to unlock The Ultimate Battle.',
    ],
  },
];

// Boss guide. weak/resist written in plain language.
export const tsBosses = [
  {
    name: 'Titamon',
    mission: 'Truth Born from an Egg',
    attribute: 'Virus',
    level: '12+',
    weak: 'Vaccine Digimon · Fire · Light',
    tips: [
      'Move Fire and Light attachment skills from Digimon you aren\'t using (like Goblimon, Huckmon or Guilmon) onto your Vaccine Digimon.',
    ],
  },
  {
    name: 'Greymon (Blue)',
    mission: 'Early story',
    weak: 'Its elemental weaknesses, plus its Head Shell while it charges',
    tips: [
      'Minervamon helps you and does heavy damage to the Head Shell. Destroy it while Greymon is charging.',
      'Don\'t bring Digimon that are weak to Earth.',
    ],
  },
  {
    name: 'Vademon',
    mission: 'Early story',
    weak: 'Changes partway: then weak to Plant and Ice (bring Data Digimon)',
    tips: ['It can turn your Digimon into Sprites, which stops them using skills. Bring Sprite recovery items.'],
  },
  {
    name: 'Kuwagamon',
    mission: 'Early story (Government Building roof)',
    attribute: 'Virus · Champion',
    weak: 'Vaccine Digimon · Fire · Electricity',
    tips: ['Agumon, Tentomon or ToyAgumon deal about triple damage with their Fire/Electric skills.'],
  },
  {
    name: 'Raremon',
    mission: 'Shinjuku Underground Waterway',
    attribute: 'Virus · Champion',
    level: '7',
    weak: 'Vaccine Digimon · Fire',
    tips: ['Acts twice per round, poisons, lowers DEF/SPI and can block items. Bring a Digimon with Mediator.'],
  },
  {
    name: 'Ogremon + Hyogamon + Fugamon',
    mission: 'Rumble in the Underground',
    level: '16',
    weak: 'Ogremon: Fire/Earth · Hyogamon: Fire/Steel · Fugamon: Water/Ice',
    tips: ['Bring Vaccine Digimon with Fire plus Water/Ice skills. Minervamon joins after a few turns.'],
  },
  {
    name: 'Parrotmon',
    mission: 'Central Tower',
    attribute: 'Virus · Ultimate',
    level: '18',
    weak: 'Fire · Water (its head is weak to Water while it hides in its wings). IMMUNE to Electricity',
    tips: ['Acts twice and heals with Thunder Charge. Merukimon joins at 33% HP.'],
  },
  {
    name: 'UltimateBrachiomon',
    mission: 'Incoming Conflict',
    weak: 'Wind',
    tips: ["Gazimon's Wind Claw hits the weakness. Vegiemon's Guard Bind lowers its defense."],
  },
  {
    name: 'Vulcanusmon',
    mission: 'Incoming Conflict',
    weak: 'None on its mechanical arms',
    tips: ['The arms have no weaknesses or resistances, so use your strongest raw damage.'],
  },
  {
    name: 'Okuwamon',
    attribute: 'Virus',
    weak: 'Vaccine Digimon',
    tips: [
      'Starts with two Kuwagamon and later summons more allies.',
      'Raise your team\'s SPI with Mental Charge or Mental Field, or use Cross Art: High Field.',
    ],
  },
  {
    name: 'Witchmon',
    mission: "The Titans' Grudge",
    attribute: 'Data',
    level: '34+',
    weak: 'Plant (body) · Steel (left arm)',
    tips: [
      'It attacks with Water, so Water-resistant Digimon like MetalTyrannomon and Sharkmon are good picks.',
      "Okuwamon's Double Scissor Claw hits the Plant weakness. Sharkmon's All-Out Bombardment breaks the Steel-weak left arm.",
      'Bring healing: its area attacks hit the whole team.',
    ],
  },
  {
    name: 'TyrantKabuterimon',
    weak: 'Insectoid-slayer skills',
    tips: [
      "Jewelbeemon's Spike Buster does extra damage to Insectoids, even though Jewelbeemon is weak to Fire.",
      'Note: Bacchusmon turns into Bacchusmon DM during this fight.',
    ],
  },
  {
    name: 'SkullSeadramon',
    weak: 'Fire · Light',
    tips: [
      'Coredramon (Blue) and Angemon resist its attacks and hit its weaknesses. Blue Flare Breath also lowers its defense.',
      'Its Core is a separate target with its own weaknesses.',
      'A Digimon with the Meditator attachment skill can clear its status effects.',
    ],
  },
  {
    name: 'VenomMyotismon',
    attribute: 'Virus',
    weak: 'Vaccine Digimon',
    tips: [
      'Dark Breath does Null damage and causes Deadly Poison or Crystallization. Crystallization blocks skills, so cure it fast.',
      'Bring Null-resistant Digimon.',
    ],
  },
  {
    name: 'Junomon HM',
    weak: 'Vaccine Digimon + Light (stacked) · Plant',
    tips: ['Jewelbeemon resists its Dark attacks while dealing strong damage.'],
  },
  {
    name: 'Dianamon',
    weak: 'Dark while charging its big attack',
    tips: ['Uses Ice and Sleep. Dragomon and Datamon resist Ice and carry Dark attachment skills. Bring Sleep cures or Meditator.'],
  },
  {
    name: 'Callismon',
    weak: 'Vaccine Digimon · Fire',
    tips: ['MetalGreymon, RizeGreymon and Wingdramon are great here. Bring Dark- and Steel-resistant Digimon.'],
  },
  {
    name: 'ZombiePlutomon',
    mission: 'Throne of the Underworld',
    attribute: 'Virus',
    level: '40+',
    weak: 'Vaccine Digimon',
    tips: [
      'An endurance fight: Cerberusmon and Parrotmon resist its Dark and Electricity attacks. Whamon is also strong here.',
      'Use a multi-target Cross Art like Cross Art: Burst to clear its minions quickly.',
    ],
  },
  {
    name: 'Barbamon',
    mission: 'The Final Battle Over the Natural Order',
    weak: 'Light (Evil trait). After its special skill it becomes weak to Data Digimon and Dark',
    tips: ['Taomon resists its Dark attacks. Keep a backup team of Data/Dark attackers for its second phase.'],
  },
  {
    name: 'Creepymon',
    mission: 'The Final Battle Over the Natural Order',
    weak: 'Vaccine Digimon · Light (most) · Ice',
    tips: ['Bring Fire-resistant Digimon with Light or Ice attacks.'],
  },
  {
    name: 'Lilithmon',
    mission: 'The Final Battle Over the Natural Order',
    attribute: 'Virus',
    weak: 'Vaccine Digimon · Light',
    tips: [
      'Poisons and Injures your whole team. Bring recovery items.',
      'Her Cerberusmon escorts are NOT weak to Light: use Ice and Wind on them first.',
    ],
  },
  {
    name: 'Leviamon',
    mission: 'The Final Battle Over the Natural Order',
    weak: 'Electricity · Light',
    tips: ['Build defenses against its elemental attacks. Neptunemon and Venusmon are reliable here.'],
  },
  {
    name: 'Beelzemon BM',
    mission: 'The Final Battle Over the Natural Order',
    weak: 'Earth · Light',
    tips: ['Bring Fire- and Dark-resistant Digimon.'],
  },
  {
    name: 'Belphemon RM',
    mission: 'The Final Battle Over the Natural Order',
    weak: 'Vaccine Digimon · Light',
    tips: ['Cerberusmon and its WM form are Vaccine and resist Dark: great picks.'],
  },
  {
    name: 'Chronomon',
    mission: 'The Final Battle Over the Natural Order',
    weak: 'Skills that target Large, Evil, Deity and Dragon traits',
    tips: ['MarineAngemon is the ideal healer. If it takes too long to raise one, ExTyrannomon works as an Ultimate-level substitute.'],
  },
  {
    name: 'Parallelmon',
    mission: 'DLC: Alternate Dimension',
    dlc: true,
    attribute: 'Virus',
    level: '70+',
    weak: 'Vaccine Digimon + Light (stacked)',
    tips: [
      'Take out Gaiomon and Kuzuhamon first.',
      "MarineAngemon's Ocean Love heals the team and removes Injury and Disease.",
    ],
  },
  { name: 'Omnimon Zwart Defeat', mission: 'DLC episode', dlc: true },
  { name: 'Omnimon Alter-B', mission: 'DLC episode', dlc: true },
];

export const tsDungeonTypes = [
  { type: 'Survive to the End', how: 'Stay alive against growing waves of enemies until the timer runs out. Bring healers and Digimon with good HP and defense.' },
  { type: 'Speed is Victory', how: 'A race through an obstacle course. Grab the speed boosts and finish in first place.' },
  { type: 'Time Attack Boss Battle', how: 'Rush through the stages and beat the boss at the end before time runs out. Bring your strongest attackers.' },
  { type: 'Protect the Giant Digimeat', how: 'Defeat all 30 enemies before they reach the defense line. Area attacks and fast Digimon help a lot.' },
  { type: 'Fight the Ultimate Digimon', how: 'Arena fights against three increasingly strong enemies.' },
];

// Main source: Game8's outer dungeon table. Where another guide disagrees, it's noted.
export const tsDungeons = [
  { id: 'sur1', name: 'Survive to the End 1', type: 'Survive', where: 'Shinjuku: A Certain Back Alley (northwest)', access: 'Reach it from Shinjuku: East Shopping District.', reward: 'Raremon' },
  { id: 'sur2', name: 'Survive to the End 2', type: 'Survive', where: 'Marunonaka Line: Shinjuku Station (south end)', access: 'Go down to the train platform.', reward: 'Nanimon' },
  { id: 'sur3', name: 'Survive to the End 3', type: 'Survive', where: 'Abyss Sanctuary (bottom right / eastern edge)', access: 'Available after you return to the Present Day.', reward: 'Whamon' },
  { id: 'sur4', name: 'Survive to the End 4', type: 'Survive', where: 'Heat (Flame) Cosmic: Yellowflame Area, left side, behind a treasure chest', access: 'Endgame area.', reward: 'Phoenixmon' },
  { id: 'spd1', name: 'Speed is Victory 1', type: 'Speed', where: 'Factorial Area / Town, near the amusement park (northwest, beside an Ebemon)', access: '', reward: 'Lalamon' },
  { id: 'spd2', name: 'Speed is Victory 2', type: 'Speed', where: 'Factorial Town entrance / train platform, west of Locomon', access: 'Hidden inside a breakable barrel.', reward: 'Witchmon' },
  { id: 'spd3', name: 'Speed is Victory 3', type: 'Speed', where: 'Abyss Beach, hidden area in the first zone', access: 'Present Day only. Climb the ladder on the western path and break the rock.', reward: 'Wingdramon' },
  { id: 'spd4', name: 'Speed is Victory 4', type: 'Speed', where: 'Paradise Colosseum', access: 'Part of the main mission "The Paradise Colosseum".', reward: 'MagnaGarurumon' },
  { id: 'tab1', name: 'Time Attack Boss Battle 1', type: 'Time Attack', where: 'Akihabara: A Certain Back Alley (central alley)', access: '', reward: 'Reppamon' },
  { id: 'tab2', name: 'Time Attack Boss Battle 2', type: 'Time Attack', where: 'Abyss Beach, small cave (bottom left)', access: '', reward: 'Ikkakumon' },
  { id: 'tab3', name: 'Time Attack Boss Battle 3', type: 'Time Attack', where: 'Shinjuku: East Shopping District, next to the Misono home (your base start point)', access: 'Hidden in a breakable garbage pile.', reward: 'MetalTyrannomon' },
  { id: 'tab4', name: 'Time Attack Boss Battle 4', type: 'Time Attack', where: 'Gear Forest: Shade Tree Pier (floating island)', access: 'Leave Gear Forest Village to the east and use the grapple to cross.', reward: 'TyrantKabuterimon' },
  { id: 'pgd1', name: 'Protect the Giant Digimeat 1', type: 'Protect', where: 'Gear Forest Village (west side)', access: '', reward: 'Wizardmon' },
  { id: 'pgd2', name: 'Protect the Giant Digimeat 2', type: 'Protect', where: 'Odd Underground Passage (sewers)', access: "Enter the manhole at Central Town's south exit. You can do it before entering Central Town the first time.", reward: 'Dinohyumon' },
  { id: 'pgd3', name: 'Protect the Giant Digimeat 3', type: 'Protect', where: 'Dark Castle (northeast)', access: 'Talk to the Geckomon and choose the top option.', reward: 'Orochimon' },
  { id: 'pgd4', name: 'Protect the Giant Digimeat 4', type: 'Protect', where: 'Chill Cosmic: Throne Room, behind the throne', access: 'Endgame area.', reward: 'Eaglemon' },
  { id: 'ult1', name: 'Fight the Ultimate Digimon 1', type: 'Fight Ultimate', where: 'Central Town: Spiral Waterway, left side, hidden behind barrels (one guide says the Central Town sewers garbage pile)', access: '', reward: 'Pabumon' },
  { id: 'ult2', name: 'Fight the Ultimate Digimon 2', type: 'Fight Ultimate', where: "Gear Forest: Shaded Woods (south end)", access: 'Reach the top of the map, save Hawkmon and Floramon, then grapple left and head south.', reward: 'Andromon' },
  { id: 'ult3', name: 'Fight the Ultimate Digimon 3', type: 'Fight Ultimate', where: 'Central Town: Downtown back alley, inside a big breakable crate', access: 'A Guardromon may block the way until later in the story.', reward: 'CatchMamemon' },
  { id: 'ult4', name: 'Fight the Ultimate Digimon 4', type: 'Fight Ultimate', where: 'Chill Cosmic: Crescent Moon Area (top right)', access: 'Endgame area: take the elevator down after the second slide.', reward: 'Slayerdramon' },
];

export const tsDungeonOrder = [
  'pgd2', 'ult3', 'ult1', 'spd2', 'tab2', 'ult2', 'pgd1', 'tab4', 'sur1', 'sur2',
  'spd3', 'sur3', 'tab3', 'tab1', 'spd4', 'spd1', 'pgd3', 'sur4', 'ult4', 'pgd4',
];

export const tsSpecialDungeons = [
  {
    name: 'The Ultimate Battle',
    detail:
      'Fight Apocalymon, Agumon (Bond of Bravery), Gabumon (Bond of Friendship) and Imperialdramon DM in the In-Between Theatre. Unlock it by clearing "The Final Battle Over the Natural Order" and talking to Mirei. No reward: it\'s pure bragging rights.',
  },
  {
    name: 'DLC Halls (paid DLC)',
    dlc: true,
    detail:
      'The Hall of EXP, Hall of Gold and Hall of Materials give unlimited EXP, Yen or synthesis materials from respawning enemies. They can\'t be "completed" and guides disagree on whether they count toward 100%.',
  },
];

export const tsCardBattle = {
  unlock:
    'Finish main mission 8, "A Vow Made on a Starry Sky". Step outside your base in Shinjuku and a boy hands you the Jogmon Ultimate Card Game (JUCG) Battle Set.',
  rules: [
    'A match is 5 rounds. Win 3 rounds to win the match.',
    'Each player draws 5 random cards from their collection.',
    'The first player is random. After that, whoever won the last round goes first.',
    'Each turn both players pick one card and the Jogmon fight automatically.',
    'Attribute matters: Vaccine beats Virus, Data beats Vaccine, Virus beats Data.',
    'Level/Rank matters: cards go from 1 to 7 and higher usually wins. Upset: a Rank 1 card can beat a Rank 7.',
    'Even a good matchup isn\'t a guaranteed win. There\'s some luck involved.',
  ],
  combos: [
    'Holding two cards of the same Attribute can summon a bonus card at the end of the round.',
    'Holding two cards of the same Generation (In-Training I through Champion) can do the same.',
    'There are hidden combinations that create rare cards you can\'t get any other way. Experiment!',
  ],
  rewards: [
    { won: '5 rounds', cards: '3 cards' },
    { won: '3–4 rounds', cards: '2 cards' },
    { won: '1–2 rounds', cards: '1 card' },
    { won: '0 rounds', cards: 'None' },
  ],
  rewardNote: 'You choose from the cards your opponent used that you don\'t own yet. Rematch the same opponent to finish their set.',
  getCards: [
    'Win rounds against card players (free, and the best way).',
    'Defeat hostile Digimon in the field.',
    'Card shops: Abyss Beach, Akihabara Station Electric Town South Exit (8 Years Ago), Central Town Downtown, Factorial Town, Gear Forest Village, Guardian Terminal.',
    'Track your progress in Digivice > Agent > Cards.',
  ],
  opponents8YearsAgo: [
    'Abyss Beach', 'Abyss Surface', 'Akihabara: A Certain Back Alley', 'Akihabara Station: Electric Town South Exit',
    'Central Town: Downtown', 'Factorial Town', 'Factorial Town: House', 'Gear Forest Village',
    'Higashi-Shinjuku: Vision Square', 'Shinjuku: A Certain Back Alley', 'Shinjuku: East Shopping District',
    'Shinjuku Park: Waterfall Plaza', 'Shinjuku Underground Town: Subroad', "Warrior's Watering Hole",
  ],
  opponentsPresent: [
    'Abyss Beach', 'Abyss Sanctuary: Throne Room', 'Akihabara Station: Electric Town South Exit', 'Central Tower: Steel Point',
    'Central Town', 'Dark Castle', 'Dark Crevasse', 'Factorial Area', 'Gear Forest: Floating Island Plains',
    'Gear Forest: Shaded Woods', 'Gear Forest Village', 'Higashi-Shinjuku: Vision Square', 'Lagoon House',
    'Paradise Colosseum', 'Rebellion Village', 'Shinjuku: East Shopping District', 'Shinjuku: Kabukicho, Theater Square',
  ],
  cardKing: {
    name: 'The Pinnacle of the Card World (side mission)',
    how: [
      'Unlocks after the side mission "A Facilitator\'s Woes".',
      'Time Jump to Higashi-Shinjuku: Back Alley (Present Day), take a taxi to Akihabara Station: Electric Town South Exit and talk to the Card King.',
      'Beat him in a card battle. You can retry as many times as you need.',
      'Bad hand? Keep pairs of the same Attribute or Generation to fish for a bonus card.',
    ],
    rewards: 'Anomaly Points x90, Blank Card x1, Friendship DX x2',
  },
};

export const tsChecklist = [
  { id: 'story', group: 'Story', text: 'Beat the main story (42 missions)' },
  { id: 'megaplus', group: 'Story', text: 'Beat the main story on Mega+ difficulty (unlocks after your first clear; no escaping and no items in battle). Trophy: "The Pinnacle of Existence"' },
  { id: 'side', group: 'Missions', text: 'Complete ALL side missions. Some are missable, so do them before pushing the story forward' },
  { id: 'colosseum', group: 'Missions', text: 'Beat every opponent in the Paradise Colosseum' },
  { id: 'dungeons', group: 'Dungeons', text: 'Clear all 20 Outer Dungeons (trophy: "Problem Solver")' },
  { id: 'ultimate', group: 'Dungeons', text: 'Optional: beat The Ultimate Battle in the In-Between Theatre' },
  { id: 'field', group: 'Collection', text: 'Register all 475 Digimon in the Field Guide (some need specific stats; others come from Digi-Eggs and Spirits made with Volcanusmon)' },
  { id: 'cards', group: 'Collection', text: 'Collect all 451 Digimon cards' },
  { id: 'cardking', group: 'Collection', text: 'Beat the Card King (The Pinnacle of the Card World)' },
  { id: 'trophies', group: 'Trophies', text: 'Unlock every trophy/achievement' },
];
