import { loadScores, recordResult } from '../src/scoreboard.js';

function createStorage(initialValue = null) {
    let value = initialValue;

    return {
        getItem() {
            return value;
        },
        setItem(key, nextValue) {
            value = nextValue;
        }
    };
}

describe('scoreboard storage', () => {
    test('starts with zero scores when there is no saved scoreboard', () => {
        expect(loadScores(createStorage())).toEqual({ you: 0, enemy: 0 });
    });

    test('persists victories and defeats for the correct player', () => {
        const storage = createStorage();
        let scores = loadScores(storage);

        scores = recordResult(scores, true, storage);
        scores = recordResult(scores, false, storage);

        expect(JSON.parse(storage.getItem())).toEqual({ you: 1, enemy: 1 });
        expect(loadScores(storage)).toEqual({ you: 1, enemy: 1 });
    });

    test('uses zero scores when saved data is invalid', () => {
        const logError = jest.spyOn(console, 'error').mockImplementation(() => {});

        expect(loadScores(createStorage('invalid json'))).toEqual({ you: 0, enemy: 0 });

        logError.mockRestore();
    });
});
