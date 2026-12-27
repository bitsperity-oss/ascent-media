import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { lastLight } from "../../shared/math/scenes/last-light.js";

const glass=lastLight(785);
const level=track([0,-.8],[14,0],[20,0],[31,.6],[35,.6],[44,.963],[49,1],[59,1],[65,1.31]);
const turn=track([0,-.27],[18,.33],[32,.17],[52,-.18],[68,.13]);
const tilt=track([0,.27],[15,.47],[30,.29],[47,.18],[58,.065],[65,.11]);
sequence([{paper:"night",paint:({ctx,p,m})=>{
  glass(ctx,p,m.t,{height:m.at(level),yaw:m.at(turn),pitch:m.at(tilt),calm:m.reduced,
    normal:m.range(49,51)*(1-m.range(57,59)),ray:m.range(28,30)*(1-m.range(35,38))});
},lines:[
  [0,"Über dem See schwebt eine Kugel aus Glas. Eine dünne Platte steigt durch sie hindurch."],
  [7,"Licht entsteht nur dort, wo die Platte die Kugelfläche trifft. Ein Kreis aus Licht."],
  [14,"Jetzt geht die Platte durch die Mitte. Größer wird der Kreis nicht."],
  [21,"Die Platte steigt weiter, parallel zu sich selbst. Der Kreis zieht sich zusammen."],
  [29,"Drei Strecken werden sichtbar. Nur die schräge vom Mittelpunkt bis zur Kugelfläche behält ihre Länge."],
  [37,"Je näher die Platte dem oberen Pol kommt, desto kürzer wird der Radius des Lichtkreises."],
  [45,"Wie viele gemeinsame Punkte bleiben im letzten Augenblick?"],
  [49,"Genau einer. Der Radius zu diesem Punkt steht senkrecht auf der Platte. Hier berührt sie die Kugel."],
  [59,"Noch ein Stück höher. Das Licht erlischt."],
  [65,"Kein gemeinsamer Punkt mehr."]
]}],{cover:16});
