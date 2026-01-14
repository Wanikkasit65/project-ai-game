# Implementation Plan

**Project:** Almost That Word - A Contemplative Word Guessing Game

**Last Updated:** 2025-01-13 (Redesigned for Vanilla JS; removed Phaser RPG setup)

---

## Development Phases Overview

| Phase | Focus | Deliverable |
|-------|-------|-------------|
| **Phase 0** | Project Reset | Remove Phaser, set up new structure |
| **Phase 1** | Foundation & Core Loop | Playable prototype with basic guessing |
| **Phase 2** | Feedback Engine | Nuanced, interpretive responses |
| **Phase 3** | Content & Word Database | 50-100 curated words |
| **Phase 4** | Polish & Atmosphere | Contemplative mood and visual design |
| **Phase 5** | Testing & Iteration | Refined, ready-to-deploy game |

---

## Phase 0: Project Reset (Prerequisite)

**Goal:** Remove Phaser RPG setup and prepare for word game architecture.

**This phase resolves the critical tech stack mismatch identified in the original project.**

### Step 0.1: Remove Phaser Dependencies
```bash
npm uninstall phaser
```

### Step 0.2: Clean Up Old Files
Delete the following files/directories:
- `src/scenes/BootScene.js`
- `src/scenes/TitleScene.js`
- `src/scenes/GameScene.js`
- `src/scenes/` (entire directory)
- `src/assets/` (entire directory)
- `src/main.js` (replace with new version)

### Step 0.3: Create New Directory Structure
```
src/
├── main.js              # New entry point
├── GameManager.js       # Central coordinator
├── GameState.js         # Session state
├── systems/
│   ├── WordEngine.js
│   ├── FeedbackEngine.js
│   └── UIManager.js
├── data/
│   ├── words.js
│   └── responses.js
└── styles/
    └── main.css
```

### Step 0.4: Create Basic HTML Structure
Create `index.html` with:
- View containers: `#start-view`, `#game-view`, `#end-view`
- Link to `src/styles/main.css`
- Script module for `src/main.js`

### Step 0.5: Update Project Documentation
- Update `CLAUDE.md` to remove Phaser-specific guidance
- Update `vite.config.js` if needed

**Deliverable:** Clean project structure ready for word game implementation

---

## Phase 1: Foundation & Basic Game Loop

**Goal:** Create a playable word-guessing prototype with basic feedback.

### Step 1.1: HTML Structure & CSS Base

**Tasks:**
1. Create `index.html` with three view containers:
   - `#start-view`: Title, description, "Begin" button
   - `#game-view`: Input field, clue display, feedback area, guess history
   - `#end-view`: Word reveal, guess count, "Play Again" button

2. Create `src/styles/main.css` with:
   - Muted, contemplative color palette
   - Clean, focused layout
   - Responsive design for mobile
   - `.view` class for sections
   - `.hidden` utility class

**Color Palette Example:**
```css
:root {
  --bg-color: #f5f2ed;          /* Warm off-white */
  --text-color: #2c2c2c;        /* Dark gray, not black */
  --accent-color: #8b7355;      /* Earthy brown */
  --secondary-color: #6b8e8b;   /* Muted sage */
  --error-color: #a05a5a;       /* Muted red */
}
```

### Step 1.2: Core JavaScript Setup

**Create `src/GameState.js`:**
```javascript
export class GameState {
  constructor() {
    this.currentWord = null;
    this.guesses = [];
    this.guessCount = 0;
    this.usedResponses = new Set();
    this.gameStatus = 'idle'; // 'idle' | 'playing' | 'ended'
  }

  startNewGame(word) { /* ... */ }
  addGuess(word, response) { /* ... */ }
  endGame() { /* ... */ }
}
```

**Create `src/main.js`:**
```javascript
import { GameManager } from './GameManager.js';

const game = new GameManager();
game.init();
```

### Step 1.3: Basic Game Flow

**Create `src/GameManager.js`:**
- Implement view transitions (`showView('start' | 'game' | 'end')`)
- Handle Start → Game → End → Start loop
- Coordinate between systems

**Create `src/systems/UIManager.js`:**
- DOM element references
- View switching logic
- Basic event listeners (buttons)

### Step 1.4: Minimal Word Engine

