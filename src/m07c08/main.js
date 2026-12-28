import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,dot,label,arrow } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";
import { mix,random } from "../../shared/math/core/numbers.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { W,H,SEA,level,world,screen,bell } from "./world.js";

const gold="#ffd98d",cream="#fff6da",sky="#9fe3e0";
const text={face:"Fraunces",color:cream,halo:"#0b1c31d9",haloWidth:7};
const number=n=>String(Math.abs(n)).replace(/(\d)(?=(\d{3}){1}$)/,Math.abs(n)>=10000?"$1 ":"$1");
const metres=n=>(n<0?"−":"")+number(n)+" m";
const near=[330,190,2.15],both=[535,150,1.4],all=[440,220,1];
const view=(a)=>({x:a[0],y:a[1],z:a[2]});

function mark(ctx,cam,x,h,say,{side=1,a=1,size=36,color=cream}={}){
  const [X,Y]=screen(cam,[x,level(h)]);
  group(ctx,{opacity:a},()=>{
    line(ctx,[[X,Y],[X+side*34,Y-14]],color,2.5);dot(ctx,X,Y,5,color,"#0b1c31",2);
    label(ctx,say,X+side*42,Y-18,{...text,size,color,align:side>0?"left":"right"});
  });
}
const flight=track([0,near],[10.4,near],[14,both],[20.4,both],[24,[330,205,2.15]]);
function peaks({ctx,m}){
  const cam=view(m.at(flight));
  world(ctx,cam,{time:m.t,calm:m.reduced});
  mark(ctx,cam,330,4200,"4200 m",{a:m.range(5,6.4)*(1-m.range(20.4,21.4))});
  group(ctx,{opacity:m.range(1.4,2.6)*(1-m.range(9.6,10.4))},()=>label(ctx,"Mauna Kea",440,44,{...text,size:44}));
  mark(ctx,cam,745,8800,"8800 m",{side:-1,a:m.range(13.6,14.8)*(1-m.range(20,20.8))});
}

const sink=track([0,0],[1.4,0],[14.4,-6000],[18,-6000]);
function dive({ctx,m}){
  const h=m.at(sink),depth=level(h),back=m.range(16.6,21);
  const x=330-232*(1-((h+6000)/10200)**(1/1.12))-14;
  const z=mix(mix(2.15,2.6,m.range(0,4)),1,back);
  // The camera stays inside the picture.
  const cam=view([Math.max(W/2/z,mix(mix(330,x+60,m.range(0,4)),440,back)),Math.min(466-H/2/z,mix(mix(205,depth+4,m.range(0,3.5)),220,back)),z]);
  world(ctx,cam,{time:m.t,clear:m.range(.2,2.6),calm:m.reduced});
  const rand=random(8);
  for(let i=0;i<46;i++){
    const p=[rand()*560,SEA+20+rand()*140],[X,Y]=screen(cam,p);
    const a=(.3+.3*(m.reduced?0:Math.sin(m.t*1.1+i*2)))*m.range(3,6)*(1-back);
    if(X>-20&&X<W+20&&Y>-20&&Y<H+20)glow(ctx,X+(m.reduced?0:5*Math.sin(m.t*.5+i)),Y,5+rand()*7,"#8ff0e0",a);
  }
  const [X,Y]=screen(cam,[x,depth-6]);
  bell(ctx,X,Y,mix(21,9,back),m.range(0,1)*(1-m.range(18,20)));
  group(ctx,{opacity:m.range(1.6,2.4)*(1-back)},()=>label(ctx,metres(Math.round(h/100)*100),W-60,60,{...text,size:58,color:sky,align:"right"}));
  mark(ctx,cam,103,-6000,"−6000 m",{a:m.range(20.4,21.6),color:sky,side:1});
  mark(ctx,cam,330,4200,"4200 m",{a:m.range(20.4,21.6)});
}

