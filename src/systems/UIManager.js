export class UIManager {
  constructor() {
    // DOM elements
    this.startView = document.getElementById('start-view');
    this.gameView = document.getElementById('game-view');
    this.endView = document.getElementById('end-view');

    this.clueDisplay = document.getElementById('clue-display');
    this.guessInput = document.getElementById('guess-input');
    this.feedbackDisplay = document.getElementById('feedback-display');
    this.percentageDisplay = document.getElementById('percentage-display');
    this.guessHistory = document.getElementById('guess-history');
    this.revealWord = document.getElementById('reveal-word');
    this.guessCount = document.getElementById('guess-count');

    this.startBtn = document.getElementById('start-btn');
    this.giveUpBtn = document.getElementById('give-up-btn');
    this.playAgainBtn = document.getElementById('play-again-btn');
  }

  /**
   * Show a specific view and hide others
   * @param {string} viewName - 'start' | 'game' | 'end'
   */
  showView(viewName) {
    // Hide all views
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));

    // Show requested view
    const viewMap = {
      'start': this.startView,
      'game': this.gameView,
      'end': this.endView
    };

    if (viewMap[viewName]) {
      viewMap[viewName].classList.remove('hidden');
    }
  }

  /**
   * Update the clue display
   * @param {string} clueText - The clue text to display
   */
  updateClue(clueText) {
    this.clueDisplay.textContent = clueText;
  }

  /**
   * Update the feedback display
   * @param {string} feedbackText - The feedback text to display
   */
  updateFeedback(feedbackText) {
    this.feedbackDisplay.textContent = feedbackText;
  }

  /**
   * Update the percentage display
   * @param {number} percentage - How close the guess was (0-100)
   */
  updatePercentage(percentage) {
    if (percentage >= 100) {
      this.percentageDisplay.textContent = '';
      return;
    }

    // Show percentage with visual indicator
    const displayPercent = Math.round(percentage);
    this.percentageDisplay.textContent = `${displayPercent}% match`;

    // Add a subtle color hint based on how close
    if (percentage >= 70) {
      this.percentageDisplay.style.color = '#6b8e8b'; // sage green
    } else if (percentage >= 40) {
      this.percentageDisplay.style.color = '#8b7355'; // earthy brown
    } else {
      this.percentageDisplay.style.color = '#999'; // gray
    }
  }

  /**
   * Clear the percentage display
   */
  clearPercentage() {
    this.percentageDisplay.textContent = '';
  }

  /**
   * Show feedback with a thoughtful delay (feels more human)
   * @param {string} feedbackText - The feedback text to display
   * @returns {Promise} Resolves after feedback is displayed
   */
  async showFeedbackWithDelay(feedbackText) {
    // Clear previous feedback
    this.feedbackDisplay.textContent = '';

    // Wait 400ms (feels thoughtful, not instant)
    await this.delay(400);

    // Show new feedback
    this.feedbackDisplay.textContent = feedbackText;
  }

  /**
   * Helper delay function
   * @param {number} ms - Milliseconds to delay
   * @returns {Promise}
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Add a guess to the history display
   * @param {string} guess - The guessed word
   * @param {string} response - The feedback response
   */
  addGuessToHistory(guess, response) {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `
      <span class="guess-word">${guess}</span>
      <span class="guess-response">${response}</span>
    `;
    this.guessHistory.prepend(item);
  }

  /**
   * Clear the guess history
   */
  clearHistory() {
    this.guessHistory.innerHTML = '';
  }

  /**
   * Reveal the word at end of game
   * @param {string} word - The target word
   * @param {number} count - Number of guesses
   */
  revealEndWord(word, count) {
    this.revealWord.textContent = word;
    this.guessCount.textContent = count;
  }

  /**
   * Clear the input field
   */
  clearInput() {
    this.guessInput.value = '';
  }

  /**
   * Focus the input field
   */
  focusInput() {
    this.guessInput.focus();
  }

  /**
   * Set up event listeners
   * @param {Object} callbacks - Event callback functions
   */
  setupEventListeners(callbacks) {
    // Start button
    this.startBtn.addEventListener('click', () => {
      if (callbacks.onStart) callbacks.onStart();
    });

    // Give up button
    this.giveUpBtn.addEventListener('click', () => {
      if (callbacks.onGiveUp) callbacks.onGiveUp();
    });

    // Play again button
    this.playAgainBtn.addEventListener('click', () => {
      if (callbacks.onPlayAgain) callbacks.onPlayAgain();
    });

    // Input field - submit on Enter
    this.guessInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const guess = this.guessInput.value.trim();
        if (guess && callbacks.onSubmit) {
          callbacks.onSubmit(guess);
        }
      }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // Escape key to give up (only in game view)
      if (e.key === 'Escape' && !this.gameView.classList.contains('hidden')) {
        if (callbacks.onGiveUp) callbacks.onGiveUp();
      }
    });
  }
}
