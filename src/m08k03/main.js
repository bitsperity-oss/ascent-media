import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { point,coordinates } from "../../shared/math/tasks/coordinates.js";
import { notch } from "../../shared/math/models/notch.js";
import { plane } from "../../shared/math/models/plane.js";
import { signedArea } from "../../shared/math/models/polygon.js";
import { polygon,line,dot,label } from "../../shared/math/view/draw.js";

const bed=notch(8,5,3,2);
const grid=plane([0,8],[0,5],[140,50,480,300],true);
const pos=q=>grid.point(...q);
const area=(id,name,n,wrong)=>number(id,name,n,{unit:"m²",wrong});
function task(mode){
  const first=mode===0,down=mode===1;
  const target=first?[bed.x,bed.y]:down?[bed.x,0]:[0,bed.y];
  const title=first?"Die innere Ecke":down?"Ein senkrechter Schnitt":"Ein waagerechter Schnitt";
  const sides=down?bed.columns:bed.rows;
  const name="DPQ"[mode];
  const wrong=first?"Miss von der oberen rechten Ecke aus. Der Ursprung liegt dagegen unten links.":down?
    "Gehe von D gerade nach unten bis zum Rand. Welche Koordinate bleibt gleich?":
    "Gehe von D waagerecht nach links, bis du auf den Rand triffst. Welcher Wert bleibt gleich?";
  return {title,tag:first?"Abstecken":"Zerlegung "+mode,
    question:first?"Oben rechts fällt ein 3 m breites, 2 m hohes Stück weg. Setze den inneren Pflock D. Tippe ins Raster oder schreibe x | y. Wie groß ist das entfernte Stück?":
      "Ziehe von D(5 | 3) einen Schnitt "+(down?"nach unten":"nach links")+" bis zum äußeren Rand, indem du den Endpunkt "+name+" setzt. Berechne die einzelnen Inhalte und ihre Summe.",
    widget:coordinates({grid,paper:first?"linen":down?"meadow":"tide",targets:[{id:"end",name,offset:first?[-23,21]:down?[22,-23]:[23,-22]}],
      avoid:first?[[530,27,51,27],[656,110,51,27]]:[[466,150,25,25]],
      alt:"Raster in Metern. Die fünf äußeren Pflöcke stehen bei (0 | 0), (8 | 0), (8 | 3), (5 | 5) und (0 | 5)."+(first?"":" Der sechste steht bei (5 | 3)."),
      underlay({ctx,p},[q]){
        const v=bed.boundary.map(pos);
        line(ctx,[v[2],pos([8,5]),v[4]],p.ink,2,[7,6]);
        if(first){
          line(ctx,[v[4],v[5],v[0],v[1],v[2]],p.ink,3.8);
          label(ctx,"3 m",530,27,{color:p.mark,size:24});
          label(ctx,"2 m",656,110,{color:p.mark,size:24});
        }else polygon(ctx,v,p.other+"22",p.ink,3);
        if(q&&q[0]>=0&&q[0]<=8&&q[1]>=0&&q[1]<=5){
          if(first)line(ctx,[v[2],pos(q),v[4]],p.mark,4);
          else{
            if(q.every((x,i)=>x===target[i])){
              sides.forEach((rect,i)=>polygon(ctx,rect.map(pos),(i?p.mark:p.other)+"33"));
            }
            line(ctx,[v[3],pos(q)],p.mark,5,[10,6]);
          }
        }
        v.forEach((a,i)=>{
          if(i===3&&first)return;
          dot(ctx,...a,8,"#9f572a","#532911",2);dot(ctx,...a,4,"#ffe7a4");
        });
        if(!first)label(ctx,"D",466,150,{color:p.ink,size:25,weight:600});
      }}),
    fields:[point("end","Pflock "+name,target,{wrong}),
      ...first?[area("loss","Ausschnitt",6,"Breite mal Höhe. Hier wird der Inhalt der Kerbe gesucht.")]:
      [area("one",down?"Links":"Unten",signedArea(sides[0]),down?"Die linke Fläche reicht bis ganz nach oben.":"Das untere Stück nimmt die volle Breite ein."),
       area("two",down?"Rechts":"Oben",signedArea(sides[1]),down?"Unterhalb der Kerbe bleiben 5 − 2 Meter Höhe.":"Oben bleibt die Breite 8 − 3."),
       area("sum","Gesamtes Beet",bed.area,"Addiere die beiden Teilflächen. Die ausgesparte Ecke ist schon entfernt.")]],
    hint:wrong,solution:first?"Von (8 | 5) aus 3 nach links und 2 nach unten führt zu D(5 | 3). Die Kerbe misst 3 · 2 = 6 m².":
      down?"P(5 | 0) liegt unter D. Links liegen 5 · 5 = 25 m² und rechts 3 · 3 = 9 m². Zusammen sind das 34 m².":
      "Q(0 | 3) liegt links von D. Unten liegen 8 · 3 = 24 m² und oben 5 · 2 = 10 m². Wieder sind es 34 m²."};
}
exercise({decoration:false,lead:"Das Beet passt in ein Rechteck von 8 m × 5 m. Ein Rastersprung entspricht 1 m. Links unten liegt der Ursprung.",
  steps:[0,1,2].map(task),ending:"Zwei Schnitte, dieselbe Fläche. Auch die Gegenprobe stimmt. Das Rechteck hat 40 m², die fehlende Ecke 6 m². Es bleiben 34 m²."});
