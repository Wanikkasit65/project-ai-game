export class FeedbackEngine {
  constructor() {
    // Will be initialized with responses later
    this.responses = null;
  }

  /**
   * Initialize with response templates
   * @param {Object} responses - Response templates
   */
  init(responses) {
    this.responses = responses;
  }

  /**
   * Analyze a guess against the target word
   * @param {string} guess - Player's guess
   * @param {Object} targetWord - Target word object
   * @returns {Object} Analysis result with distance, percentage, and metadata
   */
  analyzeGuess(guess, targetWord) {
    if (!guess || !targetWord) {
      return { distance: 'far', percentage: 0 };
    }

    const guessLower = guess.toLowerCase().trim();

    // Check exact match
    if (guessLower === targetWord.word.toLowerCase()) {
      return {
        distance: 'exact',
        percentage: 100,
        emotionalMatch: false,
        categoryMatch: false
      };
    }

    // Check if in related words
    if (targetWord.relatedWords && targetWord.relatedWords.includes(guessLower)) {
      return {
        distance: 'veryClose',
        percentage: 90,
        emotionalMatch: this.checkEmotionalMatch(guess, targetWord),
        categoryMatch: true
      };
    }

    // Check category match (simple heuristic)
    const categoryMatch = this.checkCategoryMatch(guess, targetWord);

    // Check emotional tag match
    const emotionalMatch = this.checkEmotionalMatch(guess, targetWord);

    // Determine distance based on matches
    if (categoryMatch && emotionalMatch) {
      return { distance: 'close', percentage: 70, emotionalMatch: true, categoryMatch: true };
    } else if (categoryMatch) {
      return { distance: 'related', percentage: 50, emotionalMatch: false, categoryMatch: true };
    } else if (emotionalMatch) {
      return { distance: 'emotional', percentage: 30, emotionalMatch: true, categoryMatch: false };
    }

    // Default: far
    return { distance: 'far', percentage: 10, emotionalMatch: false, categoryMatch: false };
  }

  /**
   * Check if guess has emotional similarity to target
   * This is a simplified version - in full implementation would use word embeddings
   * @param {string} guess - Player's guess
   * @param {Object} targetWord - Target word object
   * @returns {boolean} True if emotionally similar
   */
  checkEmotionalMatch(guess, targetWord) {
    // For now, check if guess appears in any word's emotional tags
    // In a full implementation, this would use semantic analysis
    if (!targetWord.emotionalTags) return false;

    const guessLower = guess.toLowerCase();

    // Check if guess shares emotional characteristics
    // This is a placeholder - real implementation would be more sophisticated
    return targetWord.emotionalTags.some(tag => {
      // Simple heuristic: some words are emotionally associated
      const emotionalAssociations = {
        'warm': ['longing', 'memory', 'breath', 'whisper'],
        'cold': ['silence', 'shadow', 'mirror'],
        'melancholic': ['longing', 'memory', 'shadow'],
        'calm': ['silence', 'breath', 'whisper', 'tide'],
        'mysterious': ['shadow', 'echo', 'mirror']
      };

      return emotionalAssociations[tag]?.includes(guessLower) || false;
    });
  }

  /**
   * Check if guess is in the same category as target
   * @param {string} guess - Player's guess
   * @param {Object} targetWord - Target word object
   * @returns {boolean} True if same category
   */
  checkCategoryMatch(guess, targetWord) {
    if (!targetWord.category) return false;

    // Check if guess is in related words (already handled, but for completeness)
    if (targetWord.relatedWords && targetWord.relatedWords.includes(guess.toLowerCase())) {
      return true;
    }

    // Simple placeholder: in full implementation, would have a category lookup
    // For now, return false if not in related words
    return false;
  }

  /**
   * Generate a response based on analysis
   * @param {Object} analysis - Result from analyzeGuess
   * @param {Object} gameState - Current game state
   * @returns {string} Response text
   */
  generateResponse(analysis, gameState) {
    if (!this.responses) {
      // Fallback responses if not initialized
      return this.getFallbackResponse(analysis.distance);
    }

    // Map distance to response category
    const categoryMap = {
      'exact': 'exactMatch',
      'veryClose': 'veryClose',
      'close': 'close',
      'related': 'related',
      'emotional': 'emotional',
      'far': 'far'
    };

    const category = categoryMap[analysis.distance] || 'far';
    const availableResponses = this.getUnusedResponses(category, gameState);

    if (availableResponses.length === 0) {
      // All responses used, reset and pick randomly
      gameState.usedResponses.clear();
      return this.pickRandom(this.responses[category]);
    }

    const response = this.pickRandom(availableResponses);
    gameState.markResponseUsed(response);

    return response;
  }

  /**
   * Get unused responses from a category
   * @param {string} category - Response category
   * @param {Object} gameState - Current game state
   * @returns {Array} Available responses
   */
  getUnusedResponses(category, gameState) {
    if (!this.responses || !this.responses[category]) {
      return [];
    }

    return this.responses[category].filter(r => !gameState.hasUsedResponse(r));
  }

  /**
   * Pick a random response from array
   * @param {Array} responses - Response array
   * @returns {string} Random response
   */
  pickRandom(responses) {
    if (!responses || responses.length === 0) {
      return "Try again.";
    }

    const randomIndex = Math.floor(Math.random() * responses.length);
    return responses[randomIndex];
  }

  /**
   * Fallback responses when not initialized
   * @param {string} distance - Distance category
   * @returns {string} Fallback response
   */
  getFallbackResponse(distance) {
    const fallbacks = {
      'exact': "Yes. That's the word.",
      'veryClose': "You're touching the edge of it.",
      'close': "You're circling the idea, not landing on it.",
      'related': "You're in the right forest.",
      'emotional': "Warmer. Think softer.",
      'far': "That's somewhere else entirely."
    };

    return fallbacks[distance] || "Try again.";
  }
}
