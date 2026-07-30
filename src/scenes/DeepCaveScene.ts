import Phaser from 'phaser';
import { MapManager } from '../managers/MapManager';
import { GameStateManager } from '../managers/GameStateManager';
import { DialogueBox } from '../ui/DialogueBox';
import { dialogues } from '../data/dialogues';



export class DeepCaveScene extends Phaser.Scene {


  private player!: Phaser.GameObjects.Image;

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  private exit!: Phaser.GameObjects.Rectangle;

  private goal!: Phaser.GameObjects.Rectangle;

  private walls!: Phaser.GameObjects.TileSprite[];

  private oldman!: Phaser.GameObjects.Image;

  private zKey!: Phaser.Input.Keyboard.Key;

  private dialogueBox!: DialogueBox;

  private dialogueIndex = 0;

  private isTalking = false;

  private goalReached = false;



  constructor() {

    super('DeepCaveScene');

  }



  preload() {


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


  }





  create() {


    // Scene再利用対策

    this.goalReached = false;

    this.isTalking = false;

    this.dialogueIndex = 0;



    this.walls = [];



    this.add.text(
      250,
      40,
      '洞窟深部',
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

    this.goal =
      this.add.rectangle(
        600,
        300,
        40,
        40,
        0x00ffff
      );



    // MainSceneへ戻る出口

    this.exit =
      this.add.rectangle(
        120,
        300,
        40,
        80,
        0x555555
      );



    // 主人公位置取得

    const startPosition =
      MapManager.getStartPosition(
        'DeepCaveScene'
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

        // ゴールの老人

    this.oldman =
      this.add.image(
        600,
        250,
        'oldman'
      );


    this.oldman.setDisplaySize(
      32,
      32
    );


    this.oldman.setVisible(false);



    // 会話

    this.dialogueBox =
      new DialogueBox(this);



    this.zKey =
      this.input.keyboard!.addKey(
        Phaser.Input.Keyboard.KeyCodes.Z
      );



    this.cursors =
      this.input.keyboard!.createCursorKeys();


  }





  update() {


    const speed = 3;



    // 会話中は停止

    if (!this.isTalking) {


      let nextX =
        this.player.x;


      let nextY =
        this.player.y;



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





    // ゴール判定

    const goalDistance =
      Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        this.goal.x,
        this.goal.y
      );



    if (
      goalDistance < 40 &&
      !this.goalReached
    ) {


      this.goalReached = true;


      this.oldman.setVisible(true);


      this.isTalking = true;


      this.dialogueIndex = 0;


      this.showDialogue();


    }





    // 会話進行

    if (
      this.isTalking &&
      Phaser.Input.Keyboard.JustDown(
        this.zKey
      )
    ) {


      this.dialogueIndex++;



      if (
        this.dialogueIndex >=
        dialogues.oldMan.length
      ) {


        this.dialogueBox.hide();


        this.isTalking = false;



        GameStateManager.setCleared();



        this.goalReached = false;



        this.scene.start(
          'EndingScene'
        );


      } else {


        this.showDialogue();


      }


    }





    // MainSceneへ戻る

    const exitDistance =
      Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        this.exit.x,
        this.exit.y
      );



    if (
      exitDistance < 40 &&
      !this.goalReached
    ) {


      MapManager.moveTo(
        'MainScene',
        'deepEntrance'
      );


      this.scene.start(
        'MainScene'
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