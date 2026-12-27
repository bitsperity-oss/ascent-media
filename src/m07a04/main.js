import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line,box,arrow } from "../../shared/math/view/draw.js";
import { ruler,measures } from "../../shared/math/view/lengths.js";
import { paving } from "../../shared/math/view/tiling.js";
import { remainders } from "../../shared/math/models/groups.js";
import { mix } from "../../shared/math/core/numbers.js";

const head={face:"Fraunces",size:34};
function court({ctx,p,m,index}){
  const n=index===0?7:6;
  const progress=index===0?1:m.range(7,11);
  paving(ctx,p,{x:103,y:55,cols:30,rows:18,side:n,unit:16,progress});
  label(ctx,"Kante",666,149,{size:27,color:p.ink});
  box(ctx,623,180,86,86,"#db9057",6,"#6e3715");
  label(ctx,n,666,221,{...head,size:43,color:"#361e11"});
  if(index>=2){
    for(let i=0;i<5;i++)group(ctx,{opacity:m.stagger(i,.32,15)},()=>{
      line(ctx,[[105+96*i,358],[198+96*i,358]],p.mark,6);
      if(i<3)line(ctx,[[91,57+96*i],[91,150+96*i]],p.mark,6);
    });
  }
}
function chain(first,second,start,end){
  const steps=remainders(first,second);
  return ({ctx,p,m,index})=>{
    const row=steps[Math.min(steps.length-1,Math.floor(index/2))];
    const {a,b,q,r}=row;
    const u=600/first;
    const k=steps.indexOf(row),base=start+(end-start)*k/steps.length;
    const off=80;
    label(ctx,"Schritt "+(k+1),off,43,{...head,size:28,color:p.ink,align:"left"});
    ruler(ctx,p,{value:a,y:111,unit:u});
    ruler(ctx,p,{value:b,y:200,unit:u,fill:p.glow});
    const reveal=m.range(base+.8,base+4.7);
    measures(ctx,p,{value:a,unit:u,step:b,y:111,progress:reveal,h:55});
    const split=m.range(base+4.8,base+6.6);
    if(r>0){
      const x=off+q*b*u;
      group(ctx,{opacity:split},()=>{
        ruler(ctx,p,{x,value:r,unit:u,y:111,fill:p.mark,ink:p.paper});
        const drop=m.range(base+7,base+10);
        ruler(ctx,p,{x:mix(x,off,drop),value:r,unit:u,y:mix(111,289,drop),fill:p.mark,ink:p.paper,opacity:drop});
      });
    }
    group(ctx,{opacity:split},()=>{
      label(ctx,a+" = "+q+" · "+b+" + "+r,380,360,{...head,color:p.ink});
      if(!r)label(ctx,"Rest 0",493,200,{...head,color:p.mark});
    });
    for(const [i,s] of steps.entries()){
      group(ctx,{opacity:i<=k?1:.24},()=>{
        box(ctx,511+63*i,29,53,18,i<k||i===k&&split===1?p.mark:p.soft,8);
      });
    }
  };
}
function reversible({ctx,p,m}){
  const back=m.range(22,28);
  const cut=m.range(6,11)-back;
  const unit=19,part=m.t>=12&&m.t<32?3:0;
  ruler(ctx,p,{value:30,x:92,y:78,unit,text:part?null:m.t<5?"a = 30":"a",part});
  if(part)label(ctx,"a",57,78,{...head,color:p.ink});
  const y=156;
  for(let i=0;i<2;i++) {
    const x=92+12*i*unit;
    ruler(ctx,p,{x,value:12,unit,y:y+cut*118,fill:p.glow,part,text:null});
    group(ctx,{opacity:m.range(1,4)},()=>label(ctx,"b",x+114,y+cut*118+(part?49:0),{...head,color:p.ink}));
    if(cut>.05) {
      line(ctx,[[x,y],[x+12*unit-4,y]],p.grid,2,[7,4]);
    }
  }
  ruler(ctx,p,{x:548,value:6,y,unit,fill:p.mark,ink:p.paper,part,text:part?null:"r"});
  if(part)label(ctx,"r",694,156,{...head,color:p.mark});
  const a=m.range(33,35);
  group(ctx,{opacity:a},()=>{
    arrow(ctx,[381,215],[381,192],p.ink,3);
    label(ctx,"zusammensetzen",380,251,{...head,color:p.ink});
  });
  const formula=m.t<6?"a = 2b + r":m.t<25?"a − 2b = r":m.t<38?"2b + r = a":"a = q · b + r";
  label(ctx,formula,380,355,{...head,size:44,color:p.ink});
}
function finish({ctx,p,m}){
  for(const [i,n] of [30,18,12,6].entries()) {
    const y=59+82*i;
    ruler(ctx,p,{value:n,y,unit:18,h:48,inside:false});
    measures(ctx,p,{value:n,unit:18,step:6,y,h:48,progress:m.range(i*1.7+.3,i*1.7+2.7)});
  }
  if(m.t>9){
    const shift=m.range(9,12);
    group(ctx,{opacity:shift},()=>{
      box(ctx,0,0,760,400,p.paper);
      paving(ctx,p,{x:139,y:66,cols:30,rows:18,side:6,unit:16,progress:m.range(10.3,15)});
    });
  }
}

