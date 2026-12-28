import { sequence } from "../../shared/math/stage/sequence.js";
import { notchedLeaf } from "../../shared/math/material/notched-leaf.js";
import { frond } from "../../shared/math/material/botany.js";
import { layer } from "../../shared/math/view/surface.js";
import { mirrorWater } from "../../shared/math/material/mirror.js";
import { landscape } from "../../shared/math/material/valley.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { group,label,line,dot,box,trace } from "../../shared/math/view/draw.js";

const leaf=notchedLeaf(),mirror=mirrorWater({width:796,bank:200,seed:9}),sky=landscape();
const reeds=layer(760,400,g=>{
  for(const [x,y,length,turn,seed] of [[-25,411,190,-.76,33],[781,445,174,-1.98,952],
    [-25,397,214,-.18,26],[784,417,217,-2.78,416]])frond(g,x,y,length,turn,seed);
},1.6);
const ink="#103538",cream="#fff5c8",amber="#ffb965";
function card(ctx,name,x,y){
  box(ctx,x-123,y-24,246,52,ink,9,cream);
  label(ctx,name,x,y+2,{size:31,color:cream,max:221});
}
function stream({ctx,m}){
  const t=m.t,time=m.reduced?0:t;
  const still=m.range(19.9,24.5)-m.range(64.1,68.3);
  const mark=m.range(14.2,15.4)-m.range(64.4,66);
  const sway=(1-still)*.058*Math.sin(time*.7);
  const turn=m.range(31.7,36.3),ghost=m.range(30,31.7)-m.range(46.4,48.7);
  const hidden=m.range(28.7,30)-m.range(40,42);
  // Paint beyond the crop so ripples never expose an empty edge.
  group(ctx,{x:-18},()=>mirror(ctx,g=>{
    sky(g,796,200,"dawn",113);
    group(g,{x:398,y:200,angle:sway},()=>leaf.draw(g,{mark}));
  },{time,tint:"#0c3442",wave:(1-still)*1.5,opacity:.76}));
  ctx.drawImage(reeds,0,0,760,400);
  if(still>0){
    group(ctx,{opacity:still},()=>{
      box(ctx,0,200,760,200,"#0e333f");
      line(ctx,[[0,200],[760,200]],cream,3);
      group(ctx,{x:380,y:200,sx:1,sy:-1,opacity:1-hidden},()=>leaf.draw(ctx,{mark}));
    });
  }
  if(ghost>0)group(ctx,{x:380,y:200,angle:turn*Math.PI,opacity:ghost*(1-.55*m.range(40,42))},()=>{
    leaf.draw(ctx,{mark,color:"#9be7ff"});
  });
  const [dx,dy]=leaf.notch,a=[380+dx,200+dy],b=[380+dx,200-dy];
  if(t>=23&&t<30||t>=50&&t<64){
    const u=t<30?m.range(23.25,26.8):m.range(53.3,57);
    const path=trace([a,b],u);
    line(ctx,path,ink,6.6);
    line(ctx,path,cream,3.8,[7,6]);
    if(u===1){
      line(ctx,[[b[0]+2,185],[b[0]+15,185],[b[0]+15,198]],cream,3.6);
      for(const p of [a,b])dot(ctx,...p,10,amber,ink,3);
    }
  }
  if(t>=24&&t<64){
    card(ctx,"Original",157,82);
    const tag=t<30?"Spiegelbild":t<40?"halbe Drehung":t<47?"zwei Kerben":"Spiegelbild";
    card(ctx,tag,t>=30&&t<40?156:605,318);
    dot(ctx,380,200,8,cream,ink,3.2);
  }
  if(t>=41&&t<48){
    dot(ctx,380-dx,b[1],10,"#9be7ff",ink,3);
    dot(ctx,...b,10,amber,ink,3);
  }
  if(t>=56&&t<64)card(ctx,"Spiegelachse",595,200);
  if(t>=14.2&&t<19.7)group(ctx,{x:380,y:200,angle:sway},()=>glow(ctx,dx,dy,39,"#ffe384",mark*.93));
}
sequence([{paint:stream,paper:"night",lines:[
  [0,"Am Bach berührt der Stiel eines Blattes das Wasser. Die Spitze zeigt nach oben. Ihr Bild zeigt nach unten."],
  [9,"Achte auf den linken Rand des Blattes. Eine Kerbe unterbricht dort die Blattadern. Wo siehst du die Kerbe im Wasser?"],
  [19,"Lass die Wellen zur Ruhe kommen. In unserer Zeichnung sitzt die Kerbe im Spiegelbild genau unter der echten."],
  [29,"Könnte das eine halbe Drehung sein? Wir drehen eine Kopie des Blattes um das Ende des Stiels."],
  [38,"Die Spitze landet unten. Aber die blaue Kerbe landet rechts. Vergleiche sie mit der goldenen im Spiegelbild."],
  [48,"Die goldene Kerbe bleibt auf der linken Seite. Der Weg zu ihrem Bild kreuzt die Wasserlinie im rechten Winkel."],
  [57,"Der Punkt und sein Bild sind gleich weit von der Linie entfernt. Diese Linie ist unsere Spiegelachse."],
  [64,"Eine einzige Kerbe hat verraten, welche Bewegung zum Bild passt."]
]}],{cover:19});
