import Phaser from 'phaser';


export class AudioManager {


  private static bgm:
    Phaser.Sound.BaseSound | null = null;



  static playBGM(
    scene: Phaser.Scene,
    key: string
  ) {


    if (this.bgm) {

      return;

    }



    this.bgm =
      scene.sound.add(
        key,
        {
          loop: true,
          volume: 0.5
        }
      );


    this.bgm.play();


  }



  static stopBGM() {


    if (this.bgm) {

      this.bgm.stop();

      this.bgm.destroy();

      this.bgm = null;

    }


  }


}