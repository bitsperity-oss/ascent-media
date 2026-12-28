import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,dot,label } from "../../shared/math/view/draw.js";
import { random } from "../../shared/math/core/numbers.js";
import { W,H,FLOOR,room,cloth,cup,pebble } from "./cups.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc",red="#ff9d7a";
const serif={face:"Fraunces",color:cream};
const X=[190,440,690];
function offer({ctx,m}){
  ctx.drawImage(room,0,0,W,H);
  const lift=m.range(11,13),pick=m.range(5,6);
  for(const i of [0,1,2]){
    const sway=m.reduced?0:i===2?m.range(18,19)*Math.max(0,Math.sin((m.t-18)*1.6))*.05:0;
    cup(ctx,X[i],FLOOR,1.12,{lift:i===1?lift+1.3*m.range(23.6,25.2):sway,chosen:i?0:pick});
  }
  if(pick>0)group(ctx,{opacity:pick},()=>label(ctx,"dein Tipp",X[0],FLOOR+58,{size:32,color:sea,weight:600}));
  const ask=m.range(18.5,19.5),no=m.range(29,30);
  if(ask>0)group(ctx,{opacity:ask*(1-.45*no)},()=>{for(const i of [0,2])label(ctx,m.t<25?"?":"1 : 1",m.t<25?X[i]:440,m.t<25?120:236,{...serif,size:m.t<25?84:74,color:gold});});
  if(no>0)line(ctx,[[352,268],[352+176*no,268-64*no]],red,7);
}
// Every place of the pebble once. The pick stays on the left.
const rows=[{gold:0,open:1},{gold:1,open:2},{gold:2,open:1}];
function cases({ctx,m}){
  ctx.drawImage(cloth,0,0,W,H);
  const verdict=m.range(20.5,21.5);
  for(const [j,r] of rows.entries()){
    const y=140+j*146,o=m.range(.4+j*.9,1.2+j*.9);
    group(ctx,{opacity:o},()=>{
      for(const i of [0,1,2])cup(ctx,92+i*140,y,.66,{see:i===r.open?.42*(1-m.range(12.2+j*1.7,13+j*1.7)):.42,gold:i===r.gold,lift:i===r.open?m.range(12+j*1.7,13+j*1.7)*.5:0,chosen:i?0:m.range(9.2,10)});
    });
    group(ctx,{opacity:m.range(20.4+j*1.5,21.2+j*1.5)},()=>{const x=j===0?546:694;pebble(ctx,x,y-52,30);});
  }
  group(ctx,{opacity:verdict},()=>{
    line(ctx,[[452,24],[452,H-24]],"#fff3cf33",2);
    label(ctx,"bleiben",546,34,{size:32,color:sea,weight:600});label(ctx,"wechseln",746,34,{size:32,color:gold,weight:600});
  });
  group(ctx,{opacity:m.range(29,30)},()=>{
    fraction(ctx,"1","3",546,316,sea);fraction(ctx,"2","3",806,316,gold);
  });
}
function fraction(ctx,a,b,x,y,color){
  label(ctx,a,x,y-34,{...serif,size:58,color});line(ctx,[[x-30,y],[x+30,y]],color,4);label(ctx,b,x,y+38,{...serif,size:58,color});
}
// Three hundred independent rounds with a fixed seed.
const games=(()=>{const r=random(2028);return Array.from({length:300},()=>Math.floor(r()*3)===Math.floor(r()*3));})();
function many({ctx,m}){
  ctx.drawImage(cloth,0,0,W,H);
  const n=m.reduced?(m.t>3?300:0):Math.min(300,Math.max(0,Math.floor((m.t-1)*300/9.5)));
  let stay=0;
  for(let i=0;i<300;i++){
    const x=50+i%30*26.9,y=42+Math.floor(i/30)*26.5;
    if(i<n){if(games[i])stay++;dot(ctx,x,y,9.5,games[i]?"#57b9b6":"#ffcf5f");}else dot(ctx,x,y,4,"#ffffff24");
  }
  for(const [x,name,k,c] of [[236,"bleiben",stay,sea],[640,"wechseln",n-stay,gold]]){label(ctx,name,x,336,{size:34,color:c,weight:600});label(ctx,String(k),x,404,{...serif,size:84,color:c});}
}
const PICK=43,GOLD=67;
function hundred({ctx,m}){
  ctx.drawImage(cloth,0,0,W,H);
  for(let i=0;i<100;i++){
    const x=46+i%20*41.5,y=106+Math.floor(i/20)*84,keep=i===PICK||i===GOLD;
    const o=keep?0:m.range(6+((i*37)%100)*.035,6.7+((i*37)%100)*.035);
    if(o<1)group(ctx,{opacity:1-o},()=>cup(ctx,x,y-o*22,.235,{chosen:i===PICK?m.range(2.5,3.2):0}));
    if(o>0)dot(ctx,x,y-4,3,"#ffffff30");
  }
  if(m.t>11)for(const i of [PICK,GOLD]){
    const x=46+i%20*41.5,y=88+Math.floor(i/20)*84;
    group(ctx,{opacity:m.range(11,12)},()=>{ctx.beginPath();ctx.arc(x,y,40,0,2*Math.PI);ctx.lineWidth=4;ctx.strokeStyle=i===PICK?sea:gold;ctx.stroke();});
  }
}
function reveal({ctx,m}){
  ctx.drawImage(room,0,0,W,H);
  const u=m.range(2,4);
  for(const i of [0,1,2])cup(ctx,X[i],FLOOR,1.12,{lift:i===1?1:i===2?u:0,gold:i===2,chosen:i?0:1});
}

sequence([
  {paint:offer,paper:"night",width:W,height:H,lines:[
    [0,"Unter einem der drei Becher liegt ein goldener Kiesel. Du tippst auf einen."],
    [9,"Ich weiß, wo er liegt. Darum hebe ich einen anderen hoch, der leer ist."],
    [17.5,"Zwei sind noch zu. Bleibst du bei deinem Becher, oder wechselst du?"],
    [25.5,"Viele sagen: Das ist doch egal, es steht eins zu eins. Aber das stimmt nicht."]]},
  {paint:cases,paper:"night",width:W,height:H,lines:[
    [35,"Spielen wir alles durch. Der Kiesel liegt links, in der Mitte oder rechts, jeweils gleich oft."],
    [44,"Du tippst jedes Mal links. Ich hebe einen leeren Becher hoch, nie den mit dem Kiesel."],
    [55,"Bleiben gewinnt nur in der ersten Reihe. Wechseln gewinnt in den beiden anderen."],
    [64,"Das ist ein Drittel gegen zwei Drittel."]]},
  {paint:many,paper:"night",width:W,height:H,lines:[
    [70,"Glaubst du nicht? Dann spielen wir dreihundert Runden."],
    [81.5,"Bleiben hätte 95-mal gewonnen, Wechseln 205-mal."]]},
  {paint:hundred,paper:"night",width:W,height:H,lines:[
    [89,"Und bei hundert Bechern? Du tippst auf einen, ich hebe achtundneunzig leere hoch."],
    [100,"Zwei sind noch zu. Willst du jetzt wirklich bei deinem bleiben?"]]},
  {paint:reveal,paper:"night",width:W,height:H,lines:[
    [108,"Der Vorteil kommt daher, dass ich weiß, wo der Kiesel liegt."],
    [115,"Hätte ich nur geraten, würde dir das Wechseln nichts bringen."]]}
],{cover:20});
