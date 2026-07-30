import Phaser from 'phaser';
import { MainScene } from './scenes/MainScene';
import { TitleScene } from './scenes/TitleScene';
import { DeepCaveScene } from './scenes/DeepCaveScene';
import { EndingScene } from './scenes/EndingScene';


const config: Phaser.Types.Core.GameConfig = {

  type: Phaser.AUTO,

  width: 800,

  height: 600,

  backgroundColor: '#222222',

  scene: [
    TitleScene,
    MainScene,
    DeepCaveScene,
    EndingScene
  ]

};


new Phaser.Game(config);