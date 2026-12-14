import {
    createBoard,
    createFleetInfo,
    enableShipPlacement
} from './boardView.js';
import { createGameStatus } from './statusView.js';
import { createIntroModal } from './modalView.js';
import { createScoreboard } from './scoreboard.js';

const gameContainer = document.getElementById('game-container');

export function renderGame(
    game,
    { onRestart, startInPlacement = false } = {}
) {
    const gameContainerParent = gameContainer.parentElement;
    gameContainerParent.querySelector('.game-status')?.remove();
    gameContainer.replaceChildren();

    if (startInPlacement) {
        enableShipPlacement();
    }

    const gameStatusElement = createGameStatus(game);

    const scoreboard = createScoreboard();
    const fleetInfo = createFleetInfo(game.player1);
    const fleetSidebar = document.createElement('aside');
    fleetSidebar.classList.add('fleet-sidebar');
    fleetSidebar.appendChild(scoreboard.element);
    fleetSidebar.appendChild(fleetInfo);

    const onGameOver = (winner) => {
        scoreboard.recordResult(winner === game.player1);
    };

    const player1Board = createBoard(
        game.player1,
        game,
        gameStatusElement.turnCounter,
        null,
        gameStatusElement.gameStatus,
        onRestart,
        onGameOver
    );
    const player2Board = createBoard(
        game.player2,
        game,
        gameStatusElement.turnCounter,
        player1Board.board,
        gameStatusElement.gameStatus,
        onRestart,
        onGameOver
    );

    gameContainerParent.insertBefore(
        gameStatusElement.element,
        gameContainer
    );
    gameContainer.appendChild(fleetSidebar);
    gameContainer.appendChild(player1Board);
    gameContainer.appendChild(player2Board);

    if (!startInPlacement) {
        const playButton = document.getElementById('play-button');
        playButton.addEventListener('click', () => {
            const introModal = createIntroModal(enableShipPlacement);
            document.body.appendChild(introModal);
            playButton.remove();
        }, { once: true });
    }
}
