import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line,box,arrow } from "../../shared/math/view/draw.js";
import { ruler,measures } from "../../shared/math/view/lengths.js";
import { paving } from "../../shared/math/view/tiling.js";
import { remainders } from "../../shared/math/models/groups.js";
import { measureRods } from "../../shared/math/models/measure-rods.js";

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
  const steps=remainders(first,second),unit=600/first;
  const paths=steps.map(row=>measureRods(row,{unit}));
  return ({ctx,p,m,index})=>{
    const row=steps[Math.min(steps.length-1,Math.floor(index/2))];
    const {a,b,q,r}=row;
    const k=steps.indexOf(row),base=start+(end-start)*k/steps.length;
    const off=80;
    label(ctx,"Schritt "+(k+1),off,43,{...head,size:28,color:p.ink,align:"left"});
    const fit=m.range(base+.8,base+4.7);
    const split=m.range(base+4.8,base+6.6);
    const {whole,placed,rest}=paths[k](fit,m.range(base+7,base+10));
    ruler(ctx,p,{...whole,unit,text:null});
    label(ctx,a,off/2,whole.y,{...head,size:32,color:p.ink,max:64});
    for(const rod of placed)ruler(ctx,p,{...rod,unit,fill:p.glow});
    group(ctx,{opacity:split},()=>{
      for(const rod of rest)ruler(ctx,p,{...rod,unit,offset:q*b*unit,fill:p.mark,ink:p.paper});
    });
    // The caption records the division. Once the offcut reaches the
    // lower row, connect the two pairs whose common divisors agree.
    group(ctx,{opacity:r?m.range(base+9.6,base+11):split},()=>{
      const relation="ggT("+a+", "+b+") = ggT("+b+", "+r+")";
      label(ctx,r?relation:a+" = "+q+" · "+b,380,360,{...head,color:p.ink});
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
  const y=156,moving=y+cut*94;
  for(let i=0;i<2;i++) {
    const x=92+12*i*unit;
    ruler(ctx,p,{x,value:12,unit,y:moving,fill:p.glow,part,text:null});
    group(ctx,{opacity:m.range(1,4)},()=>label(ctx,"b",x+114,moving+(part?49:0),{...head,color:p.ink}));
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
  const shift=m.range(9,12);
  group(ctx,{opacity:1-shift},()=>{
    for(const [i,n] of [30,18,12,6].entries()){
      const y=59+82*i;
      ruler(ctx,p,{value:n,y,unit:18,h:48,inside:false});
      measures(ctx,p,{value:n,unit:18,step:6,y,h:48,progress:m.range(i*1.7+.3,i*1.7+2.7)});
    }
  });
  group(ctx,{opacity:shift},()=>{
    paving(ctx,p,{x:139,y:66,cols:30,rows:18,side:6,unit:16,progress:m.range(10.3,15)});
  });
}

sequence([
  {paint:court,paper:"meadow",lines:[
    [0,"Mit Platten der Kantenlänge 7 bleiben zwei Streifen frei. Müssen wir jede Größe ausprobieren?"],
    [7,"Bei sechs passt alles. Was lässt sich aus dieser Größe über die beiden Seitenlängen ablesen?"],
    [15,"Jede Seite besteht aus ganzen Sechserstücken. Die passende Kante ist ein gemeinsamer Teiler von 30 und 18.","30 = 5 · 6        18 = 3 · 6"],
    [23,"Wir suchen die größte solche Kante. Dazu behalten wir nur die beiden Seiten als Streifen. Schau besonders auf ihre Enden.","ggT(30, 18)"]
  ]},
  {paint:chain(30,18,0,39),paper:"linen",lines:[
    [31,"Lege den kurzen Streifen auf den langen. Die 18 passt einmal hinein. Die zwölf Einheiten rechts bleiben frei."],
    [38,"Lege den Rest daneben. Welche Kantenlänge teilt sowohl 18 als auch 12?","30 = 1 · 18 + 12"],
    [44,"Nun legen wir die 12 auf die 18. Wieder passt der kürzere Streifen einmal."],
    [51,"Diesmal bleiben sechs Einheiten. Aus dem Paar 18 und 12 wird das Paar 12 und 6.","18 = 1 · 12 + 6"],
    [57,"Wie oft passt die Sechs in die Zwölf? Gerade zweimal. Es bleibt kein Streifen übrig."],
    [64,"Der Rest ist null. Die letzte positive Länge war 6. Warum ist gerade sie die gesuchte?","12 = 2 · 6 + 0"]
  ]},
  {paint:reversible,paper:"tide",lines:[
    [71,"Jetzt schauen wir genau hin. Der lange Streifen heißt a, der kurze heißt b. Rechts bleibt ein Rest, er heißt r.","30 = 2 · 12 + 6"],
    [78,"Stell dir vor, a und b bestehen beide aus lauter gleich langen Stücken. Nimm b zweimal weg. Was ist dann mit dem Rest?","r = a − 2b"],
    [85,"Probier es mit Dreierstücken. In jedem kurzen Streifen stecken vier. Rechts bleiben genau zwei übrig, keines ist zerschnitten.","30 − 2 · 12 = 6"],
    [93,"Nun rückwärts. Der kurze Streifen und der Rest gehen in Dreierstücke auf. Leg b zweimal wieder an.","a = 2b + r"],
    [101,"Auch der lange Streifen geht dann auf. Beim Abschneiden geht also kein gemeinsamer Teiler verloren, und keiner kommt dazu."],
    [110,"Das klappt auch, wenn b öfter hineinpasst, zum Beispiel q-mal. Der Rest ist immer kürzer als b, manchmal ist er null.","a = q · b + r       0 ≤ r < b"],
    [119,"Darum darfst du das große Paar gegen das kleinere tauschen. Der größte gemeinsame Teiler, kurz ggT, bleibt derselbe.","ggT(a, b) = ggT(b, r)"]
  ]},
  {paint:chain(84,60,0,42),paper:"clay",lines:[
    [129,"Teste das Verfahren mit 84 und 60. Wie lang ist der erste Rest?"],
    [136,"24. Diese kürzere Länge übernimmt nun die Rolle des zweiten Streifens.","84 = 1 · 60 + 24"],
    [143,"Wie viele ganze 24er-Stücke stecken in 60? Zwei gehen hinein. Drei wären zu lang."],
    [150,"48 sind bedeckt. Die zwölf fehlenden Einheiten bilden den nächsten Rest.","60 = 2 · 24 + 12"],
    [157,"12 passt zweimal in 24. Der Rest ist null. Jeder positive Teiler d teilt auch 0, denn d · 0 = 0."],
    [164,"12 teilt 12 und 0. Kein größerer positiver Teiler teilt 12. Damit ist der ggT gefunden.","ggT(84, 60) = ggT(12, 0) = 12"]
  ]},
  {paint:finish,paper:"meadow",lines:[
    [172,"Zurück zum Hof. Die sechs Einheiten teilen jeden Streifen in der Rechnung. Rückwärts erreichen wir wieder die beiden ursprünglichen Seiten."],
    [181,"Auch die größte Kante ist damit begründet. Jeder gemeinsame Teiler muss am Ende die sechs teilen. Fünf mal drei Platten schließen den Hof.","ggT(30, 18) = 6"],
    [190,"Beim euklidischen Algorithmus bleibt der ggT gleich. Die ganzzahligen Reste sinken Schritt für Schritt bis auf null."]
  ]}
],{cover:91});
