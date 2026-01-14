# Tech Stack

**Project:** Almost That Word (A Word Guessing Game)

---

## Chosen Language
- **JavaScript (ES6+)**

---

## Libraries / Frameworks

### Game Framework
- **Phaser 3** (v3.90.0)
  - 2D game framework for handling game loop, scenes, input
  - Note: Currently set up for pixel art RPG - may need adjustment for word game UI

### Build Tool / Dev Server
- **Vite** (v7.3.1)
  - Fast dev server with HMR
  - Production bundling

---

## Tools
- **Node.js / npm** - Package management and scripts

---

## Platform Target
- **Web browser** (desktop and mobile)

---

## Reasons for Choices

### Why Phaser?
- Mature, well-documented game framework
- Built-in scene management, input handling, text rendering
- Good for both simple and complex games
- Active community and long-term viability

**Note to consider:** Phaser is typically used for action/arcade games. For a contemplative word guessing game, a lighter UI framework or vanilla DOM manipulation might be more appropriate. This should be re-evaluated before full implementation.

### Why Vite?
- Extremely fast dev server startup
- Native ES module support (no bundling required during dev)
- Simple configuration
- Industry standard for modern web development

### Why Web Platform?
- Universal access (no download/install)
- Easy to share via link
- Can be wrapped as PWA or Electron app later if needed
- Familiar to casual players

---

## Pending Decisions
- [ ] Re-evaluate whether Phaser is the right fit for a word guessing game
- [ ] Consider simpler alternatives (Vanilla JS, React/Vue, Preact)
- [ ] Determine if pixel art rendering config is needed
- [ ] Decide on state management approach
- [ ] Consider word database/word list source
