/*
  ============================================================
  DAILY 2/2 FOR 2 — PUZZLE DATA
  ============================================================

  This is the only file you need to edit to add new puzzles.
  Puzzle #1 goes live on PUZZLE_START_DATE. Puzzle #2 goes live
  the day after that, #3 the day after that, and so on — one
  new puzzle per calendar day, just like Wordle.

  If a visitor shows up on a day that doesn't have a puzzle yet
  (i.e. you haven't added enough entries to PUZZLES), the site
  will just keep showing the most recent puzzle you've defined,
  so it never breaks — it just waits for you to add more.

  --------------------------------------------------------------
  HOW TO ADD A NEW PUZZLE
  --------------------------------------------------------------
  Copy one of the objects in the PUZZLES array below, paste it
  at the end of the array (before the closing `];`), and edit:

    - label / sub  -> what's shown in the clue box. `sub` is an
                       optional second line (leave as '' if unused).
    - query        -> the actual Scryfall search syntax used to
                       validate guesses. This is what does the work.
    - example      -> a real card that satisfies that cell, shown
                       to the player only if they guess wrong. It
                       does NOT limit what counts as correct —
                       correctness is always checked live against
                       Scryfall using (row query) AND (col query).

  Test any query fragment directly on https://scryfall.com/search
  before adding it here, to make sure it returns what you expect.

  You can mix and match any Scryfall search syntax:
    t:elf            -> type contains "Elf"
    o:draw            -> oracle text contains "draw"
    mv=3, mv<=2       -> mana value
    c:g, c<=2         -> color / color count
    e:lea, e:khm      -> set code
    r:mythic          -> rarity
    pow>=4            -> power
    is:commander       -> legal as a commander
  ============================================================
*/

// Puzzle #1 goes live on this date (your local timezone).
// Format: 'YYYY-MM-DD'
const PUZZLE_START_DATE = '2026-07-29';

const PUZZLES = [

  // ---------------- Puzzle #1 ----------------
  {
    rowClues: [
      { label: 't:elf', sub: '', query: 't:elf' },
      { label: 'o:counter', sub: 'o:target  o:spell', query: 'o:counter o:target o:spell' }
    ],
    colClues: [
      { label: 'mv=1', sub: '', query: 'mv=1' },
      { label: 'e:lea', sub: '', query: 'e:lea' }
    ],
    // examples, in reading order: [row0-col0, row0-col1, row1-col0, row1-col1]
    examples: ['Elvish Mystic', 'Elvish Archers', 'Spell Pierce', 'Counterspell']
  },

  // ---------------- Puzzle #2 (example — edit or remove) ----------------
  {
    rowClues: [
      { label: 'pow=5 tou=5', sub: '', query: 'pow=5 tou=5' },
      { label: 't:artifact', sub: '', query: 't:artifact' }
    ],
    colClues: [
      { label: 'c!g', sub: '', query: 'c!g' },
      { label: 'f:standard', sub: '', query: 'f:standard' }
    ],
    examples: ['Avenger of Zendikar', 'Abhorrent Oculus', 'Birthing Pod', 'Agathas Soul Cauldron']
  },
  // ---------------- Puzzle #3 (example — edit or remove) ----------------
  {
    rowClues: [
      { label: 'c:wubrg', sub: '', query: 'c:wubrg' },
      { label: 'mv>8', sub: '', query: 'mv>8' }
    ],
    colClues: [
      { label: 't:legendary', sub: '', query: 't:legendary' },
      { label: '-t:creature', sub: '', query: '-t:creature' }
    ],
    examples: ['Atogatog', 'Begin the Invasion', 'Brisela, Voice of Nightmares', 'Blasphemous Act']
  },
  // ---------------- Puzzle #4 (example — edit or remove) ----------------
  {
    rowClues: [
      { label: 't:aura', sub: 'An aura', query: 't:aura' },
      { label: 't:enchantment -t:aura', sub: 'A non-aura enchantment', query: 't:enchantment -t:aura' }
    ],
    colClues: [
      { label: 'o:enters', sub: 'Oracle text contains "enters"', query: 'o:enters' },
      { label: 'c:b r:r', sub: 'Black Rare', query: 'c:b r:r' }
    ],
    examples: ['Bind the Monsters', 'Animate Dead', 'Balls of Fire', 'Bitterblossom']
  },
  //   Puzzle 5
  {
    rowClues: [
      { label: 'c:m', sub: 'A gold card', query: 'c:m' },
      { label: 'o:counter', sub: 'text contains "counter"', query: 'o:counter' }
    ],
    colClues: [
      { label: 'pow=0', sub: '0 power', query: 'pow=0' },
      { label: 'pow>=10 pow<=14', sub: 'big (but not too big) power', query: 'pow>=10 pow <=14' }
    ],
    examples: ['Apocalypse Kydra', 'Doomgape', 'Arcbound Crusher', 'Kozilek, The great Distortion']
  },
  //   Puzzle 7
  {
    rowClues: [
      { label: 'c:w', sub: 'A white card (can be gold)', query: 'c:w' },
      { label: 'o:flying', sub: 'text contains flying', query: 'o:flying' }
    ],
    colClues: [
      { label: '(t:zombie or t:merfolk)', sub: 'A zombie or merfolk', query: '(t:zombie or t:merfolk)' },
      { label: '(t:beast or t:viashino or t:goblin)', sub: '', query: '(t:beast or t:viashino or t:goblin)' }
    ],
    examples: ['Corpse Knight', 'Ankle Shanker', 'Bladewing the Risen', 'Broodstar']
  }

];
