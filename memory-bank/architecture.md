# Architecture

**Project:** Almost That Word - A Contemplative Word Guessing Game

**Last Updated:** 2025-01-13 (Redesigned for word game; removed Phaser RPG setup)

---

## Tech Stack Decision

### Critical Change: Remove Phaser, Use Vanilla JavaScript

The previous architecture configured Phaser 3 for a Pixel Art RPG, but the game design is for a contemplative word guessing game. This is a fundamental mismatch.

**New Stack:**
- **Vanilla JavaScript (ES6+)** - No framework overhead
- **Vite** - Fast dev server and bundling
- **Plain HTML/CSS** - Full control for contemplative mood
- **localStorage (optional)** - Simple persistence

**Why This Change:**
| Factor | Phaser (RPG Setup) | Vanilla JS |
|--------|-------------------|------------|
| Use Case | Action games, sprites, physics | Text-based UI |
| Bundle Size | ~500KB+ | <50KB |
| Accessibility | Poor for screen readers | Native HTML |
| Styling | Canvas-based | Full CSS control |
| State Management | Game loop overhead | Simple object |

---

## High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      Browser (Vite Dev Server)                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    index.html                            │   │
│  │  • Single-page application structure                    │   │
│  │  • View containers: #start-view, #game-view, #end-view  │   │
│  │  • Google Fonts import (optional)                       │   │
│  └─────────────────────────────────────────────────────────┘   │
│                           ↓                                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    Game Manager                          │   │
│  │  (src/GameManager.js)                                    │   │
│  │  • Orchestrates view transitions                         │   │
│  │  • Holds global game state                               │   │
│  │  • Coordinates between systems                           │   │
│  │  • Entry point for game flow                             │   │
│  └─────────────────────────────────────────────────────────┘   │
│                           ↓                                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    Core Systems                          │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │                                                          │   │
│  │  ┌────────────────┐  ┌─────────────────┐  ┌───────────┐ │   │
│  │  │  WordEngine    │  │ FeedbackEngine  │  │UIManager  │ │   │
│  │  │                │  │                 │  │           │ │   │
│  │  │ • Select word  │  │ • Analyze guess │  │ • DOM     │ │   │
│  │  │ • Validate     │  │ • Generate      │  │   updates │ │   │
│  │  │   input        │  │   response      │  │ • Event   │ │   │
│  │  │ • Provide      │  │ • Track         │  │   handling│ │   │
│  │  │   clues        │  │   used responses│  │ • Focus   │ │   │
│  │  │                │  │ • Prevent       │  │   mgmt    │ │   │
│  │  │                │  │   repetition    │  │           │ │   │
│  │  └────────────────┘  └─────────────────┘  └───────────┘ │   │
│  │                                                          │   │
│  └─────────────────────────────────────────────────────────┘   │
│                           ↓                                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    Data Layer                            │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │                                                          │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │  WordDatabase (src/data/words.js)                 │   │   │
│  │  │  • 50-100 curated words                           │   │   │
│  │  │  • Each word has:                                 │   │   │
│  │  │    - word: string                                 │   │   │
│  │  │    - clues: string[] (3-5 vague hints)           │   │   │
│  │  │    - relatedWords: string[] (for semantic match) │   │   │
│  │  │    - emotionalTags: string[] (warm, cold, etc.)  │   │   │
│  │  │    - category: string (domain)                    │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  │                                                          │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │  ResponseBank (src/data/responses.js)             │   │   │
│  │  │  • Response templates by category:                │   │   │
│  │  │    - exactMatch: "Yes. That's the word."          │   │   │
│  │  │    - veryClose: "You're touching the edge."       │   │   │
│  │  │    - close: "You're circling it."                 │   │   │
│  │  │    - related: "You're in the right forest."       │   │   │
│  │  │    - far: "That's somewhere else entirely."       │   │   │
│  │  │    - emotional: "Warmer. Think softer."           │   │   │
│  │  │  • Multiple variations per category               │   │   │
│  │  │  • Template placeholders: {emotion}, {quality}    │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  │                                                          │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │  GameState (src/GameState.js)                     │   │   │
│  │  │  • currentWord: Word object                       │   │   │
│  │  │  • guesses: Guess[]                               │   │   │
│  │  │  • guessCount: number                             │   │   │
│  │  │  • usedResponses: string[]                        │   │   │
│  │  │  • gameStatus: 'idle' | 'playing' | 'ended'      │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  │                                                          │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Specifications

