import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { endView } from "../../shared/math/models/plane-window.js";
import { glassPlanes } from "../../shared/math/view/plane-window.js";
import { gradient } from "../../shared/math/view/surface.js";
import { line,group,dot } from "../../shared/math/view/draw.js";
import { quartz } from "../../shared/math/material/quartz.js";

const wall=quartz();
const end=endView([1,-1,1]);
const yaw=track([0,2.52],[20,2.23],[34,2.07],[48,2.39],[54,2.35],[66,end.yaw]);
const pitch=track([0,.31],[22,.18],[41,.33],[56,.29],[66,end.pitch]);
const bend=track([0,0],[29,0],[35,1],[43,1],[49,0]);
const shift=track([0,0],[53,0],[58,1.05]);
const box=[[-2,2],[-2,2],[-2,2]],point=u=>[u,-u,u];
function light(ctx,c,v,r){
  const [x,y]=c.project(v);
  dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x,y,0,x,y,r),"#fffdee","#ffeda3a9","#ffad4800"));
  dot(ctx,x,y,r*.155,"#fffde1");
}
function chamber({ctx,m}){
  const t=m.reduced?5:m.t;
  wall(ctx,t);
  const c=spaceFrame({box,yaw:m.at(yaw),pitch:m.at(pitch),view:[103,21,554,358]});
  const edge=2.2+2.6*m.range(62,66);
  const a=1.6*(1-m.range(0,6)),b=-2.5*(1-m.range(7,14)),d=m.at(shift),k=m.at(bend);
  const third=m.range(20,25);
  glassPlanes(ctx,c,[
    {row:[1,1,0,a],ink:"#70f6de",alpha:.6,stroke:edge},
    {row:[0,1,1,b],ink:"#ffad72",alpha:.6,opacity:m.range(7,10),stroke:edge},
    {row:[1,k,-1,d],ink:"#b198ff",alpha:.59,opacity:third,stroke:edge}
  ],{shine:true});
  if(m.t<14)return;
  const lo=point(-2),hi=point(-2+4*m.range(14,18,linear));
  const path=[c.project(lo),c.project(hi)];
  const all=k===0&&d===0;
  group(ctx,{opacity:m.range(14,15)},()=>{
    if(all)for(const [size,ink] of [[22,"#ffe77724"],[11,"#ffdd6477"],[5,"#fff7bf"]])line(ctx,path,ink,size);
    else line(ctx,path,"#f7f9ff",2.5,[6,6]);
    if(all)light(ctx,c,point(-2+4*m.range(14,18,linear)),19);
    else if(k!==0)light(ctx,c,[0,0,0],52+5*Math.sin(t*1.9));
    else if(m.t>63)dot(ctx,...c.project([0,0,0]),4,"#fff5cd");
  });
  if(m.t>=18&&m.t<29){
    const u=-1.85+3.7*m.range(18,28,linear);
    light(ctx,c,point(u),30);
  }
  if(m.t>=66){
    // End-on, the three pairwise lines project to three distinct points.
    for(const v of [[d,-d,0],[d,0,0]])group(ctx,{opacity:m.range(66,69)},()=>dot(ctx,...c.project(v),4,"#fff5cd"));
  }
}
sequence([{paint:chamber,paper:"night",lines:[
  [0,"Im Fels öffnet sich ein Fenster aus Licht. Denke dir seine ebene Fläche in alle Richtungen fort."],
  [7,"Eine zweite Ebene gleitet heran. Jede steht für eine Bedingung an einen Ort im Raum."],
  [14,"Wo beide Bedingungen gelten, leuchtet eine ganze Gerade auf.","x + y = 0      y + z = 0"],
  [20,"Das violette Fenster legt sich genau durch die Lichtspur. Jeder Ort auf der Geraden passt jetzt zu allen dreien.","x − z = 0"],
  [29,"Wir drehen die dritte Ebene um eine Achse durch die Mitte. Beobachte die Spur.","x − z = 0   →   x + y − z = 0"],
  [36,"Die ersten beiden Ebenen teilen immer noch eine Gerade. Auf ihr erfüllt nur die helle Mitte auch die dritte Bedingung.","(0 | 0 | 0)"],
  [43,"Zurück in die alte Lage. Die ganze Gerade gehört wieder zu allen drei Ebenen."],
  [52,"Nun verschieben wir die violette Ebene parallel zu sich selbst. Sie verfehlt die gemeinsame Gerade.","x − z = 1,05"],
  [59,"Sieh genau längs der gestrichelten Geraden. Gleich schauen wir auf die Kanten aller drei Fenster."],
  [66,"Je zwei Kanten treffen sich. Doch die drei zugehörigen Schnittgeraden liegen auseinander. Es gibt keinen Punkt auf allen dreien."],
  [73,"Welche Rechnung verrät uns das auch ohne Bild?"]
]}],{cover:38});
