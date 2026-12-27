import { sequence } from "../../shared/math/stage/sequence.js";
import { growSquare } from "../../shared/math/view/figurate.js";
import { moss } from "../../shared/math/material/mosaic.js";
import { gradient } from "../../shared/math/view/surface.js";
import { track } from "../../shared/math/core/motion.js";
import { box,label,group } from "../../shared/math/view/draw.js";

const rug=moss(830);
const size=track([0,1],[4,1],[9,2],[13,2],[17,3],[22,3],[26,4],[33,4],[39,5]);
const scale=track([0,197],[5,161],[10,122],[17,95],[26,72],[38,58],[50,64]);
const place=[0,0,6,14,23,34];
function view({ctx,m,index}){
  rug(ctx);
  const t=m.range(0,51),turn=m.range(13,49);
  const glare=gradient(ctx.createLinearGradient(25+t*114,57,704,362),"#f6ac54a8","#c4783e41","#31112545");
  box(ctx,0,0,760,400,glare);
  growSquare(ctx,5,{size:m.at(size),scale:m.at(scale),yaw:-.7*(1-turn),pitch:.54+(Math.PI/2-.54)*turn,
    center:[380,201],placed:(k,j)=>k===1?1:m.stagger(j,.57,place[k],1.28)});
  if(index>=5)for(let k=1;k<=5;k++){
    const y=72+(5-k)*64;
    group(ctx,{opacity:m.stagger(k-1,.69,46,1.3)},()=>{
      box(ctx,598,y-21,60,44,"#17372ee6",11);
      label(ctx,2*k-1,628,y+1,{color:"#fff9d8",size:30});
    });
  }
}
sequence([{paint:view,lines:[
  [0,"Ein Stein auf dem Waldboden. Eine Seite, genau einen Stein lang."],
  [6,"Ein zweiter Rand legt sich um die Ecke. Drei Steine genügen.","1 + 3 = 4"],
  [14,"Zwei Arme und eine Ecke. Der dritte Rand braucht fünf Steine.","4 + 5 = 9"],
  [23,"Jeder Arm wächst um einen Stein. Der neue Rand hat zwei mehr als der vorige.","9 + 7 = 16"],
  [34,"Noch einmal. Vier oben, vier rechts und ein gemeinsamer Eckstein.","16 + 9 = 25"],
  [46,"Von oben siehst du die ganze Summe. Jede neue Lage enthält eine ungerade Zahl von Steinen.","1 + 3 + 5 + 7 + 9 = 5²"],
  [55,"Fünf Lagen sind sichtbar. Wie kommst du von diesem Bild zu einer Aussage über jede beliebige Zahl von Lagen?"]
]}],{cover:32});
