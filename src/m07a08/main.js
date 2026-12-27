import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,dot,box,label } from "../../shared/math/view/draw.js";
import { brook } from "../../shared/math/scenes/wheels.js";
import { grain } from "../../shared/math/material/fibre.js";
import { layer } from "../../shared/math/view/surface.js";

const day=brook("autumn"),night=brook("night");
const sand=layer(880,120,c=>{
  c.fillStyle="#f3d9a1";c.fillRect(0,0,880,120);
  grain(c,43,7483,8);
});
function scene(frame){
  const {ctx,m}=frame;
  const time=m.reduced?Math.floor(m.t):m.t;
  // Through second 16 the original time and wheel phase agree.
  // The flow then slows linearly over three seconds and stops before the next strike.
  const coast=Math.min(3,Math.max(0,time-16));
  const phase=Math.min(time,16)+coast-coast*coast/6;
  const ghost=17.5+18.5*m.range(26,44);
  const model={a:3,b:5,t:phase,water:phase,to:36,future:ghost>17.5?ghost:0,light:true};
  const f=m.range(16,35);
  if(f<1)day({...frame,model});
  group(ctx,{opacity:f},()=>night({...frame,model}));
  group(ctx,{opacity:.24},()=>ctx.drawImage(sand,0,320));
  if(m.t>22){
    group(ctx,{opacity:m.range(22,25)},()=>{
      box(ctx,302,78,276,51,"#102d2ced",18);
      label(ctx,"Spur bei altem Tempo",440,104,{color:"#fff1c8",size:24});
    });
  }
  if(m.t>40) {
    const x=71+782*30/36;
    group(ctx,{opacity:m.range(41,44)},()=>{
      line(ctx,[[x,329],[x,410]],"#992913",3);
      dot(ctx,x,348,13,null,"#992913",3);
      box(ctx,x-13,379,26,26,null,5,"#992913");
      label(ctx,"30 s",440,175,{face:"Fraunces",color:"#ffdc9c",size:43});
    });
  }
  group(ctx,{opacity:m.range(49,56)},()=>{
    const x=71+782*15/36,u=x+782*15/36;
    line(ctx,[[71,329],[x-3,329]],"#803b1f",3);
    line(ctx,[[x+3,329],[u,329]],"#803b1f",3);
    for(const a of [71,x,u])line(ctx,[[a,323],[a,335]],"#803b1f",3);
  });
}
sequence([{paint:scene,paper:"night",width:880,height:440,lines:[
  [0,"Abend am Bach. Zwei Glocken beginnen gemeinsam."],
  [5,"Ein Kreis alle drei Sekunden. Ein Quadrat alle fünf."],
  [11,"Verfolge die beiden Spuren. Gleich liegen zwei Zeichen übereinander."],
  [15,"Fünf Umläufe links. Drei rechts. Ein gemeinsamer Schlag.","5 · 3 s = 3 · 5 s"],
  [19,"Das Wasser versiegt. Die Räder laufen aus. Die Spur endet."],
  [26,"Wie sähe der Sand aus, wenn die Räder ihr altes Tempo gehalten hätten?"],
  [33,"Die offenen Zeichen gehören zu diesem gedachten Weiterlaufen."],
  [41,"Bei dreißig Sekunden träfen sich beide wieder."],
  [49,"Der Abstand zwischen den gemeinsamen Schlägen ist immer gleich.","0 s      →      15 s      →      30 s"]
]}],{cover:15.2});
