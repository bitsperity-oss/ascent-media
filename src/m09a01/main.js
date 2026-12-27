import { sequence } from "../../shared/math/stage/sequence.js";
import { ropeField } from "../../shared/math/scenes/rope.js";
import { track,linear } from "../../shared/math/core/motion.js";

const field=ropeField();
const rise=track([0,0],[7,0],[19,.48],[31,.85],[38,1]);
function scene({ctx,p,m}){
  field(ctx,p,{
    turn:m.range(1,24),
    lift:m.at(rise),
    baseLine:m.range(16,24),altitude:m.range(39,44,linear),
    diagram:m.range(31,46),dimensions:m.t>=51
  });
}
sequence([{paper:"night",paint:scene,lines:[
  [0,"Zwei Pfähle stehen zehn Meter auseinander. Ihre Befestigungen sind gleich hoch."],
  [7,"Das Seil dazwischen misst zehn Meter und zwanzig Zentimeter. Der rote Ring sitzt genau in der Seilmitte."],
  [15,"Wir ziehen den Ring langsam senkrecht nach oben. Das Seil dehnt sich nicht. Die gestrichelte Linie verbindet die Befestigungen."],
  [24,"Die Mitte passiert die Linie. Wie hoch kann sie steigen? Nur zwanzig Zentimeter? Oder viel weiter?"],
  [32,"Wenn das Seil straff ist, betrachten wir jede Hälfte als gerade Strecke. Das geringe Eigengewicht lassen wir dann außer Acht."],
  [40,"Fälle vom Ring das Lot auf die Verbindungslinie. Die beiden Seilhälften sind gleich lang. Der Ring liegt auf der Mittelsenkrechten."],
  [48,"Zwei rechtwinklige Dreiecke. Jedes hat die gleiche Grundseite und dieselbe Höhe."],
  [54,"Was verraten die fünf waagerechten Meter und die 5,1 Meter Seil über die Höhe h?"]
]}],{cover:46});
