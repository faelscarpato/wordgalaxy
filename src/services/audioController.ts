import { Howl } from 'howler';

class AudioController {
  private sounds: { [key: string]: Howl } = {};

  constructor() {
    // Using high-quality placeholder sound URLs for production feel
    this.sounds = {
      pop: new Howl({
        src: ['https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'],
        volume: 0.5
      }),
      typing: new Howl({
        src: ['https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'],
        volume: 0.3
      }),
      triumph: new Howl({
        src: ['https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3'],
        volume: 0.6
      }),
      hint: new Howl({
        src: ['https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3'],
        volume: 0.5
      })
    };
  }

  play(soundName: 'pop' | 'typing' | 'triumph' | 'hint') {
    if (this.sounds[soundName]) {
      this.sounds[soundName].play();
    }
  }
}

export const audioController = new AudioController();
