import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,board,fountain,group,line,label,ellipse } from "./fountain.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:36,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
const O=[440,404],U=94;
const curve=a=>{const reach=Math.min(4.7,Math.sqrt(4.3/a));return Array.from({length:81},(_,i)=>{const x=reach*(i/40-1);return [O[0]+U*x,O[1]-U*a*x*x];});};
const show=n=>String(Math.round(n*100)/100).replace(".",",");
function grid(ctx,zoom){
  for(const k of [1,4,16]){
    const d=U*zoom/k,o=Math.min(1,Math.max(0,(d-26)/50))*Math.min(1,Math.max(0,(700-d)/300));if(o<=0)continue;
    group(ctx,{opacity:.34*o},()=>{for(let i=-Math.ceil(O[0]/d);i*d<W-O[0];i++)line(ctx,[[O[0]+i*d,0],[O[0]+i*d,H]],"#7fb3a8",1.4);for(let y=O[1];y>0;y-=d)line(ctx,[[0,y],[W,y]],"#7fb3a8",1.4);});
  }
  line(ctx,[[0,O[1]],[W,O[1]]],cream,2.4);line(ctx,[[O[0],H],[O[0],8]],cream,2.4);
}
function lens({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const zoom=4**(m.range(20,23)+m.range(25.5,29)),family=m.range(31.5,33);
  grid(ctx,zoom);
  if(m.t<33){
    const old=1-family;
    group(ctx,{opacity:m.range(1.5,3)*old},()=>line(ctx,curve(.25),sea,mix(6,10,m.range(19,20))));
    group(ctx,{opacity:m.range(4.5,6)*old},()=>line(ctx,curve(4/zoom),gold,5));
    group(ctx,{opacity:m.range(1.5,3)*old*(1-m.range(27,28.5))},()=>text(ctx,"0,25·x²",770,328,{color:sea}));
    group(ctx,{opacity:m.range(4.5,6)*old*(1-m.range(25.5,26.2)+m.range(28,29))},()=>text(ctx,show(4/zoom)+"·x²",m.t<27?O[0]+U*Math.sqrt(3.6*zoom/4)+100:560,m.t<27?64:150,{color:gold,size:42}));
    if(m.t>=19)group(ctx,{opacity:m.range(19,20)*old},()=>text(ctx,"× "+show(Math.round(zoom*10)/10),130,334,{face:"Fraunces",size:78}));
  }
  if(family>0){
    const as=[.15,.25,.5,1,2,4,9],u=m.range(39,45);
    for(const [i,a] of [...as.entries()].sort(([,p],[,q])=>(p===1)-(q===1)))group(ctx,{opacity:m.range(31.5+i*.35,32.5+i*.35)},()=>line(ctx,curve(a**(1-u)),a===1?gold:`hsl(${165+i*9} 55% ${58+i*4}%)`,a===1?6:4));
    if(u>.5)group(ctx,{opacity:m.range(43,45)},()=>text(ctx,"x²",700,150,{color:gold,face:"Fraunces",size:70}));
  }
}
function ovals({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const o=m.range(.5,1.5),z=mix(1,3.1,m.range(3,7));
  group(ctx,{opacity:o},()=>{
    ellipse(ctx,440,231,170,170);ctx.lineWidth=7;ctx.strokeStyle=sea;ctx.stroke();
    ellipse(ctx,440,231,76*z,27*z);ctx.lineWidth=5;ctx.strokeStyle=gold;ctx.stroke();
    text(ctx,"× "+show(Math.round(z*10)/10),116,72,{face:"Fraunces",size:78});
  });
}
const water=({ctx,m,shot})=>fountain(ctx,{t:m.t,calm:m.reduced});
const again=({ctx,m})=>fountain(ctx,{t:m.t,calm:m.reduced,mark:m.range(1.5,3.5)});

sequence([
  {paint:water,paper:"night",width:W,height:H,lines:[
    [0,"Zwei Wasserstrahlen. Der eine steigt schmal und steil, der andere breit und flach."],
    [8,"Beide sind Parabeln. Aber sind es zwei verschiedene Kurven?"]]},
  {paint:lens,paper:"night",width:W,height:H,lines:[
    [16,"Leg zwei solche Bögen umgedreht in ein Koordinatensystem. Weit: y = 0,25·x². Eng: y = 4·x²."],
    [26,"Deutlicher könnten sie sich kaum unterscheiden. Jetzt geh mit der Kamera an die enge heran."],
    [35.5,"Vierfach vergrößert wird aus der 4 eine 1. Und sechzehnfach? Sie liegt genau auf der weiten."],
    [47,"Das klappt bei jeder Parabel. Vergrößere y = a·x² genau a-mal, und übrig bleibt y = x².","a·y = (a·x)²"],
    [57,"Eng und weit gibt es also gar nicht. Du stehst nur verschieden nah davor."]]},
  {paint:ovals,paper:"night",width:W,height:H,lines:[
    [65,"Selbstverständlich ist das nicht. Eine flache Ellipse wird nie zum Kreis, egal wie nah du kommst."]]},
  {paint:again,paper:"night",width:W,height:H,lines:[
    [75,"Aber alle Parabeln haben dieselbe Form. Es gibt nur eine einzige, in vielen Größen."]]}
],{cover:41});
