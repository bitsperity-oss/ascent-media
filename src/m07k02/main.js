import { sequence } from "../../shared/math/stage/sequence.js";
import { group,box,label,line } from "../../shared/math/view/draw.js";
import { die } from "../../shared/math/material/die.js";
import { faces,laplace,series } from "../../shared/math/models/outcomes.js";
import { trialPath,throws,counter } from "../../shared/math/view/trials.js";
import { track,toss } from "../../shared/math/core/motion.js";
import { mix } from "../../shared/math/core/numbers.js";

const even=n=>n%2===0;
const {hits,rest,probability}=laplace(faces,even);
const {samples}=series({n:600,seed:98,test:even});
const word=(ctx,p,t,x,y,color=p.ink,size=32)=>label(ctx,t,x,y,{color,size,face:"Fraunces",max:720});
function roll({ctx,p,m}){
  const u=m.range(0,3.8),a=m.range(11,17);
  const [x,y]=toss([95,245],[380,208],125,u);
  const result=m.reduced||u===1?4:[3,1,6,2,5,3][Math.floor(u*12)%6];
  const center=70+(4-1)*124;
  group(ctx,{opacity:1-a},()=>word(ctx,p,"Ergebnis",380,346));
  die(ctx,result,mix(x,center,a),mix(y,191,a),81-39*a,{angle:(u-1)*Math.PI*4});
  for(const n of faces)if(n!==4)group(ctx,{opacity:a},()=>die(ctx,n,70+(n-1)*124,191,42));
  group(ctx,{opacity:a},()=>{
    word(ctx,p,"Ergebnismenge",380,74);
    word(ctx,p,"Ω = {1, 2, 3, 4, 5, 6}",380,311);
  });
}
function sets({ctx,p,m}){
  const u=m.range(4.7,9),b=m.range(20,25);
  for(const n of faces){
    const first=even(n),k=(first?hits:rest).indexOf(n);
    const x=mix(70+(n-1)*124,(first?76:478)+103*k,u);
    const y=192+(first?-1:1)*(56*m.range(2,4.7)-16*m.range(9,11));
    die(ctx,n,x,y,39,{tone:first&&u>.5?"blue":"ivory"});
  }
  group(ctx,{opacity:m.range(9,11)},()=>{
    line(ctx,[[380,42],[380,359]],p.ink,1.8,[7,6]);
    word(ctx,p,"gerade",183,64,p.other);
    word(ctx,p,"E = {2, 4, 6}",183,252,p.other);
  });
  group(ctx,{opacity:b},()=>{
    word(ctx,p,"ungerade",578,120);
    word(ctx,p,"{1, 3, 5}",578,322);
  });
  group(ctx,{opacity:m.range(11,13)-m.range(18,21)},()=>{
    box(ctx,129,100,100,103,null,23,p.mark);
    word(ctx,p,"4 ∈ E",181,336,p.mark);
  });
}
function fair({ctx,p,m}){
  const acc=m.range(15,21);
  for(const [i,n] of faces.entries()){
    const x=75+i*122;
    die(ctx,n,x,103,42,{tone:even(n)?"blue":"ivory"});
    group(ctx,{opacity:m.stagger(i,.7,1,1.3)},()=>{
      label(ctx,"1/6",x,201,{color:p.ink,size:30});
      box(ctx,x-59,241,118,36,even(n)?p.other:p.glow,4);
    });
  }
  group(ctx,{opacity:acc},()=>word(ctx,p,"P(E) = 3 · 1/6 = "+probability.toString(),380,342,p.ink,36));
}
function twelve({ctx,p,m}){
  const n=Math.floor(12*m.range(0,13));
  throws(ctx,p,samples.slice(0,12),{x:110,y:86,step:108,r:38,show:n});
  counter(ctx,p,samples[n-1],{y:320});
}
function curve({ctx,p,m}){
  const n=Math.floor(m.at(track([0,12],[8,60],[15,60],[25,600])));
  trialPath(ctx,p,samples,n,.5,{marks:[60,300,600]});
  label(ctx,"Modell   50 %",379,30,{size:25,color:p.mark});
  counter(ctx,p,samples[n-1],{y:355});
}
sequence([
 {paper:"dusk",paint:roll,lines:[
   [0,"Ein Wurf. Beobachte nur die Augenzahl auf der Oberseite."],
   [5,"Die Vier ist gefallen. Dieses einzelne Resultat nennen wir Ergebnis.","ω = 4"],
   [12,"Alle möglichen Augenzahlen bilden die Ergebnismenge. Wir schreiben dafür den griechischen Buchstaben Omega.","Ω = {1, 2, 3, 4, 5, 6}"]
 ]},
 {paper:"linen",paint:sets,lines:[
   [22,"Bevor du wirfst, kannst du eine Frage stellen. Wird die Zahl gerade sein?"],
   [29,"Sammle alle Ergebnisse, die diese Frage mit Ja beantworten. Diese Teilmenge von Omega ist das Ereignis E.","E = {2, 4, 6}"],
   [36,"Die Vier ist ein Element von E. Fällt sie, tritt E ein. Auch die einzelne Zahl lässt sich als Ereignis in eine Menge fassen.","4 ∈ E    ·    {4} ist ein Ereignis"],
   [44,"Das Gegenereignis umfasst alle übrigen Ergebnisse. In unserem Beispiel sind sie ungerade."],
   [52,"Die beiden Gruppen überlappen sich nicht. Bei jedem Wurf tritt genau eines der beiden Ereignisse ein.","P(E) + P(Gegenereignis) = 1"]
 ]},
 {paper:"tide",paint:fair,lines:[
   [62,"Nun nehmen wir an, der Würfel sei fair. Damit hat jede Augenzahl dieselbe Chance."],
   [69,"Sechs gleich wahrscheinliche Möglichkeiten teilen die gesamte Wahrscheinlichkeit eins. Jede erhält ein Sechstel.","P({4}) = 1/6"],
   [77,"Drei verschiedene Augenzahlen erfüllen unsere Bedingung. Ihre Chancen addieren sich.","P(gerade) = 3/6 = 1/2"],
   [85,"Günstige Ergebnisse durch alle Ergebnisse ist die Laplace-Regel. Sie setzt eine endliche Menge gleich wahrscheinlicher Ergebnisse voraus."],
   [94,"Bei einem Würfel mit verschobenem Schwerpunkt genügt das Abzählen der Seiten nicht. Die Annahme muss zum Versuch passen."]
 ]},
 {paper:"meadow",paint:twelve,lines:[
   [103,"Wir simulieren zwölf unabhängige Würfe mit demselben fairen Modell. Blaue Felder mit Strich bedeuten gerade Augenzahlen."],
   [111,"Zähle die Treffer. Was wird aus der Hälfte, die wir für das Modell ausgerechnet haben?"],
   [118,"Hier sind es neun Treffer von zwölf. Die absolute Häufigkeit ist neun. Teile durch die Anzahl der Versuche für die relative Häufigkeit.","9/12 = 75 %"]
 ]},
 {paper:"night",paint:curve,lines:[
   [129,"Setze dieselbe Serie fort. Die Kurve zeigt nach jedem Wurf den Anteil gerader Zahlen bis dahin."],
   [138,"Nach 60 Würfen liegt der Anteil bei 29 von 60 und damit knapp unter der Hälfte.","29/60 ≈ 48,3 %"],
   [145,"Die Kurve kann die Modelllinie mehrmals kreuzen. Weitere Würfe garantieren keine Verbesserung bei jedem Schritt."],
   [155,"Nach 600 Würfen liegt unser Anteil sogar etwas weiter von der Hälfte entfernt als nach 60.","314/600 ≈ 52,3 %"],
   [162,"Auf lange Sicht stabilisiert sich der Anteil bei unabhängigen Würfen mit gleicher Chance. Der nächste Wurf bleibt offen."]
 ]}
],{cover:38});
