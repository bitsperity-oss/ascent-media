import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,dot,label } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,cream,gold,thick,measure,moon,window,ledge,desk,strip,climb,space,EARTH,KM } from "./paper.js";

const serif={face:"Fraunces",color:cream};
function begin({ctx,m}){
  const r=mix(47,56,m.range(0,13));
  window(ctx,{r});ledge(ctx);
}

// The right half swings over the left one. Its layers lie on top.
const SHEET=11,FLOOR=364,LEFT=70;
function fold(ctx,m,{start,n}){
  const w=440/2**(n-1),h=SHEET*2**(n-1),u=m.range(start,start+1.5);
  if(m.t<start||u>=1)return false;
  strip(ctx,LEFT,FLOOR,w/2,h,2**(n-1));
  group(ctx,{x:LEFT+w/2,y:FLOOR-h,angle:-Math.PI*u},()=>strip(ctx,0,h,w/2,h,2**(n-1)));
  return true;
}
const folds=[[1.6,1],[4.1,2],[6.3,3]],later=[[20.4,4],[21.5,5],[22.6,6],[23.7,7]];
function doubling({ctx,m}){
  ctx.drawImage(desk,0,0,W,H);
  const all=[...folds,...later];
  if(m.t>=30){
    // Both piles share one scale. 290 pixels are 41 centimetres.
    line(ctx,[[90,FLOOR+1],[540,FLOOR+1]],"#ffe2a659",2);
    strip(ctx,150,FLOOR,96,9,8);strip(ctx,370,FLOOR,96,mix(9,290,m.range(30.2,32.4)),64);
    label(ctx,"7",198,FLOOR+44,{...serif,size:40});label(ctx,"12",418,FLOOR+44,{...serif,size:40});
    group(ctx,{opacity:m.range(30.4,31.4)},()=>{
      label(ctx,"12 Faltungen",694,96,{...serif,size:34});
      label(ctx,"4096 Lagen",694,180,{...serif,size:54,color:gold});
      label(ctx,measure(12),694,262,{size:40,color:cream,weight:600});
    });
    return;
  }
  let n=0;for(const [at,k] of all)if(m.t>=at+(k<4?1.5:.5))n=k;
  if(!folds.some(([start,k])=>fold(ctx,m,{start,n:k}))){
    if(n<4)strip(ctx,LEFT,FLOOR,440/2**n,SHEET*2**n,2**n);
    // From here on the drawing keeps the height in the frame.
    else{const h=88*2**((n-3)*.42);strip(ctx,LEFT,FLOOR,92,h,2**n);}
  }
  line(ctx,[[40,FLOOR+1],[540,FLOOR+1]],"#ffe2a659",2);
  const y=84;
  group(ctx,{opacity:m.range(1,2)},()=>{
    label(ctx,n===1?"1 Faltung":n+" Faltungen",700,y,{...serif,size:34});
    label(ctx,2**n+(n?" Lagen":" Lage"),700,y+84,{...serif,size:62,color:gold});
    label(ctx,measure(n),700,y+168,{size:40,color:cream,weight:600});
  });
  group(ctx,{opacity:m.range(12,13)},()=>label(ctx,"neu = 2 · alt",700,y+256,{...serif,size:44,color:"#ffb98a"}));
}

