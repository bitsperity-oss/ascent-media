import { sequence } from "../../shared/math/stage/sequence.js";
import { group,box,line,label,arrow,brace } from "../../shared/math/view/draw.js";
import { table } from "../../shared/math/view/table.js";
import { nursery,plantRack } from "../../shared/math/material/nursery.js";
import { arithmetic } from "../../shared/math/models/progression.js";
import { track } from "../../shared/math/core/motion.js";
import { arrange,morph } from "../../shared/math/view/algebra.js";

const plant=nursery(),rack=plantRack(526,360);
const seq=arithmetic(1,2);
const count=n=>seq.term(n).number();
const rows=[1,2,3,4,5];
const start=[-1.6,7,15,28,40];
function beds({ctx,p,m}){
  rack(ctx,119,18);
  for(const [i,n] of rows.entries()){
    const y=65+i*68,t=m.range(start[i],start[i]+2.5);
    const edge=i?m.range(start[i]+2.6,start[i]+5.2):1;
    group(ctx,{opacity:t},()=>{
      label(ctx,"n = "+n,55,y,{size:26,color:p.ink});
      for(let j=-i;j<=i;j++){
        const end=Math.abs(j)===i;
        const x=382+j*54;
        plant(ctx,x,end?y:y-68*(1-t),j+4,{size:57,opacity:end?edge:1,
          ring:end&&i&&m.t<start[i]+10?"#ffdb82":null});
      }
      group(ctx,{opacity:edge},()=>label(ctx,count(n),696,y,{size:34,color:p.mark,weight:600}));
    });
  }
}
function list({ctx,p,m}){
  const k=Math.min(3,Math.max(0,Math.floor((m.t-5)/6)));
  const from=k+1,to=k+2;
  const include=m.range(0,3);
  table(ctx,p,[["Reihe n",...rows],["Anzahl aₙ",...rows.map(count)]],{
    y:77,h:64,show:(i,j)=>j?m.stagger(i,.4,1,1.3):include,
    active:m.t>=5?[k,k+1]:-1,rule:{from:k,to:k+1,labels:["+ 1","+ 2"],opacity:m.range(4,6)}});
  if(m.t<5)return;
  const side=m.t>=29;
  const c=count(to),v=m.range(5+6*k,9+6*k);
  for(let j=0;j<c;j++){
    const end=j===0||j===c-1;
    const x=380+(j-k-1)*52;
    plant(ctx,x,302,j-k+3,{size:50,ring:end?p.mark:null,opacity:end?v:1});
  }
  label(ctx,side?"a₁ = 1      und      aₙ₊₁ = aₙ + 2":count(from)+" + 2 = "+c,380,366,{size:34,color:p.ink,face:"Fraunces"});
}
const from=Array.from({length:9},(_,j)=>[380+62*(j-4),46]);
const dest=from.map((_,j)=>j===4?[65,207]:[92+130*Math.abs(j-4),j<4?240:174]);
function pairs({ctx,p,m}){
  const symbolic=m.range(33,38);
  const a=m.range(4,7);
  for(let k=1;k<=4;k++){
    const x=92+130*k;
    group(ctx,{opacity:m.stagger(k,3,6.65,1)},()=>{
      box(ctx,x-46,136,92,141,p.soft,24,p.other);
      label(ctx,"Paar "+k,x,106,{size:23,color:p.other});
    });
  }
  from.forEach((start,j)=>{
    const delay=Math.abs(j-4)*3+4;
    const lane=j<4?307:108;
    const path=track([delay,start],[delay+.95,[start[0],lane]],[delay+2,[dest[j][0],lane]],[delay+2.7,dest[j]]);
    const [x,y]=m.at(path);
    plant(ctx,x,y,j,{size:61,ring:j===4?p.mark:null});
  });
  group(ctx,{opacity:1-a},()=>label(ctx,"5. Reihe     ·     9 Pflanzen",380,231,{color:p.ink,size:36,face:"Fraunces"}));
  group(ctx,{opacity:m.range(19,22)},()=>{
    brace(ctx,176,659,284,18,p.other,2.4);
    label(ctx,"Start",65,256,{size:24,color:p.mark});
    const layout=(terms)=>arrange(ctx,terms.map(([id,text,color])=>({id,text,color})),380,352,{size:39});
    const rule=n=>layout([["start","1",p.mark],["plus","+"],["two","2",p.other],["times","·"],["l","("],["n",n],["limit","− 1"],["r",")"]]);
    morph(ctx,rule("5"),rule("n"),symbolic,p);
  });
}
function far({ctx,p,m}){
  const moves=m.range(1,8);
  const pos=(n,dest)=>arrange(ctx,dest?
    [{id:"two",text:"2",color:p.other},{id:"n",text:n},{id:"minus",text:"− 1",color:p.mark}]:
    [{id:"base",text:"1",color:p.mark},{id:"plus",text:"+"},{id:"two",text:"2",color:p.other},{id:"n",text:n},{id:"minus",text:"− 2",color:p.mark}],
    380,91,{size:55});
  morph(ctx,pos("n",false),pos("n",true),moves,p);
  const cases=[1,5,100],ns=cases.map((_,i)=>m.stagger(i,6,9,2.5));
  cases.forEach((n,i)=>{
    const x=147+233*i;
    group(ctx,{opacity:ns[i]},()=>{
      box(ctx,x-98,161,196,156,p.soft,13);
      label(ctx,"n = "+n,x,202,{size:29,color:p.ink});
      arrow(ctx,[x,226],[x,252],p.mark,2.4,11);
      label(ctx,count(n),x,282,{color:p.mark,weight:600,size:34});
    });
  });
  group(ctx,{opacity:m.range(30,34)},()=>{
    line(ctx,[[54,352],[706,352]],p.other,1.8);
    label(ctx,"ab 1     ·     mit jedem Schritt genau zwei mehr",380,377,{size:25,color:p.ink});
  });
}
sequence([
 {paint:beds,paper:"meadow",lines:[
  [0,"Wir säen in Reihen. In die erste setzen wir genau eine Pflanze."],
  [7,"Die zweite Reihe übernimmt den Platz in der Mitte. An jedem Ende kommt eine neue Pflanze dazu."],
  [15,"Die dritte übernimmt alle drei Plätze. Zwei weitere bilden den Rand.","3 + 2 = 5"],
  [22,"Bevor die vierte Reihe erscheint, überlege, wie viele Pflanzen sie braucht."],
  [28,"Die fünf inneren Plätze kommen aus der Reihe darüber. Links und rechts ergänzen wir je einen.","5 + 2 = 7"],
  [36,"Die Nummer der Reihe steigt um eins. Die Anzahl der Pflanzen wächst anders."],
  [43,"Die fünfte Reihe hat neun Pflanzen. Könnten wir die hundertste planen, ohne erst die neunundneunzigste anzulegen?"]
 ]},
 {paint:list,paper:"linen",lines:[
  [55,"Die obere Zeile zählt die Reihen. Jede Reihennummer n bekommt unten eine Anzahl aₙ. So entsteht eine Zahlenfolge."],
  [61,"Das kleine n ist ein Index. Bei a₂ lesen wir den Wert an der zweiten Stelle ab.","a₂ = 3"],
  [68,"Rechts neben jedem Wert steht der um zwei größere Wert. Diese Regel braucht den Vorgänger."],
  [75,"Aus fünf werden sieben, aus sieben neun. Was war an der ersten Stelle anders?"],
  [83,"Dort fehlte uns ein Vorgänger. Wir müssen den Anfang angeben, sonst würden auch 4, 6, 8 zur Zuwachsregel passen."],
  [91,"Mit Anfang und Übergang zusammen heißt die Beschreibung rekursiv. Lies die Gleichung als Bauanleitung.","a₁ = 1 und aₙ₊₁ = aₙ + 2 für n ≥ 1"],
  [101,"Für Reihe hundert hätten wir damit einen langen Weg. Schauen wir uns einen einzelnen Ausschnitt genauer an."]
 ]},
 {paint:pairs,paper:"meadow",lines:[
  [110,"Nimm nur die neun Pflanzen der fünften Reihe. In ihrer Mitte steht der Platz, mit dem alles anfing."],
  [117,"Jedes Paar gehört zu genau einem Schritt nach der ersten Reihe. Wir ordnen die Paare von innen nach außen."],
  [125,"Ein Paar pro Erweiterung. Zähle die Erweiterungen bis zur fünften Reihe."],
  [133,"Zwischen Reihe eins und Reihe fünf liegen vier Schritte. Die erste Pflanze war schon vor dem ersten Schritt da.","1 + 2 · (5 − 1) = 9"],
  [142,"Das geht in jeder Reihe n. Wir haben einen Startplatz und n minus eins Paare.","aₙ = 1 + 2 · (n − 1)"],
  [151,"Die Nummer der Reihe genügt. Die direkte Berechnung heißt explizit. Wir können den Ausdruck noch vereinfachen."]
 ]},
 {paint:far,paper:"tide",lines:[
  [160,"Verteile die Zwei auf beide Teile in der Klammer. Eins minus zwei ergibt minus eins.","1 + 2 · (n − 1) = 1 + 2n − 2 = 2n − 1"],
  [169,"Die Probe am Start ist wichtig. Für n gleich eins erhalten wir tatsächlich eine Pflanze.","2 · 1 − 1 = 1"],
  [176,"Bei fünf kommen dieselben neun heraus wie beim Legen der Paare."],
  [182,"Nun überspringen wir alle Reihen bis zur hundertsten.","2 · 100 − 1 = 199"],
  [190,"Die 199 ist die Zahl in dieser einen Reihe. Für das ganze Beet müssten wir viele Reihen zusammenzählen."],
  [199,"Aus drei Zahlen allein würde die Fortsetzung nicht folgen. Entscheidend ist die Pflanzregel. Was ändert sich, wenn wir mit zwei Pflanzen beginnen?"]
 ]}
],{cover:48});