const fixed=view(all),AX=62;
function axis(ctx,a,zero=0,values=1){
  group(ctx,{opacity:a},()=>{
    line(ctx,[[AX,level(9000)],[AX,level(-6000)]],"#0b1c3199",7);line(ctx,[[AX,level(9000)],[AX,level(-6000)]],cream,3);
    for(let h=-6000;h<=8000;h+=2000)line(ctx,[[AX-8,level(h)],[AX+8,level(h)]],cream,2.5);
    const y=level(mix(0,-6000,zero));
    line(ctx,[[AX-12,y],[575,y]],"#0b1c3180",7,[10,7]);line(ctx,[[AX-12,y],[575,y]],gold,3,[10,7]);
    label(ctx,"0",AX-24,y,{...text,size:40,color:gold});
  });
}
function rope(ctx,x,from,to,u,color){
  if(u<=0)return;
  const a=[x,level(from)],b=[x,level(mix(from,to,u))];
  line(ctx,[a,b],"#0b1c31b3",10);arrow(ctx,a,b,color,5,15);
}
function measure({ctx,m}){
  world(ctx,fixed,{time:m.t,clear:1,calm:m.reduced});
  axis(ctx,m.range(.4,2.2));
  group(ctx,{opacity:m.range(1.4,2.6)*(1-m.range(17.6,18.4))},()=>label(ctx,"Meeresspiegel",490,SEA-24,{...text,size:30,color:gold}));
  const up=m.range(20,23),more=m.range(24.4,27),one=m.range(30,32);
  mark(ctx,fixed,330,4200,"4200",{a:m.range(9.6,10.8),size:42});
  mark(ctx,fixed,103,-6000,"−6000",{a:m.range(12.4,13.6),size:42,color:sky});
  group(ctx,{opacity:1-one},()=>{
    rope(ctx,330,-6000,0,up,sky);rope(ctx,330,0,4200,more,gold);
    group(ctx,{opacity:m.range(22.4,23.4)},()=>label(ctx,"6000",346,352,{...text,size:44,color:sky,align:"left"}));
    group(ctx,{opacity:m.range(26.4,27.4)},()=>label(ctx,"4200",346,216,{...text,size:40,color:gold,align:"left"}));
  });
  if(one>0)group(ctx,{opacity:one},()=>{rope(ctx,330,-6000,4200,1,cream);label(ctx,"10 200 m",346,316,{...text,size:58,align:"left"});});
}
function compare({ctx,m}){
  world(ctx,fixed,{time:m.t,clear:1,calm:m.reduced});
  const shift=m.range(12,15),again=m.range(11,12);
  axis(ctx,1,shift);
  rope(ctx,330,-6000,4200,1,cream);
  group(ctx,{opacity:1-again},()=>{
    label(ctx,"10 200 m",346,316,{...text,size:58,align:"left"});
    group(ctx,{opacity:m.range(1.4,2.6)},()=>{rope(ctx,745,0,8800,1,gold);label(ctx,"8800 m",732,300,{...text,size:46,color:gold});});
  });
  mark(ctx,fixed,330,4200,"4200",{a:1-m.range(12.6,13.4),size:42});
  mark(ctx,fixed,330,4200,"10 200",{a:m.range(14.2,15.4),size:50,color:gold});
  mark(ctx,fixed,103,-6000,"−6000",{a:1-m.range(12.6,13.4),size:42,color:sky});
}
const home=track([0,all],[1,all],[6,near]);
function evening({ctx,m}){
  const cam=view(m.at(home));
  world(ctx,cam,{time:m.t,clear:1-m.range(2,5),calm:m.reduced});
}

sequence([
  {paint:peaks,paper:"night",width:W,height:H,lines:[
    [0,"Ein Berg mitten im Pazifik. Sein Gipfel liegt rund 4200 Meter über dem Meer."],
    [11,"Der Mount Everest in Asien hat rund 8800 Meter. Er ist also viel größer. Oder?"],
    [21,"Schau nach, wo der Berg im Meer anfängt. Nicht am Strand."]]},
  {paint:dive,paper:"night",width:W,height:H,lines:[
    [27,"Unter Wasser geht er weiter. Tausend Meter. Zweitausend. Hier unten kommt kein Sonnenlicht mehr an."],
    [41,"Erst rund 6000 Meter unter dem Meer steht er auf dem Grund."]]},
  {paint:measure,paper:"night",width:W,height:H,lines:[
    [51,"Wer Höhen vergleicht, braucht eine Null. Auf Landkarten ist das der Meeresspiegel."],
    [60,"Darüber sind die Zahlen positiv, darunter negativ. Der Gipfel liegt bei 4200, der Fuß bei minus 6000."],
    [70,"Wie groß ist der ganze Berg? Vom Fuß bis zur Null sind es 6000 Meter, bis zum Gipfel noch einmal 4200."],
    [81,"Zusammen 10 200 Meter. Als Rechnung schreibt man: oben minus unten.","4200 − (−6000) = 10 200"],
    [91,"Zwei Minuszeichen, und trotzdem wird es mehr. Denn der Weg fängt unter der Null an.","4200 − (−6000) = 4200 + 6000"]]},
  {paint:compare,paper:"night",width:W,height:H,lines:[
    [101,"Vom Fuß bis zum Gipfel ist der Mauna Kea also größer als der Everest über dem Meer."],
    [112,"Und wenn die Null am Meeresgrund liegt? Dann steht am Gipfel 10 200. Der Berg hat sich nicht bewegt, nur die Null."]]},
  {paint:evening,paper:"night",width:W,height:H,lines:[
    [124,"Vom Schiff aus siehst du davon nur die Spitze."]]}
],{cover:49.5});
