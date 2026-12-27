import { sequence } from "../../shared/math/stage/sequence.js";
import { lens } from "../../shared/math/view/lens.js";
import { track } from "../../shared/math/core/motion.js";
import { verge } from "../../shared/math/scenes/verge.js";

const field=verge();
const zoom=track([0,5.7],[10,3.8],[29,3.1],[38,2.4],[54,1],[73,1]);
const flight=track([0,[249,118]],[8,[290,73]],[12,[290,73]],[20,[340,109]],[26,[415,77]],[32,[415,77]],[42,[502,120]],[48,[524,80]],[64,[591,125]],[73,[680,51]]);
function panorama({ctx,m,index}){
  const [x,y]=m.at(flight);
  const a=m.range(31,53);
  const factor=m.at(zoom);
  const focus=[Math.max(380/factor,Math.min(760-380/factor,x*(1-a)+380*a)),Math.max(200/factor,104+96*a)];
  const camera=lens(focus,factor);
  const t=m.reduced?0:m.t;
  const visitor={x,y:y+Math.sin(1.43*t)*2.1,angle:-.27+Math.sin(.63*t)*.46,flight:.52+.38*Math.cos(17*t)};
  camera.draw(ctx,()=>field(ctx,{visitor,grid:m.range(42,54),titles:m.range(53,58),chosen:index>=6?[0,1]:[]}));
}
sequence([{paint:panorama,lines:[
  [0,"Am Wegrand steht eine Blüte im Licht."],
  [8,"Hinter ihr gleich die nächste. Eine Biene fliegt von Kopf zu Kopf."],
  [16,"Wir folgen dem hellen Streifen und zählen. Hier stehen die Blüten dicht."],
  [25,"Wenn wir bis zum Ende des Weges weiterzählen, kennen wir dann die ganze Wiese?"],
  [34,"Lass den Blick steigen. Hinter dem Lichtstreifen fällt der Hang in den Schatten."],
  [44,"Eine Hälfte der Fläche lag die ganze Zeit außerhalb unseres Blicks."],
  [54,"Vier gleich große Fenster. Die beiden oberen liegen am Weg. Nur dort haben wir gesucht."],
  [64,"Wir könnten dort jede Blüte finden und die Wiese trotzdem falsch einschätzen. Welche Fenster fehlen?"]
]}],{cover:10});
