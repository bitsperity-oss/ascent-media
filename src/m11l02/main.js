import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { rowLab } from "../../shared/math/tasks/row-lab.js";
import { gauss } from "../../shared/math/models/gauss.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { curve } from "../../shared/math/view/plot.js";
import { dot } from "../../shared/math/view/draw.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";

const obs=[6,9,10],rows=obs.map((v,t)=>[t*t,t,1,v]);
const fit=gauss(rows),names=["a","b","c"];
const lab=rowLab(rows,{paper:"meadow",names});
const V=schoolPolynomial(fit.origin.toReversed());
const W=t=>V.value(t)-.5*t*(t-1)*(t-2);
const g=plane([0,3],[4,12],[72,64,594,254]);
function plot({ctx,p,model},stage){
  chart(ctx,p,g,{yTitle:"Bestand in l",xTitle:"Zeit in min",dx:.5,dy:2});
  if(stage){
    parabola(ctx,p,g,V,{right:model.done||stage===2?3:2,ink:p.other});
    if(stage===2)curve(ctx,g,W,p.mark,{dash:[10,8],width:4});
    if(model.done||stage===2)dot(ctx,...g.point(3,V.value(3)),8,p.paper,p.other,3);
    if(stage===2)dot(ctx,...g.point(3,W(3)),8,p.paper,p.mark,3);
  }
  for(const [t,v] of obs.entries())dot(ctx,...g.point(t,v),8,p.glow,p.ink,2.4);
}
exercise({decoration:false,lead:"Die drei Messungen gelten als exakt. Nach 0, 1 und 2 Minuten enthält das Becken 6, 9 und 10 l. Wir suchen V(t) = at² + bt + c.",steps:[
  {tag:"Einsetzen",title:"Aus Zeiten werden Zeilen",question:"Setze die drei Zeitpunkte ein. Welche Zahlen stehen dann vor a, b und c? Trage die Koeffizienten in die Tabelle ein.",
    ...ledger({caption:"Gleichungen für die Messwerte",columns:["t","a","b","c","Liter"],
      rows:rows.map((r,t)=>[t,...r.slice(0,3).map((v,i)=>number("c"+t+i,"Bei t = "+t+" vor "+names[i],v,
        {wrong:["Vor a steht die quadrierte Zeit.","Vor b steht die Zeit selbst.","Der konstante Summand bleibt auch bei t = 0 erhalten."][i]})),r[3]]),
      visual:{paint:f=>plot(f,0),alt:"Messpunkte (0 | 6), (1 | 9) und (2 | 10).",paper:"tide"}}),
    fields:[],hint:"Lies V(t) als t² · a + t · b + 1 · c.",
    solution:"Bei t = 0 bleibt nur c = 6. Dann a+b+c = 9 und 4a+2b+c = 10. Das sind drei lineare Gleichungen für die drei unbekannten Koeffizienten."},
  {tag:"Lösen",title:"Bestimme das quadratische Modell",question:"Bringe die drei Zeilen in Stufenform. Die Spalten heißen jetzt a, b und c. Lies die Koeffizienten ab oder setze rückwärts ein.",
    widget:lab.widget,validate:lab.validate,
    fields:names.map((name,i)=>number(name,"Koeffizient "+name,String(fit.origin[i]),
      {wrong:["Nach dem Abziehen von c bleiben a+b = 3 und 4a+2b = 4. Beseitige b.","Welches b erfüllt a+b = 3?","Lies den Anfangswert ab."][i]})),
    hint:"Tausche I und II. Dann III ← III − 4 · I. Tausche zum Schluss II und III.",
    solution:"Ein möglicher Weg ergibt a+b+c = 9, −2b−3c = −26 und c = 6. Damit b = 4 und a = −1. Drei Stufen machen die Koeffizienten eindeutig."},
  {tag:"Prognose",title:"Was passiert nach Minute zwei?",question:"Gib V als Term in t an und berechne den Wert für Minute 3. Beurteile die Sicherheit dieser Vorhersage.",
    paper:"linen",paint:f=>plot(f,1),alt:"Die Parabel ist bis zum letzten Messpunkt bei t = 2 eingezeichnet. Der weitere Verlauf ist offen.",
    fields:[term("formula","V(t)","t","6+4t-t²"),number("v","Modellwert bei t = 3",9,{unit:"l"}),
      choice("status","Aussage",{forced:"Die Messdaten allein erzwingen diesen nächsten Wert.",model:"Unter der Annahme eines weiterhin gültigen quadratischen Modells ist der Wert eindeutig."},"model",{wrong:"Welche Annahme hast du schon vor dem Aufstellen des Systems gemacht?"})],
    hint:"Setze t = 3 ein. Für diesen Zeitpunkt liegt keine Beobachtung vor.",
    solution:"V(t) = 6 + 4t − t² und V(3) = 6 + 12 − 9 = 9 l. Die Fortsetzung bleibt eine Prognose im quadratischen Modell."},
  {tag:"Gegenprobe",title:"Noch eine Kurve durch dieselben Punkte",question:"Die gestrichelte Kurve gehört zu W(t) = V(t) − 0,5t(t−1)(t−2). Erkläre die Übereinstimmung und berechne W(3).",
    paper:"linen",paint:f=>plot(f,2),alt:"V und W gehen durch alle drei Messpunkte. Bei Minute drei liegt W tiefer.",
    fields:[choice("match","Warum passen alle drei Werte?",{constant:"Der Zusatz ist eine Konstante.",zero:"An jedem der drei Messzeitpunkte wird ein anderer Faktor des Zusatzes null.",equal:"Beide Funktionen sind quadratisch."},"zero"),
      number("w","W(3)",W(3),{unit:"l",wrong:"Berechne zuerst das Produkt 0,5 · 3 · 2 · 1 und ziehe es von V(3) ab."})],
    hint:"Setze in den Produktterm nacheinander 0, 1, 2 und 3 ein.",
    solution:"Die Faktoren t, t−1 und t−2 sorgen für drei Nullstellen des Zusatzes. Bei t = 3 beträgt der Abzug 3 l. W(3) = 6 l. Das kubische Modell zeigt, was drei Messungen offenlassen."}
]});
