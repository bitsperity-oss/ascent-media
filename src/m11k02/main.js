import { haloLabel } from "../../shared/math/view/halo.js";
import { sequence } from "../../shared/math/stage/sequence.js";
import { linear } from "../../shared/math/core/motion.js";
import { plane } from "../../shared/math/models/plane.js";
import { strips,stripEdges } from "../../shared/math/models/strips.js";
import { dial } from "../../shared/math/view/dial.js";
import { beaker } from "../../shared/math/view/amount.js";
import { tap } from "../../shared/math/view/tap.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { label,line,group,dot } from "../../shared/math/view/draw.js";
import { notation,frac,sub } from "../../shared/math/view/notation.js";
import { sampleBars } from "../../shared/math/view/sample-bars.js";
import { gatherStrips } from "../../shared/math/view/glass-strips.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { sumSign } from "../../shared/math/view/sum.js";
import { decimal } from "../../shared/math/view/plot.js";

const one=plane([0,1],[0,5],[81,72,413,241]);
function water({ctx,p,m}){
  const sec=m.reduced?(m.t<20?0:m.t<35?15:30):30*m.range(5,35,linear),amount=4*sec/60;
  const surface=beaker(ctx,p,{x:610,y:344,w:174,capacity:4,unit:58,volume:amount,markers:[0,1,2,3,4],parts:2});
  tap(ctx,610,86,{scale:1.04,t:m.reduced?0:m.t,rate:sec>0&&sec<30?1.18:0,level:surface(amount)});
  dial(ctx,p,203,172,111,sec/60,{ticks:60,readout:Math.floor(sec)+" s"});
  label(ctx,"4 l / min",387,65,{size:35,color:p.other,face:"Fraunces"});
  if(sec===30)label(ctx,"2 l",355,329,{size:38,color:p.mark});
}
function tile({ctx,p,m}){
  const width=.5*m.range(5,13,linear);
  chart(ctx,p,one,{dx:.25,dy:1,yTitle:"Rate in l/min",xTitle:"Zeit in min"});
  line(ctx,[one.point(0,4),one.point(1,4)],p.mark,3.8,[9,8]);
  if(width>0){
    sampleBars(ctx,p,one,strips(()=>4,[0,width]).cells);
    dot(ctx,...one.point(width,4),6.6,p.mark);
  }
  beaker(ctx,p,{x:645,y:313,w:112,capacity:4,unit:58,volume:4*width,markers:[0,2,4]});
  if(m.t>14)haloLabel(ctx,p,"2 l",one.x(.25),one.y(2),{size:44,face:"Fraunces",color:p.other});
}
function units({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["30 s = ",frac("30","60")," min = 0,5 min"]],
    [8,["4 · ",frac("l","min")," · 0,5 min"]],
    [16,["4 · 0,5 · ",frac("min","min")," · l"]],[23,"= 2 l"]],{size:38});
}
function seconds({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["4 ",frac("l","min")," = ",frac("4 l","60 s")]],
    [8,[frac("4 l","60 s")," · 30 s = ",frac("120","60")," l"]],[16,"= 2 l"]],{size:45});
}
const wide=plane([0,2],[0,7],[66,67,453,248]);
const modes=strips(t=>t<.5?4:t<1.5?3:6,[0,.5,1.5,2]);
const basin={x:601,y:wide.y(0),w:115,h:248,capacity:10};
function level(ctx,p,amount){
  const {x,y,w,h,capacity}=basin;
  line(ctx,[[x,y-h],[x,y],[x+w,y],[x+w,y-h]],p.ink,3.4);
  for(let i=0;i<=capacity;i++){
    const v=y-h*i/capacity;
    line(ctx,[[x-5,v],[x+10,v]],p.ink,1.8);
    if(i%2===0)label(ctx,i,x-10,v,{color:p.ink,size:20,align:"right"});
  }
  label(ctx,decimal(amount,3)+" l",x+w/2,348,{size:27,color:p.ink});
}
function steps({ctx,p,m}){
  chart(ctx,p,wide,{dx:.5,dy:1,yTitle:"l/min",xTitle:"min"});
  const n=m.t<6?1:m.t<15?2:3,cells=modes.cells.slice(0,n);
  const t=m.range(24,33,linear);
  const amount=gatherStrips(ctx,wide,cells,{...basin,progress:t,markers:false,
    shade:c=>c.i===1?{deep:"#1f7459",light:"#acd9b0"}:{}});
  level(ctx,p,amount);
  for(const z of cells){
    const y=wide.y(z.height);
    line(ctx,[[wide.x(z.a),y],[wide.x(z.b),y]],p.other,3.8);
    haloLabel(ctx,p,z.amount+" l",wide.x(z.x),wide.y(z.height/2),{color:p.ink,size:26});
  }
}
const rate=x=>1+x*x;
const path=Array.from({length:161},(_,i)=>[i/80,rate(i/80)]);
function estimate({ctx,p,m}){
  const n=m.t<10?2:m.t<18?4:m.t<26?8:16;
  const data=strips(rate,stripEdges(0,2,2/n));
  chart(ctx,p,wide,{dx:.5,dy:1,yTitle:"l/min",xTitle:"min"});
  sampleBars(ctx,p,wide,data.cells,{mark:true});
  series(ctx,p,wide,path,{ink:p.mark,r:0});
  label(ctx,n+" Streifen",636,106,{size:29,color:p.ink});
  label(ctx,"Mitte",636,173,{size:25,color:p.other});
  label(ctx,decimal(data.balance,7)+" l",636,223,{size:30,max:205,face:"Fraunces",color:p.other});
  if(m.t>27){
    label(ctx,"Grenzwert",636,297,{size:23,color:p.mark});
    label(ctx,"≈ 4,67 l",636,337,{size:28,color:p.mark});
  }
}
function general({ctx,p,m}){
  notation(ctx,p,[sub("q","i")," · Δ",sub("t","i")],380,65,{size:48});
  group(ctx,{opacity:m.range(4,7)},()=>sumSign(ctx,p,"i = 1","n",[sub("q","i")," · Δ",sub("t","i")],380,204,{size:41}));
  group(ctx,{opacity:m.range(12,15)},()=>notation(ctx,p,[frac("Liter","Minute")," · Minute = Liter"],380,335,{size:30}));
}
function counter({ctx,p,m}){
  const scale=plane([0,2],[0,5],[68,61,420,254]);
  chart(ctx,p,scale,{dx:.5,dy:1,yTitle:"l/min",xTitle:"min"});
  const k=m.range(7,12);
  for(const [a,b,v,ink] of [[0,1,4,p.other],[1,2,-2,p.mark]]){
    const x=scale.x(a),y=scale.y(Math.abs(v));
    group(ctx,{opacity:a?k:1},()=>{
      sampleBars(ctx,p,scale,strips(()=>Math.abs(v),[a,b]).cells,{ink});
      haloLabel(ctx,p,a?"Abfluss":"Zufluss",x+105,y+37,{color:ink,size:27});
    });
  }
  const v=4-2*k;
  beaker(ctx,p,{x:642,y:315,w:128,capacity:5,unit:50,volume:v,markers:[0,2,4]});
}
sequence([
  {paint:water,paper:"meadow",lines:[
    [0,"Der Hahn liefert vier Liter pro Minute. Wir öffnen ihn für genau dreißig Sekunden."],
    [5,"Die Uhr läuft. Eine ganze Umdrehung entspricht einer Minute."],
    [12,"Die Höhe im geraden Messgefäß wächst gleichmäßig. In gleicher Zeit kommt immer gleich viel Wasser an."],
    [20,"Nach fünfzehn Sekunden ist ein Liter im Gefäß. Wie viel wird es nach einer halben Minute sein?"],
    [28,"Die Rate bleibt vier Liter pro Minute, auch wenn der Hahn kürzer geöffnet ist."],
    [35,"Stopp. Eine halbe Umdrehung. Im Gefäß stehen zwei Liter.","30 s    →    2 l"]
  ]},
  {paint:tile,paper:"tide",lines:[
    [42,"Zeit waagerecht, Rate senkrecht. Die Höhe bleibt bei vier."],
    [47,"Wir spielen die halbe Minute schneller ab. Während die Zeit verstreicht, wächst die Breite des Rechtecks."],
    [55,"Nach einer halben Minute ist die Fläche ein halbes Mal vier. Dieselbe Zwei wie im Messgefäß."],
    [62,"Aber warum liefert eine Fläche aus Zeit und Rate ausgerechnet Liter?"]
  ]},
  {paint:units,paper:"linen",lines:[
    [69,"Eine Minute hat sechzig Sekunden. Dreißig Sekunden sind dreißig Sechzigstel einer Minute."],
    [77,"Multipliziere die Rechteckhöhe in Litern pro Minute mit der Breite in Minuten."],
    [85,"Wir sortieren die Faktoren. Minute durch Minute ist eins. Nur die Volumeneinheit bleibt übrig."],
    [92,"Das Rechteck ist eine Bilanz in Litern. Seine Größe auf dem Bildschirm darf sich ändern. Die Werte der Achsen entscheiden."]
  ]},
  {paint:seconds,paper:"meadow",lines:[
    [100,"Lass die Uhr zur Kontrolle in Sekunden laufen. Dann muss auch die Rate auf Sekunden bezogen sein."],
    [108,"Vier Liter in sechzig Sekunden, multipliziert mit dreißig Sekunden. Im Zähler entsteht hundertzwanzig. Der Nenner sechzig bleibt."],
    [116,"Ein direktes Produkt vier mal dreißig hätte den Umrechnungsfaktor unterschlagen. Beide richtigen Wege liefern zwei Liter."]
  ]},
  {paint:steps,paper:"tide",lines:[
    [124,"Wir verstellen den Hahn zweimal. Zuerst eine halbe Minute lang 4 l/min. Das gibt zwei Liter."],
    [130,"Dann eine ganze Minute mit drei Litern pro Minute. Die Höhe ist kleiner, aber das Rechteck ist breiter. Drei Liter kommen hinzu."],
    [139,"Zuletzt eine halbe Minute mit sechs Litern pro Minute. Noch einmal drei Liter. Zwei verschiedene Formen liefern dieselbe Menge."],
    [148,"Jeder Streifen gehört zu seinem eigenen Zeitabschnitt. Die Beiträge addieren sich im gemeinsamen Becken."],
    [157,"Solange die Rate in jedem Abschnitt konstant bleibt, ist die Summe genau.","2 l + 3 l + 3 l = 8 l"]
  ]},
  {paint:estimate,paper:"linen",lines:[
    [164,"Nun verändert sich die Rate auch innerhalb eines Streifens. Wir nehmen zunächst für jeden Abschnitt den Wert in seiner Mitte."],
    [174,"Links und rechts vom goldenen Punkt kann die Rate anders sein. Das Rechteck steht jetzt für eine Schätzung."],
    [182,"Mit schmaleren Streifen folgt die Treppe der Kurve genauer. Achte auf die Lücken zwischen der Kurve und den Rechtecken."],
    [190,"Die Summe nähert sich hier etwa 4,67 Litern. Wie können wir einen Fehler sicher begrenzen?"]
  ]},
  {paint:general,paper:"meadow",lines:[
    [198,"Für Streifen i multiplizieren wir die ausgewählte Rate mit seiner Dauer."],
    [204,"Das Summenzeichen sammelt alle Beiträge von eins bis n. Auch der letzte, vielleicht kürzere Abschnitt zählt."],
    [211,"Jeder Summand hat dieselbe Einheit. Deshalb kann die Summe als Wasser im Becken ankommen."]
  ]},
  {paint:counter,paper:"tide",lines:[
    [218,"Noch ein Blick auf die Richtung. In der ersten Minute fließen vier Liter hinein."],
    [225,"In der zweiten Minute fließen zwei Liter hinaus. Wir zeigen hier beide Raten als positive Beträge."],
    [232,"Für die Änderung des Bestands müssen wir den Abfluss abziehen. Das Vorzeichen bewahrt die Richtung.","4 l − 2 l = 2 l"]
  ]}
],{cover:52});
