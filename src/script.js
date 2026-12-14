import { Game } from './Game.js';
import { renderGame } from './dom.js';
import { initializeMusicPlayer } from './musicPlayer.js';

const game = new Game();
renderGame(game);
initializeMusicPlayer();