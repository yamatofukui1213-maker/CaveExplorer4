import Phaser from 'phaser';

export class DialogueBox {

  private box: Phaser.GameObjects.Rectangle;
  private nameText: Phaser.GameObjects.Text;
  private messageText: Phaser.GameObjects.Text;


  constructor(scene: Phaser.Scene) {

    // 背景
    this.box = scene.add.rectangle(
      400,
      500,
      720,
      140,
      0x000000
    );

    this.box.setStrokeStyle(
      4,
      0xffffff
    );


    // 名前
    this.nameText = scene.add.text(
      80,
      430,
      '',
      {
        fontSize: '22px',
        color: '#ffff00'
      }
    );


    // 本文
    this.messageText = scene.add.text(
      80,
      470,
      '',
      {
        fontSize: '24px',
        color: '#ffffff',
        wordWrap: {
          width: 620
        }
      }
    );


    this.hide();

  }



  show(
    name: string,
    message: string
  ) {

    this.nameText.setText(name);
    this.messageText.setText(message);

    this.box.setVisible(true);
    this.nameText.setVisible(true);
    this.messageText.setVisible(true);

  }



  hide() {

    this.box.setVisible(false);
    this.nameText.setVisible(false);
    this.messageText.setVisible(false);

  }

}