**Create `src/systems/WordEngine.js`:**
- Hardcode 10 test words:
  ```javascript
  const TEST_WORDS = [
    {
      word: "silence",
      clues: ["It speaks without words"],
      relatedWords: ["quiet", "peace"],
      category: "abstract"
    },
    // ... 9 more
  ];
  ```
- Implement `selectRandomWord()`
- Implement `isValidWord(guess)` - basic validation (length, characters)
- Implement `isCorrect(guess)` - case-insensitive match

### Step 1.5: Basic Input & Feedback

**Update `src/systems/UIManager.js`:**
- Capture input field value
- Handle Enter key
- Call `gameManager.submitGuess(guess)`

**Update `src/GameManager.js`:**
- Implement `submitGuess(guess)`:
  1. Validate via WordEngine
  2. Check if correct
  3. Show basic feedback ("Correct!" or "Try again")
  4. Update guess history
  5. Show EndView if correct

**Deliverable:** A working game where you can guess words with basic correct/incorrect feedback

---

## Phase 2: The Feedback Engine (Heart of the Game)

**Goal:** Implement nuanced, interpretive responses that feel human, not mechanical.

### Step 2.1: Word Metadata Structure

**Update test words in `src/systems/WordEngine.js`:**

Add metadata to each word:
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

### Step 2.2: Feedback Analysis System

**Create `src/systems/FeedbackEngine.js`:**

Implement `analyzeGuess(guess, targetWord)`:

```javascript
analyzeGuess(guess, targetWord) {
  const guessLower = guess.toLowerCase();

  // Check exact match
  if (guessLower === targetWord.word.toLowerCase()) {
    return { distance: 'exact' };
  }

  // Check if in related words
  if (targetWord.relatedWords.includes(guessLower)) {
    return { distance: 'veryClose' };
  }

  // Check category match
  if (this.categoryMatches(guess, targetWord)) {
    return { distance: 'related' };
  }

  // Check emotional tag match
  if (this.emotionalTagsMatch(guess, targetWord)) {
    return { distance: 'emotional' };
  }

  // Default: far
  return { distance: 'far' };
}
```

### Step 2.3: Response Templates

**Create `src/data/responses.js`:**

```javascript
export const RESPONSES = {
  exactMatch: [
    "Yes. That's the word.",
    "Exactly.",
    "You found it."
  ],

  veryClose: [
    "You're touching the edge of it.",
    "Almost there.",
    "You can feel it from here.",
    "The shape is right, the name is wrong."
  ],

  close: [
    "You're circling the idea, not landing on it.",
    "Getting warmer.",
    "You're in the neighborhood."
  ],

  related: [
    "You're in the right forest.",
    "Same family, different branch.",
    "You're thinking about it the right way."
  ],

  emotional: [
    "Warmer. Think softer.",
    "That word feels colder than I meant.",
    "More emotion, less logic."
  ],

  far: [
    "That's somewhere else entirely.",
    "You're looking in the wrong direction.",
    "That's a different thought."
  ]
};
```

### Step 2.4: Response Generation with Repetition Prevention

**Update `src/systems/FeedbackEngine.js`:**

```javascript
generateResponse(analysis, gameState) {
  const category = this.mapDistanceToCategory(analysis.distance);
  const availableResponses = this.getUnusedResponses(
    category,
    gameState.usedResponses
  );

  if (availableResponses.length === 0) {
    // All responses used, reset and pick randomly
    gameState.usedResponses.clear();
    return this.pickRandom(category);
  }

  const response = this.pickRandom(availableResponses);
  gameState.usedResponses.add(response);
  return response;
}
```

**Deliverable:** The game now gives thoughtful, varied responses like *"You're circling the idea, not landing on it."*

---

## Phase 3: Content & Word Database

**Goal:** Build a curated word list with rich metadata.

### Step 3.1: Define Word Selection Criteria

Words should be:
- **Emotionally resonant** - evoke feelings or memories
- **Interpretable** - multiple valid angles to approach from
- **Not technical** - avoid jargon, obscure terms
- **Mix of concrete and abstract** - tangible and conceptual
- **Avoid:** Proper nouns, numbers, overly common words (the, and), profanity

### Step 3.2: Create Word Database

**Create `src/data/words.js`:**

