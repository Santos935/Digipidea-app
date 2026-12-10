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

export { tsMissions, tsBosses } from './tsStory';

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

export const tsMissableNotes = [
  'Agent Skills can\'t be refunded. Save before spending Anomaly Points so you can reload if you regret it.',
  'Your starter choice isn\'t missable: the other two can be converted later.',
  'Difficulty, name and gender can be changed any time in Options.',
  'After the credits, loading your cleared save puts you right before the final boss, so you can finish side content.',
];

export const tsChecklist = [
  { id: 'story', group: 'Story', text: 'Beat the main story (42 missions)' },
  { id: 'megaplus', group: 'Story', text: 'Beat the main story on Mega+ difficulty (unlocks after your first clear; no escaping and no items in battle). Trophy: "The Pinnacle of Existence"' },
  { id: 'side', group: 'Missions', text: 'Complete ALL side missions. None are lost forever: some just pause during certain story points and come back once you can return to their area' },
  { id: 'olympos', group: 'Post-game', text: 'Load your cleared save (it resumes right before the final boss) and do the Olympos XII side quest in Akihabara: A Certain Alley' },
  { id: 'ngplus', group: 'Post-game', text: 'Optional: start New Game+ (unlocks the Mega and Mega+ difficulties)' },
  { id: 'colosseum', group: 'Missions', text: 'Beat every opponent in the Paradise Colosseum' },
  { id: 'dungeons', group: 'Dungeons', text: 'Clear all 20 Outer Dungeons (trophy: "Problem Solver")' },
  { id: 'ultimate', group: 'Dungeons', text: 'Optional: beat The Ultimate Battle in the In-Between Theatre' },
  { id: 'field', group: 'Collection', text: 'Register all 475 Digimon in the Field Guide (some need specific stats; others come from Digi-Eggs and Spirits made with Volcanusmon)' },
  { id: 'cards', group: 'Collection', text: 'Collect all 451 Digimon cards' },
  { id: 'cardking', group: 'Collection', text: 'Beat the Card King (The Pinnacle of the Card World)' },
  { id: 'trophies', group: 'Trophies', text: 'Unlock every trophy/achievement' },
];
