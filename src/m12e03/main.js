import { sequence } from "../../shared/math/stage/sequence.js";
import { snowRidge,snowLight } from "../../shared/math/material/snow-ridge.js";
import { group,dot,line,box,label } from "../../shared/math/view/draw.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { decimal } from "../../shared/math/view/plot.js";

const height=t=>.19*t+.76*Math.sin(1.43*t)+.21*Math.cos(2.4*t);
const slope=t=>.19+.76*1.43*Math.cos(1.43*t)-.21*2.4*Math.sin(2.4*t);
const x=u=>(u-515)/86,edge=u=>194-51*height(x(u));
const layers=[0,1,2].map(depth=>snowRidge(edge,{seed:64+depth,depth}));
const sky=snowLight();
const travel=track([0,5],[21,169,linear],[29,245]);
const mark=track([0,205],[15,370],[28,416],[42,416],[56,644]);
const accents=["#ffdf9a","#89f5dc","#ffac72"];
function guide(ctx,u,y,v,i){
  const angle=-Math.atan(v*51/86);
  group(ctx,{x:u,y,angle},()=>{
    line(ctx,[[-61,0],[61,0]],"#172735",11);
    line(ctx,[[-61,0],[61,0]],accents[i],5.5,i===2?[11,7]:[]);
    dot(ctx,0,0,9,accents[i],"#17303b",3);
  });
}
function scene({ctx,m}){
  const pan=m.at(travel),u=m.at(mark),a=pan+u,v=slope(x(a)),y=edge(a);
  const stack=1-m.range(28,36),down=m.range(39,44);
  sky(ctx,m.reduced?0:m.t);
  for(const [i,draw] of layers.entries())draw(ctx,pan,(i-1)*82*stack-36*down);
  const middle=y-36*down;
  group(ctx,{opacity:m.range(4,8)},()=>{
    line(ctx,[[u,middle-82*stack-36],[u,middle+82*stack+35]],"#fff2d6",2,[6,6]);
    for(let i=0;i<3;i++)group(ctx,{opacity:m.range(5+3*i,8+3*i)},()=>{
      guide(ctx,u,middle+(i-1)*82*stack,v,i);
    });
  });
  group(ctx,{opacity:m.range(13,17)*(1-m.range(35,38))},()=>{
    box(ctx,19,17,252,117,"#142937e9",15);
    for(let i=0;i<3;i++){
      const b=41+i*35;
      label(ctx,["F + c","F","F − c"][i],38,b,{size:23,color:accents[i],align:"left"});
      label(ctx,"m ≈ "+decimal(v,2),247,b,{size:23,color:accents[i],align:"right"});
    }
  });
  group(ctx,{opacity:down},()=>{
    box(ctx,19,247,722,140,"#0c2731ed",18);
    const ordinate=w=>320-42*slope(x(w+pan));
    const q=Array.from({length:Math.ceil(u-45)+1},(_,i)=>Math.min(45+i,u));
    line(ctx,[[39,320],[719,320]],"#a8dbde89",2);
    line(ctx,q.map(w=>[w,ordinate(w)]),"#ffc38b",4);
    line(ctx,[[u,middle+11],[u,ordinate(u)]],"#fffbddae",2,[4,6]);
    dot(ctx,u,ordinate(u),8,"#ffdf9a","#17303b",2);
    label(ctx,"F′",706,279,{size:27,color:"#ffecbb",face:"Fraunces"});
  });
}
sequence([{paint:scene,paper:"night",lines:[
  [0,"Drei Grate im ersten Licht. Der hinterste trägt dieselben Mulden und Spitzen wie der vorderste."],
  [6,"Ein Profil, dreimal gezeichnet. Der Höhenabstand zwischen benachbarten Spuren bleibt an jeder Stelle gleich."],
  [13,"Wir legen an gleicher waagerechter Stelle drei kurze Tangenten an. Lies die Steigungen im Kästchen."],
  [20,"Die Höhen unterscheiden sich. Die Steigungen stimmen überein, auch wenn der Hang die Richtung wechselt."],
  [28,"Nimm die Höhenabstände zurück. Die äußeren Tangenten gleiten nach oben und unten zur mittleren. Keine muss sich drehen."],
  [36,"Die Grate decken sich. Aus den drei Messungen an jeder Stelle wird ein einziger Wert."],
  [43,"Trage die gemeinsame Steigung als eigene Höhe auf. Unter der Nulllinie fällt der Grat, darüber steigt er."],
  [51,"Die Spur der Steigungen verrät den Verlauf. Wie hoch der Berg beginnt, verrät sie nicht."],
  [57,"Welche zusätzliche Messung würde die Höhe festlegen?"]
]}],{cover:19});
