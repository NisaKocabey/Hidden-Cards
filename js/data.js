/* Generated from data.json by tools/build-data-js.py - do not edit by hand. Loaded as a script so the site runs from file:// without fetch(). */
window.HC_DATA = {
 "$comment": "Data foundation for The Hidden Cards, a fictional fantasy card game festival (Web Design project, CZU 2026/27). The games and the Prague Congress Centre are real; all people, clubs, sellers, prices and events are invented. Relationships use IDs: zone.venueId -> venues; programme.dayId -> festival.days; programme.zoneId -> zones; programme.gameIds -> games; programme.performerIds -> performers; programme.levelIds -> levels; playGroups.programmeItemId -> programme (qualifier groups only); playGroups/vrSlots/sellers/opponentPosts reference games, levels, days and zones the same way. Times are ISO 8601 in Prague time (CEST, +02:00). clubs.representativePerformerId -> performers (type club-rep); clubs.gameIds -> games. User accounts, family members and bookings are not part of this file: they are created by visitors and stored only in the browser (see project-specification.md, section 4).",
 "festival": {
  "id": "the-hidden-cards-2027",
  "name": "The Hidden Cards",
  "edition": 1,
  "editionLabel": "1st edition",
  "year": 2027,
  "tagline": "Come for the game you know. Stay for the one you've never heard of.",
  "type": "Fantasy card game festival",
  "description": "The Hidden Cards is a three-day festival of fantasy card games, with a focus on lesser-known titles. Visitors can learn a new game with a coach, play in groups at their own level, compete in qualifiers and Sunday finals for prizes, listen to expert players, meet card artists, trade cards at the market and dress up for the cosplay contest. A supervised Kids' VR Room lets parents play too.",
  "startDate": "2027-04-23",
  "endDate": "2027-04-25",
  "timezone": "Europe/Prague",
  "venueId": "prague-congress-centre",
  "days": [
   {
    "id": "day-1",
    "date": "2027-04-23",
    "label": "Friday",
    "opens": "2027-04-23T10:00:00+02:00",
    "closes": "2027-04-23T22:00:00+02:00"
   },
   {
    "id": "day-2",
    "date": "2027-04-24",
    "label": "Saturday",
    "opens": "2027-04-24T10:00:00+02:00",
    "closes": "2027-04-24T22:00:00+02:00"
   },
   {
    "id": "day-3",
    "date": "2027-04-25",
    "label": "Sunday",
    "opens": "2027-04-25T10:00:00+02:00",
    "closes": "2027-04-25T22:00:00+02:00"
   }
  ],
  "ticketTypes": [
   {
    "id": "day",
    "label": "Day Ticket",
    "priceCZK": 390,
    "description": "Entry for one festival day."
   },
   {
    "id": "weekend",
    "label": "Weekend Pass",
    "priceCZK": 890,
    "description": "Entry for all three days."
   },
   {
    "id": "student-weekend",
    "label": "Student Weekend Pass",
    "priceCZK": 690,
    "description": "All three days with a valid student card."
   },
   {
    "id": "family-day",
    "label": "Family Day Ticket",
    "priceCZK": 990,
    "description": "One day for 2 adults and up to 3 children aged 6-14. Includes Kids' VR Room slots."
   },
   {
    "id": "child",
    "label": "Child Ticket (6-14)",
    "priceCZK": 150,
    "description": "One day for a child aged 6-14. Includes Kids' VR Room slots."
   },
   {
    "id": "under-6",
    "label": "Children under 6",
    "priceCZK": 0,
    "description": "Free entry with an adult."
   }
  ],
  "fees": {
   "qualifierCZK": 200,
   "draftNightCZK": 350,
   "finalCZK": 0,
   "casualPlayGroupCZK": 0,
   "cosplayContestCZK": 0
  },
  "competition": {
   "description": "Every game has a qualifier on Friday and on Saturday. Each qualifier has a Medium and a Hard group; the winner of each group goes to the Grand Final of that game on Sunday (4 finalists per game). Easy play groups are casual, with no ranking.",
   "qualifierGroupsPerQualifier": 2,
   "finalistsPerGame": 4,
   "prize": "Champion's goody bag: booster packs of the game, a festival playmat, a festival T-shirt and a 3D-printed figurine made by a Trading Market maker."
  },
  "cosplayContest": {
   "maxContestantsPerDay": 6,
   "registration": "On the website (Take Part > Cosplay contest).",
   "voting": "Audience vote; one winner per day.",
   "prize": "Goody bag: festival merch, booster packs and a 3D-printed figurine."
  },
  "kidsVrRoom": {
   "zoneId": "kids-vr-room",
   "ageMin": 6,
   "ageMax": 14,
   "maxKidsPerSlot": 12,
   "slotMinutes": 60,
   "maxSlotsPerChildPerDay": 3,
   "rules": "Children are supervised by trained staff. A parent or guardian must stay inside the festival venue and collect the child at the end of the slot."
  }
 },
 "venues": [
  {
   "id": "prague-congress-centre",
   "name": "Prague Congress Centre",
   "description": "A large congress building next to Vyšehrad with many halls under one roof. The festival uses six of its spaces, which we call zones.",
   "address": {
    "street": "5. května 1640/65",
    "city": "Praha 4",
    "district": "Nusle",
    "country": "CZ"
   },
   "publicTransport": "Metro line C, station Vyšehrad.",
   "accessibility": "Step-free entrance and lifts to all festival zones."
  }
 ],
 "zones": [
  {
   "id": "main-stage",
   "name": "Main Stage",
   "venueId": "prague-congress-centre",
   "type": "stage",
   "capacity": 800,
   "description": "Expert talks, panels, the festival opening, the quiz night and the Sunday prize ceremony."
  },
  {
   "id": "beginners-room",
   "name": "Beginners' Room",
   "venueId": "prague-congress-centre",
   "type": "room",
   "capacity": 150,
   "description": "Short talks and intro sessions only for beginners: learn a game in 45 minutes."
  },
  {
   "id": "play-hall",
   "name": "Play Hall",
   "venueId": "prague-congress-centre",
   "type": "hall",
   "capacity": 320,
   "tables": 80,
   "description": "80 numbered tables for play groups, qualifiers, Grand Finals and draft nights."
  },
  {
   "id": "cosplay-room",
   "name": "Cosplay Room",
   "venueId": "prague-congress-centre",
   "type": "room",
   "capacity": 120,
   "description": "Photoshoot with a professional photographer and the daily Best Dressed contest."
  },
  {
   "id": "kids-vr-room",
   "name": "Kids' VR Room",
   "venueId": "prague-congress-centre",
   "type": "room",
   "capacity": 12,
   "description": "Supervised VR games for children aged 6-14 in one-hour slots, so parents can play."
  },
  {
   "id": "trading-market",
   "name": "Trading Market",
   "venueId": "prague-congress-centre",
   "type": "market",
   "capacity": 400,
   "kiosks": 16,
   "description": "Kiosks for selling and exchanging cards, accessories, merch and 3D-printed figurines; artist signings and the club fair."
  }
 ],
 "levels": [
  {
   "id": "easy",
   "label": "Easy",
   "description": "No experience needed. You will learn the rules as you play."
  },
  {
   "id": "medium",
   "label": "Medium",
   "description": "You know the rules and have played a few games."
  },
  {
   "id": "hard",
   "label": "Hard",
   "description": "You play regularly and want strong opponents."
  }
 ],
 "games": [
  {
   "id": "mtg",
   "name": "Magic: The Gathering",
   "shortName": "MTG",
   "publisher": "Wizards of the Coast",
   "mode": "duel",
   "playersPerMatch": "2",
   "learningCurve": "hard",
   "avgGameMinutes": 40,
   "artStyle": "classic fantasy",
   "description": "The oldest trading card game. Two planeswalkers cast spells and summon creatures to bring the opponent from 20 life to 0."
  },
  {
   "id": "fab",
   "name": "Flesh and Blood",
   "shortName": "FaB",
   "publisher": "Legend Story Studios",
   "mode": "duel",
   "playersPerMatch": "2",
   "learningCurve": "medium",
   "avgGameMinutes": 45,
   "artStyle": "dark fantasy",
   "description": "A hero-versus-hero card game. Each card can be used to attack, defend or pay for other cards, so every decision matters."
  },
  {
   "id": "sorcery",
   "name": "Sorcery: Contested Realm",
   "shortName": "Sorcery",
   "publisher": "Erik's Curiosa Limited",
   "mode": "duel",
   "playersPerMatch": "2",
   "learningCurve": "medium",
   "avgGameMinutes": 40,
   "artStyle": "hand-painted, old-school fantasy",
   "description": "Two avatars build the realm on a grid as they play. Where you put your sites and minions matters as much as which cards you play."
  },
  {
   "id": "grand-archive",
   "name": "Grand Archive",
   "shortName": "GA",
   "publisher": "Weebs of the Shore",
   "mode": "duel",
   "playersPerMatch": "2",
   "learningCurve": "easy",
   "avgGameMinutes": 35,
   "artStyle": "anime fantasy",
   "description": "Your champion levels up during the game and gets stronger. Friendly for newcomers and quick to learn."
  },
  {
   "id": "lotr-lcg",
   "name": "The Lord of the Rings: The Card Game",
   "shortName": "LOTR LCG",
   "publisher": "Fantasy Flight Games",
   "mode": "co-op",
   "playersPerMatch": "1-4",
   "learningCurve": "medium",
   "avgGameMinutes": 75,
   "artStyle": "classic fantasy",
   "description": "A cooperative card game: players work together against a quest scenario instead of against each other."
  },
  {
   "id": "shadowverse",
   "name": "Shadowverse: Evolve",
   "shortName": "Shadowverse",
   "publisher": "Bushiroad",
   "mode": "duel",
   "playersPerMatch": "2",
   "learningCurve": "easy",
   "avgGameMinutes": 30,
   "artStyle": "anime fantasy",
   "description": "Fast duels with followers that evolve into stronger forms. Popular in Japan and still little known in Europe."
  },
  {
   "id": "ashes",
   "name": "Ashes Reborn",
   "shortName": "Ashes",
   "publisher": "Plaid Hat Games",
   "mode": "duel",
   "playersPerMatch": "2",
   "learningCurve": "medium",
   "avgGameMinutes": 45,
   "artStyle": "painted fantasy",
   "description": "Phoenixborn duel with cards and magic dice. Both players see their whole deck options from the start, so skill beats luck."
  }
 ],
 "programmeTypes": [
  {
   "id": "opening",
   "label": "Opening"
  },
  {
   "id": "talk",
   "label": "Expert talk"
  },
  {
   "id": "panel",
   "label": "Panel discussion"
  },
  {
   "id": "beginner-session",
   "label": "Beginner session"
  },
  {
   "id": "workshop",
   "label": "Workshop"
  },
  {
   "id": "qualifier",
   "label": "Qualifier"
  },
  {
   "id": "final",
   "label": "Grand Final"
  },
  {
   "id": "draft-night",
   "label": "Draft night"
  },
  {
   "id": "cosplay-photoshoot",
   "label": "Cosplay photoshoot"
  },
  {
   "id": "cosplay-contest",
   "label": "Cosplay contest"
  },
  {
   "id": "signing",
   "label": "Artist signing"
  },
  {
   "id": "club-fair",
   "label": "Club fair"
  },
  {
   "id": "show",
   "label": "Evening show"
  },
  {
   "id": "ceremony",
   "label": "Prize ceremony"
  }
 ],
 "performerTypes": [
  {
   "id": "host",
   "label": "Host"
  },
  {
   "id": "expert",
   "label": "Expert player / speaker"
  },
  {
   "id": "coach",
   "label": "Coach"
  },
  {
   "id": "judge",
   "label": "Tournament judge"
  },
  {
   "id": "artist",
   "label": "Card artist"
  },
  {
   "id": "cosplay-judge",
   "label": "Cosplay judge"
  },
  {
   "id": "photographer",
   "label": "Photographer"
  },
  {
   "id": "club-rep",
   "label": "Club representative"
  }
 ],
 "performers": [
  {
   "id": "klara-jezkova",
   "name": "Klára Ježková",
   "type": "host",
   "role": "Festival host",
   "country": "CZ",
   "gameIds": [],
   "bio": "Klára has hosted gaming streams and community events in Prague for eight years. She opens the festival and runs the Saturday quiz night."
  },
  {
   "id": "martin-sedlacek",
   "name": "Martin Sedláček",
   "type": "host",
   "role": "Festival host",
   "country": "CZ",
   "gameIds": [],
   "bio": "Martin is a radio presenter and a long-time card game player. He hosts the cosplay contests and the Sunday prize ceremony."
  },
  {
   "id": "jan-korinek",
   "name": "Jan Kořínek",
   "type": "expert",
   "role": "Competitive MTG player",
   "country": "CZ",
   "gameIds": [
    "mtg"
   ],
   "bio": "Jan has played Magic tournaments for twelve years and now writes a Czech blog about deck building."
  },
  {
   "id": "mira-sato",
   "name": "Mira Sato",
   "type": "expert",
   "role": "Shadowverse champion",
   "country": "JP",
   "gameIds": [
    "shadowverse"
   ],
   "bio": "Mira won several regional Shadowverse: Evolve events in Osaka and helps players in Europe start with the game."
  },
  {
   "id": "lukas-brenner",
   "name": "Lukas Brenner",
   "type": "expert",
   "role": "Flesh and Blood coach",
   "country": "DE",
   "gameIds": [
    "fab"
   ],
   "bio": "Lukas runs a Flesh and Blood training group in Munich and is known for his clear hero guides."
  },
  {
   "id": "elena-varga",
   "name": "Elena Varga",
   "type": "expert",
   "role": "Sorcery content creator",
   "country": "HU",
   "gameIds": [
    "sorcery"
   ],
   "bio": "Elena makes video guides about Sorcery: Contested Realm and studies how players use the board."
  },
  {
   "id": "tomas-hruby",
   "name": "Tomáš Hrubý",
   "type": "expert",
   "role": "Co-op card game expert",
   "country": "CZ",
   "gameIds": [
    "lotr-lcg"
   ],
   "bio": "Tomáš has finished every LOTR card game quest on the hardest setting and loves teaching co-op play."
  },
  {
   "id": "ines-carvalho",
   "name": "Inês Carvalho",
   "type": "expert",
   "role": "Grand Archive tournament player",
   "country": "PT",
   "gameIds": [
    "grand-archive"
   ],
   "bio": "Inês travels to Grand Archive events across Europe and shares her decklists with the community."
  },
  {
   "id": "ondrej-maly",
   "name": "Ondřej Malý",
   "type": "expert",
   "role": "Ashes Reborn veteran",
   "country": "CZ",
   "gameIds": [
    "ashes"
   ],
   "bio": "Ondřej has played Ashes since its first edition and keeps a small Czech Ashes community alive."
  },
  {
   "id": "sophie-laurent",
   "name": "Sophie Laurent",
   "type": "expert",
   "role": "Limited format specialist",
   "country": "FR",
   "gameIds": [
    "mtg"
   ],
   "bio": "Sophie focuses on draft and sealed formats and explains how to pick cards when you open a booster."
  },
  {
   "id": "daniel-okafor",
   "name": "Daniel Okafor",
   "type": "expert",
   "role": "Flesh and Blood analyst",
   "country": "GB",
   "gameIds": [
    "fab"
   ],
   "bio": "Daniel tracks tournament results and explains which heroes are strong and why."
  },
  {
   "id": "katerina-bila",
   "name": "Kateřina Bílá",
   "type": "expert",
   "role": "Sorcery tournament organiser",
   "country": "CZ",
   "gameIds": [
    "sorcery"
   ],
   "bio": "Kateřina organises monthly Sorcery tournaments in Brno and teaches new players."
  },
  {
   "id": "mateusz-nowicki",
   "name": "Mateusz Nowicki",
   "type": "expert",
   "role": "Commander enthusiast",
   "country": "PL",
   "gameIds": [
    "mtg"
   ],
   "bio": "Mateusz plays multiplayer Commander every week and talks about the social side of Magic."
  },
  {
   "id": "hana-kimura",
   "name": "Hana Kimura",
   "type": "expert",
   "role": "Grand Archive strategist",
   "country": "JP",
   "gameIds": [
    "grand-archive"
   ],
   "bio": "Hana writes about champion levelling and how to plan the whole game from the first turn."
  },
  {
   "id": "pavel-simek",
   "name": "Pavel Šimek",
   "type": "expert",
   "role": "Shadowverse community lead",
   "country": "CZ",
   "gameIds": [
    "shadowverse"
   ],
   "bio": "Pavel started the first Czech Shadowverse: Evolve group and runs weekly online games."
  },
  {
   "id": "freya-lindqvist",
   "name": "Freya Lindqvist",
   "type": "expert",
   "role": "Co-op deck builder",
   "country": "SE",
   "gameIds": [
    "lotr-lcg"
   ],
   "bio": "Freya designs two-player decks for the LOTR card game and shares them on her blog."
  },
  {
   "id": "marco-bellini",
   "name": "Marco Bellini",
   "type": "expert",
   "role": "Ashes Reborn strategist",
   "country": "IT",
   "gameIds": [
    "ashes"
   ],
   "bio": "Marco is known for creative dice strategies in Ashes Reborn."
  },
  {
   "id": "veronika-dvorakova",
   "name": "Veronika Dvořáková",
   "type": "expert",
   "role": "Card game streamer",
   "country": "CZ",
   "gameIds": [
    "fab"
   ],
   "bio": "Veronika streams Flesh and Blood games and explains them for viewers who have never played."
  },
  {
   "id": "aleksandar-petrov",
   "name": "Aleksandar Petrov",
   "type": "expert",
   "role": "Game theory enthusiast",
   "country": "BG",
   "gameIds": [
    "mtg"
   ],
   "bio": "Aleksandar studies probability in card games and turns maths into simple tips for players."
  },
  {
   "id": "nina-horvathova",
   "name": "Nina Horváthová",
   "type": "expert",
   "role": "Sorcery player and collector",
   "country": "SK",
   "gameIds": [
    "sorcery"
   ],
   "bio": "Nina collects foil Sorcery cards and plays in Slovak and Czech tournaments."
  },
  {
   "id": "jakub-vlcek",
   "name": "Jakub Vlček",
   "type": "expert",
   "role": "Deck-building teacher",
   "country": "CZ",
   "gameIds": [
    "mtg",
    "fab"
   ],
   "bio": "Jakub teaches deck building to new players and believes every first deck should be simple."
  },
  {
   "id": "lea-novak",
   "name": "Lea Novak",
   "type": "expert",
   "role": "Anime card game player",
   "country": "SI",
   "gameIds": [
    "grand-archive",
    "shadowverse"
   ],
   "bio": "Lea plays both Grand Archive and Shadowverse: Evolve and compares how the two games reward planning."
  },
  {
   "id": "rui-tanaka",
   "name": "Rui Tanaka",
   "type": "expert",
   "role": "Shadowverse coach",
   "country": "JP",
   "gameIds": [
    "shadowverse"
   ],
   "bio": "Rui coaches beginners online and loves fast, aggressive decks."
  },
  {
   "id": "petra-zemanova",
   "name": "Petra Zemanová",
   "type": "expert",
   "role": "Board and card game reviewer",
   "country": "CZ",
   "gameIds": [
    "lotr-lcg"
   ],
   "bio": "Petra reviews co-op games for a Czech gaming magazine."
  },
  {
   "id": "felix-hartmann",
   "name": "Felix Hartmann",
   "type": "expert",
   "role": "Ashes Reborn player",
   "country": "AT",
   "gameIds": [
    "ashes"
   ],
   "bio": "Felix plays Ashes Reborn in Vienna and helps organise Central European meetups."
  },
  {
   "id": "adela-rihova",
   "name": "Adéla Říhová",
   "type": "expert",
   "role": "Community organiser",
   "country": "CZ",
   "gameIds": [
    "mtg",
    "fab",
    "sorcery",
    "grand-archive",
    "lotr-lcg",
    "shadowverse",
    "ashes"
   ],
   "bio": "Adéla helps card game shops in Prague start and grow local player groups."
  },
  {
   "id": "samuel-asante",
   "name": "Samuel Asante",
   "type": "expert",
   "role": "Flesh and Blood tournament player",
   "country": "GB",
   "gameIds": [
    "fab"
   ],
   "bio": "Samuel plays Flesh and Blood at a high level and talks about practising with friends."
  },
  {
   "id": "zuzana-kolarova",
   "name": "Zuzana Kolářová",
   "type": "expert",
   "role": "Collector",
   "country": "CZ",
   "gameIds": [
    "mtg"
   ],
   "bio": "Zuzana has collected Magic cards for twenty years and knows how to protect and value a collection."
  },
  {
   "id": "viktor-lang",
   "name": "Viktor Lang",
   "type": "expert",
   "role": "Sorcery club founder",
   "country": "DE",
   "gameIds": [
    "sorcery"
   ],
   "bio": "Viktor founded a Sorcery club in Dresden that now meets every week."
  },
  {
   "id": "anna-bergova",
   "name": "Anna Bergová",
   "type": "expert",
   "role": "Indie game designer",
   "country": "CZ",
   "gameIds": [
    "grand-archive",
    "ashes"
   ],
   "bio": "Anna designs small card games and explains what makes a card game easy or hard to learn."
  },
  {
   "id": "tereza-markova",
   "name": "Tereza Marková",
   "type": "coach",
   "role": "MTG coach",
   "country": "CZ",
   "gameIds": [
    "mtg"
   ],
   "bio": "Teaches Magic to newcomers at a Prague game shop every Thursday."
  },
  {
   "id": "filip-novotny",
   "name": "Filip Novotný",
   "type": "coach",
   "role": "MTG coach",
   "country": "CZ",
   "gameIds": [
    "mtg"
   ],
   "bio": "Runs Magic beginner nights and builds simple starter decks for new players."
  },
  {
   "id": "david-krejci",
   "name": "David Krejčí",
   "type": "coach",
   "role": "FaB coach",
   "country": "CZ",
   "gameIds": [
    "fab"
   ],
   "bio": "A patient Flesh and Blood coach who explains the pitch system with real examples."
  },
  {
   "id": "simona-urbanova",
   "name": "Simona Urbanová",
   "type": "coach",
   "role": "FaB coach",
   "country": "CZ",
   "gameIds": [
    "fab"
   ],
   "bio": "Teaches Flesh and Blood with ready-made decks so beginners can play in minutes."
  },
  {
   "id": "radek-pokorny",
   "name": "Radek Pokorný",
   "type": "coach",
   "role": "Sorcery coach",
   "country": "CZ",
   "gameIds": [
    "sorcery"
   ],
   "bio": "Teaches Sorcery with a step-by-step first game on a small board."
  },
  {
   "id": "lucie-kralova",
   "name": "Lucie Králová",
   "type": "coach",
   "role": "Sorcery coach",
   "country": "CZ",
   "gameIds": [
    "sorcery"
   ],
   "bio": "Runs Sorcery learn-to-play events in Ostrava."
  },
  {
   "id": "michal-benes",
   "name": "Michal Beneš",
   "type": "coach",
   "role": "GA coach",
   "country": "CZ",
   "gameIds": [
    "grand-archive"
   ],
   "bio": "Has taught Grand Archive to more than 300 new players at shop events."
  },
  {
   "id": "eva-prochazkova",
   "name": "Eva Procházková",
   "type": "coach",
   "role": "LOTR LCG coach",
   "country": "CZ",
   "gameIds": [
    "lotr-lcg"
   ],
   "bio": "Guides new teams through their first co-op quest."
  },
  {
   "id": "karel-dusek",
   "name": "Karel Dušek",
   "type": "coach",
   "role": "Shadowverse coach",
   "country": "CZ",
   "gameIds": [
    "shadowverse"
   ],
   "bio": "Teaches Shadowverse: Evolve with short demo games."
  },
  {
   "id": "barbora-fialova",
   "name": "Barbora Fialová",
   "type": "coach",
   "role": "Ashes coach",
   "country": "CZ",
   "gameIds": [
    "ashes"
   ],
   "bio": "Teaches Ashes Reborn and explains the dice step by step."
  },
  {
   "id": "ondrej-kalina",
   "name": "Ondřej Kalina",
   "type": "judge",
   "role": "Tournament judge",
   "country": "CZ",
   "gameIds": [
    "mtg"
   ],
   "bio": "Head judge for Magic: The Gathering at the festival. Makes sure every match is fair and answers rules questions."
  },
  {
   "id": "marketa-holubova",
   "name": "Markéta Holubová",
   "type": "judge",
   "role": "Tournament judge",
   "country": "CZ",
   "gameIds": [
    "fab"
   ],
   "bio": "Head judge for Flesh and Blood at the festival. Makes sure every match is fair and answers rules questions."
  },
  {
   "id": "roman-vesely",
   "name": "Roman Veselý",
   "type": "judge",
   "role": "Tournament judge",
   "country": "CZ",
   "gameIds": [
    "sorcery"
   ],
   "bio": "Head judge for Sorcery: Contested Realm at the festival. Makes sure every match is fair and answers rules questions."
  },
  {
   "id": "jana-cerna",
   "name": "Jana Černá",
   "type": "judge",
   "role": "Tournament judge",
   "country": "CZ",
   "gameIds": [
    "grand-archive"
   ],
   "bio": "Head judge for Grand Archive at the festival. Makes sure every match is fair and answers rules questions."
  },
  {
   "id": "tomas-polak",
   "name": "Tomáš Polák",
   "type": "judge",
   "role": "Tournament judge",
   "country": "CZ",
   "gameIds": [
    "lotr-lcg"
   ],
   "bio": "Head judge for the LOTR card game scenarios at the festival. Makes sure every match is fair and answers rules questions."
  },
  {
   "id": "kristyna-moravcova",
   "name": "Kristýna Moravcová",
   "type": "judge",
   "role": "Tournament judge",
   "country": "CZ",
   "gameIds": [
    "shadowverse"
   ],
   "bio": "Head judge for Shadowverse: Evolve at the festival. Makes sure every match is fair and answers rules questions."
  },
  {
   "id": "vojtech-stastny",
   "name": "Vojtěch Šťastný",
   "type": "judge",
   "role": "Tournament judge",
   "country": "CZ",
   "gameIds": [
    "ashes"
   ],
   "bio": "Head judge for Ashes Reborn at the festival. Makes sure every match is fair and answers rules questions."
  },
  {
   "id": "ivana-ruzickova",
   "name": "Ivana Růžičková",
   "type": "judge",
   "role": "Tournament judge",
   "country": "CZ",
   "gameIds": [
    "mtg"
   ],
   "bio": "Judge for draft nights and the 'Ask a Judge' session for newcomers. Makes sure every match is fair and answers rules questions."
  },
  {
   "id": "alina-moreau",
   "name": "Alina Moreau",
   "type": "artist",
   "role": "Card artist (fictional)",
   "country": "FR",
   "gameIds": [],
   "bio": "Paints dragons and ruined castles in watercolour and gouache. Signs cards and sells prints in the Trading Market."
  },
  {
   "id": "tomas-zeman",
   "name": "Tomáš Zeman",
   "type": "artist",
   "role": "Card artist (fictional)",
   "country": "CZ",
   "gameIds": [],
   "bio": "Digital illustrator of dark fantasy heroes and monsters. Signs cards and sells prints in the Trading Market."
  },
  {
   "id": "yuki-hara",
   "name": "Yuki Hara",
   "type": "artist",
   "role": "Card artist (fictional)",
   "country": "JP",
   "gameIds": [],
   "bio": "Draws anime-style champions and magical girls for card games. Signs cards and sells prints in the Trading Market."
  },
  {
   "id": "ole-sorensen",
   "name": "Ole Sørensen",
   "type": "artist",
   "role": "Card artist (fictional)",
   "country": "DK",
   "gameIds": [],
   "bio": "Oil painter of landscapes and old-school fantasy creatures. Signs cards and sells prints in the Trading Market."
  },
  {
   "id": "magdalena-wrobel",
   "name": "Magdalena Wróbel",
   "type": "artist",
   "role": "Card artist (fictional)",
   "country": "PL",
   "gameIds": [],
   "bio": "Ink and digital artist who loves detailed armour and weapons. Signs cards and sells prints in the Trading Market."
  },
  {
   "id": "jiri-koubek",
   "name": "Jiří Koubek",
   "type": "artist",
   "role": "Card artist (fictional)",
   "country": "CZ",
   "gameIds": [],
   "bio": "Illustrates forests, spirits and folklore creatures. Signs cards and sells prints in the Trading Market."
  },
  {
   "id": "sara-lindgren",
   "name": "Sara Lindgren",
   "type": "artist",
   "role": "Card artist (fictional)",
   "country": "SE",
   "gameIds": [],
   "bio": "Paints soft, colourful fantasy scenes with a storybook feel. Signs cards and sells prints in the Trading Market."
  },
  {
   "id": "pablo-ruiz",
   "name": "Pablo Ruiz",
   "type": "artist",
   "role": "Card artist (fictional)",
   "country": "ES",
   "gameIds": [],
   "bio": "Digital painter of epic battles and huge monsters. Signs cards and sells prints in the Trading Market."
  },
  {
   "id": "lenka-vankova",
   "name": "Lenka Váňková",
   "type": "cosplay-judge",
   "role": "Cosplay judge",
   "country": "CZ",
   "gameIds": [],
   "bio": "Lenka has built cosplay armour for ten years and judges the costume details."
  },
  {
   "id": "tobias-weber",
   "name": "Tobias Weber",
   "type": "cosplay-judge",
   "role": "Cosplay judge",
   "country": "DE",
   "gameIds": [],
   "bio": "Tobias is a stage performer who judges how contestants present their character."
  },
  {
   "id": "monika-hajkova",
   "name": "Monika Hájková",
   "type": "cosplay-judge",
   "role": "Cosplay judge",
   "country": "CZ",
   "gameIds": [],
   "bio": "Monika sews historical and fantasy costumes and judges the fabric work."
  },
  {
   "id": "petr-blaha",
   "name": "Petr Bláha",
   "type": "photographer",
   "role": "Cosplay photographer",
   "country": "CZ",
   "gameIds": [],
   "bio": "Petr photographs cosplay at conventions and prepares the light in the Cosplay Room."
  },
  {
   "id": "aneta-mrazova",
   "name": "Aneta Mrázová",
   "type": "photographer",
   "role": "Cosplay photographer",
   "country": "CZ",
   "gameIds": [],
   "bio": "Aneta shoots portraits and gives every cosplayer a few edited photos."
  },
  {
   "id": "ondrej-hanus",
   "name": "Ondřej Hanuš",
   "type": "club-rep",
   "role": "Club representative",
   "country": "CZ",
   "gameIds": [
    "mtg",
    "fab"
   ],
   "bio": "Represents the Vršovice Card Club (fictional), which meets twice a week."
  },
  {
   "id": "klara-svobodova",
   "name": "Klára Svobodová",
   "type": "club-rep",
   "role": "Club representative",
   "country": "CZ",
   "gameIds": [
    "sorcery",
    "ashes"
   ],
   "bio": "Represents Hidden Realm Prague (fictional), a club for less common card games."
  },
  {
   "id": "marek-jelinek",
   "name": "Marek Jelínek",
   "type": "club-rep",
   "role": "Club representative",
   "country": "CZ",
   "gameIds": [
    "grand-archive",
    "shadowverse"
   ],
   "bio": "Represents Anime Cards Praha (fictional), a club for anime-style card games."
  },
  {
   "id": "helena-tuma",
   "name": "Helena Tůmová",
   "type": "club-rep",
   "role": "Club representative",
   "country": "CZ",
   "gameIds": [
    "lotr-lcg"
   ],
   "bio": "Represents Fellowship Table (fictional), a co-op card game club."
  }
 ],
 "programme": [
  {
   "id": "prg-001",
   "title": "Festival Opening",
   "type": "opening",
   "dayId": "day-1",
   "zoneId": "main-stage",
   "start": "2027-04-23T10:00:00+02:00",
   "end": "2027-04-23T10:30:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "klara-jezkova",
    "martin-sedlacek"
   ],
   "description": "Klára and Martin welcome everyone, introduce the seven games and the six zones, and explain how qualifiers and Sunday finals work."
  },
  {
   "id": "prg-002",
   "title": "Ten Deck-Building Mistakes I Made So You Don't Have To",
   "type": "talk",
   "dayId": "day-1",
   "zoneId": "main-stage",
   "start": "2027-04-23T11:00:00+02:00",
   "end": "2027-04-23T11:45:00+02:00",
   "levelIds": [
    "medium"
   ],
   "gameIds": [
    "mtg"
   ],
   "performerIds": [
    "jan-korinek"
   ],
   "description": "Jan shows real decks from his first years and explains what he would change today."
  },
  {
   "id": "prg-003",
   "title": "Why Shadowverse Is the Fastest Card Game to Love",
   "type": "talk",
   "dayId": "day-1",
   "zoneId": "main-stage",
   "start": "2027-04-23T12:00:00+02:00",
   "end": "2027-04-23T12:45:00+02:00",
   "levelIds": [
    "easy",
    "medium"
   ],
   "gameIds": [
    "shadowverse"
   ],
   "performerIds": [
    "mira-sato"
   ],
   "description": "Mira explains the evolve mechanic and why games are short and exciting."
  },
  {
   "id": "prg-004",
   "title": "Pitch, Block, Attack: Thinking in Flesh and Blood",
   "type": "talk",
   "dayId": "day-1",
   "zoneId": "main-stage",
   "start": "2027-04-23T13:00:00+02:00",
   "end": "2027-04-23T13:45:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "fab"
   ],
   "performerIds": [
    "lukas-brenner"
   ],
   "description": "Lukas explains how to value every card three ways and plan two turns ahead."
  },
  {
   "id": "prg-005",
   "title": "Reading the Realm: Positioning in Sorcery",
   "type": "talk",
   "dayId": "day-1",
   "zoneId": "main-stage",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T14:45:00+02:00",
   "levelIds": [
    "hard"
   ],
   "gameIds": [
    "sorcery"
   ],
   "performerIds": [
    "elena-varga"
   ],
   "description": "Elena analyses top games and shows how placement on the grid wins matches."
  },
  {
   "id": "prg-006",
   "title": "Beating the Hardest Quests Together",
   "type": "talk",
   "dayId": "day-1",
   "zoneId": "main-stage",
   "start": "2027-04-23T15:00:00+02:00",
   "end": "2027-04-23T15:45:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "lotr-lcg"
   ],
   "performerIds": [
    "tomas-hruby"
   ],
   "description": "Tomáš shares how a team should talk and plan in the LOTR card game."
  },
  {
   "id": "prg-007",
   "title": "From Level 0 to Level 3: Champion Paths in Grand Archive",
   "type": "talk",
   "dayId": "day-1",
   "zoneId": "main-stage",
   "start": "2027-04-23T16:00:00+02:00",
   "end": "2027-04-23T16:45:00+02:00",
   "levelIds": [
    "medium"
   ],
   "gameIds": [
    "grand-archive"
   ],
   "performerIds": [
    "ines-carvalho"
   ],
   "description": "Inês compares champion paths and when to level up."
  },
  {
   "id": "prg-008",
   "title": "Dice Don't Lie: Planning Your Ashes Turn",
   "type": "talk",
   "dayId": "day-1",
   "zoneId": "main-stage",
   "start": "2027-04-23T17:00:00+02:00",
   "end": "2027-04-23T17:45:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "ashes"
   ],
   "performerIds": [
    "ondrej-maly"
   ],
   "description": "Ondřej explains how to plan your dice so you never waste a turn."
  },
  {
   "id": "prg-009",
   "title": "How to Draft Without Panicking",
   "type": "talk",
   "dayId": "day-2",
   "zoneId": "main-stage",
   "start": "2027-04-24T11:00:00+02:00",
   "end": "2027-04-24T11:45:00+02:00",
   "levelIds": [
    "easy",
    "medium"
   ],
   "gameIds": [
    "mtg"
   ],
   "performerIds": [
    "sophie-laurent"
   ],
   "description": "Sophie gives a simple plan for your first booster draft, perfect before the draft nights."
  },
  {
   "id": "prg-010",
   "title": "Which Hero Should I Pick? Data from 500 Matches",
   "type": "talk",
   "dayId": "day-2",
   "zoneId": "main-stage",
   "start": "2027-04-24T12:00:00+02:00",
   "end": "2027-04-24T12:45:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "fab"
   ],
   "performerIds": [
    "daniel-okafor"
   ],
   "description": "Daniel shows which Flesh and Blood heroes win most and which are best for newcomers."
  },
  {
   "id": "prg-011",
   "title": "Sorcery for Magic Players",
   "type": "talk",
   "dayId": "day-2",
   "zoneId": "main-stage",
   "start": "2027-04-24T13:00:00+02:00",
   "end": "2027-04-24T13:45:00+02:00",
   "levelIds": [
    "easy",
    "medium"
   ],
   "gameIds": [
    "sorcery"
   ],
   "performerIds": [
    "katerina-bila"
   ],
   "description": "Kateřina explains what Magic players already know and what is new in Sorcery."
  },
  {
   "id": "prg-012",
   "title": "Playing for Fun: The Social Side of Commander",
   "type": "talk",
   "dayId": "day-2",
   "zoneId": "main-stage",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T14:45:00+02:00",
   "levelIds": [
    "easy",
    "medium"
   ],
   "gameIds": [
    "mtg"
   ],
   "performerIds": [
    "mateusz-nowicki"
   ],
   "description": "Mateusz talks about multiplayer Magic and how to make every game fun for the table."
  },
  {
   "id": "prg-013",
   "title": "Planning the Whole Game from Turn One",
   "type": "talk",
   "dayId": "day-2",
   "zoneId": "main-stage",
   "start": "2027-04-24T15:00:00+02:00",
   "end": "2027-04-24T15:45:00+02:00",
   "levelIds": [
    "hard"
   ],
   "gameIds": [
    "grand-archive"
   ],
   "performerIds": [
    "hana-kimura"
   ],
   "description": "Hana shows how strong Grand Archive players plan their win from the first turn."
  },
  {
   "id": "prg-014",
   "title": "Building a Shadowverse Community from Zero",
   "type": "talk",
   "dayId": "day-2",
   "zoneId": "main-stage",
   "start": "2027-04-24T16:00:00+02:00",
   "end": "2027-04-24T16:45:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "shadowverse"
   ],
   "performerIds": [
    "pavel-simek"
   ],
   "description": "Pavel tells the story of the first Czech Shadowverse group and how anyone can start one."
  },
  {
   "id": "prg-015",
   "title": "Two Players, One Quest: Building Co-op Decks",
   "type": "talk",
   "dayId": "day-2",
   "zoneId": "main-stage",
   "start": "2027-04-24T17:00:00+02:00",
   "end": "2027-04-24T17:45:00+02:00",
   "levelIds": [
    "medium"
   ],
   "gameIds": [
    "lotr-lcg"
   ],
   "performerIds": [
    "freya-lindqvist"
   ],
   "description": "Freya shows how two decks can support each other in the LOTR card game."
  },
  {
   "id": "prg-016",
   "title": "Creative Dice Strategies in Ashes Reborn",
   "type": "talk",
   "dayId": "day-3",
   "zoneId": "main-stage",
   "start": "2027-04-25T11:00:00+02:00",
   "end": "2027-04-25T11:45:00+02:00",
   "levelIds": [
    "hard"
   ],
   "gameIds": [
    "ashes"
   ],
   "performerIds": [
    "marco-bellini"
   ],
   "description": "Marco shows unusual dice combos that surprise opponents."
  },
  {
   "id": "prg-017",
   "title": "How to Watch a Card Game Final",
   "type": "talk",
   "dayId": "day-3",
   "zoneId": "main-stage",
   "start": "2027-04-25T12:00:00+02:00",
   "end": "2027-04-25T12:45:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "fab"
   ],
   "performerIds": [
    "veronika-dvorakova"
   ],
   "description": "Veronika explains what to watch for during the Grand Finals, even if you don't play."
  },
  {
   "id": "prg-018",
   "title": "Probability for Card Players (No Maths Degree Needed)",
   "type": "talk",
   "dayId": "day-3",
   "zoneId": "main-stage",
   "start": "2027-04-25T13:00:00+02:00",
   "end": "2027-04-25T13:45:00+02:00",
   "levelIds": [
    "medium"
   ],
   "gameIds": [
    "mtg"
   ],
   "performerIds": [
    "aleksandar-petrov"
   ],
   "description": "Aleksandar turns card-drawing odds into simple rules you can use at the table."
  },
  {
   "id": "prg-019",
   "title": "Collecting Sorcery: Foils, Art and Value",
   "type": "talk",
   "dayId": "day-3",
   "zoneId": "main-stage",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T14:45:00+02:00",
   "levelIds": [
    "easy",
    "medium"
   ],
   "gameIds": [
    "sorcery"
   ],
   "performerIds": [
    "nina-horvathova"
   ],
   "description": "Nina explains what makes a card valuable and how to start a collection."
  },
  {
   "id": "prg-020",
   "title": "Your First Deck: Keep It Simple",
   "type": "talk",
   "dayId": "day-3",
   "zoneId": "main-stage",
   "start": "2027-04-25T15:00:00+02:00",
   "end": "2027-04-25T15:45:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "mtg",
    "fab"
   ],
   "performerIds": [
    "jakub-vlcek"
   ],
   "description": "Jakub shows why simple decks teach you more than strong decks."
  },
  {
   "id": "prg-021",
   "title": "Grand Archive vs Shadowverse: Two Anime Games Compared",
   "type": "talk",
   "dayId": "day-3",
   "zoneId": "main-stage",
   "start": "2027-04-25T16:00:00+02:00",
   "end": "2027-04-25T16:45:00+02:00",
   "levelIds": [
    "easy",
    "medium"
   ],
   "gameIds": [
    "grand-archive",
    "shadowverse"
   ],
   "performerIds": [
    "lea-novak"
   ],
   "description": "Lea compares the two games so you can choose the one that suits you."
  },
  {
   "id": "prg-022",
   "title": "Panel: Choosing Your Next Game",
   "type": "panel",
   "dayId": "day-1",
   "zoneId": "main-stage",
   "start": "2027-04-23T18:00:00+02:00",
   "end": "2027-04-23T19:00:00+02:00",
   "levelIds": [
    "easy",
    "medium"
   ],
   "gameIds": [
    "shadowverse",
    "lotr-lcg",
    "ashes",
    "grand-archive"
   ],
   "performerIds": [
    "rui-tanaka",
    "petra-zemanova",
    "felix-hartmann",
    "anna-bergova"
   ],
   "description": "Four players and a game designer discuss how to find a card game that fits your time, budget and style."
  },
  {
   "id": "prg-023",
   "title": "Live Drawing Battle",
   "type": "show",
   "dayId": "day-1",
   "zoneId": "main-stage",
   "start": "2027-04-23T20:00:00+02:00",
   "end": "2027-04-23T21:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "alina-moreau",
    "ole-sorensen"
   ],
   "description": "Two card artists paint the same fantasy creature live in one hour. The audience picks the winner."
  },
  {
   "id": "prg-024",
   "title": "Panel: From Kitchen Table to Local Scene",
   "type": "panel",
   "dayId": "day-2",
   "zoneId": "main-stage",
   "start": "2027-04-24T18:00:00+02:00",
   "end": "2027-04-24T19:00:00+02:00",
   "levelIds": [
    "easy",
    "medium"
   ],
   "gameIds": [
    "mtg",
    "fab",
    "sorcery"
   ],
   "performerIds": [
    "adela-rihova",
    "samuel-asante",
    "zuzana-kolarova",
    "viktor-lang"
   ],
   "description": "How to find players, start a club and keep a local card game scene alive."
  },
  {
   "id": "prg-025",
   "title": "The Hidden Cards Quiz Night",
   "type": "show",
   "dayId": "day-2",
   "zoneId": "main-stage",
   "start": "2027-04-24T20:00:00+02:00",
   "end": "2027-04-24T21:30:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "klara-jezkova"
   ],
   "description": "A team quiz about card games, fantasy art and card game history. Teams of up to 4, prizes for the top three."
  },
  {
   "id": "prg-026",
   "title": "Grand Finals Prize Ceremony",
   "type": "ceremony",
   "dayId": "day-3",
   "zoneId": "main-stage",
   "start": "2027-04-25T18:00:00+02:00",
   "end": "2027-04-25T19:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [
    "mtg",
    "fab",
    "sorcery",
    "grand-archive",
    "lotr-lcg",
    "shadowverse",
    "ashes"
   ],
   "performerIds": [
    "klara-jezkova",
    "martin-sedlacek"
   ],
   "description": "The champions of all seven Grand Finals receive their goody bags. Closing words and a look ahead to 2028."
  },
  {
   "id": "prg-027",
   "title": "Learn Sorcery: Contested Realm in 45 Minutes",
   "type": "beginner-session",
   "dayId": "day-1",
   "zoneId": "beginners-room",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T11:15:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "sorcery"
   ],
   "performerIds": [
    "radek-pokorny"
   ],
   "description": "A short introduction to Sorcery: Contested Realm: the goal of the game, a sample turn and where to play next. Free starter decks to try."
  },
  {
   "id": "prg-028",
   "title": "Learn Grand Archive in 45 Minutes",
   "type": "beginner-session",
   "dayId": "day-1",
   "zoneId": "beginners-room",
   "start": "2027-04-23T11:30:00+02:00",
   "end": "2027-04-23T12:15:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "grand-archive"
   ],
   "performerIds": [
    "michal-benes"
   ],
   "description": "A short introduction to Grand Archive: the goal of the game, a sample turn and where to play next. Free starter decks to try."
  },
  {
   "id": "prg-029",
   "title": "Learn Flesh and Blood in 45 Minutes",
   "type": "beginner-session",
   "dayId": "day-1",
   "zoneId": "beginners-room",
   "start": "2027-04-23T12:30:00+02:00",
   "end": "2027-04-23T13:15:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "fab"
   ],
   "performerIds": [
    "david-krejci"
   ],
   "description": "A short introduction to Flesh and Blood: the goal of the game, a sample turn and where to play next. Free starter decks to try."
  },
  {
   "id": "prg-030",
   "title": "Learn Ashes Reborn in 45 Minutes",
   "type": "beginner-session",
   "dayId": "day-1",
   "zoneId": "beginners-room",
   "start": "2027-04-23T13:15:00+02:00",
   "end": "2027-04-23T14:00:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "ashes"
   ],
   "performerIds": [
    "barbora-fialova"
   ],
   "description": "A short introduction to Ashes Reborn: the goal of the game, a sample turn and where to play next. Free starter decks to try."
  },
  {
   "id": "prg-031",
   "title": "Learn Grand Archive in 45 Minutes",
   "type": "beginner-session",
   "dayId": "day-2",
   "zoneId": "beginners-room",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T11:15:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "grand-archive"
   ],
   "performerIds": [
    "michal-benes"
   ],
   "description": "A short introduction to Grand Archive: the goal of the game, a sample turn and where to play next. Free starter decks to try."
  },
  {
   "id": "prg-032",
   "title": "Learn Magic: The Gathering in 45 Minutes",
   "type": "beginner-session",
   "dayId": "day-2",
   "zoneId": "beginners-room",
   "start": "2027-04-24T11:30:00+02:00",
   "end": "2027-04-24T12:15:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "mtg"
   ],
   "performerIds": [
    "tereza-markova"
   ],
   "description": "A short introduction to Magic: The Gathering: the goal of the game, a sample turn and where to play next. Free starter decks to try."
  },
  {
   "id": "prg-033",
   "title": "Learn The Lord of the Rings: The Card Game in 45 Minutes",
   "type": "beginner-session",
   "dayId": "day-2",
   "zoneId": "beginners-room",
   "start": "2027-04-24T12:30:00+02:00",
   "end": "2027-04-24T13:15:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "lotr-lcg"
   ],
   "performerIds": [
    "eva-prochazkova"
   ],
   "description": "A short introduction to The Lord of the Rings: The Card Game: the goal of the game, a sample turn and where to play next. Free starter decks to try."
  },
  {
   "id": "prg-034",
   "title": "Learn Shadowverse: Evolve in 45 Minutes",
   "type": "beginner-session",
   "dayId": "day-2",
   "zoneId": "beginners-room",
   "start": "2027-04-24T13:15:00+02:00",
   "end": "2027-04-24T14:00:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "shadowverse"
   ],
   "performerIds": [
    "karel-dusek"
   ],
   "description": "A short introduction to Shadowverse: Evolve: the goal of the game, a sample turn and where to play next. Free starter decks to try."
  },
  {
   "id": "prg-035",
   "title": "Learn Magic: The Gathering in 45 Minutes",
   "type": "beginner-session",
   "dayId": "day-3",
   "zoneId": "beginners-room",
   "start": "2027-04-25T10:30:00+02:00",
   "end": "2027-04-25T11:15:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "mtg"
   ],
   "performerIds": [
    "filip-novotny"
   ],
   "description": "A short introduction to Magic: The Gathering: the goal of the game, a sample turn and where to play next. Free starter decks to try."
  },
  {
   "id": "prg-036",
   "title": "Learn Sorcery: Contested Realm in 45 Minutes",
   "type": "beginner-session",
   "dayId": "day-3",
   "zoneId": "beginners-room",
   "start": "2027-04-25T11:30:00+02:00",
   "end": "2027-04-25T12:15:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "sorcery"
   ],
   "performerIds": [
    "lucie-kralova"
   ],
   "description": "A short introduction to Sorcery: Contested Realm: the goal of the game, a sample turn and where to play next. Free starter decks to try."
  },
  {
   "id": "prg-037",
   "title": "Workshop: Build Your First Deck",
   "type": "workshop",
   "dayId": "day-2",
   "zoneId": "beginners-room",
   "start": "2027-04-24T15:00:00+02:00",
   "end": "2027-04-24T16:00:00+02:00",
   "levelIds": [
    "easy"
   ],
   "gameIds": [
    "mtg",
    "fab"
   ],
   "performerIds": [
    "jakub-vlcek"
   ],
   "description": "Bring no cards, take a deck home. Jakub guides you step by step through building a simple first deck.",
   "capacity": 40
  },
  {
   "id": "prg-038",
   "title": "Ask a Judge: Tournament Rules for Newcomers",
   "type": "beginner-session",
   "dayId": "day-3",
   "zoneId": "beginners-room",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T14:45:00+02:00",
   "levelIds": [
    "easy",
    "medium"
   ],
   "gameIds": [],
   "performerIds": [
    "ivana-ruzickova"
   ],
   "description": "What happens at a tournament, how to call a judge and the most common rules questions."
  },
  {
   "id": "prg-039",
   "title": "Magic: The Gathering Friday Qualifier",
   "type": "qualifier",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T13:30:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "mtg"
   ],
   "performerIds": [
    "ondrej-kalina"
   ],
   "description": "Qualifier with a Medium group and a Hard group (8 players each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 16,
   "tables": [
    1,
    8
   ],
   "feeCZK": 200,
   "capacityUnit": "players"
  },
  {
   "id": "prg-040",
   "title": "Flesh and Blood Friday Qualifier",
   "type": "qualifier",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T17:00:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "fab"
   ],
   "performerIds": [
    "marketa-holubova"
   ],
   "description": "Qualifier with a Medium group and a Hard group (8 players each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 16,
   "tables": [
    1,
    8
   ],
   "feeCZK": 200,
   "capacityUnit": "players"
  },
  {
   "id": "prg-041",
   "title": "Sorcery: Contested Realm Friday Qualifier",
   "type": "qualifier",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T13:30:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "sorcery"
   ],
   "performerIds": [
    "roman-vesely"
   ],
   "description": "Qualifier with a Medium group and a Hard group (8 players each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 16,
   "tables": [
    9,
    16
   ],
   "feeCZK": 200,
   "capacityUnit": "players"
  },
  {
   "id": "prg-042",
   "title": "Grand Archive Friday Qualifier",
   "type": "qualifier",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T13:30:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "grand-archive"
   ],
   "performerIds": [
    "jana-cerna"
   ],
   "description": "Qualifier with a Medium group and a Hard group (8 players each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 16,
   "tables": [
    17,
    24
   ],
   "feeCZK": 200,
   "capacityUnit": "players"
  },
  {
   "id": "prg-043",
   "title": "The Lord of the Rings: The Card Game Friday Qualifier",
   "type": "qualifier",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T13:30:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "lotr-lcg"
   ],
   "performerIds": [
    "tomas-polak"
   ],
   "description": "Qualifier with a Medium group and a Hard group (3 teams of up to 4 each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 6,
   "tables": [
    25,
    30
   ],
   "feeCZK": 200,
   "capacityUnit": "teams"
  },
  {
   "id": "prg-044",
   "title": "Shadowverse: Evolve Friday Qualifier",
   "type": "qualifier",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T17:00:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "shadowverse"
   ],
   "performerIds": [
    "kristyna-moravcova"
   ],
   "description": "Qualifier with a Medium group and a Hard group (8 players each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 16,
   "tables": [
    9,
    16
   ],
   "feeCZK": 200,
   "capacityUnit": "players"
  },
  {
   "id": "prg-045",
   "title": "Ashes Reborn Friday Qualifier",
   "type": "qualifier",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T17:00:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "ashes"
   ],
   "performerIds": [
    "vojtech-stastny"
   ],
   "description": "Qualifier with a Medium group and a Hard group (8 players each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 16,
   "tables": [
    17,
    24
   ],
   "feeCZK": 200,
   "capacityUnit": "players"
  },
  {
   "id": "prg-046",
   "title": "Magic: The Gathering Saturday Qualifier",
   "type": "qualifier",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T13:30:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "mtg"
   ],
   "performerIds": [
    "ondrej-kalina"
   ],
   "description": "Qualifier with a Medium group and a Hard group (8 players each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 16,
   "tables": [
    1,
    8
   ],
   "feeCZK": 200,
   "capacityUnit": "players"
  },
  {
   "id": "prg-047",
   "title": "Flesh and Blood Saturday Qualifier",
   "type": "qualifier",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T17:00:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "fab"
   ],
   "performerIds": [
    "marketa-holubova"
   ],
   "description": "Qualifier with a Medium group and a Hard group (8 players each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 16,
   "tables": [
    1,
    8
   ],
   "feeCZK": 200,
   "capacityUnit": "players"
  },
  {
   "id": "prg-048",
   "title": "Sorcery: Contested Realm Saturday Qualifier",
   "type": "qualifier",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T13:30:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "sorcery"
   ],
   "performerIds": [
    "roman-vesely"
   ],
   "description": "Qualifier with a Medium group and a Hard group (8 players each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 16,
   "tables": [
    9,
    16
   ],
   "feeCZK": 200,
   "capacityUnit": "players"
  },
  {
   "id": "prg-049",
   "title": "Grand Archive Saturday Qualifier",
   "type": "qualifier",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T13:30:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "grand-archive"
   ],
   "performerIds": [
    "jana-cerna"
   ],
   "description": "Qualifier with a Medium group and a Hard group (8 players each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 16,
   "tables": [
    17,
    24
   ],
   "feeCZK": 200,
   "capacityUnit": "players"
  },
  {
   "id": "prg-050",
   "title": "The Lord of the Rings: The Card Game Saturday Qualifier",
   "type": "qualifier",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T13:30:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "lotr-lcg"
   ],
   "performerIds": [
    "tomas-polak"
   ],
   "description": "Qualifier with a Medium group and a Hard group (3 teams of up to 4 each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 6,
   "tables": [
    25,
    30
   ],
   "feeCZK": 200,
   "capacityUnit": "teams"
  },
  {
   "id": "prg-051",
   "title": "Shadowverse: Evolve Saturday Qualifier",
   "type": "qualifier",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T17:00:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "shadowverse"
   ],
   "performerIds": [
    "kristyna-moravcova"
   ],
   "description": "Qualifier with a Medium group and a Hard group (8 players each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 16,
   "tables": [
    9,
    16
   ],
   "feeCZK": 200,
   "capacityUnit": "players"
  },
  {
   "id": "prg-052",
   "title": "Ashes Reborn Saturday Qualifier",
   "type": "qualifier",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T17:00:00+02:00",
   "levelIds": [
    "medium",
    "hard"
   ],
   "gameIds": [
    "ashes"
   ],
   "performerIds": [
    "vojtech-stastny"
   ],
   "description": "Qualifier with a Medium group and a Hard group (8 players each). The winner of each group goes to Sunday's Grand Final.",
   "capacity": 16,
   "tables": [
    17,
    24
   ],
   "feeCZK": 200,
   "capacityUnit": "players"
  },
  {
   "id": "prg-053",
   "title": "Magic: The Gathering Grand Final",
   "type": "final",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T10:30:00+02:00",
   "end": "2027-04-25T13:30:00+02:00",
   "levelIds": [
    "hard"
   ],
   "gameIds": [
    "mtg"
   ],
   "performerIds": [
    "ondrej-kalina"
   ],
   "description": "The four winners of the Friday and Saturday qualifier groups play for the Magic: The Gathering championship and the champion's goody bag. Spectators welcome.",
   "capacity": 4,
   "tables": [
    1,
    2
   ],
   "feeCZK": 0,
   "capacityUnit": "players",
   "qualifiedFrom": [
    "grp-mtg-day-1-medium",
    "grp-mtg-day-1-hard",
    "grp-mtg-day-2-medium",
    "grp-mtg-day-2-hard"
   ],
   "prize": "Champion's goody bag: booster packs of the game, a festival playmat, a festival T-shirt and a 3D-printed figurine made by a Trading Market maker."
  },
  {
   "id": "prg-054",
   "title": "Flesh and Blood Grand Final",
   "type": "final",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T17:00:00+02:00",
   "levelIds": [
    "hard"
   ],
   "gameIds": [
    "fab"
   ],
   "performerIds": [
    "marketa-holubova"
   ],
   "description": "The four winners of the Friday and Saturday qualifier groups play for the Flesh and Blood championship and the champion's goody bag. Spectators welcome.",
   "capacity": 4,
   "tables": [
    1,
    2
   ],
   "feeCZK": 0,
   "capacityUnit": "players",
   "qualifiedFrom": [
    "grp-fab-day-1-medium",
    "grp-fab-day-1-hard",
    "grp-fab-day-2-medium",
    "grp-fab-day-2-hard"
   ],
   "prize": "Champion's goody bag: booster packs of the game, a festival playmat, a festival T-shirt and a 3D-printed figurine made by a Trading Market maker."
  },
  {
   "id": "prg-055",
   "title": "Sorcery: Contested Realm Grand Final",
   "type": "final",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T10:30:00+02:00",
   "end": "2027-04-25T13:30:00+02:00",
   "levelIds": [
    "hard"
   ],
   "gameIds": [
    "sorcery"
   ],
   "performerIds": [
    "roman-vesely"
   ],
   "description": "The four winners of the Friday and Saturday qualifier groups play for the Sorcery: Contested Realm championship and the champion's goody bag. Spectators welcome.",
   "capacity": 4,
   "tables": [
    3,
    4
   ],
   "feeCZK": 0,
   "capacityUnit": "players",
   "qualifiedFrom": [
    "grp-sorcery-day-1-medium",
    "grp-sorcery-day-1-hard",
    "grp-sorcery-day-2-medium",
    "grp-sorcery-day-2-hard"
   ],
   "prize": "Champion's goody bag: booster packs of the game, a festival playmat, a festival T-shirt and a 3D-printed figurine made by a Trading Market maker."
  },
  {
   "id": "prg-056",
   "title": "Grand Archive Grand Final",
   "type": "final",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T10:30:00+02:00",
   "end": "2027-04-25T13:30:00+02:00",
   "levelIds": [
    "hard"
   ],
   "gameIds": [
    "grand-archive"
   ],
   "performerIds": [
    "jana-cerna"
   ],
   "description": "The four winners of the Friday and Saturday qualifier groups play for the Grand Archive championship and the champion's goody bag. Spectators welcome.",
   "capacity": 4,
   "tables": [
    5,
    6
   ],
   "feeCZK": 0,
   "capacityUnit": "players",
   "qualifiedFrom": [
    "grp-grand-archive-day-1-medium",
    "grp-grand-archive-day-1-hard",
    "grp-grand-archive-day-2-medium",
    "grp-grand-archive-day-2-hard"
   ],
   "prize": "Champion's goody bag: booster packs of the game, a festival playmat, a festival T-shirt and a 3D-printed figurine made by a Trading Market maker."
  },
  {
   "id": "prg-057",
   "title": "The Lord of the Rings: The Card Game Grand Final",
   "type": "final",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T10:30:00+02:00",
   "end": "2027-04-25T13:30:00+02:00",
   "levelIds": [
    "hard"
   ],
   "gameIds": [
    "lotr-lcg"
   ],
   "performerIds": [
    "tomas-polak"
   ],
   "description": "The four winners of the Friday and Saturday qualifier groups play for the The Lord of the Rings: The Card Game championship and the champion's goody bag. Spectators welcome.",
   "capacity": 4,
   "tables": [
    7,
    10
   ],
   "feeCZK": 0,
   "capacityUnit": "teams",
   "qualifiedFrom": [
    "grp-lotr-lcg-day-1-medium",
    "grp-lotr-lcg-day-1-hard",
    "grp-lotr-lcg-day-2-medium",
    "grp-lotr-lcg-day-2-hard"
   ],
   "prize": "Champion's goody bag: booster packs of the game, a festival playmat, a festival T-shirt and a 3D-printed figurine made by a Trading Market maker."
  },
  {
   "id": "prg-058",
   "title": "Shadowverse: Evolve Grand Final",
   "type": "final",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T17:00:00+02:00",
   "levelIds": [
    "hard"
   ],
   "gameIds": [
    "shadowverse"
   ],
   "performerIds": [
    "kristyna-moravcova"
   ],
   "description": "The four winners of the Friday and Saturday qualifier groups play for the Shadowverse: Evolve championship and the champion's goody bag. Spectators welcome.",
   "capacity": 4,
   "tables": [
    3,
    4
   ],
   "feeCZK": 0,
   "capacityUnit": "players",
   "qualifiedFrom": [
    "grp-shadowverse-day-1-medium",
    "grp-shadowverse-day-1-hard",
    "grp-shadowverse-day-2-medium",
    "grp-shadowverse-day-2-hard"
   ],
   "prize": "Champion's goody bag: booster packs of the game, a festival playmat, a festival T-shirt and a 3D-printed figurine made by a Trading Market maker."
  },
  {
   "id": "prg-059",
   "title": "Ashes Reborn Grand Final",
   "type": "final",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T17:00:00+02:00",
   "levelIds": [
    "hard"
   ],
   "gameIds": [
    "ashes"
   ],
   "performerIds": [
    "vojtech-stastny"
   ],
   "description": "The four winners of the Friday and Saturday qualifier groups play for the Ashes Reborn championship and the champion's goody bag. Spectators welcome.",
   "capacity": 4,
   "tables": [
    5,
    6
   ],
   "feeCZK": 0,
   "capacityUnit": "players",
   "qualifiedFrom": [
    "grp-ashes-day-1-medium",
    "grp-ashes-day-1-hard",
    "grp-ashes-day-2-medium",
    "grp-ashes-day-2-hard"
   ],
   "prize": "Champion's goody bag: booster packs of the game, a festival playmat, a festival T-shirt and a 3D-printed figurine made by a Trading Market maker."
  },
  {
   "id": "prg-060",
   "title": "Magic: The Gathering Draft Night",
   "type": "draft-night",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T19:00:00+02:00",
   "end": "2027-04-23T22:00:00+02:00",
   "levelIds": [
    "easy",
    "medium"
   ],
   "gameIds": [
    "mtg"
   ],
   "performerIds": [
    "ivana-ruzickova"
   ],
   "description": "Open three boosters, draft a deck with seven other players at your table and play. Packs included in the fee.",
   "capacity": 24,
   "tables": [
    1,
    12
   ],
   "feeCZK": 350
  },
  {
   "id": "prg-061",
   "title": "Flesh and Blood Draft Night",
   "type": "draft-night",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T19:00:00+02:00",
   "end": "2027-04-24T22:00:00+02:00",
   "levelIds": [
    "easy",
    "medium"
   ],
   "gameIds": [
    "fab"
   ],
   "performerIds": [
    "marketa-holubova"
   ],
   "description": "A relaxed Flesh and Blood booster draft in pods of eight. Packs included in the fee.",
   "capacity": 24,
   "tables": [
    1,
    12
   ],
   "feeCZK": 350
  },
  {
   "id": "prg-062",
   "title": "Sorcery Draft Night",
   "type": "draft-night",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T19:00:00+02:00",
   "end": "2027-04-25T22:00:00+02:00",
   "levelIds": [
    "easy",
    "medium"
   ],
   "gameIds": [
    "sorcery"
   ],
   "performerIds": [
    "roman-vesely"
   ],
   "description": "The festival's last event: a Sorcery booster draft in pods of eight. Packs included in the fee.",
   "capacity": 24,
   "tables": [
    1,
    12
   ],
   "feeCZK": 350
  },
  {
   "id": "prg-063",
   "title": "Cosplay Photoshoot (Friday)",
   "type": "cosplay-photoshoot",
   "dayId": "day-1",
   "zoneId": "cosplay-room",
   "start": "2027-04-23T11:00:00+02:00",
   "end": "2027-04-23T13:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "petr-blaha"
   ],
   "description": "Come in costume and get professional photos against a fantasy backdrop. No registration needed."
  },
  {
   "id": "prg-064",
   "title": "Best Dressed Contest (Friday)",
   "type": "cosplay-contest",
   "dayId": "day-1",
   "zoneId": "cosplay-room",
   "start": "2027-04-23T16:00:00+02:00",
   "end": "2027-04-23T17:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "martin-sedlacek",
    "lenka-vankova",
    "tobias-weber",
    "monika-hajkova"
   ],
   "description": "Up to six registered cosplayers present their costume on stage. The audience votes and the winner takes home a goody bag.",
   "capacity": 6,
   "feeCZK": 0,
   "capacityUnit": "contestants",
   "prize": "Goody bag: festival merch, booster packs and a 3D-printed figurine."
  },
  {
   "id": "prg-065",
   "title": "Cosplay Photoshoot (Saturday)",
   "type": "cosplay-photoshoot",
   "dayId": "day-2",
   "zoneId": "cosplay-room",
   "start": "2027-04-24T11:00:00+02:00",
   "end": "2027-04-24T13:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "aneta-mrazova"
   ],
   "description": "Come in costume and get professional photos against a fantasy backdrop. No registration needed."
  },
  {
   "id": "prg-066",
   "title": "Best Dressed Contest (Saturday)",
   "type": "cosplay-contest",
   "dayId": "day-2",
   "zoneId": "cosplay-room",
   "start": "2027-04-24T16:00:00+02:00",
   "end": "2027-04-24T17:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "martin-sedlacek",
    "lenka-vankova",
    "tobias-weber",
    "monika-hajkova"
   ],
   "description": "Up to six registered cosplayers present their costume on stage. The audience votes and the winner takes home a goody bag.",
   "capacity": 6,
   "feeCZK": 0,
   "capacityUnit": "contestants",
   "prize": "Goody bag: festival merch, booster packs and a 3D-printed figurine."
  },
  {
   "id": "prg-067",
   "title": "Cosplay Photoshoot (Sunday)",
   "type": "cosplay-photoshoot",
   "dayId": "day-3",
   "zoneId": "cosplay-room",
   "start": "2027-04-25T11:00:00+02:00",
   "end": "2027-04-25T13:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "petr-blaha"
   ],
   "description": "Come in costume and get professional photos against a fantasy backdrop. No registration needed."
  },
  {
   "id": "prg-068",
   "title": "Best Dressed Contest (Sunday)",
   "type": "cosplay-contest",
   "dayId": "day-3",
   "zoneId": "cosplay-room",
   "start": "2027-04-25T16:00:00+02:00",
   "end": "2027-04-25T17:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "martin-sedlacek",
    "lenka-vankova",
    "tobias-weber",
    "monika-hajkova"
   ],
   "description": "Up to six registered cosplayers present their costume on stage. The audience votes and the winner takes home a goody bag.",
   "capacity": 6,
   "feeCZK": 0,
   "capacityUnit": "contestants",
   "prize": "Goody bag: festival merch, booster packs and a 3D-printed figurine."
  },
  {
   "id": "prg-069",
   "title": "Artist Signing: Alina Moreau and Tomáš Zeman",
   "type": "signing",
   "dayId": "day-1",
   "zoneId": "trading-market",
   "start": "2027-04-23T12:00:00+02:00",
   "end": "2027-04-23T13:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "alina-moreau",
    "tomas-zeman"
   ],
   "description": "Meet Alina Moreau and Tomáš Zeman, get your cards signed and buy art prints at the artists' alley."
  },
  {
   "id": "prg-070",
   "title": "Artist Signing: Yuki Hara",
   "type": "signing",
   "dayId": "day-1",
   "zoneId": "trading-market",
   "start": "2027-04-23T15:00:00+02:00",
   "end": "2027-04-23T16:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "yuki-hara"
   ],
   "description": "Meet Yuki Hara, get your cards signed and buy art prints at the artists' alley."
  },
  {
   "id": "prg-071",
   "title": "Artist Signing: Ole Sørensen and Magdalena Wróbel",
   "type": "signing",
   "dayId": "day-2",
   "zoneId": "trading-market",
   "start": "2027-04-24T12:00:00+02:00",
   "end": "2027-04-24T13:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "ole-sorensen",
    "magdalena-wrobel"
   ],
   "description": "Meet Ole Sørensen and Magdalena Wróbel, get your cards signed and buy art prints at the artists' alley."
  },
  {
   "id": "prg-072",
   "title": "Artist Signing: Jiří Koubek",
   "type": "signing",
   "dayId": "day-2",
   "zoneId": "trading-market",
   "start": "2027-04-24T15:00:00+02:00",
   "end": "2027-04-24T16:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "jiri-koubek"
   ],
   "description": "Meet Jiří Koubek, get your cards signed and buy art prints at the artists' alley."
  },
  {
   "id": "prg-073",
   "title": "Artist Signing: Sara Lindgren",
   "type": "signing",
   "dayId": "day-3",
   "zoneId": "trading-market",
   "start": "2027-04-25T12:00:00+02:00",
   "end": "2027-04-25T13:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "sara-lindgren"
   ],
   "description": "Meet Sara Lindgren, get your cards signed and buy art prints at the artists' alley."
  },
  {
   "id": "prg-074",
   "title": "Artist Signing: Pablo Ruiz and Yuki Hara",
   "type": "signing",
   "dayId": "day-3",
   "zoneId": "trading-market",
   "start": "2027-04-25T15:00:00+02:00",
   "end": "2027-04-25T16:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "pablo-ruiz",
    "yuki-hara"
   ],
   "description": "Meet Pablo Ruiz and Yuki Hara, get your cards signed and buy art prints at the artists' alley."
  },
  {
   "id": "prg-075",
   "title": "Club Fair",
   "type": "club-fair",
   "dayId": "day-2",
   "zoneId": "trading-market",
   "start": "2027-04-24T13:00:00+02:00",
   "end": "2027-04-24T15:00:00+02:00",
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "gameIds": [],
   "performerIds": [
    "ondrej-hanus",
    "klara-svobodova",
    "marek-jelinek",
    "helena-tuma"
   ],
   "description": "Prague card game clubs present themselves. Find people to play with after the festival."
  }
 ],
 "playGroups": [
  {
   "id": "grp-mtg-day-1-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-039",
   "gameId": "mtg",
   "levelId": "medium",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T13:30:00+02:00",
   "tables": [
    1,
    4
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "ondrej-kalina"
   ]
  },
  {
   "id": "grp-mtg-day-1-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-039",
   "gameId": "mtg",
   "levelId": "hard",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T13:30:00+02:00",
   "tables": [
    5,
    8
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "ondrej-kalina"
   ]
  },
  {
   "id": "grp-fab-day-1-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-040",
   "gameId": "fab",
   "levelId": "medium",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T17:00:00+02:00",
   "tables": [
    1,
    4
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "marketa-holubova"
   ]
  },
  {
   "id": "grp-fab-day-1-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-040",
   "gameId": "fab",
   "levelId": "hard",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T17:00:00+02:00",
   "tables": [
    5,
    8
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "marketa-holubova"
   ]
  },
  {
   "id": "grp-sorcery-day-1-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-041",
   "gameId": "sorcery",
   "levelId": "medium",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T13:30:00+02:00",
   "tables": [
    9,
    12
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "roman-vesely"
   ]
  },
  {
   "id": "grp-sorcery-day-1-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-041",
   "gameId": "sorcery",
   "levelId": "hard",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T13:30:00+02:00",
   "tables": [
    13,
    16
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "roman-vesely"
   ]
  },
  {
   "id": "grp-grand-archive-day-1-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-042",
   "gameId": "grand-archive",
   "levelId": "medium",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T13:30:00+02:00",
   "tables": [
    17,
    20
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "jana-cerna"
   ]
  },
  {
   "id": "grp-grand-archive-day-1-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-042",
   "gameId": "grand-archive",
   "levelId": "hard",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T13:30:00+02:00",
   "tables": [
    21,
    24
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "jana-cerna"
   ]
  },
  {
   "id": "grp-lotr-lcg-day-1-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-043",
   "gameId": "lotr-lcg",
   "levelId": "medium",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T13:30:00+02:00",
   "tables": [
    25,
    27
   ],
   "capacity": 3,
   "capacityUnit": "teams",
   "hostPerformerIds": [
    "tomas-polak"
   ]
  },
  {
   "id": "grp-lotr-lcg-day-1-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-043",
   "gameId": "lotr-lcg",
   "levelId": "hard",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T10:30:00+02:00",
   "end": "2027-04-23T13:30:00+02:00",
   "tables": [
    28,
    30
   ],
   "capacity": 3,
   "capacityUnit": "teams",
   "hostPerformerIds": [
    "tomas-polak"
   ]
  },
  {
   "id": "grp-shadowverse-day-1-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-044",
   "gameId": "shadowverse",
   "levelId": "medium",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T17:00:00+02:00",
   "tables": [
    9,
    12
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "kristyna-moravcova"
   ]
  },
  {
   "id": "grp-shadowverse-day-1-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-044",
   "gameId": "shadowverse",
   "levelId": "hard",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T17:00:00+02:00",
   "tables": [
    13,
    16
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "kristyna-moravcova"
   ]
  },
  {
   "id": "grp-ashes-day-1-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-045",
   "gameId": "ashes",
   "levelId": "medium",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T17:00:00+02:00",
   "tables": [
    17,
    20
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "vojtech-stastny"
   ]
  },
  {
   "id": "grp-ashes-day-1-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-045",
   "gameId": "ashes",
   "levelId": "hard",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T17:00:00+02:00",
   "tables": [
    21,
    24
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "vojtech-stastny"
   ]
  },
  {
   "id": "grp-mtg-day-2-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-046",
   "gameId": "mtg",
   "levelId": "medium",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T13:30:00+02:00",
   "tables": [
    1,
    4
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "ondrej-kalina"
   ]
  },
  {
   "id": "grp-mtg-day-2-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-046",
   "gameId": "mtg",
   "levelId": "hard",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T13:30:00+02:00",
   "tables": [
    5,
    8
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "ondrej-kalina"
   ]
  },
  {
   "id": "grp-fab-day-2-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-047",
   "gameId": "fab",
   "levelId": "medium",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T17:00:00+02:00",
   "tables": [
    1,
    4
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "marketa-holubova"
   ]
  },
  {
   "id": "grp-fab-day-2-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-047",
   "gameId": "fab",
   "levelId": "hard",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T17:00:00+02:00",
   "tables": [
    5,
    8
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "marketa-holubova"
   ]
  },
  {
   "id": "grp-sorcery-day-2-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-048",
   "gameId": "sorcery",
   "levelId": "medium",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T13:30:00+02:00",
   "tables": [
    9,
    12
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "roman-vesely"
   ]
  },
  {
   "id": "grp-sorcery-day-2-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-048",
   "gameId": "sorcery",
   "levelId": "hard",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T13:30:00+02:00",
   "tables": [
    13,
    16
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "roman-vesely"
   ]
  },
  {
   "id": "grp-grand-archive-day-2-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-049",
   "gameId": "grand-archive",
   "levelId": "medium",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T13:30:00+02:00",
   "tables": [
    17,
    20
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "jana-cerna"
   ]
  },
  {
   "id": "grp-grand-archive-day-2-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-049",
   "gameId": "grand-archive",
   "levelId": "hard",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T13:30:00+02:00",
   "tables": [
    21,
    24
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "jana-cerna"
   ]
  },
  {
   "id": "grp-lotr-lcg-day-2-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-050",
   "gameId": "lotr-lcg",
   "levelId": "medium",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T13:30:00+02:00",
   "tables": [
    25,
    27
   ],
   "capacity": 3,
   "capacityUnit": "teams",
   "hostPerformerIds": [
    "tomas-polak"
   ]
  },
  {
   "id": "grp-lotr-lcg-day-2-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-050",
   "gameId": "lotr-lcg",
   "levelId": "hard",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T10:30:00+02:00",
   "end": "2027-04-24T13:30:00+02:00",
   "tables": [
    28,
    30
   ],
   "capacity": 3,
   "capacityUnit": "teams",
   "hostPerformerIds": [
    "tomas-polak"
   ]
  },
  {
   "id": "grp-shadowverse-day-2-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-051",
   "gameId": "shadowverse",
   "levelId": "medium",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T17:00:00+02:00",
   "tables": [
    9,
    12
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "kristyna-moravcova"
   ]
  },
  {
   "id": "grp-shadowverse-day-2-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-051",
   "gameId": "shadowverse",
   "levelId": "hard",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T17:00:00+02:00",
   "tables": [
    13,
    16
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "kristyna-moravcova"
   ]
  },
  {
   "id": "grp-ashes-day-2-medium",
   "kind": "qualifier",
   "programmeItemId": "prg-052",
   "gameId": "ashes",
   "levelId": "medium",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T17:00:00+02:00",
   "tables": [
    17,
    20
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "vojtech-stastny"
   ]
  },
  {
   "id": "grp-ashes-day-2-hard",
   "kind": "qualifier",
   "programmeItemId": "prg-052",
   "gameId": "ashes",
   "levelId": "hard",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T17:00:00+02:00",
   "tables": [
    21,
    24
   ],
   "capacity": 8,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "vojtech-stastny"
   ]
  },
  {
   "id": "grp-mtg-day-1-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "mtg",
   "levelId": "easy",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T16:00:00+02:00",
   "tables": [
    41,
    43
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "tereza-markova"
   ]
  },
  {
   "id": "grp-fab-day-1-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "fab",
   "levelId": "easy",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T16:00:00+02:00",
   "tables": [
    44,
    46
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "david-krejci"
   ]
  },
  {
   "id": "grp-sorcery-day-1-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "sorcery",
   "levelId": "easy",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T16:00:00+02:00",
   "tables": [
    47,
    49
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "radek-pokorny"
   ]
  },
  {
   "id": "grp-grand-archive-day-1-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "grand-archive",
   "levelId": "easy",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T16:00:00+02:00",
   "tables": [
    50,
    52
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "michal-benes"
   ]
  },
  {
   "id": "grp-lotr-lcg-day-1-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "lotr-lcg",
   "levelId": "easy",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T16:00:00+02:00",
   "tables": [
    53,
    53
   ],
   "capacity": 4,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "eva-prochazkova"
   ]
  },
  {
   "id": "grp-shadowverse-day-1-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "shadowverse",
   "levelId": "easy",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T16:00:00+02:00",
   "tables": [
    54,
    56
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "karel-dusek"
   ]
  },
  {
   "id": "grp-ashes-day-1-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "ashes",
   "levelId": "easy",
   "dayId": "day-1",
   "zoneId": "play-hall",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T16:00:00+02:00",
   "tables": [
    57,
    59
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "barbora-fialova"
   ]
  },
  {
   "id": "grp-mtg-day-2-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "mtg",
   "levelId": "easy",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T16:00:00+02:00",
   "tables": [
    41,
    43
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "filip-novotny"
   ]
  },
  {
   "id": "grp-fab-day-2-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "fab",
   "levelId": "easy",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T16:00:00+02:00",
   "tables": [
    44,
    46
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "simona-urbanova"
   ]
  },
  {
   "id": "grp-sorcery-day-2-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "sorcery",
   "levelId": "easy",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T16:00:00+02:00",
   "tables": [
    47,
    49
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "lucie-kralova"
   ]
  },
  {
   "id": "grp-grand-archive-day-2-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "grand-archive",
   "levelId": "easy",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T16:00:00+02:00",
   "tables": [
    50,
    52
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "michal-benes"
   ]
  },
  {
   "id": "grp-lotr-lcg-day-2-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "lotr-lcg",
   "levelId": "easy",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T16:00:00+02:00",
   "tables": [
    53,
    53
   ],
   "capacity": 4,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "eva-prochazkova"
   ]
  },
  {
   "id": "grp-shadowverse-day-2-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "shadowverse",
   "levelId": "easy",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T16:00:00+02:00",
   "tables": [
    54,
    56
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "karel-dusek"
   ]
  },
  {
   "id": "grp-ashes-day-2-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "ashes",
   "levelId": "easy",
   "dayId": "day-2",
   "zoneId": "play-hall",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T16:00:00+02:00",
   "tables": [
    57,
    59
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "barbora-fialova"
   ]
  },
  {
   "id": "grp-mtg-day-3-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "mtg",
   "levelId": "easy",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T16:00:00+02:00",
   "tables": [
    41,
    43
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "tereza-markova"
   ]
  },
  {
   "id": "grp-fab-day-3-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "fab",
   "levelId": "easy",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T16:00:00+02:00",
   "tables": [
    44,
    46
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "david-krejci"
   ]
  },
  {
   "id": "grp-sorcery-day-3-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "sorcery",
   "levelId": "easy",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T16:00:00+02:00",
   "tables": [
    47,
    49
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "radek-pokorny"
   ]
  },
  {
   "id": "grp-grand-archive-day-3-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "grand-archive",
   "levelId": "easy",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T16:00:00+02:00",
   "tables": [
    50,
    52
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "michal-benes"
   ]
  },
  {
   "id": "grp-lotr-lcg-day-3-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "lotr-lcg",
   "levelId": "easy",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T16:00:00+02:00",
   "tables": [
    53,
    53
   ],
   "capacity": 4,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "eva-prochazkova"
   ]
  },
  {
   "id": "grp-shadowverse-day-3-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "shadowverse",
   "levelId": "easy",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T16:00:00+02:00",
   "tables": [
    54,
    56
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "karel-dusek"
   ]
  },
  {
   "id": "grp-ashes-day-3-easy",
   "kind": "casual",
   "programmeItemId": null,
   "gameId": "ashes",
   "levelId": "easy",
   "dayId": "day-3",
   "zoneId": "play-hall",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T16:00:00+02:00",
   "tables": [
    57,
    59
   ],
   "capacity": 6,
   "capacityUnit": "players",
   "hostPerformerIds": [
    "barbora-fialova"
   ]
  }
 ],
 "vrSlots": [
  {
   "id": "vr-day-1-10",
   "dayId": "day-1",
   "zoneId": "kids-vr-room",
   "start": "2027-04-23T10:00:00+02:00",
   "end": "2027-04-23T11:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-1-11",
   "dayId": "day-1",
   "zoneId": "kids-vr-room",
   "start": "2027-04-23T11:00:00+02:00",
   "end": "2027-04-23T12:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-1-12",
   "dayId": "day-1",
   "zoneId": "kids-vr-room",
   "start": "2027-04-23T12:00:00+02:00",
   "end": "2027-04-23T13:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-1-13",
   "dayId": "day-1",
   "zoneId": "kids-vr-room",
   "start": "2027-04-23T13:00:00+02:00",
   "end": "2027-04-23T14:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-1-14",
   "dayId": "day-1",
   "zoneId": "kids-vr-room",
   "start": "2027-04-23T14:00:00+02:00",
   "end": "2027-04-23T15:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-1-15",
   "dayId": "day-1",
   "zoneId": "kids-vr-room",
   "start": "2027-04-23T15:00:00+02:00",
   "end": "2027-04-23T16:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-1-16",
   "dayId": "day-1",
   "zoneId": "kids-vr-room",
   "start": "2027-04-23T16:00:00+02:00",
   "end": "2027-04-23T17:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-1-17",
   "dayId": "day-1",
   "zoneId": "kids-vr-room",
   "start": "2027-04-23T17:00:00+02:00",
   "end": "2027-04-23T18:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-2-10",
   "dayId": "day-2",
   "zoneId": "kids-vr-room",
   "start": "2027-04-24T10:00:00+02:00",
   "end": "2027-04-24T11:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-2-11",
   "dayId": "day-2",
   "zoneId": "kids-vr-room",
   "start": "2027-04-24T11:00:00+02:00",
   "end": "2027-04-24T12:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-2-12",
   "dayId": "day-2",
   "zoneId": "kids-vr-room",
   "start": "2027-04-24T12:00:00+02:00",
   "end": "2027-04-24T13:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-2-13",
   "dayId": "day-2",
   "zoneId": "kids-vr-room",
   "start": "2027-04-24T13:00:00+02:00",
   "end": "2027-04-24T14:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-2-14",
   "dayId": "day-2",
   "zoneId": "kids-vr-room",
   "start": "2027-04-24T14:00:00+02:00",
   "end": "2027-04-24T15:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-2-15",
   "dayId": "day-2",
   "zoneId": "kids-vr-room",
   "start": "2027-04-24T15:00:00+02:00",
   "end": "2027-04-24T16:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-2-16",
   "dayId": "day-2",
   "zoneId": "kids-vr-room",
   "start": "2027-04-24T16:00:00+02:00",
   "end": "2027-04-24T17:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-2-17",
   "dayId": "day-2",
   "zoneId": "kids-vr-room",
   "start": "2027-04-24T17:00:00+02:00",
   "end": "2027-04-24T18:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-3-10",
   "dayId": "day-3",
   "zoneId": "kids-vr-room",
   "start": "2027-04-25T10:00:00+02:00",
   "end": "2027-04-25T11:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-3-11",
   "dayId": "day-3",
   "zoneId": "kids-vr-room",
   "start": "2027-04-25T11:00:00+02:00",
   "end": "2027-04-25T12:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-3-12",
   "dayId": "day-3",
   "zoneId": "kids-vr-room",
   "start": "2027-04-25T12:00:00+02:00",
   "end": "2027-04-25T13:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-3-13",
   "dayId": "day-3",
   "zoneId": "kids-vr-room",
   "start": "2027-04-25T13:00:00+02:00",
   "end": "2027-04-25T14:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-3-14",
   "dayId": "day-3",
   "zoneId": "kids-vr-room",
   "start": "2027-04-25T14:00:00+02:00",
   "end": "2027-04-25T15:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-3-15",
   "dayId": "day-3",
   "zoneId": "kids-vr-room",
   "start": "2027-04-25T15:00:00+02:00",
   "end": "2027-04-25T16:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-3-16",
   "dayId": "day-3",
   "zoneId": "kids-vr-room",
   "start": "2027-04-25T16:00:00+02:00",
   "end": "2027-04-25T17:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  },
  {
   "id": "vr-day-3-17",
   "dayId": "day-3",
   "zoneId": "kids-vr-room",
   "start": "2027-04-25T17:00:00+02:00",
   "end": "2027-04-25T18:00:00+02:00",
   "capacity": 12,
   "ageMin": 6,
   "ageMax": 14
  }
 ],
 "sellerCategories": [
  {
   "id": "singles",
   "label": "Single cards"
  },
  {
   "id": "sealed",
   "label": "Boosters and decks"
  },
  {
   "id": "accessories",
   "label": "Accessories"
  },
  {
   "id": "3d-printing",
   "label": "3D printing"
  },
  {
   "id": "exchange",
   "label": "Card exchange"
  },
  {
   "id": "merch",
   "label": "Merch"
  },
  {
   "id": "services",
   "label": "Services"
  },
  {
   "id": "art",
   "label": "Art"
  }
 ],
 "sellers": [
  {
   "id": "dragons-hoard-cards",
   "name": "Dragon's Hoard Cards",
   "kioskNumber": "K01",
   "zoneId": "trading-market",
   "category": "singles",
   "gameIds": [
    "mtg",
    "fab"
   ],
   "description": "Single cards for Magic and Flesh and Blood. Buys and exchanges collections.",
   "fictional": true
  },
  {
   "id": "realm-shop",
   "name": "Realm Shop",
   "kioskNumber": "K02",
   "zoneId": "trading-market",
   "category": "singles",
   "gameIds": [
    "sorcery",
    "ashes"
   ],
   "description": "Single cards and sealed boxes for Sorcery and Ashes Reborn.",
   "fictional": true
  },
  {
   "id": "anime-deck-store",
   "name": "Anime Deck Store",
   "kioskNumber": "K03",
   "zoneId": "trading-market",
   "category": "sealed",
   "gameIds": [
    "grand-archive",
    "shadowverse"
   ],
   "description": "Boosters, starter decks and sleeves for Grand Archive and Shadowverse: Evolve.",
   "fictional": true
  },
  {
   "id": "fellowship-games",
   "name": "Fellowship Games",
   "kioskNumber": "K04",
   "zoneId": "trading-market",
   "category": "sealed",
   "gameIds": [
    "lotr-lcg"
   ],
   "description": "Core sets, quest packs and expansions for the LOTR card game.",
   "fictional": true
  },
  {
   "id": "sleeve-and-shield",
   "name": "Sleeve & Shield",
   "kioskNumber": "K05",
   "zoneId": "trading-market",
   "category": "accessories",
   "gameIds": [],
   "description": "Sleeves, deck boxes, binders and playmats for every game.",
   "fictional": true
  },
  {
   "id": "printforge-3d",
   "name": "PrintForge 3D",
   "kioskNumber": "K06",
   "zoneId": "trading-market",
   "category": "3d-printing",
   "gameIds": [],
   "description": "3D-printed figurines of heroes and monsters, painted or ready to paint.",
   "fictional": true
  },
  {
   "id": "tiny-legends-studio",
   "name": "Tiny Legends Studio",
   "kioskNumber": "K07",
   "zoneId": "trading-market",
   "category": "3d-printing",
   "gameIds": [],
   "description": "Custom 3D-printed deck boxes and dice towers, printed on site.",
   "fictional": true
  },
  {
   "id": "card-swap-corner",
   "name": "Card Swap Corner",
   "kioskNumber": "K08",
   "zoneId": "trading-market",
   "category": "exchange",
   "gameIds": [
    "mtg",
    "fab",
    "sorcery",
    "grand-archive",
    "lotr-lcg",
    "shadowverse",
    "ashes"
   ],
   "description": "A free table for exchanging cards with other visitors. Staff help check card condition.",
   "fictional": true
  },
  {
   "id": "hidden-cards-merch",
   "name": "Hidden Cards Merch",
   "kioskNumber": "K09",
   "zoneId": "trading-market",
   "category": "merch",
   "gameIds": [],
   "description": "Official festival T-shirts, playmats and pins.",
   "fictional": true
  },
  {
   "id": "mythic-grading-desk",
   "name": "Mythic Grading Desk",
   "kioskNumber": "K10",
   "zoneId": "trading-market",
   "category": "services",
   "gameIds": [
    "mtg",
    "fab",
    "sorcery"
   ],
   "description": "Card condition checks and advice on protecting valuable cards.",
   "fictional": true
  },
  {
   "id": "phoenix-dice",
   "name": "Phoenix Dice",
   "kioskNumber": "K11",
   "zoneId": "trading-market",
   "category": "accessories",
   "gameIds": [
    "ashes"
   ],
   "description": "Handmade dice and dice bags, including sets for Ashes Reborn.",
   "fictional": true
  },
  {
   "id": "artists-alley",
   "name": "Artists' Alley",
   "kioskNumber": "K12",
   "zoneId": "trading-market",
   "category": "art",
   "gameIds": [],
   "description": "Prints, sketches and signed cards from the festival's card artists.",
   "fictional": true
  }
 ],
 "opponentPosts": [
  {
   "id": "post-01",
   "author": "Tom",
   "gameId": "grand-archive",
   "levelId": "easy",
   "dayId": "day-2",
   "start": "2027-04-24T16:30:00+02:00",
   "zoneId": "play-hall",
   "playersNeeded": 1,
   "message": "Just learned Grand Archive at the Beginners' Room. Anyone for a relaxed game?",
   "demo": true
  },
  {
   "id": "post-02",
   "author": "Kristýna",
   "gameId": "lotr-lcg",
   "levelId": "medium",
   "dayId": "day-1",
   "start": "2027-04-23T17:00:00+02:00",
   "zoneId": "play-hall",
   "playersNeeded": 2,
   "message": "Need two more for a co-op quest. We have decks.",
   "demo": true
  },
  {
   "id": "post-03",
   "author": "Ahmed",
   "gameId": "fab",
   "levelId": "hard",
   "dayId": "day-1",
   "start": "2027-04-23T18:00:00+02:00",
   "zoneId": "play-hall",
   "playersNeeded": 1,
   "message": "Testing a deck before tomorrow's qualifier. Looking for a strong opponent.",
   "demo": true
  },
  {
   "id": "post-04",
   "author": "Jana",
   "gameId": "sorcery",
   "levelId": "easy",
   "dayId": "day-2",
   "start": "2027-04-24T11:00:00+02:00",
   "zoneId": "play-hall",
   "playersNeeded": 1,
   "message": "Never played Sorcery, would love to try with someone patient.",
   "demo": true
  },
  {
   "id": "post-05",
   "author": "Lukáš",
   "gameId": "mtg",
   "levelId": "medium",
   "dayId": "day-1",
   "start": "2027-04-23T16:30:00+02:00",
   "zoneId": "play-hall",
   "playersNeeded": 3,
   "message": "Commander game, 4 players, bring your deck.",
   "demo": true
  },
  {
   "id": "post-06",
   "author": "Mei",
   "gameId": "shadowverse",
   "levelId": "medium",
   "dayId": "day-2",
   "start": "2027-04-24T17:30:00+02:00",
   "zoneId": "play-hall",
   "playersNeeded": 1,
   "message": "Shadowverse best of three, any deck.",
   "demo": true
  },
  {
   "id": "post-07",
   "author": "Ondra",
   "gameId": "ashes",
   "levelId": "medium",
   "dayId": "day-3",
   "start": "2027-04-25T15:00:00+02:00",
   "zoneId": "play-hall",
   "playersNeeded": 1,
   "message": "Ashes Reborn casual match after the finals.",
   "demo": true
  },
  {
   "id": "post-08",
   "author": "Sára",
   "gameId": "grand-archive",
   "levelId": "hard",
   "dayId": "day-1",
   "start": "2027-04-23T18:30:00+02:00",
   "zoneId": "play-hall",
   "playersNeeded": 1,
   "message": "Practising for Saturday. Looking for a Hard-level opponent.",
   "demo": true
  },
  {
   "id": "post-09",
   "author": "Viktor",
   "gameId": "mtg",
   "levelId": "easy",
   "dayId": "day-3",
   "start": "2027-04-25T12:00:00+02:00",
   "zoneId": "play-hall",
   "playersNeeded": 1,
   "message": "Learning Magic, want to play a starter deck game.",
   "demo": true
  },
  {
   "id": "post-10",
   "author": "Nela",
   "gameId": "fab",
   "levelId": "easy",
   "dayId": "day-3",
   "start": "2027-04-25T16:30:00+02:00",
   "zoneId": "play-hall",
   "playersNeeded": 1,
   "message": "First Flesh and Blood game ever, I have two starter decks.",
   "demo": true
  }
 ],
 "clubs": [
  {
   "id": "vrsovice-card-club",
   "name": "Vršovice Card Club",
   "fictional": true,
   "gameIds": [
    "mtg",
    "fab"
   ],
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "newcomersWelcome": true,
   "representativePerformerId": "ondrej-hanus",
   "meetings": [
    {
     "weekday": "Tuesday",
     "start": "18:00",
     "end": "22:00"
    },
    {
     "weekday": "Thursday",
     "start": "18:00",
     "end": "22:00"
    }
   ],
   "place": {
    "name": "Back room of Café Karta (fictional)",
    "street": "Karetní 12",
    "city": "Praha 10",
    "district": "Vršovice"
   },
   "contactEmail": "hello@vrsovice-cards.example",
   "description": "A friendly club for Magic: The Gathering and Flesh and Blood. Loaner decks for newcomers on Tuesdays."
  },
  {
   "id": "hidden-realm-prague",
   "name": "Hidden Realm Prague",
   "fictional": true,
   "gameIds": [
    "sorcery",
    "ashes"
   ],
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "newcomersWelcome": true,
   "representativePerformerId": "klara-svobodova",
   "meetings": [
    {
     "weekday": "Wednesday",
     "start": "18:00",
     "end": "21:30"
    }
   ],
   "place": {
    "name": "Community room, Realmová 7 (fictional)",
    "street": "Realmová 7",
    "city": "Praha 2",
    "district": "Vinohrady"
   },
   "contactEmail": "realm@hidden-realm.example",
   "description": "A club for less common card games, mainly Sorcery: Contested Realm and Ashes Reborn. Every first Wednesday of the month is a beginners' night."
  },
  {
   "id": "anime-cards-praha",
   "name": "Anime Cards Praha",
   "fictional": true,
   "gameIds": [
    "grand-archive",
    "shadowverse"
   ],
   "levelIds": [
    "easy",
    "medium"
   ],
   "newcomersWelcome": true,
   "representativePerformerId": "marek-jelinek",
   "meetings": [
    {
     "weekday": "Saturday",
     "start": "14:00",
     "end": "19:00"
    }
   ],
   "place": {
    "name": "Game room, Kreslířská 3 (fictional)",
    "street": "Kreslířská 3",
    "city": "Praha 7",
    "district": "Holešovice"
   },
   "contactEmail": "team@anime-cards.example",
   "description": "Casual weekend games of Grand Archive and Shadowverse: Evolve, with monthly small tournaments."
  },
  {
   "id": "fellowship-table",
   "name": "Fellowship Table",
   "fictional": true,
   "gameIds": [
    "lotr-lcg"
   ],
   "levelIds": [
    "easy",
    "medium",
    "hard"
   ],
   "newcomersWelcome": true,
   "representativePerformerId": "helena-tuma",
   "meetings": [
    {
     "weekday": "Sunday",
     "start": "15:00",
     "end": "19:00",
     "note": "every other week"
    }
   ],
   "place": {
    "name": "Library meeting room, Družinová 21 (fictional)",
    "street": "Družinová 21",
    "city": "Praha 5",
    "district": "Smíchov"
   },
   "contactEmail": "quest@fellowship-table.example",
   "description": "A co-op club for The Lord of the Rings: The Card Game. Players team up to beat quests together."
  }
 ]
};
