// Dungeon Center: complete win guides for every Outer Dungeon in Time Stranger.
// Compiled from several community guides (Game8, Wikimon, GameFAQs, PSNProfiles) and rewritten.

export const achievementGuide = {
  title: 'How to get the achievements',
  items: [
    {
      name: 'The In-Between Explorer (Bronze)',
      how: 'Discover all 20 Outer Dungeons. Walk into each red portal at least once. The 3 paid DLC Halls do NOT count.',
    },
    {
      name: 'Problem Solver (Silver)',
      how: 'Clear all 20 Outer Dungeons. Players who earned it report that just beating each dungeon is enough. The bonus "message crystals" are not required, but doing them also gets you Talent Awakening Boosters. If the achievement doesn\'t pop after all 20 clears, go back and do the bonus objectives.',
    },
  ],
  general: [
    'Outer Dungeons start appearing once you reach the Digital World (main mission "The In-Between").',
    'Once you\'ve found a dungeon, you can re-enter it any time from the In-Between Theatre, including after the credits.',
    'Some portals are hidden inside breakable objects (barrels, garbage, crates, rocks). Hit anything suspicious with a DigiAttack.',
    'Failing costs nothing except Speed is Victory\'s entry pass. Retry as much as you like.',
    'Finishing all 4 Time Attack dungeons also unlocks the Mystery Device (Blue) for your Digifarm.',
  ],
};

export const typeGuides = {
  Protect: {
    title: 'Protect the Giant Digimeat',
    rule: 'Defeat all 30 enemies before ANY of them reaches the defense line. If one gets through, you lose instantly.',
    bonus: 'Bonus crystal: clear it using only DigiAttacks (never enter a turn-based battle).',
    howToWin: [
      'Mash DigiAttack on enemies as they come: a strong enough team kills each one in one hit.',
      'Give your battle members a mix of elemental attachment skills. DigiAttack damage goes up when it hits weaknesses.',
      'Kill the small, fast ones first. The big slow ones can wait.',
      'Keep the mini-map open so you see spawns and runners.',
      'Flying enemies are hard to hit until they come down. Use the raised bridge in the middle, and remember they drop lower near the goal.',
      'If your DigiAttacks aren\'t one-shotting, level up and come back. Entering battles still works for a normal clear but loses the bonus.',
    ],
  },
  'Time Attack': {
    title: 'Time Attack Boss Battle',
    rule: 'Reach the end of the dungeon and beat the boss within 180 seconds. The timer PAUSES during battles. Party wipe or time-out = fail.',
    bonus: 'Bonus crystal: defeat at least 10 enemies in one hit with DigiAttacks.',
    howToWin: [
      'Bring Digimon that hit the boss\'s weaknesses (see each dungeon).',
      'Run straight to the boss. Only stop to DigiAttack weak enemies in your way.',
      'Farm the bonus on the way: one-shot the weakest roamers (Rookies and below) with DigiAttacks until you reach 10.',
      'Battles pause the timer, so take your time once a fight starts.',
      'All enemies here have boosted stats, so expect them to hit harder than in the open world.',
      'Chests here can only be looted once.',
    ],
  },
  Survive: {
    title: 'Survive to the End',
    rule: 'Stay alive until the timer ends. Enemies spawn from 8 circles around a square arena and get stronger over time. The last spawn is a big boss: beat it to end early. The timer KEEPS RUNNING during battles.',
    bonus: 'Bonus crystal: never get hit by a preemptive (surprise) attack.',
    howToWin: [
      'Pick one corner and stay there. Only fight what comes to you.',
      'Stay away from the spawn circles near the walls so nothing can surprise-attack you.',
      'Watch your back: enemies that touch you from behind get a preemptive strike and you lose the bonus.',
      'Bring healing items and your strongest team. Battles become unavoidable near the end.',
      'Because time keeps running during fights, long battles work in your favor: you can even win before the boss shows up.',
    ],
  },
  Speed: {
    title: 'Speed is Victory',
    rule: 'Ride a Peckmon and beat the rival Digimon in a race (2–3 laps). You can only steer left and right and can\'t stop. Obstacles slow you down; Digimeat speeds you up.',
    bonus: 'Bonus crystal: finish without touching a single enemy or obstacle.',
    howToWin: [
      'Each attempt needs a Vade-Pass (5,000 yen) from the Vademon at the entrance. Losing doesn\'t use it up.',
      'Move into the widest gap BEFORE you reach each row of obstacles. Late dodges fail.',
      'Chasing enemies can\'t catch you if you pass them with enough space.',
      'Grab Digimeat for speed bursts.',
      'Learn the route: the layout is always the same, so a few practice runs make the flawless bonus run easy.',
      'PC tip (community report): enemy speed is tied to framerate, so capping the game at 30 FPS in your settings or graphics driver makes the faster races (3 and 4) noticeably easier.',
    ],
  },
  'Fight Ultimate': {
    title: 'Fight the Ultimate Digimon',
    rule: 'A gauntlet of 3 battles in a row on branching paths. Each path has different enemies, weakest to strongest. Once you pick a path you can\'t go back.',
    bonus: 'Bonus crystal: collect enough unique Marks of Mastery (medals). You get one for each different Digimon you beat in these dungeons; duplicates don\'t count. Needed: 10 / 20 / 30 / 40 for dungeons 1–4.',
    howToWin: [
      'Bring a team built around one attribute or element, then choose the path whose enemies are weak to it.',
      'Each dungeon has at least one very hard enemy. Avoid that path on your first clear.',
      'For the medal bonus, replay and take DIFFERENT paths each time. Medals from all four dungeons count together, so beating everything in 1–3 usually unlocks 4 instantly.',
      'Heal fully between runs and bring status cures.',
    ],
  },
};