// Same start, two rules. One sheet is 2.3 pixels in both columns.
const S=2.3;
function two({ctx,m}){
  ctx.drawImage(desk,0,0,W,H);
  const n=Math.min(7,Math.max(0,Math.floor((m.t-1.5)/1.1)));
  const lift=m.reduced?1:Math.min(1,Math.max(0,((m.t-1.5)/1.1-n)*3));
  for(const [x,name,now,before,color] of [[245,"+ 1 Blatt",1+n,Math.max(1,n),"#9fd8d2"],[610,"· 2",2**n,2**Math.max(0,n-1),gold]]){
    const h=S*mix(before,now,m.t<1.5?1:lift);
    strip(ctx,x-62,410,124,h,now);
    line(ctx,[[x-105,411],[x+105,411]],"#ffe2a659",2);
    label(ctx,name,x,46,{...serif,size:42,color});
    label(ctx,String(now),x+(x<400?0:128),x<400?410-h-34:Math.min(392,Math.max(108,410-h+18)),{size:38,color:cream,weight:600});
  }
}
// Fold numbers over time. Rests lie where something of that height stands.
const rise=track([0,7],[4,10],[7,10],[11.5,14],[15,14],[18.5,17],[21.5,17],[26,23],[29,23],[33,27],[36.5,27],[40,30],[44,30]);
const marks=[[3.2,7.4,"Tasse"],[10.6,15.2,"Kind"],[17.6,21.8,"Haushoher Baum"],[25,29.2,"Berg"],[32,36.8,"Flugzeug"],[39.2,44,"Weltraum"]];
function up({ctx,m}){
  const n=m.at(rise);
  climb(ctx,n,{t:m.t,calm:m.reduced});
  const k=Math.floor(n+.02),halo="#142340";
  label(ctx,k+" Faltungen",738,64,{...serif,size:34,halo,haloWidth:4});
  label(ctx,measure(k),738,134,{...serif,size:70,color:gold,halo,haloWidth:4});
  for(const [a,b,text] of marks){
    const o=m.range(a,a+.6)*(1-m.range(b-.5,b));
    if(o>0)group(ctx,{opacity:o},()=>label(ctx,text,738,200,{size:34,color:cream,weight:600,halo,haloWidth:4}));
  }
}
const far=track([0,37],[2,38],[3,38],[5,39],[6,39],[8,40],[9,40],[11,41],[17.5,41],[20,42],[40,42]);
function toMoon({ctx,m}){
  const n=m.at(far),k=Math.floor(n+.02);
  space(ctx,thick(n)/1000,{t:m.t,calm:m.reduced});
  moon(ctx,EARTH+384400*KM,226,21);
  if(n>41.8)dot(ctx,EARTH+thick(n)/1000*KM,226,30,"#fff7d640");
  label(ctx,k+" Faltungen",440,66,{...serif,size:36});
  label(ctx,measure(k),440,134,{...serif,size:66,color:gold});
  label(ctx,"Erde",EARTH,308,{size:32,color:cream});label(ctx,"Mond",EARTH+384400*KM,308,{size:32,color:cream});
  group(ctx,{opacity:m.range(12.5,13.5)*(1-m.range(17,17.6))},()=>line(ctx,[[EARTH+219902*KM+12,262],[EARTH+384400*KM-26,262]],"#ffb98a",3,[7,7]));
}
function rule({ctx,m}){
  window(ctx,{r:54});
  ledge(ctx);
  const u=m.range(0,3),a=[374,398],b=[668,176];
  const tip=[mix(a[0],b[0],u),mix(a[1],b[1],u)];
  for(const [w,c] of [[16,"#ffe6a82e"],[6,"#ffe6a870"],[2.4,"#fff8dc"]])line(ctx,[a,tip],c,w);
  group(ctx,{opacity:m.range(8,9.2)},()=>{
    label(ctx,"0,1 mm · 2",210,120,{...serif,size:60,color:gold,halo:"#0d1826b3",haloWidth:4});
    label(ctx,"42",376,92,{...serif,size:34,color:gold,halo:"#0d1826b3",haloWidth:4});
  });
}

sequence([
  {paint:begin,paper:"night",width:W,height:H,lines:[
    [0,"Ein Blatt Papier ist dünn. Etwa einen Zehntelmillimeter."],
    [6,"Wie oft müsstest du es falten, bis der Stapel zum Mond reicht?"]]},
  {paint:doubling,paper:"night",width:W,height:H,lines:[
    [13,"Einmal gefaltet liegen zwei Lagen übereinander. Dann vier, dann acht."],
    [23,"Die Regel bleibt immer dieselbe. Nimm das Letzte mal zwei."],
    [32,"Sieben Faltungen, 128 Lagen. Der Stapel ist gut einen Zentimeter dick. Weiter kommst du kaum."],
    [42.5,"2002 schaffte eine Schülerin zwölf. Ihre Papierrolle war über einen Kilometer lang."]]},
  {paint:two,paper:"night",width:W,height:H,lines:[
    [52,"Vergleiche: Links kommt immer nur ein Blatt dazu. Rechts wird jedes Mal verdoppelt."],
    [63,"Links wären es nach 42 Schritten gut vier Millimeter. Und rechts?"]]},
  {paint:up,paper:"night",width:W,height:H,lines:[
    [70,"In Gedanken falten wir weiter. Nach zehn Faltungen ist der Stapel so hoch wie eine Tasse."],
    [80,"Nach 14 so groß wie ein Kind, nach 17 so hoch wie ein großer Baum."],
    [93,"23 Faltungen überragen einen Berg. Bei 27 schauen wir auf Flugzeuge hinab."],
    [107,"Nach 30 sind wir im Weltraum."]]},
  {paint:toMoon,paper:"night",width:W,height:H,lines:[
    [114,"Jetzt zählt jede einzelne. 38, 39, 40."],
    [124,"Nach 41 Faltungen fehlt noch fast die Hälfte des Weges."],
    [131.5,"Ein einziges Mal mehr, und wir sind am Mond vorbei."]]},
  {paint:rule,paper:"night",width:W,height:H,lines:[
    [139,"Zweiundvierzigmal dieselbe kleine Regel. Oder alles auf einen Schlag."],
    [150,"Auch Geld mit Zinsen folgt so einer Regel. Nur wächst es viel langsamer."]]}
],{cover:135.5});
