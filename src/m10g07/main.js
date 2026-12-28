import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { countTable } from "../../shared/math/tasks/count-table.js";
import { contingency } from "../../shared/math/models/contingency.js";
import { fourFields } from "../../shared/math/view/contingency.js";
import { flow } from "../../shared/math/view/flow.js";
import { owl } from "../../shared/math/material/owl.js";
import { perch } from "../../shared/math/material/carved-bird.js";
import { landscape } from "../../shared/math/material/valley.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { label,line,box,group,dot } from "../../shared/math/view/draw.js";
import { notation,frac } from "../../shared/math/view/notation.js";

const bird=owl(),branch=perch(),sky=landscape();
const nights=contingency(1000,100,135,90),rare=contingency(2000,20,117,18);
const names={rows:["Ruf","still"],columns:["Alarm","kein Alarm"]};
function watch({ctx,m,model}){
  sky(ctx,760,400,"night",386);
  const u=m.range(0,1.3);
  bird(ctx,205,329,{tilt:-.14+.34*u,blink:m.reduced?0:m.range(.8,.96)-m.range(.96,1.16),clasp:()=>{
    group(ctx,{x:-205,y:-329},()=>branch(ctx,329));
  }});
  const lit=model.show?m.range(1.7,2.1):1;
  for(let i=0;i<3;i++){
    const a=46+i*34+u*50;
    ctx.beginPath();ctx.arc(245,148,a,-.4,.51);
    ctx.strokeStyle="#ffeda4ab";ctx.lineWidth=3.1;ctx.stroke();
  }
  box(ctx,459,190,115,142,"#804225",16,"#dfa35d");
  box(ctx,466,196,100,130,"#1c373b",12);
  for(let i=0;i<8;i++)line(ctx,[[480,214+i*7],[553,214+i*7]],"#bcad88",2.4);
  dot(ctx,516,292,12,lit?"#ffbb53":"#465650","#956b45",2.1);
  glow(ctx,516,292,51,"#ffc54d",lit);
  box(ctx,353,29,235,65,"#0a1e2be8",12);
  label(ctx,model.show?"Alarm gegeben":"Ruf bei Alarm?",470,62,{color:"#fff6c1",size:27,max:213});
}
const fill=countTable({table:nights,caption:"1 000 Modellnächte",...names,
  editable:{"00":"Nimm 90 % der Nächte mit Ruf.","01":"Was fehlt zu hundert?","10":"Nimm 5 % der stillen Nächte.","11":"Wie viele stille Nächte bleiben ohne Alarm?","20":"Addiere beide Arten von Alarmen.","21":"Die beiden Spaltensummen ergeben tausend."}});
