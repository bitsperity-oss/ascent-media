import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label } from "../../shared/math/view/draw.js";
import { clamp } from "../../shared/math/core/numbers.js";
import { W,H,shore,rope,bits,computer } from "./shore.js";

const gold="#ffd36b",cream="#fff3cf";
const big=(ctx,text,opacity=1,size=104)=>group(ctx,{opacity},()=>label(ctx,text,440,92,{face:"Fraunces",size,color:gold,halo:"#0a1230",haloWidth:5}));
function lake({ctx,m}){shore(ctx);rope(ctx,Array(10).fill(m.range(9,10.5)),{t:m.t,calm:m.reduced});}
function count({ctx,m}){
  shore(ctx);
  const n=m.reduced?(m.t>2?10:0):Math.min(10,Math.floor(Math.max(0,m.t-.6)/.55));
  rope(ctx,Array.from({length:10},(_,i)=>i<n?1:0),{t:m.t,calm:m.reduced});
  if(n)big(ctx,String(n));
}
// Which number is on the rope, and since when.
const shown=[[0,0],[10.5,3],[17,5],[22.5,13]];
function value({ctx,m}){
  shore(ctx);
  const [since,n]=shown.findLast(([a])=>m.t>=a);
  const lit=bits(n).map((b,i)=>b?m.range(since+.7*(3-i),since+.7*(3-i)+.4):0);
  rope(ctx,lit,{t:m.t,calm:m.reduced,values:m.range(.8,7.5)});
  if(n){
    const parts=[8,4,2,1].filter(k=>n&k);
    const o=m.range(since+2.2,since+2.9);
    group(ctx,{opacity:o},()=>label(ctx,parts.join(" + ")+" = "+n,440,92,{face:"Fraunces",size:76,color:gold,halo:"#0a1230",haloWidth:5}));
  }
}
function all({ctx,m}){
  shore(ctx);
  // The pace grows, so the small numbers can still be followed.
  const u=clamp((m.t-.6)/8.4),n=m.reduced?1023:Math.min(1023,Math.floor(1023*u**3.2));
  rope(ctx,bits(n),{t:m.t,calm:m.reduced,values:1});
  if(n)big(ctx,String(n));
}
function machine({ctx,m}){
  shore(ctx);computer(ctx,m.reduced?300:Math.floor(m.t*6)+300);
  const o=m.range(1,2);
  group(ctx,{opacity:o},()=>{label(ctx,"an = 1",312,344,{size:44,color:gold,weight:700,halo:"#0a1230",haloWidth:4});label(ctx,"aus = 0",568,344,{size:44,color:cream,weight:700,halo:"#0a1230",haloWidth:4});});
}
function ten({ctx,m}){
  shore(ctx);
  const n=m.reduced?619:619+Math.floor(m.t*.8);
  rope(ctx,bits(n),{t:m.t,calm:m.reduced,values:1});big(ctx,String(n));
}

sequence([
  {paint:lake,paper:"night",width:W,height:H,lines:[
    [0,"Zwei Dörfer an einem See. Es ist Nacht, und Rufen hört man drüben nicht."],
    [8,"Hier hängen zehn Laternen. Welche Zahlen kannst du damit hinüberschicken?"]]},
  {paint:count,paper:"night",width:W,height:H,lines:[
    [17,"Einfach zählen geht nur bis zehn. Dann brennen alle."]]},
  {paint:value,paper:"night",width:W,height:H,lines:[
    [25,"Gib jeder Laterne einen eigenen Wert. Ganz rechts die Eins, daneben immer das Doppelte."],
    [35.5,"Zwei und eins leuchten. Das bedeutet drei."],
    [42,"Vier und eins, das ist fünf."],
    [47.5,"Für die 13 brauchst du acht, vier und eins. Für jede Zahl gibt es genau ein Muster."]]},
  {paint:all,paper:"night",width:W,height:H,lines:[
    [57,"Zähl weiter, bis alle zehn brennen. Wie weit kommst du?"],
    [66.5,"Bis 1023! Mit zehn Laternen, die nur an oder aus sein können."]]},
  {paint:machine,paper:"night",width:W,height:H,lines:[
    [75,"Genauso rechnet ein Computer. Er kennt nur an und aus, eins und null."]]},
  {paint:ten,paper:"night",width:W,height:H,lines:[
    [84,"Du hast zehn Finger. Jeder kann oben oder unten sein. Wie weit kannst du jetzt zählen?"]]}
],{cover:54});
