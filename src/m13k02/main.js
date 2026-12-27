import { sequence } from "../../shared/math/stage/sequence.js";
import { gaugeCrossing } from "../../shared/math/scenes/gauge-crossing.js";
import { fieldBook } from "../../shared/math/material/field-book.js";
import { datumPair } from "../../shared/math/view/datum-pair.js";
import { plane } from "../../shared/math/models/plane.js";
import { rational } from "../../shared/math/models/triple.js";
import { interval } from "../../shared/math/models/interval.js";
import { span } from "../../shared/math/view/interval.js";
import { numberLine } from "../../shared/math/view/plot.js";
import { table } from "../../shared/math/view/table.js";
import { chart } from "../../shared/math/view/chart.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { line,group,dot,label,brace } from "../../shared/math/view/draw.js";

const book=fieldBook({ruled:true}),river=gaugeCrossing();
const data=[[8,2],[9,2.03],[10,2.06]];
const rows=[["Uhrzeit",8,9,10],["Pegel in m","2,00","2,03","2,06"]];
function plot(ctx,p,{detail=false,show=1,x=126,width=493,values=true}={}){
  const g=plane([8,10],detail?[1.98,2.08]:[0,2.5],[x,93,width,231]);
  const tag=detail?"Ausschnitt von 1,98 bis 2,08 m":"Vom Nullpunkt bis 2,50 m";
  label(ctx,tag,x+width/2,30,{size:27,color:p.ink,max:width+96});
  chart(ctx,p,g,{dx:1,dy:detail?.02:.5,yTitle:"Pegel in m",xLabel:v=>v+" Uhr",size:23});
  for(const [i,[t,h]] of data.entries()){
    const [u,v]=g.point(t,h);
    group(ctx,{opacity:show*3-i},()=>{
      dot(ctx,u,v,8,p.mark,p.ink,1.8);
      if(values)label(ctx,rows[1][i+1],u+(1-i)*41,v-23,{size:24,color:p.mark});
    });
  }
}
function page({ctx,p,m}){
  book(ctx);
  label(ctx,"Feldbuch  ·  eine neue Reihe",153,61,{face:"Fraunces",align:"left",size:30,color:p.ink});
  for(const [i,[s,text]] of [[0,"13. Mai  ·  Ortszeit  ·  MESZ"],[6,"Holzsteg  ·  Messlatte am Westpfeiler"],
    [14,"Nullmarke am Stein  ·  Höhe in m"],[21,"Ablesung vor Ort  ·  gerundet auf cm"],
    [29,"Drei einzelne Zeitpunkte"],[36,"Erfundene Übungsdaten"]].entries()){
    group(ctx,{opacity:s?m.range(s,s+2):1},()=>label(ctx,text,152,112+i*43,
      {size:25,color:i===5?p.mark:p.ink,align:"left",max:521}));
  }
}
function sample({ctx,m,index}){
  const i=Math.min(2,index);
  river.draw(ctx,data[i][1],{time:m.reduced?0:m.t,badge:data[i][0]+" Uhr    ·    "+rows[1][i+1]+" m"});
}
function record({ctx,p,m,index}){
  label(ctx,"13. Mai  ·  Westpfeiler  ·  MESZ",380,52,{color:p.ink,size:31});
  table(ctx,p,rows,{x:45,y:109,width:670,key:183,h:78,size:30,active:index===1?[0,2]:[]});
  group(ctx,{opacity:m.range(7,9)},()=>label(ctx,"2,06 m − 2,00 m = 0,06 m",380,333,{color:p.mark,size:34}));
}
function pair({ctx,p,m,index}){
  datumPair(ctx,p,[{name:"A",base:180,value:20},{name:"B",base:190,value:10}],
    {common:m.range(6,8),caption:index?"Gleiche Höhe über dem Bezugspunkt":"Zwei Hilfsskalen in cm"});
}
function rounding({ctx,p,m,index}){
  const reading=index<2?2:2.06,low=reading-.005,high=reading+.005;
  const min=reading-.01,max=reading+.01;
  label(ctx,index<2?"8 Uhr   ·   Anzeige 2,00 m":"10 Uhr   ·   Anzeige 2,06 m",
    380,67,{size:34,color:p.ink});
  const at=numberLine(ctx,min,max,76,216,608,p,{step:.005,size:24});
  const limits=interval(rational(low.toFixed(3)),rational(high.toFixed(3)),{right:false});
  span(ctx,p,limits,{at,min,max,y:216});
  const a=at(reading);
  dot(ctx,a,216,5,p.ink,p.paper,1.8);
  group(ctx,{opacity:m.range(2,5)},()=>{
    brace(ctx,at(low),a,188,-26,p.other,2.8);
    label(ctx,"5 mm",(a+at(low))/2,134,{size:24,color:p.other});
  });
  group(ctx,{opacity:m.range(7,9)},()=>label(ctx,index<2?"1,995 m ≤ Rohwert < 2,005 m":"2,055 m ≤ Rohwert < 2,065 m",380,332,{size:31,color:p.mark}));
}
function diff({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"Δ = Rohwert um 10 − Rohwert um 8"],
    [7,"Δ > (2,055 − 2,005) m"],[13,"Δ < (2,065 − 1,995) m"],
    [19,"5 cm < Δ < 7 cm"]],{size:37});
}
function reports({ctx,p,m}){
  book(ctx);
  label(ctx,"Was in den Bericht gehört",150,60,{size:32,face:"Fraunces",align:"left",color:p.ink});
  for(const [i,text] of ["13. Mai am Westpfeiler  ·  MESZ","Bezug zum Stein  ·  auf cm gerundet",
    "8 bis 10 Uhr  ·  Anzeigen +6 cm","Drei Ablesungen im Stundenabstand",
    "Dazwischen fehlen Werte.","Tagesmaximum offen."].entries()){
    group(ctx,{opacity:i?m.stagger(i,3,0,1.6):1},()=>label(ctx,text,150,111+i*43,
      {align:"left",size:25,max:527,color:i>=4?p.mark:p.ink}));
  }
}
sequence([
  {paper:"clay",paint:({ctx,p,m})=>plot(ctx,p,{detail:true,show:m.range(0,4)}),lines:[
    [0,"„Der Fluss steigt rasant!“ Neben der Schlagzeile stehen drei Punkte. Was siehst du wirklich?","Ein Ausschnitt aus einem fiktiven Bericht"],
    [8,"Unten steht 1,98 m. Wie groß der Abstand bis zur Brücke ist, steht nirgends."]]},
  {paint:page,lines:[
    [15,"Hol das Feldbuch. Heute nehmen wir eine andere Messreihe. Datum und Zeitzone gehören zu jeder Uhrzeit."],
    [22,"Wo steht die Latte? Eine Ablesung weiter oben am Fluss wäre eine andere Beobachtung."],
    [29,"Das Wasser steht über einer festgelegten Nullmarke. Diese Marke muss nicht am Flussgrund liegen."],
    [36,"Die Beobachterin rundet auf ganze Zentimeter. Zwei Nachkommastellen in Metern verraten also etwas über das Verfahren."],
    [44,"Eine Ablesung pro Stunde liefert Momentaufnahmen. Für stündliche Mittelwerte bräuchtest du weitere Informationen."],
    [51,"Und die Quelle? Diese Werte sind erfunden. Eine echte Meldung müsste zum Originalprotokoll führen."]]},
  {paint:sample,lines:[
    [57,"Um acht steht der Pegel bei zwei Metern. Vergleiche die Wasserlinie mit der Kerbe.","Erste Ablesung"],
    [65,"Um neun liest die Beobachterin drei Zentimeter mehr ab. Auf der Gesamtansicht ist der Unterschied klein.","Zweite Ablesung"],
    [73,"Um zehn notiert sie 2,06 m. Welchen Unterschied belegt das Heft für die beiden Randzeiten?","Dritte Ablesung"]]},
  {paper:"meadow",paint:record,lines:[
    [80,"Ziehe die erste Anzeige von der letzten ab. Behalte die Einheit bei."],
    [87,"Sechs Zentimeter in zwei Stunden. Die mittlere Änderung der Anzeigen beträgt drei Zentimeter pro Stunde.","Δh / Δt = 3 cm/h"]]},
  {paper:"linen",paint:pair,lines:[
    [96,"Was wäre mit zwei Hilfsskalen? A zeigt zwanzig, B nur zehn Zentimeter über der eigenen Nullmarke."],
    [103,"A beginnt aber zehn Zentimeter tiefer. Addiere jeden Messwert zur passenden Marke.","1,80 m + 0,20 m = 1,90 m + 0,10 m"],
    [111,"Auf gleicher Höhenbasis verschwindet der Unterschied. Darum muss das Bezugsniveau in den Bericht."]]},
  {paper:"tide",paint:rounding,lines:[
    [118,"Zurück zur ersten Anzeige. Bei genau einem halben Zentimeter runden wir hier auf.","Nur den Rundungseffekt betrachten"],
    [126,"Schon 1,995 m wird als 2,00 m gemeldet. Genau 2,005 m wird bereits zu 2,01 m.","Punkt links geschlossen, rechts offen"],
    [134,"Verschiebe dasselbe Fenster zur letzten Ablesung. In welcher Spanne kann der wirkliche Zuwachs der Rohwerte liegen?"]]},
  {paint:diff,paper:"meadow",lines:[
    [142,"Gesucht ist die letzte ungerundete Ablesung minus die erste. Andere Fehler lassen wir zunächst weg."],
    [149,"Für kleinen Zuwachs nimm den kleinsten Endwert und gehe mit dem Anfang so hoch wie möglich."],
    [155,"Für großen Zuwachs kehrst du die Wahl um. In beiden Rechnungen bleibt eine Grenze unerreichbar."],
    [161,"So kann durch Rundung allein fast ein Zentimeter Unterschied zur gemeldeten Änderung entstehen.","Beide Rundungen wirken zusammen"]]},
  {paper:"clay",paint:({ctx,p,m,index})=>plot(ctx,p,{show:m.range(0,3),detail:index>1}),lines:[
    [169,"Zeichne für jede Zeit und jede gemeldete Höhe einen Punkt. Beginne die Höhenskala bei null."],
    [177,"Oben steht 2,50 m. Die sechs Zentimeter belegen nur 6 von 250 Zentimetern der Skala.","6 / 250 = 2,4 % der Bildhöhe im Diagramm"],
    [186,"Schneide jetzt oben und unten alles bis auf zehn Zentimeter weg. Die Punkte bleiben dieselben."],
    [194,"Der Anstieg füllt plötzlich sechzig Prozent des Zeichenfelds. Prüfe die Achsenenden, bevor du den Eindruck deutest.","6 / 10 = 60 % der Bildhöhe im Diagramm"],
    [202,"Für feine Veränderungen ist die Lupe hilfreich. Die beschriftete Skala gehört unbedingt dazu."]]},
  {paper:"linen",paint:({ctx,p})=>{
    plot(ctx,p,{x:82,width:226,values:false});
    plot(ctx,p,{x:458,width:226,detail:true,values:false});
  },lines:[
    [210,"Beide Diagramme sind gleich groß. Rechts ist jeder Zentimeter Höhenänderung im Bild 25-mal so lang.","2,50 m / 0,10 m = 25"],
    [218,"Wie hoch das Wasser über dem Grund steht, können beide Skalen nicht sagen. Wo liegt der Grund?"],
    [225,"Auch die drei Punkte beweisen keinen durchgehenden Anstieg. In den Lücken könnte der Pegel gefallen sein."],
    [232,"Und eine schiefe Latte? Sie könnte alle Werte systematisch verfälschen. Ein größerer Ausschnitt behebt das nicht."]]},
  {paint:reports,lines:[
    [240,"Schreibe den Befund so, dass jemand anderes ihn nachprüfen kann. Beginne mit Ort, Zeit, Bezug und Verfahren."],
    [248,"Benenne die Änderung der Anzeigen und wie oft gemessen wurde. Trenne jede weitere Vermutung davon."],
    [256,"Welche neue Messung würde deine Deutung des nächsten Berichts ins Wanken bringen?"]]}
],{cover:69});
