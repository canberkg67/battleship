export function initializeMusicPlayer() {
    const player = document.querySelector('.music-player');
    const music = player.querySelector('audio');
    const playButton = player.querySelector('[data-music-toggle]');
    const muteButton = player.querySelector('[data-music-mute]');

    function updatePlayButton() {
        const isPlaying = !music.paused;
        const label = isPlaying ? 'Pause music' : 'Play music';

        player.classList.toggle('is-playing', isPlaying);
        playButton.setAttribute('aria-label', label);
        playButton.setAttribute('title', label);
        playButton.setAttribute('aria-pressed', String(isPlaying));
    }

    function updateMuteButton() {
        const label = music.muted ? 'Unmute music' : 'Mute music';

        player.classList.toggle('is-muted', music.muted);
        muteButton.setAttribute('aria-label', label);
        muteButton.setAttribute('title', label);
        muteButton.setAttribute('aria-pressed', String(music.muted));
    }

    playButton.addEventListener('click', () => {
        if (music.paused) {
            music.play().catch((error) => {
                console.error('Music playback was blocked:', error);
            });
        } else {
            music.pause();
        }
    });

    muteButton.addEventListener('click', () => {
        music.muted = !music.muted;
    });

    music.addEventListener('play', updatePlayButton);
    music.addEventListener('pause', updatePlayButton);
    music.addEventListener('volumechange', updateMuteButton);

    updatePlayButton();
    updateMuteButton();
}
