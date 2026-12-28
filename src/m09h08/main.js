import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,board,tower,level,radical,glow,group,line,dot,box,label } from "./tower.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc",red="#ff9a7d";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
const big=(ctx,s,x,y,o={})=>text(ctx,s,x,y,{face:"Fraunces",size:64,weight:500,...o});
const values=[];for(let i=0,x=0;i<40;i++)values.push(x=Math.sqrt(2+x));
const de=(x,n=4)=>x.toFixed(n).replace(".",",");
const steps=[2,4.5,7,9.5,11,12.5,14];
const at=v=>90+(v-1.35)*(790-90)/.7;
function axis(ctx,y,shown,last){
  line(ctx,[[60,y],[830,y]],cream,3);
  for(const v of [1.4,1.6,1.8,2]){line(ctx,[[at(v),y-10],[at(v),y+10]],cream,3);text(ctx,String(v).replace(".",","),at(v),y+38,{size:34});}
  for(let i=0;i<shown;i++)dot(ctx,at(values[i]),y,i===last?11:7,i===last?gold:sea,"#10231f",2);
}
function build({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const n=steps.filter(t=>m.t>=t).length,endless=m.range(18.5,22),levels=(n?n-1+m.range(steps[n-1],steps[n-1]+.7):0)+endless*12;
  tower(ctx,[70,34,750,186],{levels});
  if(n){axis(ctx,392,endless>0?20:n,n-1);if(endless<1)group(ctx,{opacity:1-endless},()=>big(ctx,de(values[n-1]),440,300,{color:gold,size:68}));}
  if(endless>.5)group(ctx,{opacity:m.range(22,23)},()=>big(ctx,"?",440,300,{color:gold,size:90}));
}
function name({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const F=[190,120,640,190],inner=level(...F,1),glowing=m.range(4,5.5),swap=m.range(9.5,11);
  group(ctx,{opacity:m.range(.4,1.4)},()=>big(ctx,"x =",100,230,{size:92,color:gold}));
  tower(ctx,F,{levels:20*(swap<1?1:0)+1.999*(swap>=1?1:0),first:swap>0?99:0});
  if(swap>0){
    tower(ctx,F,{levels:1});label(ctx,"+",F[0]+F[3]*1.03,F[1]+F[3]*.58,{face:"Fraunces",size:F[3]*.5,color:cream});
    group(ctx,{opacity:1-swap},()=>tower(ctx,F,{levels:20,first:1}));
    group(ctx,{opacity:swap},()=>big(ctx,"x",inner[0]+90,F[1]+F[3]*.56,{size:140,color:gold}));
  }
  if(glowing>0&&swap<1)group(ctx,{opacity:glowing*(1-swap)},()=>{box(ctx,inner[0]-14,inner[1]-12,inner[2]+22,inner[3]+24,"#ffd36b1f",14);ctx.beginPath();ctx.roundRect(inner[0]-14,inner[1]-12,inner[2]+22,inner[3]+24,14);ctx.lineWidth=4;ctx.strokeStyle=gold;ctx.stroke();text(ctx,"wieder x",inner[0]+inner[2]/2,inner[1]+inner[3]+52,{color:gold,size:42});});
}
function root(ctx,s,x,y,w){radical(ctx,x,y-44,w,78,sea);big(ctx,s,x+34+(w-34)/2,y,{size:54});}
function check({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const card=(x,value,inside,result,ok,t)=>{
    const o=m.range(t,t+1);if(o<=0)return;
    const proof=m.range(t===3?9.5:11.5,t===3?10.5:12.5);
    group(ctx,{opacity:o*(ok?1:1-.35*m.range(14,15))},()=>{
      box(ctx,x-176,52,352,358,"#0c1d1fb0",24);
      big(ctx,"x = "+value,x,128,{size:76,color:proof>.5?ok?gold:red:cream});
      if(proof>0)group(ctx,{opacity:proof},()=>{root(ctx,inside,x-150,246,186);big(ctx,"= "+result,x+94,246,{size:54});text(ctx,ok?"passt":"nicht "+value,x,350,{size:46,color:ok?gold:red});});
    });
  };
  card(236,"2","2 + 2","2",true,3);card(644,"−1","2 − 1","1",false,4.2);
}
function arrive({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const n=1+Math.floor(m.range(.5,9,t=>t)*11),y=300;
  glow(ctx,at(2),y,150*m.range(5,9));line(ctx,[[at(2),76],[at(2),y+12]],gold,5);
  axis(ctx,y,n,n-1);for(let i=0;i<n-1&&i<6;i++){const a=at(values[i]),b=at(values[i+1]),r=(b-a)/2;ctx.beginPath();ctx.ellipse(a+r,y-12,r,r*.55,0,Math.PI,0);ctx.lineWidth=3;ctx.strokeStyle=sea;ctx.stroke();}
  big(ctx,"x = 2",at(2)-160,92,{size:80,color:gold});
}
function trap({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const grow=m.range(1,8,t=>t)*7.4;let x=70,base=404;
  for(let i=0;i<8;i++){const o=Math.min(1,Math.max(0,grow-i*.8)),h=9*2**i;if(o>0)group(ctx,{opacity:o},()=>{box(ctx,x,base-h*o,46,h*o,`hsl(${168-i*14} 48% 56%)`,5);if(i<6)text(ctx,String(2**i),x+23,base+30,{size:34});});x+=60;}
  const w=m.range(10,11.5);
  if(w>0)group(ctx,{opacity:w},()=>{big(ctx,"S = −1",690,150,{size:72,color:red});const s=m.range(14,15);if(s>0)line(ctx,[[596,212],[mix(596,792,s),mix(212,92,s)]],red,8);});
  if(m.t>19)group(ctx,{opacity:m.range(19.5,20.5)},()=>big(ctx,"x = 2",690,290,{size:72,color:gold}));
}

sequence([
  {paint:build,paper:"night",width:W,height:H,lines:[
    [0,"Zieh die Wurzel aus 2. Zähl 2 dazu und zieh wieder die Wurzel. Und noch einmal, und noch einmal."],
    [9.5,"Die Zahlen wachsen, aber immer langsamer."],
    [18,"Und wenn das nie aufhört? Unendlich viele Wurzeln kann niemand nacheinander ausrechnen."]]},
  {paint:name,paper:"night",width:W,height:H,lines:[
    [27,"Gib dem ganzen Turm einen Namen: x. Unter der ersten Wurzel steht 2 plus … wieder der ganze Turm!"],
    [36.5,"Aus unendlich vielen Wurzeln wird eine einzige.","x = √(2 + x)"]]},
  {paint:check,paper:"night",width:W,height:H,lines:[
    [43.5,"Quadrieren hilft weiter. Jetzt passen zwei Zahlen: 2 und −1.","x² = 2 + x"],
    [52.5,"Mach die Probe. Eine Wurzel ist nie negativ. Die −1 kam erst durch das Quadrieren dazu."]]},
  {paint:arrive,paper:"night",width:W,height:H,lines:[
    [62,"Es bleibt die 2. Und dorthin wandern die Zahlen auch: Sie wachsen, kommen aber nie darüber hinaus."],
    [71,"Denn unter jeder Wurzel steht weniger als 4."]]},
  {paint:trap,paper:"night",width:W,height:H,lines:[
    [77,"Aber Vorsicht. Nenn auch 1 + 2 + 4 + 8 und immer so weiter beim Namen: S.","S = 1 + 2·S"],
    [86.5,"Daraus folgt S = −1. Das ist Unsinn, denn diese Summe wächst über jede Grenze."],
    [96,"Der Trick stimmt nur, wenn es die Zahl wirklich gibt. Deshalb gehört die Probe dazu."]]}
],{cover:32});
