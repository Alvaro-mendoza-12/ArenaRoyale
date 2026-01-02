class AudioManager {
  constructor() {
    this.sounds = {
      buttonClick: '/sounds/button-click.mp3',
      correct: '/sounds/correct.mp3',
      wrong: '/sounds/wrong.mp3',
      gameStart: '/sounds/game-start.mp3',
      gameEnd: '/sounds/game-end.mp3',
      levelUp: '/sounds/level-up.mp3',
      notification: '/sounds/notification.mp3'
    };

    this.music = {
      menu: '/music/menu.mp3',
      game: '/music/game.mp3',
      practice: '/music/practice.mp3',
      tournament: '/music/tournament.mp3'
    };

    this.loadedAudio = {};
    this.currentMusic = null;
    this.volume = 0.5;
    this.isMuted = false;
  }

  async playSound(name) {
    if (this.isMuted || !this.sounds[name]) return;
    try {
      const audio = new Audio(this.sounds[name]);
      audio.volume = this.volume;
      await audio.play();
    } catch (e) {
      console.warn(`Audio: Could not play sound ${name}. File might be missing.`);
    }
  }

  async playMusic(name) {
    if (this.isMuted || !this.music[name]) return;

    try {
      if (this.currentMusic) {
        this.currentMusic.pause();
        this.currentMusic.currentTime = 0;
      }

      const audio = new Audio(this.music[name]);
      audio.loop = true;
      audio.volume = this.volume;
      this.currentMusic = audio;
      await audio.play();
    } catch (e) {
      console.warn(`Audio: Could not play music ${name}. File might be missing.`);
    }
  }

  stopMusic() {
    if (this.currentMusic) {
      this.currentMusic.pause();
      this.currentMusic.currentTime = 0;
      this.currentMusic = null;
    }
  }

  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.currentMusic) {
      this.currentMusic.volume = this.volume;
    }
  }

  toggleMute(status) {
    this.isMuted = status !== undefined ? status : !this.isMuted;
    if (this.isMuted) {
      this.stopMusic();
    }
    return this.isMuted;
  }
}

export default new AudioManager(); 