export class GameStateManager {


  private static cleared = false;


  static clearGame() {

    this.cleared = false;

  }



  static setCleared() {

    this.cleared = true;

  }



  static isCleared() {

    return this.cleared;

  }


}