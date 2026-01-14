export class WordEngine {
  constructor() {
    // Test word database (10 words for initial testing)
    this.words = [
      {
        word: "silence",
        clues: [
          "It speaks without words",
          "It arrives when everything leaves",
          "You can hear it in an empty room"
        ],
        relatedWords: ["quiet", "peace", "stillness", "hush", "calm", "tranquility"],
        emotionalTags: ["calm", "neutral", "introspective"],
        category: "abstract"
      },
      {
        word: "shadow",
        clues: [
          "It follows without footsteps",
          "It appears when light leaves",
          "You can't shake it off"
        ],
        relatedWords: ["darkness", "shade", "silhouette", "ghost", "reflection"],
        emotionalTags: ["dark", "neutral", "mysterious"],
        category: "physical"
      },
      {
        word: "echo",
        clues: [
          "It returns what you give",
          "It has no voice of its own",
          "A sound that remembers"
        ],
        relatedWords: ["reflection", "repeat", "answer", "resound", "reverberation"],
        emotionalTags: ["neutral", "mysterious", "cyclical"],
        category: "physical"
      },
      {
        word: "longing",
        clues: [
          "It reaches for what isn't there",
          "A sweet kind of ache",
          "The space between where you are and where you want to be"
        ],
        relatedWords: ["yearning", "desire", "craving", "want", "wish", "hope"],
        emotionalTags: ["melancholic", "warm", "introspective"],
        category: "emotion"
      },
      {
        word: "breath",
        clues: [
          "It gives life without words",
          "You can't see it, only feel it",
          "It comes and goes, comes and goes"
        ],
        relatedWords: ["air", "wind", "spirit", "exhale", "inhale", "life"],
        emotionalTags: ["neutral", "vital", "rhythmic"],
        category: "physical"
      },
      {
        word: "memory",
        clues: [
          "It holds what has left",
          "A ghost that stays",
          "The only time machine that works"
        ],
        relatedWords: ["remembrance", "past", "recall", "nostalgia", "keepsake"],
        emotionalTags: ["bittersweet", "warm", "introspective"],
        category: "abstract"
      },
      {
        word: "gravity",
        clues: [
          "It pulls without touching",
          "It keeps you grounded",
          "What goes up must come down because of it"
        ],
        relatedWords: ["weight", "force", "attraction", "pull", "heaviness"],
        emotionalTags: ["neutral", "grounded", "inescapable"],
        category: "abstract"
      },
      {
        word: "whisper",
        clues: [
          "It speaks but barely",
          "A secret that sound makes",
          "Louder than silence, softer than speech"
        ],
        relatedWords: ["murmur", "hush", "quiet", "secret", "confidence"],
        emotionalTags: ["quiet", "intimate", "gentle"],
        category: "physical"
      },
      {
        word: "tide",
        clues: [
          "It breathes with the moon",
          "It comes and goes forever",
          "An ocean's heartbeat"
        ],
        relatedWords: ["wave", "ocean", "flow", "current", "ebb", "flood"],
        emotionalTags: ["cyclical", "powerful", "rhythmic"],
        category: "nature"
      },
      {
        word: "mirror",
        clues: [
          "It shows you backwards",
          "It remembers your face",
          "What looks but has no eyes"
        ],
        relatedWords: ["reflection", "glass", "image", "looking glass", "duplicate"],
        emotionalTags: ["neutral", "honest", "revealing"],
        category: "physical"
      },
      {
        word: "dream",
        clues: [
          "A story you tell yourself while asleep",
          "It has no shape until you look away",
          "The mind's midnight cinema"
        ],
        relatedWords: ["vision", "nightmare", "fantasy", "illusion", "aspiration"],
        emotionalTags: ["mysterious", "ethereal", "introspective"],
        category: "abstract"
      },
      {
        word: "dust",
        clues: [
          "Everything becomes this eventually",
          "It waits on every shelf",
          "Time made visible"
        ],
        relatedWords: ["dirt", "ash", "powder", "remains", "residue"],
        emotionalTags: ["melancholic", "neutral", "inevitable"],
        category: "physical"
      },
      {
        word: "doorway",
        clues: [
          "It's not about leaving or arriving, but the moment between",
          "A frame for possibility",
          "Where inside ends and outside begins"
        ],
        relatedWords: ["entrance", "threshold", "portal", "opening", "passage"],
        emotionalTags: ["transitional", "hopeful", "ambiguous"],
        category: "physical"
      },
      {
        word: "smile",
        clues: [
          "Happiness made visible",
          "It speaks without words",
          "A curve that sets everything straight"
        ],
        relatedWords: ["grin", "beam", "laugh", "joy", "expression"],
        emotionalTags: ["warm", "gentle", "revealing"],
        category: "physical"
      },
      {
        word: "tear",
        clues: [
          "Sorrow made liquid",
          "An emotion that overflows",
          "The body's way of crying for you"
        ],
        relatedWords: ["cry", "weep", "droplet", "sadness", "grief"],
        emotionalTags: ["melancholic", "vulnerable", "release"],
        category: "physical"
      },
      {
        word: "root",
        clues: [
          "The part that does the holding",
          "It drinks from the dark",
          "Every beginning hides underground"
        ],
        relatedWords: ["foundation", "origin", "base", "source", "anchor"],
        emotionalTags: ["grounded", "hidden", "vital"],
        category: "nature"
      },
      {
        word: "spark",
        clues: [
          "A beginning too small to see",
          "Fire before it becomes fire",
          "The moment maybe turns into yes"
        ],
        relatedWords: ["flash", "glimmer", "ignite", "potential", "light"],
        emotionalTags: ["hopeful", "energetic", "transient"],
        category: "physical"
      },
      {
        word: "bridge",
        clues: [
          "It makes the impossible distance ordinary",
          "A promise between two places",
          "What gets you from here to there"
        ],
        relatedWords: ["span", "crossing", "connection", "link", "path"],
        emotionalTags: ["hopeful", "transitional", "connecting"],
        category: "physical"
      },
      {
        word: "window",
        clues: [
          "A wall that changed its mind",
          "It shows you everything while keeping you safe",
          "A frame for the world"
        ],
        relatedWords: ["glass", "pane", "opening", "view", "aperture"],
        emotionalTags: ["revealing", "hopeful", "contemplative"],
        category: "physical"
      },
      {
        word: "rain",
        clues: [
          "The sky falling gently",
          "It writes on everything and leaves no trace",
          "Clouds learning to let go"
        ],
        relatedWords: ["shower", "downpour", "storm", "water", "drops"],
        emotionalTags: ["melancholic", "cleansing", "rhythmic"],
        category: "nature"
      },
      {
        word: "wind",
        clues: [
          "Breath of the world",
          "You can't see it, only what it touches",
          "It goes everywhere without leaving a trace"
        ],
        relatedWords: ["breeze", "gust", "air", "draft", "current"],
        emotionalTags: ["free", "powerful", "invisible"],
        category: "nature"
      },
      {
        word: "fire",
        clues: [
          "A thing that eats and never gets full",
          "Light with an appetite",
          "The first artist"
        ],
        relatedWords: ["flame", "blaze", "burn", "heat", "warmth"],
        emotionalTags: ["powerful", "transformative", "dangerous"],
        category: "physical"
      },
      {
        word: "home",
        clues: [
          "Where you stop explaining yourself",
          "A place that knows you",
          "The one direction that's always arrival"
        ],
        relatedWords: ["house", "sanctuary", "belonging", "shelter", "refuge"],
        emotionalTags: ["warm", "safe", "belonging"],
        category: "abstract"
      },
      {
        word: "journey",
        clues: [
          "Every step is also a leaving",
          "The getting there matters more than the there",
          "Motion with meaning"
        ],
        relatedWords: ["travels", "quest", "voyage", "trips", "adventure"],
        emotionalTags: ["hopeful", "transformative", "contemplative"],
        category: "abstract"
      },
      {
        word: "fear",
        clues: [
          "A shadow without a shape",
          "What tells you that something matters",
          "The mind's alarm system"
        ],
        relatedWords: ["terror", "dread", "anxiety", "worry", "panic"],
        emotionalTags: ["dark", "protective", "intense"],
        category: "emotion"
      },
      {
        word: "hope",
        clues: [
          "The thing with feathers that perches in the soul",
          "It insists on possibility despite everything",
          "Tomorrow's promise made today"
        ],
        relatedWords: ["wish", "dream", "faith", "optimism", "trust"],
        emotionalTags: ["warm", "light", "resilient"],
        category: "emotion"
      },
      {
        word: "trust",
        clues: [
          "Giving someone the power to hurt you, believing they won't",
          "The leap before the landing",
          "Faith without religion"
        ],
        relatedWords: ["faith", "confidence", "reliance", "belief", "dependence"],
        emotionalTags: ["vulnerable", "warm", "courageous"],
        category: "emotion"
      },
      {
        word: "anger",
        clues: [
          "A fire that burns from inside",
          "Love's bodyguard",
          "The body saying 'no' in capital letters"
        ],
        relatedWords: ["rage", "fury", "ire", "wrath", "resentment"],
        emotionalTags: ["hot", "intense", "protective"],
        category: "emotion"
      },
      {
        word: "joy",
        clues: [
          "Happiness that rises",
          "The sun breaking through",
          "What makes you lighter than air"
        ],
        relatedWords: ["delight", "bliss", "happiness", "elation", "glee"],
        emotionalTags: ["warm", "light", "energetic"],
        category: "emotion"
      },
      {
        word: "grief",
        clues: [
          "Love with nowhere to go",
          "The price you pay for caring",
          "A heavy coat you can't take off"
        ],
        relatedWords: ["sorrow", "mourning", "loss", "sadness", "pain"],
        emotionalTags: ["melancholic", "heavy", "inevitable"],
        category: "emotion"
      },
      {
        word: "wonder",
        clues: [
          "The beginning of understanding",
          "Curiosity holding its breath",
          "When the ordinary becomes extraordinary"
        ],
        relatedWords: ["awe", "amazement", "marvel", "astonishment", "surprise"],
        emotionalTags: ["warm", "expansive", "contemplative"],
        category: "emotion"
      },
      {
        word: "time",
        clues: [
          "The only resource you can't save",
          "It heals everything and kills everything",
          "The river that flows only one way"
        ],
        relatedWords: ["moment", "duration", "era", "age", "period"],
        emotionalTags: ["inevitable", "mysterious", "relentless"],
        category: "abstract"
      },
      {
        word: "change",
        clues: [
          "The only thing that doesn't change",
          "What happens while you're making other plans",
          "The universe's favorite game"
        ],
        relatedWords: ["transformation", "shift", "alteration", "mutation", "variation"],
        emotionalTags: ["inevitable", "transformative", "uncertain"],
        category: "abstract"
      },
      {
        word: "balance",
        clues: [
          "The point between falling and flying",
          "All things in their right proportion",
          "Stillness in motion"
        ],
        relatedWords: ["equilibrium", "harmony", "stability", "poise", "rest"],
        emotionalTags: ["calm", "stable", "contemplative"],
        category: "abstract"
      },
      {
        word: "chaos",
        clues: [
          "Order waiting to happen",
          "The universe before it makes up its mind",
          "Too many things happening at once"
        ],
        relatedWords: ["disorder", "confusion", "turmoil", "entropy", "mess"],
        emotionalTags: ["intense", "uncertain", "overwhelming"],
        category: "abstract"
      },
      {
        word: "rhythm",
        clues: [
          "Time made visible through motion",
          "The heartbeat of any activity",
          "Pattern that feels like inevitability"
        ],
        relatedWords: ["beat", "pulse", "cadence", "tempo", "pattern"],
        emotionalTags: ["rhythmic", "natural", "grounding"],
        category: "abstract"
      },
      {
        word: "secret",
        clues: [
          "A truth that costs something to tell",
          "Knowledge that wants to stay hidden",
          "The space between knowing and telling"
        ],
        relatedWords: ["mystery", "hidden", "concealed", "private", "confidential"],
        emotionalTags: ["mysterious", "intimate", "heavy"],
        category: "abstract"
      },
      {
        word: "boundary",
        clues: [
          "Where I end and you begin",
          "A line that says 'no' so you can say 'yes' to something else",
          "The edge of safe"
        ],
        relatedWords: ["limit", "border", "edge", "barrier", "division"],
        emotionalTags: ["protective", "clear", "defining"],
        category: "abstract"
      },
      {
        word: "freedom",
        clues: [
          "The luxury of choosing your constraints",
          "Not doing whatever you want, but wanting what you do",
          "The space between yourself and your circumstances"
        ],
        relatedWords: ["liberty", "independence", "autonomy", "release", "choice"],
        emotionalTags: ["expansive", "light", "precious"],
        category: "abstract"
      },
      {
        word: "pattern",
        clues: [
          "Chaos that learned to behave",
          "A shape that repeats across different materials",
          "The grammar of how things fit together"
        ],
        relatedWords: ["design", "motif", "structure", "arrangement", "template"],
        emotionalTags: ["orderly", "comforting", "revealing"],
        category: "abstract"
      },
      {
        word: "mystery",
        clues: [
          "A question that matters more than the answer",
          "The space between not knowing and knowing",
          "What keeps curiosity alive"
        ],
        relatedWords: ["enigma", "puzzle", "secret", "riddle", "unknown"],
        emotionalTags: ["mysterious", "expansive", "contemplative"],
        category: "abstract"
      },
      {
        word: "story",
        clues: [
          "The only way we survive time",
          "A series of events transformed into meaning",
          "Facts arranged to reveal truth"
        ],
        relatedWords: ["narrative", "tale", "account", "chronicle", "history"],
        emotionalTags: ["revealing", "connecting", "meaningful"],
        category: "abstract"
      },
      {
        word: "truth",
        clues: [
          "What remains when you stop pretending",
          "A mirror that doesn't flatter",
          "The only thing that can set you free"
        ],
        relatedWords: ["fact", "reality", "honesty", "veracity", "authenticity"],
        emotionalTags: ["clear", "revealing", "sometimes harsh"],
        category: "abstract"
      },
      {
        word: "grace",
        clues: [
          "Beauty that doesn't demand attention",
          "Strength wrapped in gentleness",
          "The undeserved gift"
        ],
        relatedWords: ["elegance", "mercy", "favor", "blessing", "charm"],
        emotionalTags: ["gentle", "warm", "transcendent"],
        category: "abstract"
      },
      {
        word: "courage",
        clues: [
          "Not the absence of fear, but acting despite it",
          "The strength to be vulnerable",
          "What you do when you're scared but do it anyway"
        ],
        relatedWords: ["bravery", "valor", "fearlessness", "heroism", "nerve"],
        emotionalTags: ["warm", "strong", "transformative"],
        category: "abstract"
      },
      {
        word: "kindness",
        clues: [
          "Love made visible in small ways",
          "Strength that chooses gentleness",
          "The only thing that multiplies when divided"
        ],
        relatedWords: ["compassion", "benevolence", "goodness", "care", "mercy"],
        emotionalTags: ["warm", "gentle", "healing"],
        category: "abstract"
      },
      {
        word: "loneliness",
        clues: [
          "The ache of being unseen",
          "A room full of people but no one to talk to",
          " solitude that didn't ask permission"
        ],
        relatedWords: ["isolation", "solitude", "aloneness", "separation", "detachment"],
        emotionalTags: ["melancholic", "cold", "ache"],
        category: "emotion"
      },
      {
        word: "patience",
        clues: [
          "The art of waiting without quitting",
          "Wisdom wearing a watch",
          "What you need when you want it now"
        ],
        relatedWords: ["endurance", "tolerance", "forbearance", "calm", "persistence"],
        emotionalTags: ["calm", "steady", "quiet"],
        category: "abstract"
      },
      {
        word: "regret",
        clues: [
          "The pain of knowing better too late",
          "A ghost that follows you home",
          "Wisdom that costs something"
        ],
        relatedWords: ["remorse", "sorrow", "guilt", "penitence", "rue"],
        emotionalTags: ["melancholic", "heavy", "bittersweet"],
        category: "emotion"
      },
      {
        word: "serendipity",
        clues: [
          "Finding what you didn't know you were looking for",
          "Happy accident",
          "When the universe surprises you with something good"
        ],
        relatedWords: ["luck", "fortune", "chance", "fate", "blessing"],
        emotionalTags: ["warm", "surprising", "delightful"],
        category: "abstract"
      },
      {
        word: "imagination",
        clues: [
          "The only weapon in the world against reality",
          "Seeing what isn't there yet",
          "The mind's rehearsal studio"
        ],
        relatedWords: ["creativity", "vision", "invention", "fantasy", "dream"],
        emotionalTags: ["expansive", "creative", "playful"],
        category: "abstract"
      },
      {
        word: "emptiness",
        clues: [
          "Full of nothing",
          "Space waiting to be filled",
          "The echo of what was"
        ],
        relatedWords: ["void", "vacuum", "hollowness", "space", "nothingness"],
        emotionalTags: ["cold", "melancholic", "contemplative"],
        category: "abstract"
      },
      {
        word: "connection",
        clues: [
          "The bridge between two souls",
          "Recognition in another",
          "The spark that jumps the gap"
        ],
        relatedWords: ["bond", "link", "relationship", "tie", "attachment"],
        emotionalTags: ["warm", "meaningful", "alive"],
        category: "abstract"
      }
    ];

    // Simple validation: must be 2+ letters, alphabetic only
    this.minWordLength = 2;
  }

  /**
   * Select a random word from the database
   * @returns {Object} Random word object
   */
  selectRandomWord() {
    const randomIndex = Math.floor(Math.random() * this.words.length);
    return this.words[randomIndex];
  }

  /**
   * Basic word validation
   * @param {string} word - Word to validate
   * @returns {boolean} True if valid
   */
  isValidWord(word) {
    if (!word || typeof word !== 'string') return false;

    const trimmed = word.trim().toLowerCase();

    // Check minimum length
    if (trimmed.length < this.minWordLength) return false;

    // Check alphabetic only (no numbers, symbols)
    if (!/^[a-z]+$/.test(trimmed)) return false;

    return true;
  }

  /**
   * Check if guess matches target word
   * @param {string} guess - Player's guess
   * @param {Object} targetWord - Target word object
   * @returns {boolean} True if correct
   */
  isCorrect(guess, targetWord) {
    if (!guess || !targetWord) return false;

    return guess.toLowerCase().trim() === targetWord.word.toLowerCase();
  }

  /**
   * Get word object by word string
   * @param {string} word - Word to find
   * @returns {Object|null} Word object or null
   */
  getWord(word) {
    return this.words.find(w => w.word.toLowerCase() === word.toLowerCase()) || null;
  }
}