### 1. GameManager (src/GameManager.js)

**Responsibility:** Central coordinator for the entire game lifecycle.

```javascript
class GameManager {
  // Game flow orchestration
  startGame()
  submitGuess(guess)
  giveUp()
  restartGame()

  // View management
  showView(viewName)  // 'start' | 'game' | 'end'

  // System coordination
  wordEngine
  feedbackEngine
  uiManager
  gameState
}
```

---

### 2. WordEngine (src/systems/WordEngine.js)

**Responsibility:** Word selection, validation, and clue delivery.

```javascript
class WordEngine {
  // Word selection
  selectRandomWord()  // From word database

  // Clue management
  getCurrentClue()
  getNextClue()       // Progressive hints
  getAllClues()

  // Validation
  isValidWord(guess)  // Is it a real word?
  isCorrect(guess)    // Exact match check
  findRelatedWords(guess)  // Related word matches
}
```

**Key Methods:**
- `selectRandomWord()` - Randomly picks from word database
- `isValidWord(guess)` - Checks against dictionary/word list
- `isCorrect(guess)` - Case-insensitive exact match
- `getWordMetadata(word)` - Returns tags, category, related words

---

### 3. FeedbackEngine (src/systems/FeedbackEngine.js)

**Responsibility:** Analyze guesses and generate nuanced, human-like responses.

```javascript
class FeedbackEngine {
  // Guess analysis
  analyzeGuess(guess, targetWord)
  // Returns: {
  //   distance: 'exact' | 'veryClose' | 'close' | 'related' | 'far',
  //   emotionalMatch: boolean,
  //   categoryMatch: boolean,
  //   letterSimilarity: number
  // }

  // Response generation
  generateResponse(analysis)
  // Returns: thoughtful, varied response string

  // Repetition prevention
  markResponseUsed(responseId)
  getUnusedResponses(category)
}
```

**Analysis Logic:**

| Condition | Response Type | Example |
|-----------|--------------|---------|
| Exact match | `exactMatch` | "Yes. That's the word." |
| In relatedWords | `veryClose` | "You're touching the edge of it." |
| Same category | `related` | "You're in the right forest." |
| Emotional tag match | `emotional` | "Warmer. But think softer." |
| None match | `far` | "That's somewhere else entirely." |

---

### 4. UIManager (src/systems/UIManager.js)

**Responsibility:** All DOM manipulation and event handling.

```javascript
class UIManager {
  // View transitions
  showStartView()
  showGameView()
  showEndView()

  // Display updates
  updateClue(clueText)
  updateFeedback(feedbackText)
  addGuessToHistory(guess, response)
  revealWord(word, guessCount)

  // Input handling
  setupInputListener(callback)
  clearInput()
  focusInput()

  // Event handlers
  onSubmit(callback)
  onGiveUp(callback)
  onPlayAgain(callback)
}
```

---

### 5. GameState (src/GameState.js)

**Responsibility:** Track current session data.

```javascript
class GameState {
  // State
  currentWord      // Word object
  guesses          // Array of {word, response, timestamp}
  guessCount       // number
  usedResponses    // Set of response IDs
  gameStatus       // 'idle' | 'playing' | 'ended'

  // Methods
  startNewGame(word)
  addGuess(word, response)
  endGame()

  // Query
  hasUsedResponse(responseId)
  getGuessCount()
}
```

---

## Data Structures

### Word Schema

```javascript
{
  word: "silence",
  clues: [
    "It speaks without words",
    "It arrives when everything leaves",
    "You can hear it in an empty room"
  ],
  relatedWords: ["quiet", "peace", "stillness", "hush", "calm"],
  emotionalTags: ["calm", "neutral", "introspective"],
  category: "abstract",
  difficulty: "medium"
}
```

### Response Schema

```javascript
{
  category: "close",
  responses: [
    "You're circling the idea, not landing on it.",
    "Almost there, but not quite.",
    "You can feel it from here.",
    "The shape is right, the name is wrong."
  ]
}
```

### Guess Schema

```javascript
{
  word: "quiet",
  response: "You're in the right forest.",
  timestamp: Date.now(),
  wasCorrect: false
}
```

---

## Data Flow: Typical Guess Cycle