```javascript
export const WORD_DATABASE = [
  {
    word: "silence",
    clues: [
      "It speaks without words",
      "It arrives when everything leaves",
      "You can hear it in an empty room"
    ],
    relatedWords: ["quiet", "peace", "stillness", "hush", "calm", "tranquility"],
    emotionalTags: ["calm", "neutral", "introspective"],
    category: "abstract",
    difficulty: "medium"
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
    category: "emotion",
    difficulty: "medium"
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
    category: "physical",
    difficulty: "easy"
  },

  // ... continue to 50-100 words
];
```

**Word Categories:**
- Emotion: longing, joy, grief, anger, hope...
- Abstract: silence, time, memory, thought...
- Physical: shadow, breath, gravity, echo...
- Nature: rain, wind, forest, tide...

### Step 3.3: Word Validation

**Implement dictionary checking in `src/systems/WordEngine.js`:**

**Option A: Simple (Recommended for MVP)**
- Include a word list of ~20k common English words
- Check if guess is in the list

**Option B: API (More robust, adds dependency)**
- Use Datamuse API: `https://api.datamuse.com/words?sp=guess&md=d`
- Or Dictionary API: `https://api.dictionaryapi.dev/api/v2/entries/en/<word>`

```javascript
async isValidWord(guess) {
  // Option A: Check against local word list
  return this.commonWords.has(guess.toLowerCase());

  // Option B: API call
  // const response = await fetch(`https://api.datamuse.com/words?sp=${guess}&md=d`);
  // const data = await response.json();
  // return data.length > 0 && data[0].word.toLowerCase() === guess.toLowerCase();
}
```

**Deliverable:** Rich word database with 50-100 words and validation system

---

## Phase 4: Polish & Atmosphere

**Goal:** Create the contemplative, intimate mood.

### Step 4.1: Visual Refinement

**Update `src/styles/main.css`:**

**Typography:**
- Import Google Font (optional): Cormorant Garamond (serif), Inter (sans)
- Generous line-height and letter-spacing
- Large, breathable headings

```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Inter:wght@300;400&display=swap');

h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 3rem;
  letter-spacing: 0.05em;
}

