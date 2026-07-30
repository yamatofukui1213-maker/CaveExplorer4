import Phaser from 'phaser';
import { MapManager } from '../managers/MapManager';
import { GameStateManager } from '../managers/GameStateManager';


export class TitleScene extends Phaser.Scene {


  private startText!: Phaser.GameObjects.Text;

  private cursor!: Phaser.GameObjects.Text;

  private zKey!: Phaser.Input.Keyboard.Key;

  private upKey!: Phaser.Input.Keyboard.Key;

  private downKey!: Phaser.Input.Keyboard.Key;


  private selected = 0;



  constructor() {

    super('TitleScene');

  }



  create() {


    this.cameras.main.setBackgroundColor(
      '#222222'
    );



    this.add.text(
      300,
      220,
      '洞窟の探検家',
      {
        fontSize: '36px',
        color: '#ffffff'
      }
    );



    this.cursor =
      this.add.text(
        310,
        330,
        '▶',
        {
          fontSize: '28px',
          color: '#ffff00'
        }
      );



    this.startText =
      this.add.text(
        350,
        330,
        'START',
        {
          fontSize: '28px',
          color: '#ffffff'
        }
      );



    this.upKey =
      this.input.keyboard!.addKey(
        Phaser.Input.Keyboard.KeyCodes.UP
      );


    this.downKey =
      this.input.keyboard!.addKey(
        Phaser.Input.Keyboard.KeyCodes.DOWN
      );


    this.zKey =
      this.input.keyboard!.addKey(
        Phaser.Input.Keyboard.KeyCodes.Z
      );


  }



  update() {



    if (
      Phaser.Input.Keyboard.JustDown(
        this.upKey
      )
    ) {

      this.selected = 0;

    }



    if (
      Phaser.Input.Keyboard.JustDown(
        this.downKey
      )
    ) {

      this.selected = 0;

    }



    if (this.selected === 0) {

      this.cursor.setVisible(true);

    } else {

      this.cursor.setVisible(false);

    }



    if (
      Phaser.Input.Keyboard.JustDown(
        this.zKey
      )
    ) {


      // 新規ゲーム開始

      MapManager.clear();

      GameStateManager.clearGame();



      this.scene.start(
        'MainScene'
      );


    }


  }


}