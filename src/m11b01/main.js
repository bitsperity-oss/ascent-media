import { sequence } from "../../shared/math/stage/sequence.js";
import { boardwalk } from "../../shared/math/scenes/boardwalk.js";
import { plane } from "../../shared/math/models/plane.js";
import { seam } from "../../shared/math/models/seam.js";
import { reciprocal } from "../../shared/math/models/reciprocal.js";
import { hyperbola } from "../../shared/math/view/reciprocal.js";
import { seamGraph } from "../../shared/math/view/seam.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { group,label,line,dot } from "../../shared/math/view/draw.js";

const g=plane([-4,4],[-3,3],[76,58,608,276]);
const shore=boardwalk(g),pole=reciprocal(1);
const sections=[seam(0,{left:()=>1,right:()=>1}),seam(0,{left:()=>-1,right:()=>1})];
function profile(ctx,p,i,h,{gap=0,ink=p.other,other=p.mark,r=9}={}){
  if(i===2){
    line(ctx,[h.point(0,h.y0),h.point(0,h.y1)],p.ink,2.4,[6,6]);
    hyperbola(ctx,p,h,pole,{ink,width:5});
  }else seamGraph(ctx,p,h,sections[i],{gap,ink,other,r,markers:!gap});
}
function transform(i){
  return ({ctx,p,m})=>{
    const vanish=m.range(8,13),u=m.range(0,7);
    group(ctx,{opacity:1-vanish},()=>shore(ctx,i,{time:m.reduced?0:m.t,offset:(1-u)*(i===1?-205:282)}));
    group(ctx,{opacity:vanish},()=>coordinateWindow(ctx,p,g,{dx:2,dy:1}));
    group(ctx,{opacity:m.range(6,9)},()=>profile(ctx,p,i,g,{gap:i===0?.5*(1-m.range(9,14)):0,
      ink:vanish<.6?"#fff1a7":p.other,other:vanish<.6?"#fff1a7":p.mark}));
    if(i===0&&m.t>=15){
      const d=1.6-1.42*m.range(15,18);
      for(const s of [-1,1])dot(ctx,...g.point(s*d,1),6,p.glow,p.ink,2);
    }
  };
}
function three({ctx,p,m}){
  for(let i=0;i<3;i++){
    const x=135+i*245,h=plane([-3,3],[-2.5,2.5],[x-98,78,196,226]);
    group(ctx,{opacity:!i?1:m.stagger(i-1,2,1,1.3)},()=>{
      line(ctx,[[x,75],[x,308]],p.grid);line(ctx,[[x-102,191],[x+102,191]],p.grid);
      profile(ctx,p,i,h,{r:7});
      label(ctx,["Die Lücke","Der Sprung","Der Pol"][i],x,345,{color:p.ink,face:"Fraunces",size:30});
    });
  }
}
sequence([
 {paper:"linen",paint:transform(0),lines:[
   [0,"Am See fehlt eine Bohle. Auf beiden Seiten endet das Holz auf gleicher Höhe."],
   [7,"Die Vorderkante wird zur Linie. Im Gedankenbild wird der fehlende Abschnitt immer kürzer."],
   [14,"Schließlich fehlt genau ein Punkt. Von beiden Seiten kündigt sich dieselbe Höhe an."]
 ]},
 {paper:"meadow",paint:transform(1),lines:[
   [20,"Am zweiten Steg reichen die Bretter bis zur selben Stelle. Doch der Weg hat eine Stufe."],
   [27,"Die Kanten lassen sich beliebig nahe an die Trennstelle verfolgen. Der Höhenunterschied bleibt."],
   [34,"Ein einziger Punkt hat nur eine Höhe."]
 ]},
 {paper:"clay",paint:transform(2),lines:[
   [39,"Weiter am Ufer fällt der Fels schroff ab. Auf der anderen Seite ragt die Wand über uns hinaus."],
   [46,"Der Stein hat eine endliche Höhe. Seine Silhouette regt ein Modell an, in dem es keine letzte Höhe gibt."],
   [53,"Ein Ast verschwindet nach unten, der andere nach oben. Ein größeres Fenster würde nur mehr von ihnen zeigen."]
 ]},
 {paper:"night",paint:three,lines:[
   [59,"Drei unterbrochene Wege. In allen drei Bildern fehlt der Wert in der Mitte."],
   [65,"Wo würde ein einziger Punkt den Weg schließen?"]
 ]}
],{cover:6});