body {
  font-family: 'Inter', sans-serif;
  font-weight: 300;
  line-height: 1.6;
}
```

**Layout:**
- Centered content with max-width
- Generous padding and whitespace
- Subtle borders or shadows (no harsh lines)

### Step 4.2: Subtle Animations

**Add to `src/styles/main.css`:**

```css
.view {
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.view.active {
  opacity: 1;
  transform: translateY(0);
}

.feedback {
  animation: fadeIn 0.8s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

### Step 4.3: Response Timing

**Update `src/systems/UIManager.js`:**

Add intentional delay for responses (feels thoughtful):

```javascript
async showFeedback(feedback) {
  // Clear previous feedback
  this.feedbackDisplay.textContent = '';

  // Wait 300-500ms (feels thoughtful, not instant)
  await this.delay(400);

  // Typewriter effect (optional, slow reveal)
  this.feedbackDisplay.textContent = feedback;
}

delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

### Step 4.4: Quality of Life Features

**Keyboard Shortcuts:**
- Enter to submit guess
- Escape to give up
- Focus input automatically

**Guess History Display:**
```javascript
// In UIManager
addGuessToHistory(guess, response) {
  const item = document.createElement('div');
  item.className = 'history-item';
  item.innerHTML = `
    <span class="guess-word">${guess}</span>
    <span class="guess-response">${response}</span>
  `;
  this.historyContainer.prepend(item);
}
```

**Give Up Button:**
- Shows the word
- Displays total guesses
- "Play Again" option

### Step 4.5: Audio (Optional)

**If adding sound:**
- Subtle ambient background (can be muted)
- Soft click sounds for input
- Gentle chime for correct guess
- **Avoid:** Gamey sound effects, loud noises

**Deliverable:** Polished, atmospheric, playable game

---

## Phase 5: Testing & Iteration

**Goal:** Refine based on actual play.

### Step 5.1: Play Testing

**Test with 5-10 players. Gather feedback on:**
- Clue quality (confusing? too revealing?)
- Response helpfulness (do they guide?)
- Overall mood/tone (contemplative? frustrating?)
- Frustration points (what made them quit?)

**Questions to ask:**
1. Did you feel like you were "close" even when wrong?
2. Were the responses helpful or confusing?
3. Did the mood feel contemplative?
4. What would make you want to play again?

### Step 5.2: Content Tuning

Based on feedback:
- Improve confusing clues
- Add more response variations for repetitive categories
- Balance word difficulty
- Remove words that don't work

### Step 5.3: Performance & Accessibility

**Performance:**
- Test on mobile devices
- Check bundle size (target: <100KB)
- Ensure fast load times

**Accessibility:**
- Keyboard navigation works
- Screen reader compatible (semantic HTML)
- Color contrast meets WCAG AA
- Focus indicators visible

**Browser Testing:**
- Chrome, Firefox, Safari, Edge
- iOS Safari, Android Chrome

**Deliverable:** Refined, tested, ready-to-deploy game

---

## Deployment (Optional)

### Step 6.1: Build for Production

```bash
npm run build
```

### Step 6.2: Deploy to Static Hosting

**Options:**
- **Netlify:** `netlify deploy --prod`
- **Vercel:** `vercel deploy`
- **GitHub Pages:** Push to `gh-pages` branch

### Step 6.3: Set Up Custom Domain (Optional)

- Purchase domain
- Configure DNS records
- Set up SSL (automatic on most platforms)

---

## Post-Launch Considerations

### Future Features (Beyond MVP)

1. **Daily Word Mode** - Like Wordle, one word per day
2. **Hint System** - Progressive clue reveals
3. **Themes/Categories** - Choose emotion words, nature words, etc.
4. **Multiplayer/Async** - Share your guessing journey
5. **Statistics (Light)** - Total games, average guesses - no gamification pressure
6. **Favorites** - Save memorable words/responses

### Metrics to Track

- Play session length
- Average guesses per game
- Give-up rate
- Return player rate

---

## Implementation Checklist

### Phase 0: Project Reset
- [ ] Uninstall Phaser
- [ ] Delete old scene files
- [ ] Create new directory structure
- [ ] Create basic HTML structure
- [ ] Update CLAUDE.md

### Phase 1: Foundation
- [ ] HTML with view containers
- [ ] CSS base (colors, layout)
- [ ] GameState class
- [ ] GameManager class
- [ ] UIManager class (view transitions)
- [ ] WordEngine (10 test words)
- [ ] Basic input handling
- [ ] Basic correct/incorrect feedback

### Phase 2: Feedback Engine
- [ ] Word metadata structure (clues, relatedWords, tags)
- [ ] FeedbackEngine class
- [ ] Guess analysis logic
- [ ] Response templates (responses.js)
- [ ] Repetition prevention

### Phase 3: Content
- [ ] Word database (50-100 words)
- [ ] Word validation system
- [ ] Rich metadata for all words

### Phase 4: Polish
- [ ] Typography refinements
- [ ] Subtle animations
- [ ] Response timing delays
- [ ] Guess history display
- [ ] Give up functionality
- [ ] Mobile responsive
- [ ] Optional audio

### Phase 5: Testing
- [ ] Play testing (5-10 players)
- [ ] Content tuning based on feedback
- [ ] Performance optimization
- [ ] Accessibility audit
- [ ] Cross-browser testing
- [ ] Mobile testing

### Phase 6: Deployment
- [ ] Production build
- [ ] Deploy to hosting
- [ ] Optional: custom domain

---

## Estimated Complexity

| Phase | Files | Complexity | Notes |
|-------|-------|------------|-------|
| Phase 0 | ~10 files | Low | Clean up and setup |
| Phase 1 | ~5 files | Low | Basic game loop |
| Phase 2 | ~3 files | Medium | Core feedback logic |
| Phase 3 | ~1 file | Low | Content creation |
| Phase 4 | ~2 files | Medium | Polish and refinement |
| Phase 5 | ~5 files | Medium | Testing and iteration |

**Total Files:** ~26
**Total Phases:** 6 (Phase 0 is prerequisite)

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Tech stack complexity | Use Vanilla JS, no framework overhead |
| Word database scope | Start with 20 words, expand gradually |
| Feedback quality | Manual metadata first, iterate based on testing |
| API dependency | Use local word list for MVP, API optional |
| Scope creep | Focus on MVP first, defer features |
| Performance | Bundle size monitoring, lazy load word database |

---

## Success Criteria

The implementation is successful when:

1. **Playable:** Complete game loop from start to end
2. **Contemplative Mood:** Visuals and tone match design document
3. **Nuanced Feedback:** Responses feel human, not mechanical
4. **Content Depth:** 50+ words with varied clues
5. **Responsive:** Works on mobile and desktop
6. **Accessible:** Keyboard navigation, screen reader compatible
7. **Performance:** Fast load, instant responses
