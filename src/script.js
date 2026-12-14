import { Game } from './Game.js';
import { renderGame } from './dom.js';
import { initializeMusicPlayer } from './musicPlayer.js';

function restartGame() {
    renderGame(new Game(), {
        onRestart: restartGame,
        startInPlacement: true
    });
}

renderGame(new Game(), { onRestart: restartGame });
initializeMusicPlayer();