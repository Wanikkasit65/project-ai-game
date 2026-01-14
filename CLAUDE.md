# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Almost That Word** - A contemplative word guessing game where players guess words from vague, poetic clues. Wrong guesses reveal understanding, not failure.

**Tech Stack:**
- Vanilla JavaScript (ES6+ modules)
- Vite (dev server & bundling)
- Plain HTML/CSS

**Core Philosophy:**
- Interpretation over accuracy
- Human, not mechanical responses
- Gentle tension, no punishment
- Introspective, contemplative mood

---

## Development Commands

- `npm run dev` - Start development server (http://localhost:5173)
- `npm run build` - Build for production (outputs to `dist/`)
- `npm run preview` - Preview production build locally

---

## Architecture

### Game Flow

**Start View** → **Game View** (guessing loop) → **End View** → **Start View**

### Core Components

```
src/
├── main.js              # Entry point - initializes GameManager
├── GameManager.js       # Central coordinator
├── GameState.js         # Session state management
├── systems/
│   ├── WordEngine.js    # Word selection & validation
│   ├── FeedbackEngine.js  # Guess analysis & response generation
│   └── UIManager.js     # DOM manipulation & events
├── data/
│   ├── words.js         # Word database with metadata
│   └── responses.js     # Response templates
└── styles/
    └── main.css         # Visual design
```

### Component Responsibilities

**GameManager** (`src/GameManager.js`)
- Orchestrates view transitions
- Coordinates between systems
- Handles game flow (start → play → end)

**GameState** (`src/GameState.js`)
- Tracks current word
- Stores guess history
- Manages used responses (prevents repetition)

**WordEngine** (`src/systems/WordEngine.js`)
- Selects random word from database
- Validates player guesses
- Provides clues for current word

**FeedbackEngine** (`src/systems/FeedbackEngine.js`)
- Analyzes guess vs. target word
- Generates nuanced, human-like responses
- Tracks used responses to avoid repetition

**UIManager** (`src/systems/UIManager.js`)
- DOM element references
- View switching (show/hide containers)
- Event listeners (buttons, input)
- Display updates (clue, feedback, history)

---

## HTML Structure

Single-page app with 3 view containers:

```html
<div id="app">
  <div id="start-view" class="view">
    <!-- Title, description, Begin button -->
  </div>

  <div id="game-view" class="view hidden">
    <div id="clue-display"></div>
    <input id="guess-input">
    <div id="feedback-display"></div>
    <div id="guess-history"></div>
    <button id="give-up-btn">Give Up</button>
  </div>

  <div id="end-view" class="view hidden">
    <h2>The word was: <span id="reveal-word"></span></h2>
    <p>You guessed <span id="guess-count"></span> times.</p>
    <button id="play-again-btn">Play Again</button>
  </div>
</div>
```

---

## Word Database Schema

Each word in `src/data/words.js`:

```javascript
{
  word: "silence",
  clues: [
    "It speaks without words",
    "It arrives when everything leaves"
  ],
  relatedWords: ["quiet", "peace", "stillness"],
  emotionalTags: ["calm", "neutral"],
  category: "abstract",
  difficulty: "medium"
}
```

---

## Feedback System

### Analysis Dimensions

| Condition | Response Type |
|-----------|--------------|
| Exact match | `exactMatch` |
| In relatedWords | `veryClose` |
| Same category | `related` |
| Emotional tag match | `emotional` |
| None match | `far` |

### Response Templates

Stored in `src/data/responses.js`:

```javascript
export const RESPONSES = {
  exactMatch: ["Yes. That's the word.", "Exactly."],
  veryClose: ["You're touching the edge of it.", "Almost there."],
  related: ["You're in the right forest.", "Same family, different branch."],
  emotional: ["Warmer. Think softer.", "That word feels colder."],
  far: ["That's somewhere else entirely.", "Different direction."]
};
```

---

## Visual Design Philosophy

**Mood:** Contemplative, intimate, quiet

**CSS Approach:**
- Muted, earthy color palette
- No "gamey" colors (bright primaries, neons)
- Subtle animations (fades, no bounces)
- Generous whitespace
- Serif headings, sans-serif body

**Key Classes:**
- `.view` - Section containers
- `.hidden` - Hide views (display: none)
- `.clue` - Current clue display
- `.feedback` - Response to guess
- `.history` - Previous guesses

---

## Common Patterns

### View Transition

```javascript
// In UIManager
showView(viewName) {
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
  document.getElementById(`${viewName}-view`).classList.remove('hidden');
}
```

### Submitting a Guess

```javascript
// In GameManager
submitGuess(guess) {
  // 1. Validate via WordEngine
  if (!this.wordEngine.isValidWord(guess)) return;

  // 2. Analyze via FeedbackEngine
  const analysis = this.feedbackEngine.analyzeGuess(guess, this.state.currentWord);

  // 3. Generate response
  const response = this.feedbackEngine.generateResponse(analysis, this.state);

  // 4. Update state
  this.state.addGuess(guess, response);

  // 5. Update UI
  this.uiManager.addGuessToHistory(guess, response);

  // 6. Check win condition
  if (analysis.distance === 'exact') {
    this.endGame();
  }
}
```

### Adding to Guess History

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

---

## Game Design Principles

### What This Game Is
- A quiet conversation
- Exploration through guessing
- Learning from wrong answers
- Thoughtful, not fast

### What This Game Is NOT
- ❌ A spelling test
- ❌ A vocabulary flex
- ❌ A speed challenge
- ❌ A logic puzzle with one solution

### Tone Guidelines
- Calm, observant, patient
- Slightly melancholic
- Honest but gentle
- Never sarcastic, mocking, or loud

---

## Implementation Order

When implementing features, follow this priority:

1. **Core Loop** - Start → Game → End
2. **Word Selection** - Random word from database
3. **Input Handling** - Capture and validate guesses
4. **Feedback System** - Generate nuanced responses
5. **Content** - Build word database (50-100 words)
6. **Polish** - Visual design, animations, timing

---

## Notes

- All JS files use ES6 modules (`export`)
- Vite provides HMR during development
- No framework - pure Vanilla JS
- Keep it simple, add features only when needed