exercise({decoration:false,
 lead:"Eine Eule ruft in 10 % der Nächte. In 90 % der Nächte mit Ruf schlägt ein Sensor an. In 5 % der stillen Nächte gibt es ebenfalls Alarm. Das sind Annahmen unseres Modells.",
 steps:[
 {tag:"Alarm",title:"Das Licht geht an",question:"R steht für eine Nacht mit Ruf, A für eine Nacht mit Alarm. Was genau sagt die Zahl 90 % aus? Welche Größe brauchst du nach einem Alarm?",
  widget:reveal({paint:watch,paper:"night",duration:2.6,alt:"Eine Eule vor dem Nachthimmel. Das Licht des Sensors ist an. Gesucht ist der Anteil der echten Rufe unter allen Alarmnächten."}),
  fields:[
    choice("known","Die Angabe 90 % bedeutet",{a:"P(A | R)",r:"P(R | A)",both:"P(R ∩ A)"},"a",{wrong:"In welchem Teil aller Nächte wird die Erkennung gemessen? Die Eule hat in dieser Gruppe tatsächlich gerufen."}),
    choice("ask","Nach der Meldung ist gesucht",{a:"P(A | R)",r:"P(R | A)",total:"P(A)"},"r",{wrong:"Wir wissen bereits, dass der Sensor angeschlagen hat. Das steht rechts vom Strich."})],
  hint:"Die Geräteangabe beginnt mit einem echten Ruf. Unsere Frage beginnt mit einem Alarm.",
  solution:"Gegeben ist die Erkennungswahrscheinlichkeit P(A | R) = 90 %. Gesucht ist die umgekehrte bedingte Wahrscheinlichkeit P(R | A). Ein Alarm kann auch ohne Eulenruf entstehen."},
 {tag:"Tausend Nächte",title:"Tausend Nächte in vier Feldern",question:"Rechne mit 1 000 Modellnächten und den genannten Anteilen. Ergänze die Tafel einschließlich der Summen. In wie vielen Nächten hätte der Sensor einen vorhandenen Ruf verpasst?",
  ...fill,fields:[number("miss","Nächte mit überhörtem Ruf",10,{wrong:"Sieh in die Zeile Ruf und die Spalte kein Alarm."})],
  hint:"Von 100 Nächten mit Ruf werden 90 erkannt. Von den 900 stillen Nächten führen 5 % zu einer falschen Meldung.",
  solution:"Bei 100 Rufnächten entstehen 90 echte Alarme und zehn verpasste Rufe. 900 stille Nächte führen zu 45 Fehlalarmen und 855 korrekten Ruheanzeigen. Insgesamt gibt es 135 Alarme und 865 Nächte ohne Alarm."},
 {tag:"Zwei Wege",title:"Folge beiden Wegen zum Licht",question:"Welcher Anteil der Alarme ist echt? Welcher ist falsch? Schreibe exakte Brüche. Erkläre, weshalb die Zahl 5 % den zweiten Anteil nicht direkt angibt.",
  paper:"linen",alt:"90 Alarmnächte mit Ruf und 45 ohne Ruf ergeben zusammen 135. Insgesamt gibt es 900 stille Nächte.",
  paint({ctx,p,model}){
    flow(ctx,p,nights,{...names,top:48,height:245,space:62,counts:false,focus:link=>link.j===0});
    if(model.done)notation(ctx,p,[frac(90,"90 + 45"),"=",frac(2,3)],380,347,{size:31,ink:p.ink});
  },
  fields:[
    number("true","Anteil echt",String(nights.givenColumn(0,0)),{wrong:"Setze alle Alarmnächte in den Nenner. Zähle darüber nur die Treffer mit Ruf."}),
    number("false","Anteil falsch",String(nights.givenColumn(1,0)),{wrong:"Nimm 45 von allen Nächten mit Alarm."}),
    choice("why","Bezugsgröße der 5 %",{alarm:"Alle Alarmnächte",quiet:"Alle stillen Nächte",all:"Alle untersuchten Nächte"},"quiet",{wrong:"Lies die Angabe „in 5 % der stillen Nächte“. Welche Gruppe ist damit festgelegt?"})],
  hint:"Der Alarm legt die neue Auswahl fest. Die zwei Wege dorthin tragen 90 und 45 Fälle bei. Die beiden gesuchten Anteile ergänzen sich zu eins.",
  solution:"90/135 = 2/3 der Alarme sind echt, 45/135 = 1/3 falsch. Die 5 % bezogen sich auf die 900 stillen Nächte. Diese große Gruppe liefert trotz kleiner Fehlerrate viele Meldungen."},
 {tag:"Seltener Ruf",title:"Ein anderes Waldstück",question:"Hier ruft die Eule nur in 1 % der Nächte. Erkennung und Fehlalarmrate bleiben bei 90 % und 5 %. Rechne mit 2 000 Modellnächten. Wie ändert sich der Anteil echter Alarme?",
  paper:"tide",alt:"Von 2 000 Nächten sind 20 Rufnächte und 1 980 stille Nächte.",
  paint({ctx,p,model}){
    fourFields(ctx,p,rare,{...names,unit:"Nächte",amount:(i,j)=>j===2||model.done?rare.cells[i][j]:null});
  },
  fields:[
    number("real","Echte Alarme",18,{wrong:"Ein Prozent von 2 000 sind 20. Nimm davon 90 %."}),
    number("error","Fehlalarme",99,{wrong:"Von 1 980 stillen Nächten lösen 5 % einen Alarm aus."}),
    number("share","Anteil echt als Bruch",String(rare.givenColumn(0,0)),{wrong:"Teile durch die Summe aus echten und falschen Alarmen."}),
    choice("why","Warum ändert sich der Anteil?",{rate:"Der Sensor erkennt jetzt schlechter.",base:"Unter den Nächten sind echte Rufe seltener. So bekommen Fehlalarme unter den Meldungen mehr Gewicht."},"base",{wrong:"Die Trefferquote bei vorhandenen Rufen ist unverändert. Vergleiche die Größen der beiden Gruppen vor der Meldung."})],
  hint:"Setze die neue Verteilung der Nächte vor die beiden unveränderten Sensorzweige. Auch bei einer seltenen Ursache kann der Sensor häufig richtig schweigen.",
  solution:"Von 20 Rufnächten liefern 18 einen Alarm. Unter 1 980 stillen Nächten kommen 99 Fehlalarme hinzu. Der Anteil echter Meldungen ist 18/117 = 2/13, rund 15,4 %. Die Ausgangshäufigkeit des Rufs entscheidet mit."}
 ]});
