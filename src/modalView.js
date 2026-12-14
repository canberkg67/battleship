import { getRandomQuote } from './quotes.js';

function playCannonShot(sound) {
    sound.currentTime = 0;
    sound.play().catch((error) => {
        console.error('Cannon sound playback was blocked:', error);
    });
}

export function createIntroModal(onStart) {
    const sound = new Audio('./audio/cannon-shot.mp3');
    const music = document.querySelector('.music-player audio');

    playCannonShot(sound);

    const overlay = document.createElement('div');
    overlay.classList.add('intro-overlay');

    const modal = document.createElement('div');
    modal.classList.add('intro-modal');

    const introImage = document.createElement('img');
    introImage.classList.add('intro-image');
    introImage.src = './images/intro-image.svg';
    introImage.alt = 'Admiral intro image';

    const title = document.createElement('h2');
    title.textContent = 'WELCOME ADMIRAL!';

    const description = document.createElement('div');
    description.innerHTML =
        `<p>- Choose ships and their orientations</p>
        <p>- Deploy your ships by clicking on the cells</p>
        <p>- Click on the enemy board to attack</p>
        <p>- Sink all enemy ships to win</p>
        `;

    const startButton = document.createElement('button');
    startButton.textContent = 'START';

    startButton.addEventListener('click', () => {
        playCannonShot(sound);
        music.volume = 0.5;
        setTimeout(() => {
            music.play().catch((error) => {
                console.error('Music playback was blocked:', error);
            });
        }, 1000);
        overlay.remove();
        onStart();
    });

    modal.appendChild(introImage);
    modal.appendChild(title);
    modal.appendChild(description);
    modal.appendChild(startButton);

    overlay.appendChild(modal);

    return overlay;
}

export function createGameOverModal(game, winner, onPlayAgain) {
    const overlay = document.createElement('div');
    overlay.classList.add('game-over-overlay');

    const modal = document.createElement('div');
    modal.classList.add('game-over-modal');

    const resultImage = document.createElement('img');
    resultImage.classList.add('game-over-image');

    const playerWon = winner === game.player1;

    if (playerWon) {
        resultImage.src = './images/win.svg';
        resultImage.alt = 'Victory image';
    } else {
        resultImage.src = './images/lose.svg';
        resultImage.alt = 'Defeat image';
    }

    const title = document.createElement('h2');

    if (playerWon) {
        title.textContent = 'YOU WIN!';
    } else {
        title.textContent = 'YOU LOST!';
    }

    const quote = document.createElement('p');
    quote.classList.add('game-over-quote');
    quote.textContent = getRandomQuote(playerWon);
    quote.setAttribute('aria-label', 'Game over quote');

    const message = document.createElement('p');

    if (playerWon) {
        message.textContent = 'All enemy ships have been sunk.';
    } else {
        message.textContent = 'Your fleet has been destroyed.';
    }

    const playAgainButton = document.createElement('button');
    playAgainButton.textContent = 'PLAY AGAIN';
    playAgainButton.addEventListener('click', () => {
        overlay.remove();
        onPlayAgain();
    });

    modal.appendChild(resultImage);
    modal.appendChild(title);
    modal.appendChild(quote);
    modal.appendChild(message);
    modal.appendChild(playAgainButton);
    overlay.appendChild(modal);

    return overlay;
}