sequence([
  {paint:court,paper:"meadow",lines:[
    [0,"Eine Platte mit Kantenlänge sieben lässt im Hof zwei schmale Streifen übrig. Muss man jede Größe einzeln ausprobieren?"],
    [7,"Bei sechs passt alles. Was lässt sich aus dieser Größe über die beiden Seitenlängen ablesen?"],
    [15,"Jede Seite besteht aus ganzen Sechserstücken. Die passende Kante ist ein gemeinsamer Teiler von 30 und 18.","30 = 5 · 6        18 = 3 · 6"],
    [23,"Wir suchen die größte solche Kante. Dazu behalten wir nur die beiden Seiten als Streifen. Schau besonders auf ihre Enden.","ggT(30, 18)"]
  ]},
  {paint:chain(30,18,0,39),paper:"linen",lines:[
    [31,"Lege den kurzen Streifen auf den langen. Die 18 passt einmal hinein. Die zwölf Einheiten rechts bleiben frei."],
    [38,"Lege den Rest neben den kürzeren Streifen. Die Frage lautet jetzt, welche Kante sowohl 18 als auch 12 teilt.","30 = 1 · 18 + 12"],
    [44,"Nun legen wir die 12 auf die 18. Wieder passt der kürzere Streifen einmal."],
    [51,"Diesmal bleiben sechs Einheiten. Aus dem Paar 18 und 12 wird das Paar 12 und 6.","18 = 1 · 12 + 6"],
    [57,"Wie oft passt die Sechs in die Zwölf? Gerade zweimal. Es bleibt kein Streifen übrig."],
    [64,"Wir halten an. Die letzte von null verschiedene Länge ist sechs. Warum darf man sich auf dieses Ergebnis verlassen?","12 = 2 · 6 + 0"]
  ]},
  {paint:reversible,paper:"tide",lines:[
    [71,"Untersuche einen Schnitt ganz genau. In den Streifen a passen hier zwei Kopien des Streifens b. Den Rest nennen wir r.","30 = 2 · 12 + 6"],
    [78,"Nimm beide Kopien weg. Wenn a und b aus ganzen Stücken der Länge d bestehen, was ist dann mit dem Rest?","r = a − 2b"],
    [85,"Probiere d gleich drei. Jeder abgezogene Streifen enthält vier solcher Stücke. Die letzten zwei Dreierstücke bleiben ungeteilt.","30 − 2 · 12 = 6"],
    [93,"Gehe rückwärts. Die Länge d teile b und den Rest. Lege die beiden Kopien von b wieder an den Rest.","a = 2b + r"],
    [101,"Auch der ganze Streifen besteht dann aus vollen Stücken. Wir haben also weder gemeinsame Teiler verloren noch neue hinzugewonnen."],
    [110,"Das gilt für jede ganze Anzahl q von Kopien. Für positive Längen a und b teilen wir mit Rest. Der Rest ist kleiner als b und mindestens null.","a = q · b + r       0 ≤ r < b"],
    [119,"Jeder gemeinsame Teiler von a und b teilt die Differenz. Umgekehrt teilt jeder gemeinsame Teiler von b und r die Summe. Damit bleibt auch der größte gleich.","ggT(a, b) = ggT(b, r)"]
  ]},
  {paint:chain(84,60,0,42),paper:"clay",lines:[
    [129,"Teste das Verfahren mit 84 und 60. Wie lang ist der erste Rest?"],
    [136,"24. Diese kürzere Länge übernimmt nun die Rolle des zweiten Streifens.","84 = 1 · 60 + 24"],
    [143,"Wie viele ganze 24er-Stücke stecken in 60? Zwei gehen hinein. Drei wären zu lang."],
    [150,"48 sind bedeckt. Die zwölf fehlenden Einheiten bilden den nächsten Rest.","60 = 2 · 24 + 12"],
    [157,"Zwölf passt zweimal in 24. Der nächste Rest ist null. Jeder positive Teiler von zwölf teilt auch null. Multipliziere ihn einfach mit null."],
    [164,"Zwölf selbst teilt beide letzten Zahlen. Größer kann kein positiver Teiler von zwölf sein. Also ist der gesuchte Wert zwölf.","ggT(84, 60) = ggT(12, 0) = 12"]
  ]},
  {paint:finish,paper:"meadow",lines:[
    [172,"Zurück zum Hof. Die sechs Einheiten teilen jeden Streifen in der Rechnung. Rückwärts erreichen wir wieder die beiden ursprünglichen Seiten."],
    [181,"Auch die größte Kante ist damit begründet. Jeder gemeinsame Teiler muss am Ende die sechs teilen. Fünf mal drei Platten schließen den Hof.","ggT(30, 18) = 6"],
    [190,"Das ist Euklids Verfahren. Die nichtnegativen ganzzahligen Reste werden immer kleiner, bis null erreicht ist. Der größte gemeinsame Teiler bleibt erhalten."]
  ]}
],{cover:91});