export const dungeonList = [
  // ---------- Protect the Giant Digimeat ----------
  {
    id: 'pgd1', type: 'Protect', name: 'Protect the Giant Digimeat 1',
    where: 'Gear Forest Village, west side.',
    rec: 'Easy. A team in the 20s–30s can one-shot everything.',
    enemies: 'Biyomon, Tsuchidarumon, Gaomon, Dorimon, Aquilamon',
    steps: [
      'Biyomon and Dorimon run straight for the goal: kill them first.',
      'The others chase YOU instead, and they\'re slow. Stand near the goal and let them come to you.',
      'Flying Digimon are easy to miss. Watch the map.',
    ],
    bonusReward: 'Talent Awakening Booster x1',
    reward: 'Wizardmon · 5,000 yen · Medical Spray · Friendship S',
  },
  {
    id: 'pgd2', type: 'Protect', name: 'Protect the Giant Digimeat 2',
    where: 'Odd Underground Passage (the sewer before Central Town). Break the rubble. Later, reach it from Central Town\'s south exit manhole.',
    rec: 'Medium-hard for when you first find it. Easy to come back to later.',
    enemies: 'Ginryumon, Botamon, Falcomon, Kamemon, Birdramon (mostly Vaccine)',
    steps: [
      'Bring Data Digimon: most enemies are Vaccine, so your DigiAttacks hit harder.',
      'Falcomon is very fast: kill it the moment it spawns.',
      'Ginryumon takes several hits. Start on it early.',
      'Most of these enemies ignore you and go straight for the meat, so stay between the spawns and the goal.',
      'If it\'s too hard when you first find it, come back later. It\'s waiting in the In-Between Theatre.',
    ],
    bonusReward: 'Talent Awakening Booster x2',
    reward: 'Dinohyumon · 10,000 yen · Medical Spray DX · Friendship S',
  },
  {
    id: 'pgd3', type: 'Protect', name: 'Protect the Giant Digimeat 3',
    where: 'Dark Castle, northeast. Talk to the Geckomon and pick the top option.',
    rec: 'Team around level 50–60 (Megas).',
    enemies: 'Phantomon, Dobermon, Bakemon, Dracmon, SkullMammothmon',
    steps: [
      'SkullMammothmon is slow but tanky. Start chipping at it early.',
      'Bakemon and Phantomon fly high. Run up the raised bridge in the middle to hit them, or wait for them to drop near the goal.',
      'Clear fast walkers first, then the fliers, then the big one.',
    ],
    bonusReward: 'Talent Awakening Booster x3',
    reward: 'Orochimon · 15,000 yen · Revival Capsule DX · Friendship S',
  },
  {
    id: 'pgd4', type: 'Protect', name: 'Protect the Giant Digimeat 4',
    where: 'Chill Cosmic: Throne Room, behind the throne (endgame). Dianamon must be defeated first.',
    rec: 'Late game: Megas level 70+ recommended.',
    enemies: 'Wingdramon, Yukidarumon, Panjyamon, IceDevimon, Vikemon (Ice-heavy, so Fire skills shine)',
    steps: [
      'Wingdramon and Yukidarumon ignore you and are almost unstoppable once they pass the start line. Focus them the instant they appear.',
      'Wingdramon can\'t be hit until it takes off. Be ready to strike right after.',
      'Flying enemies can suddenly speed up. Hit them while they\'re still low.',
      'Equip Fire attachment skills for big DigiAttack damage.',
    ],
    bonusReward: 'Talent Awakening Booster x5',
    reward: 'Eaglemon · 20,000 yen · Full Revival Spray · Friendship S',
  },

  // ---------- Time Attack Boss Battle ----------
  {
    id: 'tab1', type: 'Time Attack', name: 'Time Attack Boss Battle 1',
    where: 'Akihabara: A Certain Back Alley (8 Years Ago), the clearing in the central alley.',
    rec: 'Three Champions level 20+ that counter the boss.',
    enemies: 'Dodomon, Musyamon, Renamon, Ryudamon, Ginryumon',
    boss: { name: 'Reppamon', notes: 'It can act THREE times per turn (Triple Actions). Guard when it charges and keep HP high.' },
    steps: [
      'Run to the end, one-shotting Dodomon and other weak roamers with DigiAttacks for the bonus.',
      'Against Reppamon, keep everyone healthy: three actions a turn can wipe a weak member.',
      'Use buffs or debuffs early, then focus damage.',
    ],
    bonusReward: 'Talent Awakening Booster x1',
    reward: 'Reppamon · 5,000 yen · Medical Spray · Friendship S',
  },
  {
    id: 'tab2', type: 'Time Attack', name: 'Time Attack Boss Battle 2',
    where: 'Abyss Beach (8 Years Ago), small cave at the bottom left.',
    rec: 'Three or more Ultimates level 25+ with type advantage.',
    enemies: 'Coelamon, Gomamon, Pukamon, Seadramon, Shellmon',
    boss: { name: 'Ikkakumon', attribute: 'Vaccine · Champion', weak: 'Data Digimon · Fire · Electricity', resist: 'Virus · Water · Ice' },
    steps: [
      'Bring Data Digimon with Fire or Electricity skills.',
      'Equip confusion protection: Coelamon\'s Panic Wisp followed by its darts can instantly kill a confused Digimon.',
      'One-shot Gomamon and Pukamon on the way to count toward the 10-kill bonus.',
    ],
    bonusReward: 'Talent Awakening Booster x2',
    reward: 'Ikkakumon · 10,000 yen · Medical Spray DX · Friendship S',
  },
  {
    id: 'tab3', type: 'Time Attack', name: 'Time Attack Boss Battle 3',
    where: 'Shinjuku: East Shopping District, in the breakable garbage next to the Misono home (your base).',
    rec: 'You can find it before the Digital World, but WAIT until your Megas are around level 50–60.',
    enemies: 'Tyrannomon, Agumon, Dracomon, Birdramon (around level 50)',
    boss: { name: 'MetalTyrannomon', attribute: 'Virus · Ultimate', weak: 'Vaccine Digimon · Water · Electricity', resist: 'Data · Steel · Wind' },
    steps: [
      'Bring Vaccine Digimon with Water or Electricity attacks.',
      'Agumon is the easiest one-shot for the 10-kill bonus.',
      'Head straight for the boss. Battles pause the clock.',
    ],
    bonusReward: 'Talent Awakening Booster x3',
    reward: 'MetalTyrannomon · 15,000 yen · Revival Capsule DX · Friendship S',
  },
  {
    id: 'tab4', type: 'Time Attack', name: 'Time Attack Boss Battle 4',
    where: 'Gear Forest: Shade Tree Pier. Leave Gear Forest Village by the east exit, go to the east side, then grapple to the floating island.',
    rec: 'Save it until your team is level 70+. Enemies are around 60–70.',
    enemies: 'Kabuterimon, Okuwamon, AtlurKabuterimon (Red), Kuwagamon',
    boss: { name: 'TyrantKabuterimon', attribute: 'Virus · Mega', weak: 'Vaccine Digimon · Water · Ice', resist: 'Data · Fire · Earth' },
    steps: [
      'Bring Vaccine Digimon with Water or Ice skills. A mix of 3 Vaccine + 3 Data also kills roamers fast.',
      'Kabuterimon and Kuwagamon are the weakest enemies: one-shot them for the bonus.',
      'Don\'t use Fire or Earth on the boss: it resists both.',
    ],
    bonusReward: 'Talent Awakening Booster x5 · finishing all 4 Time Attacks unlocks the Mystery Device (Blue)',
    reward: 'TyrantKabuterimon · 20,000 yen · Full Revival Spray · Friendship S',
  },

  // ---------- Survive to the End ----------
  {
    id: 'sur1', type: 'Survive', name: 'Survive to the End 1',
    where: 'Shinjuku: A Certain Back Alley, northwest dead end (reach it from Shinjuku: East Shopping District).',
    rec: 'Champions in their 20s handle the waves, but the final boss needs Ultimates around level 30–40.',
    enemies: 'Pabumon, Numemon, Geremon, Sukamon (they get stronger as time passes)',
    boss: { name: 'PlatinumSukamon (final spawn)', weak: 'Vaccine Digimon work best' },
    steps: [
      'Hug one corner away from the spawn circles.',
      'Lots of slimy enemies: let them come to you so they can\'t hit you first.',
      'Vaccine Digimon are the best pick for the whole run.',
    ],
    bonusReward: 'Talent Awakening Booster x1',
    reward: 'Raremon · 5,000 yen · Medical Spray · Friendship S',
  },
  {
    id: 'sur2', type: 'Survive', name: 'Survive to the End 2',
    where: 'Marunonaka Line: Shinjuku Station. Go down to the train platform, then the far end.',
    rec: 'Ultimates around level 30–40.',
    enemies: 'Botamon, Greymon, GeoGreymon (Vaccine or no attribute)',
    boss: { name: 'MetalGreymon (final spawn)', weak: 'Data Digimon with Water attacks' },
    steps: [
      'Bring Data Digimon with Water skills: almost every enemy here is Vaccine.',
      'Stay in a corner and only fight what approaches.',
    ],
    bonusReward: 'Talent Awakening Booster x2',
    reward: 'Nanimon · 10,000 yen · Medical Spray DX · Friendship S',
  },
  {
    id: 'sur3', type: 'Survive', name: 'Survive to the End 3',
    where: 'Abyss Sanctuary (Present Day), far east / bottom-right dead end.',
    rec: 'Ultimates level 30–40 are enough.',
    enemies: 'Shellmon, Ganimon, WaruSeadramon, Gekomon',
    boss: { name: 'Sharkmon (final spawn)' },
    steps: [
      'Careful: WaruSeadramon can leave the arena and rush you if you stand still. Keep an eye on it and reposition.',
      'Otherwise use the normal corner strategy.',
    ],
    bonusReward: 'Talent Awakening Booster x3',
    reward: 'Whamon · 15,000 yen · Revival Capsule DX · Friendship S',
  },
  {
    id: 'sur4', type: 'Survive', name: 'Survive to the End 4',
    where: 'Heat Cosmic: Yellowflame Area (endgame), left side. Break the rocks behind the treasure chest.',
    rec: 'Megas level 50–60 with Water or Ice skills.',
    enemies: 'Solarmon, Meramon, Firamon, Flaremon (all Fire)',
    boss: { name: 'Megidramon (final spawn)' },
    steps: [
      'Everything here is Fire: bring Water or Ice attackers and Fire-resistant Digimon.',
      'Flaremon can survive a DigiAttack. Back away instead of rushing it.',
      'The timer keeps running during battles, so you can often win before Megidramon even spawns.',
    ],
    bonusReward: 'Talent Awakening Booster x5',
    reward: 'Phoenixmon · 20,000 yen · Full Revival Spray · Friendship S',
  },

  // ---------- Speed is Victory ----------
  {
    id: 'spd1', type: 'Speed', name: 'Speed is Victory 1',
    where: 'Factorial Area, northwest, next to the Ebemon that sells items.',
    rec: 'No level needed. It\'s a race.',
    enemies: 'Rival: Lalamon (slowest rival). Obstacles: Mamemon that chase you.',
    laps: 2,
    steps: [
      '2 laps. Lalamon is the easiest rival.',
      'Line up in the biggest gaps early and grab Digimeat.',
      'Use this one to practice the controls for the harder races.',
    ],
    bonusReward: 'Talent Awakening Booster x1',
    reward: 'Lalamon · 5,000 yen · Medical Spray · Friendship S',
  },
  {
    id: 'spd2', type: 'Speed', name: 'Speed is Victory 2',
    where: 'Factorial Town, on the train station platform west of Locomon. Hidden inside a breakable barrel.',
    rec: 'No level needed.',
    enemies: 'Rival: Witchmon. Obstacles: Guardromon that chase you.',
    laps: 3,
    steps: [
      '3 laps. Guardromon chase you: pass them early with plenty of space so they can\'t catch up.',
      'Don\'t zig-zag. Commit to one gap per row.',
    ],
    bonusReward: 'Talent Awakening Booster x2',
    reward: 'Witchmon · 10,000 yen · Medical Spray DX · Friendship S',
  },
  {
    id: 'spd3', type: 'Speed', name: 'Speed is Victory 3',
    where: 'Abyss Beach (Present Day only). Climb the ladder on the western path, break the rock and reach the hidden platform.',
    rec: 'No level needed.',
    enemies: 'Rival: Wingdramon (much faster). Obstacles: Junkmon that stand still but slow you a lot.',
    laps: 3,
    steps: [
      '3 laps. Wingdramon is fast, so every hit costs you the race. Treat each run like a bonus attempt.',
      'Junkmon don\'t move: memorize where they sit.',
      'PC: cap to 30 FPS if Wingdramon keeps winning.',
    ],
    bonusReward: 'Talent Awakening Booster x3',
    reward: 'Wingdramon · 15,000 yen · Revival Capsule DX · Friendship S',
  },
  {
    id: 'spd4', type: 'Speed', name: 'Speed is Victory 4',
    where: 'Paradise Colosseum (Present Day). Becomes available during main mission "The Paradise Colosseum".',
    rec: 'No level needed. The hardest race.',
    enemies: 'Rival: MagnaGarurumon (extremely fast). Obstacles: Pukumon that move sideways or bounce, and BigMamemon that chase.',
    laps: 3,
    steps: [
      '3 laps against the fastest rival. You need a near-perfect run.',
      'Pukumon move side to side: wait for them to commit, then pass.',
      'Collect every Digimeat you safely can.',
      'PC: capping to 30 FPS is the most recommended trick for this race.',
    ],
    bonusReward: 'Talent Awakening Booster x5',
    reward: 'MagnaGarurumon · 20,000 yen · Full Revival Spray · Friendship S',
  },

  // ---------- Fight the Ultimate Digimon ----------
  {
    id: 'ult1', type: 'Fight Ultimate', name: 'Fight the Ultimate Digimon 1',
    where: 'Central Town: Spiral Waterway, behind barrels on the left as you enter. Appears after you beat Ogremon, Fugamon and Hyogamon at the bottom of the waterway.',
    rec: 'Champions/Ultimates level 30+.',
    enemies: 'Armadillomon, Falcomon, Tuskmon, Drimogemon, IceDevimon, Revolmon, SlashAngemon, Matadormon, MetalTyrannomon, Mamemon, Pabumon, Nanomon, BigMamemon, Rapidmon',
    steps: [
      'AVOID the SlashAngemon and Pabumon paths on your first clear: they\'re the hardest.',
      'Medal bonus: 10 different Digimon defeated. Replay with different paths.',
    ],
    bonusReward: 'Message crystal at 10 unique medals',
    reward: 'Pabumon (level 50 with 100 Talent)',
  },
  {
    id: 'ult2', type: 'Fight Ultimate', name: 'Fight the Ultimate Digimon 2',
    where: 'Gear Forest: Shaded Woods. Go to the top of the map, save Hawkmon and Floramon, grapple left, then head south.',
    rec: 'Ultimates level 30+.',
    enemies: 'Shakomon, Lalamon, Gatomon, Bakemon, Guardromon (Gold), Raptordramon, Shakkoumon, Piedmon, Dagomon, Andromon, Pandamon, ExTyrannomon, Zudomon, Vademon',
    steps: [
      'Piedmon and Dagomon are the dangerous ones: save those paths for a later run.',
      'Medal bonus: 20 unique. Count your medals from dungeon 1 too.',
    ],
    bonusReward: 'Message crystal at 20 unique medals',
    reward: 'Andromon',
  },
  {
    id: 'ult3', type: 'Fight Ultimate', name: 'Fight the Ultimate Digimon 3',
    where: 'Central Town: Downtown. After leaving the pub, go right and up the staircase a Guardromon used to block, then break the crate.',
    rec: 'Ultimates level 30+ for most paths. Rosemon (level 60) is much harder.',
    enemies: 'Salamon, Chuumon, Tankmon, Ginryumon, Centarumon, Deltamon, CatchMamemon, Mummymon, Wingdramon, Rosemon, Angewomon, Arukenimon, Hisyaryumon, Groundramon',
    steps: [
      'Avoid the Rosemon path on your first clear.',
      'Medal bonus: 30 unique. Do all paths of dungeons 1 and 2 first and this unlocks fast.',
    ],
    bonusReward: 'Message crystal at 30 unique medals',
    reward: 'CatchMamemon',
  },
  {
    id: 'ult4', type: 'Fight Ultimate', name: 'Fight the Ultimate Digimon 4',
    where: 'Chill Cosmic: Crescent Moon Area (endgame), top floor, northeast. Take the northwest elevator up and head east.',
    rec: 'Megas level 60–70+. For Susanoomon and MirageGaogamon BM you want level 80+ and about 5,000 in each stat.',
    enemies: 'RizeGreymon, Dorugreymon, Mistymon, GreatGrizzlymon, Astamon, Taomon, Valkyrimon, MirageGaogamon: Burst Mode, Armageddemon, Slayerdramon, Susanoomon, Beelzemon, MetalSeadramon, BeelStarmon',
    steps: [
      'Only Ultimates and Megas here, including two Mega+ level threats.',
      'Clear an easier path first, then grind before attempting Susanoomon and MirageGaogamon BM.',
      'Medal bonus: 40 unique. If you beat everything in dungeons 1–3, it unlocks right away.',
    ],
    bonusReward: 'Message crystal at 40 unique medals',
    reward: 'Slayerdramon',
  },
];

