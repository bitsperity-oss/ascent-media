import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,dot,label } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random,mix } from "../../shared/math/core/numbers.js";
import { sack } from "./sack.js";

const W=880,H=440;
const gold="#ffd98d",cream="#fff1cc";
const serif={face:"Fraunces",color:cream};

const stage=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,H),"#0b1226","#182044","#2a1f45");g.fillRect(0,0,W,H);
  const rand=random(12);
  for(let i=0;i<150;i++)dot(g,rand()*W,rand()**1.4*290,.4+rand()**3*1.5,"#fff6da"+(i%3?"66":"b3"));
  // A velvet cloth on the table, lit from above.
  g.beginPath();g.moveTo(0,322);g.bezierCurveTo(240,300,640,300,W,322);g.lineTo(W,H);g.lineTo(0,H);g.closePath();
  g.save();g.clip();
  g.fillStyle=gradient(g.createRadialGradient(440,350,20,440,370,520),"#7a2f4c","#4b1c3d","#1c1029");g.fillRect(0,290,W,150);
  for(let i=0;i<26;i++){
    const x=i*36-20+rand()*16;
    g.beginPath();g.moveTo(x,300);g.bezierCurveTo(x+8,350,x-26,390,x+(x-440)*.18,450);
    g.lineWidth=5+rand()*12;g.strokeStyle=i%2?"#ffb9a012":"#0b061826";g.stroke();
  }
  g.restore();
  grain(g,9,64);
},1.4);
function table(ctx,warm=1){
  ctx.drawImage(stage,0,0,W,H);
  dot(ctx,440,230,300,gradient(ctx.createRadialGradient(440,230,10,440,230,300),"#ffcb7a"+Math.round(46*warm).toString(16).padStart(2,"0"),"#ffcb7a00"));
}
function lamp(ctx,x,y,r=17,a=1){
  if(a<=0)return;
  glow(ctx,x,y,r*2.7,"#ffc763",.85*a);
  group(ctx,{opacity:a},()=>dot(ctx,x,y,r*.62,"#fff6d6",gold,2));
}
const breath=m=>m.reduced?.5:.5+.35*Math.sin(m.t*1.7);

const orders=[[8,"mal 2"],[15,"plus 6"],[23,"die Hälfte"],[31,"minus deine Zahl"]];
function trick({ctx,m}){
  table(ctx);
  const out=m.range(41,43);
  sack(ctx,440,mix(276,262,out),mix(190,150,out),{light:breath(m)*(1-out),opacity:m.arrive(.2,1.6)*(1-.55*out)});
  for(const [i,[at,text]] of orders.entries()){
    const end=orders[i+1]?.[0]??40;
    group(ctx,{y:-8*m.arrive(at,.9),opacity:m.range(at,at+.7)*(1-m.range(end-.6,end))},()=>label(ctx,text,440,82,{...serif,size:58,color:gold}));
  }
  if(out>0){
    for(let i=0;i<3;i++){
      const u=m.arrive(41+i*.35,1.8);
      lamp(ctx,mix(440,250+190*i,u),mix(200,212-(i===1?34:0),u),mix(10,34,u),Math.min(1,3*u));
    }
    group(ctx,{opacity:m.range(43,44)},()=>label(ctx,"3",440,82,{...serif,size:92,color:gold}));
  }
}

const columns=[132,286,440,594,748],heads=["gedacht","mal 2","plus 6","Hälfte","minus gedacht"];
function rows({ctx,m}){
  table(ctx,.4);
  for(const [i,h] of heads.entries())group(ctx,{opacity:m.range(1+i*.3,1.6+i*.3)},()=>label(ctx,h,columns[i],74,{color:"#d9d3e6",size:i===4?22:25}));
  line(ctx,[[62,104],[818,104]],"#ffd98d4d",2);
  for(const [k,row] of [[4,8,14,7,3],[10,20,26,13,3]].entries())for(const [i,n] of row.entries()){
    const at=(k?10.5:3)+i*1.1,y=172+k*92;
    if(i===4)dot(ctx,columns[i],y,64*m.range(at,at+.6),gradient(ctx.createRadialGradient(columns[i],y,4,columns[i],y,64),"#ffc7637a","#ffc76300"));
    group(ctx,{opacity:m.range(at,at+.6)},()=>label(ctx,n,columns[i],y,{...serif,size:i===4?64:52,color:i===4?gold:cream}));
  }
}

