import { GameManager } from './GameManager.js';

// Initialize the game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const game = new GameManager();
  game.init();
});
