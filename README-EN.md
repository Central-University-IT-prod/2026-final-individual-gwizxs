# PROD 2026 - Frontend: "Your Game"

> [!IMPORTANT]
> Русская версия README доступна тут - [README.md](README.md)

> [!TIP]
> **Architectural documentation and technical details** of the project (description of the stack, FSD methodology, layer structure, and state manager) are detailed in the **[READMEPROJECT.md](READMEPROJECT.md)** file.

## Implemented Extra Features
The following additional features from the task have been implemented
1. **Player Characters (2 pts):** In the start menu, players can choose an emoji avatar. Displayed on the board, turns, and statistics.
2. **Character Customization (3 pts):** Players can change their card color, avatar frame, and visual glow effects.
3. **Coins for Victory and Shop (4 pts):** The ultimate winner (with a positive score) receives Coins. In the main menu, a "Shop" widget is available to buy new Frames, Colors, and Effects.
4. **Saving Player Profiles (2 pts):** Profile settings, coin balance, and inventory are bound to local player slots and saved in `localStorage`.
5. **Game Statistics (3 pts):** A "Statistics" button (using `@mantine/charts`) shows a beautiful Bar Chart with score history.
6. **Improved Answer Validation (3 pts):** Verification uses the `fuzzysort` library ("fuzzy search") which forgives typos (1-2 characters), case differences, and punctuation.
7. **Sounds (3 pts):** Voiceovers for the timer (last 3 seconds), special events (Cat/Auction), UI clicks, and right/wrong answers.
8. **Question Voiceovers (2 pts):** The text of regular questions and the final round is spoken aloud using the browser's `SpeechSynthesis API`.
9. **Voice Recognition for Answers (4 pts):** Players can answer questions using their voice via the browser's native `SpeechRecognition API`.
10. **Media Question Support (3 pts):** "Cat in the Bag" and "Auction" questions can show an image or video player instead of text.
11. **In-Game Onboarding (3 pts):** On the first launch, an interactive "ONBOARDING" slider is shown automatically to explain the rules.
12. **Animations (2 pts):** Lively interface using CSS animations for modal openings, turn transitions, and micro-interactions.
13. **Localization Support (2 pts):** Fully integrated `i18next`. Language (RU/EN) can be toggled via settings without reloading.

## Architecture Documentation

The application is built strictly following the **Feature-Sliced Design (FSD)** methodology to ensure high scalability, reusability, and low coupling.

### Layer Structure
- `app/` — Application initialization (Providers, Router, Global styles).
- `pages/` — Compositional layer (Main Menu, Game Page, Final Round).
- `widgets/` — Independent large UI blocks (GameBoard, GameSettings, GameShop, Stats).
- `features/` — Business logic granting value (Auction logic, Cat in the Bag, Voice Recognition, Shop Purchase).
- `entities/` — Business entities (Player, Question, Prefilled Packs).
- `shared/` — Infrastructure code (State manager, UI kit, Route config, `i18n`).

### State Management
**MobX** is used for state management.
- `GameStore` — Saves profiles, balance, inventory, and stats to `localStorage`.
- `GameSessionStore` — Tracks the active session (scores, current round, opened questions).
- `SoundStore` — Manages audio playback.

### Routing
Implemented via **React Router (v7)**. Main routes are defined in `src/shared/config/routeConfig`. 

### Tech Stack
- **React (TSX)**, **Vite**
- **TypeScript**
- **MobX**
- **Mantine UI v8**
- **i18next**
- **Playwright**