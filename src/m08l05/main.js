import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { storage } from "../../shared/math/models/storage.js";
import { solvePair } from "../../shared/math/models/system.js";
import { plane } from "../../shared/math/models/plane.js";
import { beaker } from "../../shared/math/view/amount.js";
import { tap } from "../../shared/math/view/tap.js";
import { label,line } from "../../shared/math/view/draw.js";
import { chart,series,crosshair } from "../../shared/math/view/chart.js";
const data=[[4,5],[16,2]];
const tanks=data.map(([initial,rate])=>storage({initial,rate,capacity:40}));
const hit=solvePair(...data.map(([start,rate])=>[-rate,1,start]));
const at=(i,t)=>tanks[i].at(t.toFixed(5)).stock.number();
function opening({ctx,p,m}){
  for(const [i,[start,rate]] of data.entries()){
    const x=185+i*375;
    const t=m.range(.1,2.7);
    const level=beaker(ctx,p,{x,y:336,w:166,volume:start+rate*t,unit:5.7,capacity:40,parts:1,
      markers:[0,start,40],fill:i?"#bc662e":"#247476"});
    label(ctx,"+"+rate+" l/min",x+62,47,{size:25,color:p.ink});
    tap(ctx,x-18,90,{scale:.72,t:m.t,rate:t===1?0:rate,level:level(start+t*rate)});
    line(ctx,[[x-83,level(start)],[x+83,level(start)]],p.ink,2,[7,6]);
    label(ctx,(i?"B":"A")+" · "+(start+rate*t).toLocaleString("de-DE",{maximumFractionDigits:1})+" l",x,372,{size:26,color:p.ink});
  }
}
function graph({ctx,p,m,model}){
  const g=plane([0,6],[0,36],[72,65,608,257]);
  chart(ctx,p,g,{dx:1,dy:4,xTitle:"Zeit in min",yTitle:"Vorrat in l",size:21});
  const t=6*m.range(.15,3.8);
  for(const i of [1,0]){
    const ink=i?p.mark:p.other;
    const end=at(i,t);
    series(ctx,p,g,[[0,at(i,0)],[t,end]],{ink,dash:i?[12,6]:[],r:6});
    const x=401+i*139;
    line(ctx,[[x,32],[x+65,32]],ink,4,i?[12,6]:[]);
    label(ctx,i?"B":"A",x+88,32,{size:25,color:ink,weight:600});
  }
  if(model.show&&t>=4)crosshair(ctx,p,g,hit.x.number(),hit.y.number());
}
exercise({decoration:false,lead:"Wir beobachten zwei 40-l-Tanks sechs Minuten lang. A startet mit 4 l und gewinnt 5 l/min. B startet mit 16 l und gewinnt 2 l/min. Beide Leitungen öffnen gleichzeitig.",
 steps:[
 {tag:"Terme",title:"Zwei Vorräte als Funktionen",question:"Gib für beide Tanks den Vorrat in Litern als Term mit t an. Dabei zählt t die Minuten seit dem Öffnen.",
  widget:reveal({paint:opening,paper:"tide",duration:3,alt:"Tank A startet bei 4 l mit 5 l/min, B bei 16 l mit 2 l/min.",
    explain:"Nach einer Minute hat A 9 l und B 18 l. Die Striche kennzeichnen die Startwerte."}),
  fields:[term("first","Tank A","t","4+5t",{prefix:"A(t) =",wrong:"Bei t = 0 muss der Term 4 ergeben. Pro Minute kommen 5 hinzu."}),
    term("second","Tank B","t","16+2t",{prefix:"B(t) =",wrong:"Beginne mit 16. Bei t = 1 muss der Term 18 ergeben."})],
  hint:"Startwert plus Rate mal Zeit. Prüfe deinen Term nach null und einer Minute.",
  solution:"A(t) = 4 + 5t und B(t) = 16 + 2t. Bis Minute sechs steigen beide Vorräte, denn selbst dann bleiben beide unter 40 l."},
 {tag:"Treffpunkt",title:"Der Vorsprung schmilzt",question:"Wann sind 4 + 5t und 16 + 2t gleich? Berechne auch den Vorrat pro Tank und entscheide, welcher Tank nach fünf Minuten mehr Wasser enthält.",
  widget:reveal({paint:graph,paper:"linen",duration:4,alt:"Die Startpunkte der zwei Vorratsgraphen liegen bei 4 und 16 Litern.",
    explain:"Die durchgezogene Linie A und die gestrichelte Linie B schneiden sich bei vier Minuten und 24 Litern."}),
  fields:[number("t","Zeit bis zum Gleichstand",hit.x,{unit:"min",wrong:"A holt pro Minute 5 − 2 = 3 Liter auf. Wie groß war der Vorsprung von B?"}),
    number("v","Vorrat je Tank",hit.y,{unit:"l",wrong:"Setze dieselbe Zeit in beide Terme ein. Addiere die beiden Vorräte nicht."}),
    choice("after","Nach fünf Minuten",{a:"Mehr in A",b:"Mehr in B",equal:"Weiterhin gleich viel"},"a",{wrong:"Setze t = 5 ein. Wer legt nach dem Schnittpunkt pro Minute mehr zu?"})],
  hint:"Subtrahiere 2t und dann 4 auf beiden Seiten der Gleichung.",
  solution:"4 + 5t = 16 + 2t führt auf 3t = 12. Also t = 4. Die Probe ergibt 4 + 20 = 16 + 8 = 24. Nach fünf Minuten sind es 29 l in A und 26 l in B."},
 {tag:"Grenze",title:"Auch gleicher Wasserstand?",question:"Zwei andere gerade Tanks enthalten je 24 l. Ihre Grundflächen kennst du nicht. Was folgt über die Höhe über dem Boden?",
  fields:[choice("height","Schluss",{forced:"Beide Pegel sind gleich hoch.",a:"Der breitere Tank hat den höheren Pegel.",unknown:"Ohne Vergleich der Grundflächen bleibt die Höhe offen."},"unknown",
    {wrong:"Für den Pegel zählt, über welche Grundfläche sich die 24 l verteilen."})],
  hint:"Rechne einmal mit 6 dm², einmal mit 12 dm² Grundfläche.",
  solution:"Bei G = 6 dm² reichen 24 dm³ bis 4 dm Höhe, bei 12 dm² nur bis 2 dm. Beide Vorräte können gleich sein und die Wasserstände verschieden."}],
 ending:"Im Schnittpunkt müssen beide Achsenwerte übereinstimmen. Was diese Werte bedeuten, legen erst die Achsenbeschriftungen fest."});
