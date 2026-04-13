import {
  Project,
  Sprite,
} from "https://unpkg.com/leopard@^1/dist/index.esm.js";

import Stage from "./Stage/Stage.js";
import PlayerAbilitysPlayer from "./PlayerAbilitysPlayer/PlayerAbilitysPlayer.js";
import PlayerAbilitysDrone from "./PlayerAbilitysDrone/PlayerAbilitysDrone.js";
import PlayerAbilitysSprite1 from "./PlayerAbilitysSprite1/PlayerAbilitysSprite1.js";
import InvintoryBackground from "./InvintoryBackground/InvintoryBackground.js";
import AbilityButton from "./AbilityButton/AbilityButton.js";
import SolidItems from "./SolidItems/SolidItems.js";
import SolidSolid from "./SolidSolid/SolidSolid.js";
import MapSprite4 from "./MapSprite4/MapSprite4.js";
import BatteryLeftWatch from "./BatteryLeftWatch/BatteryLeftWatch.js";
import BatteryMidWatch from "./BatteryMidWatch/BatteryMidWatch.js";
import BatteryRightWatch from "./BatteryRightWatch/BatteryRightWatch.js";
import IntroName from "./IntroName/IntroName.js";
import IntroLight from "./IntroLight/IntroLight.js";
import IntroNameCover from "./IntroNameCover/IntroNameCover.js";
import IntroNameCover2 from "./IntroNameCover2/IntroNameCover2.js";
import IntroKeyToStart from "./IntroKeyToStart/IntroKeyToStart.js";
import IntroSprite1 from "./IntroSprite1/IntroSprite1.js";
import IntroSprite2 from "./IntroSprite2/IntroSprite2.js";
import Bosses from "./Bosses/Bosses.js";
import Sprite2 from "./Sprite2/Sprite2.js";
import CursorFront from "./CursorFront/CursorFront.js";
import CurserBack from "./CurserBack/CurserBack.js";

const stage = new Stage({ costumeNumber: 1 });

const sprites = {
  PlayerAbilitysPlayer: new PlayerAbilitysPlayer({
    x: 0,
    y: -40,
    direction: 180,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 125,
    visible: true,
    layerOrder: 1,
  }),
  PlayerAbilitysDrone: new PlayerAbilitysDrone({
    x: 25,
    y: 0,
    direction: -90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 10,
    visible: false,
    layerOrder: 5,
  }),
  PlayerAbilitysSprite1: new PlayerAbilitysSprite1({
    x: -74,
    y: 36,
    direction: -90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 2,
  }),
  InvintoryBackground: new InvintoryBackground({
    x: 0,
    y: 0,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 9,
  }),
  AbilityButton: new AbilityButton({
    x: 150,
    y: -115,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 10,
  }),
  SolidItems: new SolidItems({
    x: 0,
    y: 0,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 3,
    size: 75,
    visible: false,
    layerOrder: 3,
  }),
  SolidSolid: new SolidSolid({
    x: 0,
    y: 0,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 34,
    size: 100,
    visible: true,
    layerOrder: 4,
  }),
  MapSprite4: new MapSprite4({
    x: 0,
    y: 0,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 11,
  }),
  BatteryLeftWatch: new BatteryLeftWatch({
    x: 12.5,
    y: 0,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 2,
    size: 150,
    visible: false,
    layerOrder: 8,
  }),
  BatteryMidWatch: new BatteryMidWatch({
    x: 25,
    y: 0,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 150,
    visible: false,
    layerOrder: 7,
  }),
  BatteryRightWatch: new BatteryRightWatch({
    x: 37.5,
    y: 0,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 150,
    visible: false,
    layerOrder: 6,
  }),
  IntroName: new IntroName({
    x: 0,
    y: 0,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 2,
    size: 100,
    visible: false,
    layerOrder: 12,
  }),
  IntroLight: new IntroLight({
    x: 0,
    y: 0,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 16,
  }),
  IntroNameCover: new IntroNameCover({
    x: 255,
    y: 0,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 13,
  }),
  IntroNameCover2: new IntroNameCover2({
    x: 255,
    y: -50,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 15,
  }),
  IntroKeyToStart: new IntroKeyToStart({
    x: 0,
    y: -173,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 21,
  }),
  IntroSprite1: new IntroSprite1({
    x: 46.00006357869198,
    y: 28.000000000000007,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 14,
  }),
  IntroSprite2: new IntroSprite2({
    x: 0,
    y: 100,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 22,
  }),
  Bosses: new Bosses({
    x: 36,
    y: 28,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 17,
  }),
  Sprite2: new Sprite2({
    x: 0,
    y: -115,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 100,
    visible: false,
    layerOrder: 18,
  }),
  CursorFront: new CursorFront({
    x: -240,
    y: 180,
    direction: 43,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 200,
    visible: true,
    layerOrder: 20,
  }),
  CurserBack: new CurserBack({
    x: -240,
    y: 180,
    direction: 90,
    rotationStyle: Sprite.RotationStyle.ALL_AROUND,
    costumeNumber: 1,
    size: 300,
    visible: true,
    layerOrder: 19,
  }),
};

const project = new Project(stage, sprites, {
  frameRate: 30, // Set to 60 to make your project run faster
});
export default project;
