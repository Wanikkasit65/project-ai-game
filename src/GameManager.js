import { UIManager } from './systems/UIManager.js';
import { WordEngine } from './systems/WordEngine.js';
import { FeedbackEngine } from './systems/FeedbackEngine.js';
import { GameState } from './GameState.js';
import { RESPONSES } from './data/responses.js';

export class GameManager {
  constructor() {
    this.state = new GameState();
    this.ui = new UIManager();
    this.wordEngine = null; // Will be initialized in init()
    this.feedbackEngine = new FeedbackEngine();
  }

  /**
   * Initialize the game
   */
  init() {
    // Initialize word engine with test data
    this.wordEngine = new WordEngine();

    // Initialize feedback engine with response templates
    this.feedbackEngine.init(RESPONSES);

    // Set up event listeners
    this.ui.setupEventListeners({
      onStart: () => this.startGame(),
      onGiveUp: () => this.giveUp(),
      onPlayAgain: () => this.playAgain(),
      onSubmit: (guess) => this.submitGuess(guess)
    });

    // Show start view
    this.ui.showView('start');
  }

  /**
   * Start a new game
   */
  startGame() {
    // Select a random word
    const word = this.wordEngine.selectRandomWord();

    // Initialize game state
    this.state.startNewGame(word);

    // Update UI
    this.ui.clearHistory();
    this.ui.updateFeedback('');
    this.ui.clearPercentage();
    this.ui.updateClue(word.clues[0]); // Show first clue

    // Switch to game view
    this.ui.showView('game');
    this.ui.focusInput();
  }

  /**
   * Submit a guess
   * @param {string} guess - The player's guess
   */
  submitGuess(guess) {
    if (!this.state.isPlaying()) return;

    // Validate the guess
    if (!this.wordEngine.isValidWord(guess)) {
      this.ui.updateFeedback('Please enter a valid word.');
      this.ui.clearPercentage();
      return;
    }

    // Analyze the guess using FeedbackEngine
    const analysis = this.feedbackEngine.analyzeGuess(guess, this.state.currentWord);

    // Generate response using FeedbackEngine
    const response = this.feedbackEngine.generateResponse(analysis, this.state);

    // Check if correct
    const isCorrect = analysis.distance === 'exact';

    // Update state
    this.state.addGuess(guess, response, isCorrect);

    // Update UI - show feedback and percentage
    this.ui.updateFeedback(response);
    this.ui.updatePercentage(analysis.percentage);
    this.ui.addGuessToHistory(guess, response);
    this.ui.clearInput();
    this.ui.focusInput();

    // Check win condition
    if (isCorrect) {
      this.endGame();
    }
  }

  /**
   * Player gives up
   */
  giveUp() {
    if (!this.state.isPlaying()) return;

    // Show the word
    this.ui.revealEndWord(
      this.state.currentWord.word,
      this.state.getGuessCount()
    );

    this.state.endGame();
    this.ui.showView('end');
  }

  /**
   * End the game (win)
   */
  endGame() {
    // Show the word
    this.ui.revealEndWord(
      this.state.currentWord.word,
      this.state.getGuessCount()
    );

    this.state.endGame();
    this.ui.showView('end');
  }

  /**
   * Play again
   */
  playAgain() {
    this.startGame();
  }
}
