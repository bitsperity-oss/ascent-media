import { sequence } from "../../shared/math/stage/sequence.js";
import { lens } from "../../shared/math/view/lens.js";
import { gravel } from "../../shared/math/material/gravel.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { plane } from "../../shared/math/models/plane.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { dot,box,label,line,group } from "../../shared/math/view/draw.js";

const g=plane([-3.2,3.2],[-5,5],[0,70,760,300]),f=schoolPolynomial("x²(4-x²)");
const sky=gravel(g,f),Y=g.y(0);
const route=track([0,[0,1]],[5,[0,1]],[11,[-2,2.86]],[23,[-2,2.86]],
  [29,[0,2.4]],[40,[0,2.4]],[47,[2,2.86]],[54,[2,2.86]],[61,[0,1]]);
const path=track([0,-2.14],[11,-2.14],[14,-2,linear],[17,-2],[21,-1.86,linear],[29,-.58],
 [32,0],[35,0],[40,.58],[46,1.86],[48,2],[50,2],[54,2.14]);
function cross({ctx,p,m}){
  const [focus,z]=m.at(route),u=m.at(path);
  const camera=lens([g.x(focus),Y],z,[380,Y]);
  camera.draw(ctx,()=>sky(ctx,m.reduced?0:m.t));
  const pos=x=>camera.project(g.point(x,f.value(x)));
  group(ctx,{opacity:m.range(7,11)-m.range(54,58)},()=>{
    const [x,y]=pos(u);
    line(ctx,[[x,Y],[x,y]],p.ink,2.7,[5,6]);
    dot(ctx,x,y,10,p.mark,p.ink,3.4);
  });
  const all=1-m.range(4,8)+m.range(57,62);
  for(const [i,x] of [-2,0,2].entries()){
    const [v,w]=pos(x);
    group(ctx,{opacity:all},()=>{
      dot(ctx,v,w,9,p.paper,p.ink,2.8);
      dot(ctx,v,w,4,p.mark);
      box(ctx,v-28,w+26,56,47,"#0f2729eb",13);
      label(ctx,["A","B","C"][i],v,w+51,{size:31,color:p.ink});
    });
  }
  group(ctx,{opacity:m.range(59,63)},()=>{
    for(const [i,s] of ["−  |  +","+  |  +","+  |  −"].entries()){
      const x=g.x(2*i-2);
      box(ctx,x-69,323,138,55,"#10272be8",12);
      label(ctx,s,x,352,{size:31,color:p.ink});
    }
  });
}
sequence([{paper:"night",paint:cross,lines:[
  [0,"Ein Schnitt durch eine Kiesbank im Bach. Die helle Linie zeigt überall dieselbe Wasserhöhe. Drei Stellen auf dem Profil liegen genau dort."],
  [8,"Lass deinen Blick von links heraufwandern. Der Stein an der Oberfläche liegt zuerst unter Wasser."],
  [15,"Bei A erreicht die Kurve die Linie. Gleich dahinter ragt das Bett heraus. Die Höhe über dem Wasser hat ihr Vorzeichen gewechselt."],
  [24,"Die Kamera gleitet zur Mitte. Zwischen den beiden Rücken sinkt die Kiesbank auf Höhe des Wassers."],
  [32,"Bei B liegt die Kurve genau auf der Linie. Nimm dir einen Augenblick. Was geschieht einen Schritt weiter?"],
  [39,"Sie steigt wieder an. Auf beiden Seiten von B liegt sie über der Linie. Der Kontakt ist eine Berührung."],
  [47,"Bei C taucht der Rand erneut unter Wasser. Die Richtung des Wechsels ist diesmal umgekehrt."],
  [55,"Drei Nullstellen und nur zwei Vorzeichenwechsel. Bei A geht es von minus zu plus. Bei B bleibt es auf beiden Seiten positiv. Bei C geht es von plus zu minus."],
  [64,"Unser gezeichnetes Bett folgt einer Rechenregel. Woran sieht man schon am Term, wie die Kurve die Wasserlinie trifft?","f(x) = x² · (4 − x²)"]
 ]}],{cover:63});