export const ultimateBattles = {
  intro: 'Optional super-bosses in the In-Between Theatre. Unlock: beat the story ("The Final Battle Over the Natural Order") and talk to Mirei. Each is one huge, status-immune boss. Items and switching are allowed. They give no reward and aren\'t needed for the achievements, but they\'re the true endgame test.',
  bosses: [
    {
      name: 'Apocalymon',
      notes: 'Acts 3 times per turn. Darkness Zone takes 90% of current HP. Panic Wisp confuses.',
      weak: 'Light · Null',
      resist: 'Dark · Steel',
      steps: [
        'Suggested team: Venusmon (healing with LOVE YOU), Alphamon Ouryuken and Merukimon (their Null skills get a bonus against it).',
        'Merukimon\'s Spiritual Enchantment lowers its DEF.',
        'Aegiochusmon: Holy\'s Lightning Shower can lower its Light resistance.',
        'Equip confusion protection (Multi Wall / Panic Wall) and give one Digimon X-Aura as a backup healer.',
        'Max out bonds so your team survives Darkness Zone.',
      ],
    },
    {
      name: 'Agumon (Bond of Bravery)',
      notes: 'Acts twice per turn. Opens with two Critical Charges, then big hits.',
      weak: 'Water · Electricity · ICE (very weak)',
      resist: 'Earth · blocks Fire',
      steps: ['Guard on the turn after its Critical Charges.', 'Lead with your strongest Ice attackers. Never use Fire.'],
    },
    {
      name: 'Gabumon (Bond of Friendship)',
      notes: 'Acts twice per turn. On the hardest difficulty its speed is over 9,999, so it always moves first.',
      weak: 'Plant · Electricity · WIND (very weak)',
      resist: 'Steel · blocks Ice',
      steps: ['Use Wind attackers. Never use Ice.', 'Plan to survive its opening attacks before you hit back.'],
    },
    {
      name: 'Imperialdramon DM',
      notes: 'Acts twice per turn and can\'t be debuffed. Mega Death and Positron Laser hit hard.',
      weak: 'Water · Ice · Electricity · Wind',
      resist: 'Fire · Earth · Steel · Null',
      steps: ['Debuffs are wasted: spend turns on buffs, healing and damage.', 'It has 4 weaknesses, so almost any Water/Ice/Electric/Wind team works.'],
    },
  ],
};
