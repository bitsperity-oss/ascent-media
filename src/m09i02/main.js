import { sequence } from "../../shared/math/stage/sequence.js";
import { progression,geometric } from "../../shared/math/models/series.js";
import { pebble } from "../../shared/math/material/stone.js";
import { label,box,line,group,dot } from "../../shared/math/view/draw.js";
import { notation,pow,sub,tint } from "../../shared/math/view/notation.js";
import { chain } from "../../shared/math/view/sequence.js";
import { toss } from "../../shared/math/core/motion.js";
import { table } from "../../shared/math/view/table.js";
import { boards } from "../../shared/math/material/jetty.js";

const rows=[progression(2,2),geometric(2,2)].map(f=>[0,1,2,3,4].map(f.term).map(q=>q.number()));
const bench=boards(760,400,{planks:4,stain:'#4a1f1411'});
function pebbles({ctx,p,m}){
  bench(ctx);
  box(ctx,0,0,760,400,"#32180cd1");
  const visits=[0,7,14,22,29],n=visits.findLastIndex(t=>t<=m.t);
  for(const [j,row] of rows.entries()){
    const x=196+368*j;
    box(ctx,x-164,78,328,215,"#fff8dd9e",19);
    label(ctx,j?"Verdoppeln":"Zwei dazu",x,50,{color:"#fff9df",size:32,face:"Fraunces"});
    const count=row[n],old=row[n-1]??0;
    const seat=i=>[x-137+i%8*39,115+Math.floor(i/8)*47];
    // In the right tray every existing stone gets exactly one partner.
    // The pair is marked even when movement is reduced.
    const add=i=>m.stagger(i-old,.22,visits[n],.62);
    for(let i=old;i<count;i++){
      const age=m.t-visits[n]-(i-old)*.22;
      const glow=m.reduced?Number(age>=0&&age<.62):Math.sin(add(i)*Math.PI);
      if(glow<=1e-8)continue;
      group(ctx,{opacity:glow},()=>{
        for(const slot of j&&old?[i-old,i]:[i])dot(ctx,...seat(slot),19,"#fff2a1","#51370c",2.5);
      });
    }
    for(let i=0;i<count;i++){
      const k=i<old?1:add(i);
      if(!k)continue;
      const target=seat(i);
      const [a,b]=toss([target[0],target[1]-7],target,3,k);
      group(ctx,{opacity:k},()=>pebble(ctx,i,a,b,18,Math.sin(k*Math.PI)));
    }
    const settled=visits[n]+.62+(count-old-1)*.22;
    group(ctx,{opacity:m.range(settled,settled+.8)},()=>{
      box(ctx,x-51,314,102,61,p.paper,15);
      label(ctx,String(count),x,346,{color:p.ink,size:40,face:"Fraunces"});
    });
  }
  box(ctx,340,9,80,54,"#112f29",17);
  label(ctx,"n = "+n,380,36,{size:23,color:"#fff0be"});
}
function rules({ctx,p,m}){
  const n=[0,1,8,15,22].findLastIndex(t=>t<=m.t);
  for(const [i,row] of rows.entries())chain(ctx,p,row,{y:81+197*i,name:i?"b":"a",active:n,link:()=>i?"· 2":"+ 2",
    show:j=>j===0?1:m.range(1+(j-1)*7,3+(j-1)*7),ink:i?p.mark:p.other});
}
function explain(mult){
  return ({ctx,p,index,m})=>{
    const v=mult?"b":"a",op=mult?"·":"+",d=mult?"q":"d";
    const color=mult?p.mark:p.other;
    const steps=Math.min(4,[1,2,4,4,4][index]);
    const term=i=>sub(v,i);
    const one=index<3;
    const rule=mult?[term(0),"·",pow(d,one?steps:"n")]:[term(0),"+",tint(one?steps:"n",color),d];
    const fields=Array.from({length:steps},()=>[op,tint(d,color)]).flat();
    notation(ctx,p,[term("k + 1"),"=",term("k"),op,tint(d,color)],380,49,{size:42});
    group(ctx,{opacity:m.range(1,2)},()=>{
      if(one)notation(ctx,p,[term(steps),"=",term(0),...fields],380,156,{size:43,width:696});
      else {
        notation(ctx,p,[term("n"),"=",term(0),op,tint(d,color),op,tint(d,color),op,"…",op,tint(d,color)],380,145,{size:41});
        label(ctx,"n Wiederholungen",462,206,{size:25,color});
      }
    });
    group(ctx,{opacity:m.range(11,13)},()=>notation(ctx,p,[term(one?steps:"n"),"=",...rule],380,287,{size:53,ink:color}));
    if(index>=4)notation(ctx,p,mult?[sub("b",4),"=",2,"·",pow(2,4),"=",32]:[sub("a",4),"=",2,"+",4,"·",2,"=",10],380,366,{size:33});
  };
}
function compare({ctx,p,m,index}){
  table(ctx,p,[["n",0,1,2,3,4],["a",...rows[0]],["b",...rows[1]]],
    {y:36,h:68,key:86,active:index===0?0:index===1?4:[0,1]});
  const letter=tint("n",p.mark);
  group(ctx,{opacity:m.range(1,3)},()=>{
    notation(ctx,p,[sub("a",letter),"=",2,"+",2,letter],201,314,{size:38,width:325});
    notation(ctx,p,[sub("b",letter),"=",2,"·",pow(2,letter)],566,314,{size:38,width:325});
  });
}
sequence([
 {paint:pebbles,paper:"linen",lines:[
  [0,"Zwei Kiesel links und zwei rechts. Die Zahl der bisherigen Schritte ist null. Wir nehmen diese zwei Steine als Startwert."],
  [7,"Links kommen zwei Kiesel dazu. Rechts verdoppeln wir die Anzahl. Beide Felder enthalten vier."],
  [14,"Beim nächsten Schritt werden aus vier links sechs und rechts acht. Die gleiche erste Veränderung hatte zwei verschiedene Gründe."],
  [22,"Links liegen nun acht Kiesel. Rechts wird jede Gruppe von acht durch eine zweite ergänzt.","6 + 2 = 8     und     8 · 2 = 16"],
  [29,"Nach vier Schritten sind wir bei zehn und zweiunddreißig. Müssen wir für den hundertsten Schritt alle Kiesel legen?"]]},
 {paint:rules,paper:"tide",lines:[
  [37,"Schreiben wir die Anzahlen der Reihe nach auf. Die Stelle bei n = 0 bezeichnet den Anfang. Die tiefgestellte Zahl ist der Index."],
  [45,"Jeder Pfeil führt zum nächsten Glied der Folge. Oben ist die Differenz immer 2.","6 − 4 = 4 − 2 = 2"],
  [52,"Unten bleibt der Quotient gleich. Teile das neue Glied durch sein von null verschiedenes Vorgängerglied.","16/8 = 8/4 = 4/2 = 2"],
  [59,"Zähle die Pfeile zwischen Index null und vier. Es sind vier Übergänge, aber fünf Werte."],
  [67,"Eine Regel vom Vorgänger zum Nachfolger heißt rekursiv. Gib auch den Anfangswert an. Sonst könnten wir überall starten."]]},
 {paint:explain(false),paper:"meadow",lines:[
  [75,"In jeder arithmetischen Folge wird eine feste Differenz d addiert. Sie kann auch negativ sein.","aₖ₊₁ = aₖ + d"],
  [83,"Setze für das erste Glied nach dem Start seinen Ausdruck ein. Im zweiten steht dadurch zweimal d."],
  [91,"Beim vierten Folgeschritt steht viermal d. Vier gleiche Summanden entsprechen einem Produkt.","a₄ = a₀ + 4d"],
  [99,"Vom Start bei null bis n sind es genau n Additionen. Die direkte Formel heißt auch explizite Formel.","aₙ = a₀ + nd"],
  [108,"Hier sind sowohl a₀ als auch d gleich 2. Die Rechnung liefert die zehn Kiesel der ersten Seite."]]},
 {paint:explain(true),paper:"clay",lines:[
  [116,"In einer geometrischen Folge multiplizierst du mit einem festen Faktor q. Hier nennen wir die Glieder b, um beide Folgen zu unterscheiden.","bₖ₊₁ = bₖ · q"],
  [124,"Zwei Schritte ergeben zwei Faktoren q zusätzlich zum Startglied. Bei q = 2 sind das schon zwei Verdopplungen."],
  [132,"Vier gleiche Faktoren kürzen wir zur vierten Potenz ab. Der Anfangswert bleibt als eigener Faktor davor.","b₄ = b₀ · q⁴"],
  [141,"Bei n Schritten steht dort q hoch n. Bei einem positiven q unter 1 schrumpft ein positiver Bestand.","bₙ = b₀ · qⁿ"],
  [150,"Für b₀ = 2 und q = 2 erhalten wir zweimal sechzehn. Der Stapel ist viermal hintereinander verdoppelt worden."]]},
 {paint:compare,paper:"linen",lines:[
  [159,"Teste den Anfang. Bei n = 0 addieren wir null oder multiplizieren mit 2⁰ = 1. Auf beiden Feldern liegen zwei Kiesel."],
  [168,"Das fünfte aufgeschriebene Glied trägt hier den Index 4. Würden die Indizes bei 1 beginnen, bräuchten wir bis zur Stelle n nur n − 1 Schritte."],
  [178,"Mit der Annahme eines festen Unterschieds oder eines festen Faktors kannst du direkt weiterspringen.","a₁₀₀ = 202     und     b₁₀₀ = 2¹⁰¹"],
  [187,"Am Anfang passt beides. Was bleibt bei den Baumringen gleich, die Breite oder ihr Anteil am bisherigen Radius?"]]}
],{cover:35});
