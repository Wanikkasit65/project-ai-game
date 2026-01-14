export class GameState {
  constructor() {
    this.currentWord = null;
    this.guesses = [];
    this.guessCount = 0;
    this.usedResponses = new Set();
    this.gameStatus = 'idle'; // 'idle' | 'playing' | 'ended'
  }

  /**
   * Start a new game with a target word
   * @param {Object} word - Word object from database
   */
  startNewGame(word) {
    this.currentWord = word;
    this.guesses = [];
    this.guessCount = 0;
    this.usedResponses.clear();
    this.gameStatus = 'playing';
  }

  /**
   * Add a guess to the history
   * @param {string} word - The guessed word
   * @param {string} response - The feedback response
   * @param {boolean} wasCorrect - Whether the guess was correct
   */
  addGuess(word, response, wasCorrect = false) {
    this.guesses.push({
      word,
      response,
      timestamp: Date.now(),
      wasCorrect
    });
    this.guessCount++;
  }

  /**
   * End the current game
   */
  endGame() {
    this.gameStatus = 'ended';
  }

  /**
   * Check if a response has been used
   * @param {string} response - Response string to check
   * @returns {boolean}
   */
  hasUsedResponse(response) {
    return this.usedResponses.has(response);
  }

  /**
   * Mark a response as used
   * @param {string} response - Response string to mark
   */
  markResponseUsed(response) {
    this.usedResponses.add(response);
  }

  /**
   * Get current guess count
   * @returns {number}
   */
  getGuessCount() {
    return this.guessCount;
  }

  /**
   * Get all guesses
   * @returns {Array}
   */
  getGuesses() {
    return [...this.guesses];
  }

  /**
   * Check if game is currently playing
   * @returns {boolean}
   */
  isPlaying() {
    return this.gameStatus === 'playing';
  }

  /**
   * Check if game has ended
   * @returns {boolean}
   */
  isEnded() {
    return this.gameStatus === 'ended';
  }
}
