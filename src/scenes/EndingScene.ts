import Phaser from 'phaser';


export class EndingScene extends Phaser.Scene {


  private zKey!: Phaser.Input.Keyboard.Key;

  private cursor!: Phaser.GameObjects.Text;

  private button!: Phaser.GameObjects.Text;


  constructor() {

    super('EndingScene');

  }



  create() {


    this.cameras.main.setBackgroundColor(
      '#000000'
    );


    // 文字

    const message =
      this.add.text(
        400,
        220,
        '洞窟の奥で、\n探していたものを見つけた。',
        {
          fontSize: '28px',
          color: '#ffffff',
          align: 'center'
        }
      )
      .setOrigin(0.5)
      .setAlpha(0);



    const title =
      this.add.text(
        400,
        350,
        '洞窟の探検家',
        {
          fontSize: '40px',
          color: '#ffff00'
        }
      )
      .setOrigin(0.5)
      .setAlpha(0);



    const end =
      this.add.text(
        400,
        420,
        'THE END',
        {
          fontSize: '32px',
          color: '#ffffff'
        }
      )
      .setOrigin(0.5)
      .setAlpha(0);



    this.cursor =
      this.add.text(
        310,
        520,
        '▶',
        {
          fontSize: '24px',
          color: '#ffff00'
        }
      )
      .setAlpha(0);



    this.button =
      this.add.text(
        350,
        520,
        'タイトルへ戻る',
        {
          fontSize: '24px',
          color: '#ffffff',
          backgroundColor: '#333333',
          padding: {
            x: 20,
            y: 10
          }
        }
      )
      .setAlpha(0);



    // 順番に表示

    this.tweens.add({

      targets: message,

      alpha: 1,

      duration: 1500,

      delay: 1000

    });



    this.tweens.add({

      targets: title,

      alpha: 1,

      duration: 1500,

      delay: 2500

    });



    this.tweens.add({

      targets: end,

      alpha: 1,

      duration: 1500,

      delay: 4000

    });



    this.tweens.add({

      targets: [
        this.cursor,
        this.button
      ],

      alpha: 1,

      duration: 1000,

      delay: 5500

    });



    // キー

    this.zKey =
      this.input.keyboard!.addKey(
        Phaser.Input.Keyboard.KeyCodes.Z
      );


  }



  update() {


    if (
      Phaser.Input.Keyboard.JustDown(
        this.zKey
      )
    ) {


      // 戻る時フェードアウト

      this.cameras.main.fadeOut(
        1000,
        0,
        0,
        0
      );


      this.cameras.main.once(
        Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE,
        () => {

          this.scene.start(
            'TitleScene'
          );

        }
      );


    }


  }


}