```
1. Player types "quiet" and presses Enter
   ↓
2. UIManager captures input → GameManager.submitGuess("quiet")
   ↓
3. GameManager → WordEngine.isValidWord("quiet")
   ↓ (true)
4. GameManager → FeedbackEngine.analyzeGuess("quiet", "silence")
   ↓
   FeedbackEngine checks:
   - Exact match? No
   - In relatedWords? Yes → distance = 'veryClose'
   - Same category? Maybe
   - Emotional tag match? Yes (calm)
   ↓
5. FeedbackEngine.generateResponse(analysis)
   ↓
   Selects from ResponseBank['veryClose']
   Checks usedResponses, picks unused variation
   Returns: "You're touching the edge of it."
   ↓
6. GameManager → GameState.addGuess("quiet", response)
   ↓
7. GameManager → UIManager.addGuessToHistory("quiet", response)
   ↓
8. UIManager updates DOM, clears input, focuses input
   ↓
9. Game continues, waiting for next guess
```

---

## HTML Structure (index.html)

```html
<body>
  <div id="app">
    <!-- Start View -->
    <div id="start-view" class="view">
      <h1>Almost That Word</h1>
      <p class="description">Guess the word from a clue. Wrong guesses reveal understanding.</p>
      <button id="start-btn">Begin</button>
    </div>

    <!-- Game View -->
    <div id="game-view" class="view hidden">
      <div id="clue-display" class="clue"></div>
      <input id="guess-input" type="text" placeholder="Your guess..." autocomplete="off">
      <div id="feedback-display" class="feedback"></div>
      <div id="guess-history" class="history"></div>
      <button id="give-up-btn">Give Up</button>
    </div>

    <!-- End View -->
    <div id="end-view" class="view hidden">
      <h2>The word was: <span id="reveal-word"></span></h2>
      <p>You guessed <span id="guess-count"></span> times.</p>
      <button id="play-again-btn">Play Again</button>
    </div>
  </div>
</body>
```

---

## CSS Design Philosophy

**Mood:** Contemplative, intimate, quiet

**Color Palette:**
- Background: Soft, muted (warm grays, off-white)
- Text: Dark gray (not pure black)
- Accent: Subtle earth tones (sage, terracotta, slate)
- No: Bright primary colors, neons, "gamey" colors

**Typography:**
- Headings: Serif or humanist sans-serif (personality)
- Body: Clean, readable sans-serif
- Size: Generous, breathing room

**Animations:**
- Subtle fades (300-500ms)
- No: Bounce, shake, flashy effects
- Transitions feel thoughtful, not instant

---

## Pending Architecture Decisions

### Resolved
- ✅ **Framework:** Vanilla JS (removed Phaser)

### To Be Decided

- [ ] **Word Database Format:** JSON import vs. JS object vs. API
- [ ] **Word Validation:**
  - Option A: Include 20k common words in bundle
  - Option B: Use free API (Datamuse, Dictionary API)
  - Option C: Simple validation (length, characters)
- [ ] **Semantic Analysis:**
  - Option A: Manual metadata (relatedWords, tags)
  - Option B: Word embedding API (Word2Vec, GloVe)
  - Option C: Hybrid (manual + simple heuristics)
- [ ] **Persistence:**
  - localStorage for: streak count, total games, favorite words?
- [ ] **Deployment:** Netlify, Vercel, or GitHub Pages

---

## File Organization

```
project/
├── index.html                  # Main HTML with view containers
├── src/
│   ├── main.js                 # Entry point (initialize GameManager)
│   ├── GameManager.js          # Central coordinator
│   ├── GameState.js            # Session state
│   ├── systems/
│   │   ├── WordEngine.js       # Word selection & validation
│   │   ├── FeedbackEngine.js   # Guess analysis & response
│   │   └── UIManager.js        # DOM & events
│   ├── data/
│   │   ├── words.js            # Word database (50-100 words)
│   │   └── responses.js        # Response templates
│   └── styles/
│       └── main.css            # Visual design
├── package.json
├── vite.config.js
└── CLAUDE.md                   # Updated project guidance
```

---

## Performance Considerations

- Bundle size target: <100KB (excluding fonts)
- No external API calls during gameplay (if possible)
- Instant view transitions
- Responsive on mobile devices
- Keyboard-first navigation
