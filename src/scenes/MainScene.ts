import Phaser from 'phaser';
import { dialogues } from '../data/dialogues';
import { DialogueBox } from '../ui/DialogueBox';
import { MapManager } from '../managers/MapManager';
import { AudioManager } from '../managers/AudioManager';


export class MainScene extends Phaser.Scene {


  private player!: Phaser.GameObjects.Image;

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  private walls!: Phaser.GameObjects.TileSprite[];

  private npc!: Phaser.GameObjects.Image;

  private torch!: Phaser.GameObjects.Image;

  private exit!: Phaser.GameObjects.Rectangle;

  private zKey!: Phaser.Input.Keyboard.Key;

  private dialogueBox!: DialogueBox;

  private dialogueIndex = 0;

  private isTalking = false;



  constructor() {

    super('MainScene');

  }



  preload() {


    this.load.audio(
      'caveBgm',
      '/audio/cave.mp3'
    );


    this.load.image(
      'hero',
      '/images/hero.png'
    );


    this.load.image(
      'oldman',
      '/images/oldman.png'
    );


    this.load.image(
      'caveFloor',
      '/images/cave_floor.png'
    );


    this.load.image(
      'caveWall',
      '/images/cave_wall.png'
    );


    this.load.image(
      'torch',
      '/images/torch.png'
    );


    this.load.image(
      'torch2',
      '/images/torch2.png'
    );


  }





  create() {


    this.walls = [];


    this.isTalking = false;

    this.dialogueIndex = 0;



    AudioManager.playBGM(
      this,
      'caveBgm'
    );



    this.add.text(
      300,
      50,
      '洞窟の探検家',
      {
        fontSize: '32px',
        color: '#ffffff'
      }
    );



    const floor =
      this.add.tileSprite(
        400,
        300,
        600,
        400,
        'caveFloor'
      );


    floor.setTileScale(
      1,
      1
    );



    const topWall =
      this.add.tileSprite(
        400,
        100,
        600,
        32,
        'caveWall'
      );


    const bottomWall =
      this.add.tileSprite(
        400,
        500,
        600,
        32,
        'caveWall'
      );


    const leftWall =
      this.add.tileSprite(
        100,
        300,
        32,
        400,
        'caveWall'
      );


    const rightWall =
      this.add.tileSprite(
        700,
        300,
        32,
        400,
        'caveWall'
      );



    this.walls.push(
      topWall,
      bottomWall,
      leftWall,
      rightWall
    );



    // ゴール

    this.add.rectangle(
      600,
      300,
      40,
      40,
      0xffff00
    );



    // DeepCaveへの出口

    this.exit =
      this.add.rectangle(
        680,
        300,
        40,
        80,
        0x555555
      );

          // 主人公位置取得

    const startPosition =
      MapManager.getStartPosition(
        'MainScene'
      );



    this.player =
      this.add.image(
        startPosition?.x ?? 200,
        startPosition?.y ?? 300,
        'hero'
      );


    this.player.setDisplaySize(
      32,
      32
    );



    // NPC

    this.npc =
      this.add.image(
        350,
        300,
        'oldman'
      );


    this.npc.setDisplaySize(
      32,
      32
    );


    this.add.text(
      325,
      260,
      '老人',
      {
        fontSize: '20px',
        color: '#ffffff'
      }
    );



    // 会話

    this.dialogueBox =
      new DialogueBox(this);



    this.cursors =
      this.input.keyboard!.createCursorKeys();



    this.zKey =
      this.input.keyboard!.addKey(
        Phaser.Input.Keyboard.KeyCodes.Z
      );



    // 松明

    this.torch =
      this.add.image(
        400,
        300,
        'torch'
      );


    this.torch.setDisplaySize(
      32,
      32
    );


  }





  update() {


    const speed = 3;



    // 松明アニメーション

    if (
      this.time.now % 500 < 200
    ) {

      this.torch.setTexture(
        'torch'
      );

    } else {

      this.torch.setTexture(
        'torch2'
      );

    }



    let nextX =
      this.player.x;


    let nextY =
      this.player.y;



    if (!this.isTalking) {


      if (this.cursors.left.isDown) {

        nextX -= speed;

      }


      if (this.cursors.right.isDown) {

        nextX += speed;

      }


      if (this.cursors.up.isDown) {

        nextY -= speed;

      }


      if (this.cursors.down.isDown) {

        nextY += speed;

      }



      let hitWall = false;



      this.walls.forEach(
        (wall) => {


          if (
            Math.abs(nextX - wall.x) < 32 &&
            Math.abs(nextY - wall.y) < 32
          ) {

            hitWall = true;

          }


        }
      );



      if (!hitWall) {

        this.player.x = nextX;

        this.player.y = nextY;

      }


    }





    // 老人会話判定

    const distance =
      Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        this.npc.x,
        this.npc.y
      );



    if (
      distance < 60 &&
      Phaser.Input.Keyboard.JustDown(
        this.zKey
      )
    ) {


      if (!this.isTalking) {


        this.isTalking = true;

        this.dialogueIndex = 0;

        this.showDialogue();


      } else {


        this.dialogueIndex++;



        if (
          this.dialogueIndex >=
          dialogues.oldMan.length
        ) {


          this.dialogueBox.hide();

          this.isTalking = false;


        } else {


          this.showDialogue();


        }


      }


    }





    // DeepCaveへ移動

    const exitDistance =
      Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        this.exit.x,
        this.exit.y
      );



    if (
      exitDistance < 40
    ) {


      MapManager.moveTo(
        'DeepCaveScene',
        'mainEntrance'
      );


      this.scene.start(
        'DeepCaveScene'
      );


    }


  }





  private showDialogue() {


    this.dialogueBox.show(
      '老人',
      dialogues.oldMan[this.dialogueIndex]
    );


  }


}