// The same six lights belong to the same two bags from the first picture on.
function bags({ctx,m}){
  table(ctx);
  const twin=m.range(9.6,11.8),half=m.range(24.5,27.5),centre=m.range(27.5,29.5),leave=m.range(33,36),stay=m.range(36,38.5);
  const left=mix(mix(440,280,twin),370,centre),right=mix(440,600,twin)+190*half;
  if(twin>0)sack(ctx,right,226,150,{light:breath(m),opacity:Math.min(1,twin*2)*(1-half)});
  sack(ctx,left-300*leave,226-30*leave,mix(190,150,twin),{light:breath(m),opacity:1-leave});
  const cut=m.range(23.2,24.4)*(1-half);
  if(cut>0)line(ctx,[[440,98],[440,98+290*cut]],gold,3,[4,9]);
  for(let side=0;side<2;side++)for(let i=0;i<3;i++){
    const at=17+(side*3+i)*.55,u=m.arrive(at,1.1);
    if(u<=0)continue;
    const under=(side?600:left)+(i-1)*56,y=352;
    let x=under,Y=mix(-20,y,u),r=17,a=1;
    if(side){x+=190*half;a=1-half;}
    else {
      const beside=530+i*76;
      x=mix(mix(under,beside,centre),250+190*i,stay);
      Y=mix(mix(Y,236,centre),222-(i===1?30:0),stay);r=mix(mix(17,21,centre),36,stay);
    }
    lamp(ctx,x,Y,r,a);
  }
  const say=(text,from,to)=>group(ctx,{opacity:m.range(from,from+.7)*(1-m.range(to-.5,to))},()=>label(ctx,text,440,58,{...serif,size:46,color:gold}));
  say("deine Zahl",2,8.6);say("mal 2",9.2,15.6);say("plus 6",16.2,22.6);say("die Hälfte",23.2,30.6);say("minus deine Zahl",31.4,37.6);
}

const steps=[[1,0,"x"],[2,0,"2x"],[2,6,"2x + 6"],[1,3,"x + 3"],[0,3,"3"]];
const words=["gedacht","mal 2","plus 6","Hälfte","minus x"];
function letters({ctx,m}){
  table(ctx,.35);
  for(const [i,[n,k,text]] of steps.entries()){
    const y=52+i*76,at=.6+i*1.9;
    group(ctx,{opacity:m.range(at,at+.8)},()=>{
      label(ctx,words[i],196,y,{color:"#d9d3e6",size:26,align:"right"});
      for(let j=0;j<n;j++)sack(ctx,262+j*66,y-1,58);
      for(let j=0;j<k;j++)lamp(ctx,(n?262+n*66:262)+j*34,y,10);
      label(ctx,text,660,y,{...serif,size:48,color:i===4?gold:cream,align:"left"});
      if(i<4)line(ctx,[[92,y+38],[800,y+38]],"#ffd98d2b",1.5);
    });
  }
}

function yours({ctx,m}){
  table(ctx);
  const half=m.range(15,17),leave=m.range(17.4,19),only=m.range(24,26);
  const left=mix(280,440,only);
  sack(ctx,600+170*half,206,150,{light:breath(m),opacity:1-half});
  // After the answer the bag returns alone, still tied.
  sack(ctx,left-220*leave*(1-only),206+60*only,150+40*only,{light:breath(m),opacity:only>0?only:1-leave});
  for(let side=0;side<2;side++)for(let i=0;i<5;i++){
    const u=m.arrive(1.8+(side*5+i)*.32,1);
    if(u<=0)continue;
    const base=(side?600:280)+(i-2)*46;
    if(side)lamp(ctx,base+170*half,mix(-20,346,u),15,1-half);
    else lamp(ctx,mix(base,200+i*120,leave),mix(mix(-20,346,u),214-(i%2?26:0),leave),mix(15,30,leave),1-only);
  }
  group(ctx,{opacity:m.range(1.2,2)*(1-m.range(14.4,15))},()=>label(ctx,"plus 10",440,52,{...serif,size:46,color:gold}));
  group(ctx,{opacity:m.range(18.4,19.4)*(1-only)},()=>label(ctx,"5",440,80,{...serif,size:88,color:gold}));
}

sequence([
  {paint:trick,paper:"night",width:W,height:H,lines:[
    [0,"Denk dir eine Zahl. Eine kleine reicht. Verrate sie niemandem."],
    [8,"Verdopple sie."],
    [15,"Zähle sechs dazu."],
    [23,"Nimm davon die Hälfte."],
    [31,"Zieh die Zahl ab, an die du am Anfang gedacht hast."],
    [41,"Bei dir ist drei übrig."]]},
  {paint:rows,paper:"night",width:W,height:H,lines:[
    [49,"Woher weiß der Film das? Rechnen wir es mit der Vier nach."],
    [59,"Und mit der Zehn. Wieder drei."],
    [66,"Ist das bei jeder Zahl so? Alle ausprobieren kann niemand."]]},
  {paint:bags,paper:"night",width:W,height:H,lines:[
    [73,"Darum kommt deine Zahl in einen Beutel. Wie viele Lichter darin sind, weiß der Film nicht."],
    [82,"Verdoppeln heißt: ein zweiter Beutel, genauso voll."],
    [89,"Sechs dazu. Diese Lichter kann jeder zählen."],
    [96,"Die Hälfte von allem: ein Beutel und drei Lichter."],
    [104,"Jetzt geht deine Zahl weg. Das ist genau der Beutel."],
    [111,"Drei Lichter bleiben. Was im Beutel war, ist egal."]]},
  {paint:letters,paper:"night",width:W,height:H,lines:[
    [119,"Einen Beutel zu malen dauert lange. Darum schreibt man kurz x."],
    [130,"Das x steht für jede Zahl, die sich jemand denken kann. Auch für null. Auch für eine Million."]]},
  {paint:yours,paper:"night",width:W,height:H,lines:[
    [140,"Bau den Trick um: Leg diesmal zehn Lichter dazu statt sechs. Was bleibt am Ende?"],
    [155,"Fünf. Es bleibt immer die Hälfte von dem, was dazukommt.","(2x + 10) : 2 − x = 5"],
    [164,"Und was in deinem Beutel war, weißt nur du."]]}
],{cover:94});
