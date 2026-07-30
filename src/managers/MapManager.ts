export type MapName =
  | 'MainScene'
  | 'DeepCaveScene';



export type ExitName =
  | 'deepEntrance'
  | 'mainEntrance';



export interface MapPosition {

  x:number;

  y:number;

}



export class MapManager {


  private static nextPosition:
    {
      scene: MapName;
      exit: ExitName;
    }
    | null = null;




  private static positions:
    Record<
      MapName,
      Record<
        string,
        MapPosition
      >
    >
    = {


    MainScene: {


      deepEntrance: {

        x:620,

        y:300

      }


    },



    DeepCaveScene: {


      mainEntrance: {

        x:200,

        y:300

      }


    }


  };





  static moveTo(

    scene: MapName,

    exit: ExitName

  ) {


    this.nextPosition = {

      scene,

      exit

    };


  }





  static getStartPosition(

    scene: MapName

  ): MapPosition | null {



    if (
      !this.nextPosition ||
      this.nextPosition.scene !== scene
    ) {

      return null;

    }



    const position =
      this.positions
        [scene]
        [this.nextPosition.exit];



    this.nextPosition = null;



    return position ?? null;


  }





  static clear() {


    this.nextPosition = null;


  }


}