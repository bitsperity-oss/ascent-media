import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { hauls,estimate,CATCH } from "./catch.js";
import { W,H,board,water,shoal,fish,group,line,box,label,dot } from "./lake.js";

const gold="#ffd36b",cream="#fff3cf",sea="#9fe0dc",orange="#ffa35e";
const plate=(ctx,text,o,color=gold)=>group(ctx,{opacity:o},()=>{box(ctx,250,186,380,92,"#0b2733d9",20,"#9fe0dc66");label(ctx,text,440,234,{face:"Fraunces",size:66,color});});
function swim({ctx,m}){
  water(ctx);
  shoal(ctx,m.t,i=>m.range(10+i*.1,10.4+i*.1),{still:m.reduced});
  plate(ctx,"? Fische",m.range(3,4)*(1-m.range(7.6,8.5)));
  plate(ctx,"50 markiert",m.range(15.4,16.2)*(1-m.range(18,18.8)),orange);
}
// The forty fish of the first catch lie in eight columns, one mark in each.
const spots=[[0,2],[1,0],[2,3],[3,1],[4,2]];
function tray(ctx,m,from,{x=150,y=66,gapX=82,gapY=62}={}){
  box(ctx,x-52,y-42,7*gapX+104,4*gapY+84,"#1e6474",26,"#e0c48e");
  for(let row=0;row<5;row++)for(let col=0;col<8;col++){
    const o=m.range(from+(row*8+col)*.05,from+.5+(row*8+col)*.05);
    group(ctx,{opacity:o},()=>fish(ctx,x+col*gapX,y+row*gapY+(1-o)*-30,.12*Math.sin(row*3+col),{size:2.7,mark:+(spots.some(([a,b])=>a===row&&b*2+row%2===col)),color:"#c9e6e1"}));
  }
}
function caught({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  tray(ctx,m,.4);
  group(ctx,{opacity:m.range(3.4,4.4)},()=>label(ctx,"5 von 40, also 1 von 8",440,414,{size:48,color:orange,weight:700}));
}
function whole({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const x=72,w=736,step=w/8,y=150,all=m.range(11,15.5)*8;
  box(ctx,x-6,y-6,w+12,132,"#0b2733",16,"#9fe0dc66");
  for(let i=0;i<8;i++){
    const on=i===0?m.range(1,2):Math.min(1,Math.max(0,all-i));
    group(ctx,{opacity:on},()=>{box(ctx,x+i*step+4,y+2,step-8,116,i?"#2b8392":"#d9703a",10);fish(ctx,x+(i+.5)*step,y+34,0,{size:2.5,mark:i?0:1,color:"#d3ebe2"});label(ctx,"50",x+(i+.5)*step,y+84,{size:42,color:"#fffaf0",weight:700});});
    if(i)line(ctx,[[x+i*step,y],[x+i*step,y+120]],"#9fe0dc4d",2,[6,6]);
  }
  label(ctx,"alle Fische im See",440,96,{size:42,color:cream,weight:600});
  group(ctx,{opacity:m.range(2,3)*(1-m.range(10,11))},()=>label(ctx,"mit Punkt",x+step/2-10,316,{size:40,color:orange,weight:600,align:"left"}));
  group(ctx,{opacity:m.range(15.5,16.5)},()=>label(ctx,"≈ 400",440,366,{face:"Fraunces",size:104,color:gold}));
}
function again({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const X=v=>70+(v-200)*1.42,Y=338;
  line(ctx,[[56,Y],[824,Y]],cream,3);for(const v of [200,300,400,500,600,700]){line(ctx,[[X(v),Y-10],[X(v),Y+10]],cream,3);label(ctx,String(v),X(v),Y+42,{size:36,color:cream,weight:600});}
  label(ctx,"geschätzte Fische",440,434,{size:36,color:cream});
  const high={};
  for(const [i,k] of hauls.entries()){
    const t=i===0?.4:i===1?1.6:i===2?4:9+(i-3)*.7,v=estimate(k);high[v]=(high[v]??0)+1;
    const o=m.range(t,t+.6);if(o>0)group(ctx,{opacity:o,y:-(1-o)*60},()=>dot(ctx,X(v),Y-4-high[v]*36,15,i===0?gold:orange,"#0b2733",2.5));
    if(i<3)group(ctx,{opacity:m.range(t+.2,t+.8)*(1-m.range(8,9))},()=>label(ctx,k+" mit Punkt",X(v)+(i===0?0:i===1?24:-24),Y-(i===0?110:78),{size:34,color:i===0?gold:orange,weight:600}));
  }
  group(ctx,{opacity:m.range(16.2,17)*(1-m.range(19.4,20))},()=>label(ctx,"zusammen "+hauls.reduce((a,b)=>a+b)+" von "+CATCH*hauls.length,520,82,{size:44,color:orange,weight:700}));
  const truth=m.range(20,21.5);
  if(truth>0)group(ctx,{opacity:truth},()=>{line(ctx,[[X(380),Y],[X(380),82]],sea,4,[9,8]);label(ctx,"in Wahrheit 380",X(380)+18,72,{size:44,color:sea,weight:700,align:"left"});});
}
sequence([
  {paint:swim,paper:"night",width:W,height:H,lines:[
    [0,"Wie viele Fische leben in diesem See? Einfach zählen geht nicht. Alle schwimmen durcheinander."],
    [9,"Fang 50 Fische, gib jedem einen orangen Punkt und lass sie wieder frei."],
    [18.5,"Jetzt warte, bis sie sich überall verteilt haben."]]},
  {paint:caught,paper:"night",width:W,height:H,lines:[
    [25,"Fang noch einmal, diesmal 40 Fische. Fünf davon tragen einen Punkt. Das ist jeder achte.","5/40 = 1/8"]]},
  {paint:whole,paper:"night",width:W,height:H,lines:[
    [35,"Dann trägt wohl auch im ganzen See jeder achte Fisch einen Punkt. Und das sind genau deine 50."],
    [45.5,"Ein Achtel sind 50 Fische. Acht Achtel sind der ganze See.","8 · 50 = 400"]]},
  {paint:again,paper:"night",width:W,height:H,lines:[
    [55,"Das ist nur eine Schätzung. Beim nächsten Mal sind es vielleicht vier oder sechs mit Punkt."],
    [64,"Darum fängt man mehrmals und zählt alles zusammen. 61 von 480, wieder fast genau ein Achtel."],
    [74.5,"In unserem See schwimmen 380 Fische. Gut geschätzt, ohne sie alle zu zählen!"]]}
],{cover:30});
