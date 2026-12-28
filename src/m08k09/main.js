import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,dot,label,arrow } from "../../shared/math/view/draw.js";
import { ellipse } from "../../shared/math/view/surface.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,person,shade,fog,ridge,drift,valley,slate,block,bone,deer,elephant,deep,whale } from "./giants.js";

const cream="#fff3cf",gold="#ffd36b",red="#ff9d7a",sea="#9fe0dc",ink="#163e35";
const serif={face:"Fraunces",color:cream};
function shadow({ctx,m}){
  ctx.drawImage(fog,0,0,W,H);
  const u=m.range(1,5),breath=m.reduced?1:1+.012*Math.sin(m.t*1.3),wave=m.reduced?1:Math.max(0,m.t-8)*5;
  shade(ctx,590,440,mix(120,390,u)*breath,.7*u,m.t>8?wave||1:0);
  drift(ctx,m.t,m.reduced);ridge(ctx);
  person(ctx,96,380,52,"#142b2c",{wave:m.t>8?wave||1:0});
}
function giant({ctx,m}){
  ctx.drawImage(valley,0,0,W,H);
  const g=m.range(2,6),h=mix(36,360,g);
  person(ctx,470,418,h,"#173a3c");person(ctx,250,424,36,"#ffcf8a");
  group(ctx,{opacity:m.range(6,7)},()=>{
    line(ctx,[[650,58],[650,418]],ink,4);for(const y of [58,418])line(ctx,[[636,y],[664,y]],ink,4);
    label(ctx,"10-mal",746,226,{size:40,color:ink,weight:700,halo:"#fff6dc",haloWidth:5});label(ctx,"so groß",746,270,{size:36,color:ink,weight:600,halo:"#fff6dc",haloWidth:5});
  });
}
function heavy({ctx,m}){
  ctx.drawImage(slate,0,0,W,H);
  const a=["#58b3ac","#2f7f80","#9fe0d2"],a1=["#ffd36b","#c9812a","#fff0b0"];
  block(ctx,96,372,1,24,a1);
  label(ctx,"60 kg",112,418,{size:36,color:gold,weight:600});
  const u=m.range(3,8);
  if(u>0)block(ctx,260,372,10,24,a,Math.max(.1,u));
  // The first little block stays marked in the corner of the large one.
  if(u>0)block(ctx,260,372,1,24,a1);
  group(ctx,{opacity:m.range(8.5,9.5)},()=>{label(ctx,"10 · 10 · 10",734,146,{...serif,size:44});label(ctx,"= 1000",734,206,{...serif,size:56,color:gold});});
  group(ctx,{opacity:m.range(12,13)},()=>{label(ctx,"60 000 kg",734,302,{...serif,size:48,color:red});label(ctx,"60 Tonnen",734,350,{size:34,color:cream,weight:600});});
}
function legs({ctx,m}){
  ctx.drawImage(slate,0,0,W,H);
  bone(ctx,120,236,15);label(ctx,"Knochen",120,300,{size:32,color:cream,weight:600});label(ctx,"1 Feld",120,344,{size:32,color:sea,weight:600});
  const u=m.range(2,4);
  if(u>0)group(ctx,{opacity:u},()=>{bone(ctx,370,210,150*mix(.6,1,u),m.range(4.2,5.2));label(ctx,"100 Felder",370,404,{size:36,color:sea,weight:600});});
  const o=m.range(10,11);
  group(ctx,{opacity:m.range(6,7)},()=>{label(ctx,"tragen",700,96,{size:32,color:cream,weight:600});label(ctx,"100-mal",700,142,{...serif,size:48,color:sea});});
  group(ctx,{opacity:o},()=>{label(ctx,"wiegen",700,210,{size:32,color:cream,weight:600});label(ctx,"1000-mal",700,256,{...serif,size:48,color:red});});
  group(ctx,{opacity:m.range(14,15)},()=>{line(ctx,[[580,300],[820,300]],"#fff3cf80",2.5);label(ctx,"1000 : 100 = 10",700,350,{...serif,size:38,color:gold});});
}
function alive({ctx,m}){
  ctx.drawImage(valley,0,0,W,H);
  ellipse(ctx,206,416,64,8);ctx.fillStyle="#0c26224d";ctx.fill();ellipse(ctx,592,418,190,13);ctx.fill();
  deer(ctx,200,414,1.05,"#6b3b22");elephant(ctx,580,416,1.72,"#39505a","#4d6873");
  const o=m.range(3.5,5);
  if(o>0)group(ctx,{opacity:o},()=>{dot(ctx,200,392,50,null,gold,5);ellipse(ctx,566,362,140,66);ctx.lineWidth=5;ctx.strokeStyle=gold;ctx.stroke();});
}
function sea2({ctx,m}){
  ctx.drawImage(deep,0,0,W,H);
  const t=m.reduced?4:m.t,x=mix(360,470,Math.min(1,t/12));
  whale(ctx,x,230+7*Math.sin(t*.7),1.36,Math.sin(t*1.1));
  const o=m.range(2.5,4);
  if(o>0)group(ctx,{opacity:.85*o},()=>{for(const u of [-150,-50,50,150])arrow(ctx,[x+u,424],[x+u,350],"#e8fff4",5,18);});
  person(ctx,x+262,360,34,"#0a2233");
}

sequence([
  {paint:shadow,paper:"night",width:W,height:H,lines:[
    [0,"Morgens auf einem Berg. Hinter dir steht tief die Sonne, vor dir hängt Nebel."],
    [7.5,"Und im Nebel steht ein Riese. Er winkt, wenn du winkst. Es ist dein Schatten."]]},
  {paint:giant,paper:"night",width:W,height:H,lines:[
    [16,"Könnte es so einen Riesen wirklich geben? Ein Mensch, nur zehnmal so groß?"]]},
  {paint:heavy,paper:"night",width:W,height:H,lines:[
    [25,"Er wäre zehnmal so hoch, zehnmal so breit und zehnmal so tief."],
    [34,"Das macht tausendmal so viel Körper. Aus 60 Kilogramm werden 60 Tonnen."]]},
  {paint:legs,paper:"night",width:W,height:H,lines:[
    [42,"Und seine Beine? Wie viel ein Knochen trägt, hängt von seiner Schnittfläche ab."],
    [50.5,"Die wächst nur in zwei Richtungen, also auf das Hundertfache."],
    [57,"Jedes Stück Knochen müsste zehnmal so viel tragen. Der Riese könnte kaum stehen."]]},
  {paint:alive,paper:"night",width:W,height:H,lines:[
    [66,"Darum ist ein Elefant kein großes Reh. Wer schwer ist, braucht viel dickere Beine."]]},
  {paint:sea2,paper:"night",width:W,height:H,lines:[
    [77,"Die größten Tiere der Welt haben gar keine Beine. Einen Wal trägt das Wasser."],
    [86,"Länge mal zehn, Fläche mal hundert, Körper mal tausend. Daran scheitert jeder Riese."]]}
],{cover:14.5});
