# Battleship

**[Live Demo](https://canberkg67.github.io/battleship/)**

This is a Battleship game built with JavaScript as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-battleship).

This project focuses on OOP, TDD, ES Modules and DOM manipulation.

## Features

- Player places ships on a gameboard
- Enemy AI places ships automatically after the player places ships
- Live preview of ships during the placement phase
- The player and enemy attack each other's boards
- Hits and misses are tracked
- Sunk ships are detected
- Audio for various in-game actions
- Different styles for hits, misses, and sunk ships
- Game finishes when all ships have been sunk
- Scoreboard tracks victories and defeats using local storage
- Different music for winning, losing and battles
- The enemy AI targets nearby cells after scoring a hit
- The enemy AI determines whether a ship is vertical or horizontal
- The enemy AI avoids cells whose adjacent cells have all been missed or are outside the board

## Technologies

- **JavaScript**
- **JavaScript classes**
- **ES Modules**
- **Jest** — for testing
- **Babel** — allows Jest to work with ES modules
- **HTML5**
- **CSS3**

## Testing

The game logic was developed using Test-Driven Development (TDD).

Jest is used to test the classes that implement the core game logic, as well as scoreboard storage:

- `Ship`
- `Gameboard`
- `Player`
- `Game`

DOM manipulation and UI behavior are kept separate from the core game logic and are not covered by the unit tests.

## Audio and Font

The sound effects and music are license-free audio files from Pixabay.
The Barlow Condensed font is self-hosted and loaded using `@font-face`.

## Project Structure

- The project root contains main files such as `index.html` and `style.css`.
- The `src` folder contains classes such as `Game`, `Player` and `Gameboard`, along with DOM-related files.
- The `tests` folder contains Jest tests for the project's classes.
- The `src/fonts` folder contains font files.
- The `images` folder contains image assets.
- The `audio` folder contains music and sound effects.
