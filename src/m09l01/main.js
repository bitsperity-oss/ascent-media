import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { basin } from "../../shared/math/models/basin.js";
import { greenhouse,rainfallOverRoof } from "../../shared/math/material/greenhouse.js";
import { supplyPipe } from "../../shared/math/material/oak-tank.js";
import { staff } from "../../shared/math/material/staff.js";
import { bench } from "../../shared/math/material/bench.js";
import { group,box,line,label,dot } from "../../shared/math/view/draw.js";
import { pour } from "../../shared/math/view/pour.js";

const garden=greenhouse(),table=bench("dawn");
const cups=["cylinder","cone"].map((kind,i)=>basin(kind,Math.sqrt((i?8:8/3)/Math.PI),3));
const ticks=Array.from({length:13},(_,i)=>[i*20]);
function windowView({ctx,m}){
  const [u,v,z]=m.at(track([0,[361,211,1.56]],[6,[380,200,1]],[45,[380,200,1]],[57,[378,194,1.04]]));
  const part=m.reduced?Math.floor(Math.min(8,Math.max(0,(m.t-5)/6)))/8:m.range(5,53,linear);
  group(ctx,{x:380-z*u,y:200-z*v,sx:z},()=>table(ctx,()=>{
    const stream=m.range(4.5,5)-m.range(53,53.35);
    const y=330,height=240;
    supplyPipe(ctx,[[188,47],[188,23],[567,23],[567,47]]);
    supplyPipe(ctx,[[356,-30],[356,23]]);
    staff(ctx,{x:356,y,height,ticks,notch:120});
    for(const [i,cup] of cups.entries()){
      const x=i?567:188;
      pour(ctx,cup,{x,y,height,time:m.reduced?0:m.t,part,stream,band:m.range(4,8),reach:i?-183:139});
      for(let j=1;j<=8;j++){
        const Y=y-height*cup.fill(j/8).u;
        if(part*8>=j){
          const X=i?384:328;
          dot(ctx,X,Y,5,"#fdfab9","#4b3724",1.3);
          line(ctx,[[X,Y],[X+(i?18:-18),Y]],"#fff2ac",2.4);
        }
      }
      group(ctx,{opacity:m.range(1,5)},()=>{
        box(ctx,x-53,344,106,42,"#173c34",12);
        label(ctx,(8*part).toFixed(1).replace(".",",")+" l",x,365,{color:"#fff9cc",size:28});
      });
    }
  }));
}
sequence([
 {paper:"dusk",paint({ctx,m}){
    const t=m.range(1,11),z=1+.8*t;
    group(ctx,{sx:z,x:380-z*(380+97*t),y:200-z*(200-18*t)},()=>{
      garden(ctx);
      box(ctx,0,0,760,400,"#153f4e4b");
      rainfallOverRoof(ctx,m.reduced?0:m.t,1-.6*t);
      supplyPipe(ctx,[[460,173],[460,194],[577,194],[577,414]]);
    });
  },lines:[
  [0,"Wieder Regen auf dem Glasdach im Tal. Folge der Rinne bis zum Fenster."],
  [6,"Ein Verteiler schickt gleich viel Wasser nach links und rechts. Beide Ströme bleiben gleich stark."]]},
 {paper:"meadow",paint:windowView,lines:[
  [12,"Die Kerbe aus Klasse 7 liegt auf halber Höhe. Beide Gefäße sind gleich hoch und fassen je acht Liter."],
  [18,"Die ersten Tropfen. Was geschieht rechts, ganz unten an der Spitze?"],
  [23,"Ein Liter in jedem Glas. Rechts berührt die Lichtspur schon die Kerbe. Links ist sie noch weit darunter."],
  [29,"Jeder volle Liter hinterlässt einen Punkt am Holz. Schau auf die Abstände auf beiden Seiten."],
  [38,"Du kannst den Film anhalten. Auf welcher Seite würde der nächste Liter die größere Strecke zurücklegen?"],
  [47,"Vier Liter haben links bis zur Kerbe gereicht. Rechts steht das Wasser jetzt weit darüber."],
  [56,"Oben wird das rechte Glas breit. Dieselbe Menge hebt die Oberfläche nur noch um ein kleines Stück."],
  [65,"Beide erreichen gleichzeitig den Rand. Wie kann ein Achtel des Inhalts eine halbe Höhe ergeben?"]
 ]}
],{cover:42});
