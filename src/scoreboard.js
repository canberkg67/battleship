const STORAGE_KEY = 'battleship-scoreboard';

export function loadScores(storage) {
    try {
        const savedScores = (storage ?? globalThis.localStorage).getItem(STORAGE_KEY);

        if (savedScores === null) {
            return { you: 0, enemy: 0 };
        }

        const scores = JSON.parse(savedScores);
        if (
            Number.isSafeInteger(scores.you) &&
            scores.you >= 0 &&
            Number.isSafeInteger(scores.enemy) &&
            scores.enemy >= 0
        ) {
            return scores;
        }

        console.error('Saved scoreboard data is invalid.');
    } catch (error) {
        console.error('Could not load the saved scoreboard:', error);
    }

    return { you: 0, enemy: 0 };
}

export function recordResult(scores, isVictory, storage) {
    const updatedScores = {
        you: scores.you + (isVictory ? 1 : 0),
        enemy: scores.enemy + (isVictory ? 0 : 1)
    };

    try {
        (storage ?? globalThis.localStorage).setItem(
            STORAGE_KEY,
            JSON.stringify(updatedScores)
        );
    } catch (error) {
        console.error('Could not save the scoreboard:', error);
    }

    return updatedScores;
}

export function createScoreboard() {
    let scores = loadScores();

    const element = document.createElement('section');
    element.classList.add('scoreboard');
    element.setAttribute('aria-label', 'Scoreboard');

    const title = document.createElement('h3');
    title.textContent = 'SCORE';

    const youScore = document.createElement('span');
    const enemyScore = document.createElement('span');

    function updateDisplay() {
        youScore.textContent = scores.you;
        enemyScore.textContent = scores.enemy;
    }

    function createRow(label, scoreElement) {
        const row = document.createElement('div');
        row.classList.add('scoreboard-row');

        const name = document.createElement('span');
        name.textContent = label;

        scoreElement.classList.add('scoreboard-value');

        row.appendChild(name);
        row.appendChild(scoreElement);

        return row;
    }

    element.appendChild(title);
    element.appendChild(createRow('YOU', youScore));
    element.appendChild(createRow('ENEMY', enemyScore));
    updateDisplay();

    return {
        element,
        recordResult(isVictory) {
            scores = recordResult(scores, isVictory);
            updateDisplay();
        }
    };
}
