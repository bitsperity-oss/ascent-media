import { exercise } from "../../shared/math/tasks/exercise.js";
import { graph } from "../../shared/math/tasks/graph.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { plane } from "../../shared/math/models/plane.js";
import { paired } from "../../shared/math/models/paired.js";
import { chart } from "../../shared/math/view/chart.js";
import { scatter,errors } from "../../shared/math/view/scatter.js";
import { line } from "../../shared/math/view/draw.js";

const grid=plane([0,5],[0,6],[82,61,594,254]);
const data=paired([[1,1],[2,3],[3,3],[4,5]]);
const axes={xTitle:"Station x in mm",yTitle:"Vergleich y in mm"};
const names=["A","B","C","D"],res=data.residuals(x=>x);
function plot(offset){
  return {paper:"linen",alt:"Messpunkte A bis D und die Gerade y = x"+(offset?" + 0,5.":".")+" Nach der Prüfung erscheinen die senkrechten Abweichungen.",
    paint({ctx,p,model}){
      chart(ctx,p,grid,axes);
      line(ctx,[grid.point(0,offset),grid.point(5,5+offset)],p.other,4);
      // Keep each number on the same side of the rising line as its point.
      if(model.done||model.assisted)errors(ctx,p,grid,data.residuals(x=>x+offset),{side:r=>r>0?-1:1});
      scatter(ctx,p,grid,data.pairs,{r:8});
    }};
}
exercise({decoration:false,
  lead:"Vier Tage mit je zwei Regenmessungen in mm. A (1 | 1), B (2 | 3), C (3 | 3), D (4 | 5). Die Station liefert x, ein Vergleichsmesser y.",
  steps:[
    {title:"Eine Gerade genügt doch?",tag:"Zeichnen",
      question:"Ein Kollege behauptet, die Gerade y = x treffe alle Werte. Die x-Werte sind schon gesetzt. Ziehe die vier Punkte auf die gemessenen Höhen. Wie viele Tage bestätigen exakte Übereinstimmung?",
      ...graph({grid,axes,names,points:names.map((k,i)=>[i+1,k]),connect:false,references:[[[0,0],[5,5]]],
        controls:names.map(k=>({key:k,label:"Höhe "+k,min:0,max:6,start:0})),
        alt:"Vier verschiebbare Punkte an den Stellen 1 bis 4. Die Gerade y = x zeigt gleiche Anzeigen.",
        underlay:({ctx,p})=>line(ctx,[grid.point(0,0),grid.point(5,5)],p.other,3.8),
        check:points=>{
          const i=points.findIndex(([,y],j)=>y!==data.pairs[j][1]);
          return i<0?null:"Prüfe Punkt "+names[i]+". Die zweite Zahl des Paars ist die beobachtete Höhe, auch wenn sie von der Geraden abweicht.";
        }}),
      fields:[number("same","Tage mit x = y",2,{wrong:"Zähle nur Punkte genau auf der Geraden."})],
      hint:"Die zweite Koordinate bestimmt die Höhe. Beginne mit B. Bei x = 2 steht dieser Punkt eine Einheit oberhalb der Geraden.",
      solution:"Die vier Höhen sind 1, 3, 3 und 5. Nur A und C liegen auf y = x. Ein klarer Zusammenhang bedeutet noch keine völlige Übereinstimmung."},
    {title:"In welche Richtung irrt die Gerade?",tag:"Abweichungen",
      question:"Trage zu jeder Stelle das Residuum in mm ein. Rechne immer beobachtetes y minus Modellvorhersage. Was ist an den vier Tagen zu erkennen?",
      ...ledger({caption:"Modell ŷ = x",columns:["Tag","y","ŷ","y − ŷ"],rows:res.map(({y,expected,error},i)=>[names[i],y,expected,
        number("e"+i,"Abweichung "+names[i],error,{wrong:"Behalte das Vorzeichen. Ziehe die Vorhersage in der dritten Spalte vom Messwert ab."})]),visual:plot(0)}),
      fields:[choice("direction","Verglichen mit dem Messwert",{over:"Das Modell liegt zweimal zu hoch.",under:"Das Modell liegt zweimal zu tief.",perfect:"Das Modell trifft im Durchschnitt genau."},"under",{wrong:"Wo liegt ein Punkt mit positiver Abweichung im Verhältnis zur Modellgeraden?"})],
      hint:"Bei B zeigt die Station 2. Der Vergleichswert ist 3. Das Residuum ist 3 − 2 = 1.",
      solution:"Die Abweichungen sind 0, 1, 0, 1 mm. Die Gerade unterschätzt den Vergleichswert zweimal um 1 mm. Im Durchschnitt liegt die Beobachtung 0,5 mm über der Vorhersage."},
    {title:"Eine Korrektur um einen halben Millimeter",tag:"Überprüfen",...plot(.5),
      question:"Ein neues Modell lautet ŷ = x + 0,5. Welches Residuum bleibt bei A, und welches Mittel haben die vier neuen Residuen? Was ist damit belegt?",
      fields:[number("first","Bei A",-.5,{unit:"mm",wrong:"Berechne 1 − (1 + 0,5)."}),
        number("mean","Mittlere Abweichung mit Vorzeichen",0,{unit:"mm",wrong:"Alle vier alten Residuen werden um 0,5 kleiner."}),
        choice("limit","Urteil",{safe:"Im Mittel null beweist perfekte Vorhersagen.",test:"In diesen Daten heben sich die Vorzeichen auf. Prüfen sollten wir an weiteren Tagen.",never:"Die Korrektur ist falsch, sobald irgendein Residuum negativ ist."},"test",{wrong:"Gibt es einen Unterschied zwischen im Schnitt null und jedes Mal null?"})],
      hint:"Berechne zuerst das zweite Residuum. Vergleiche es mit dem ersten und suche dann das zweite Paar.",
      solution:"−0,5, +0,5, −0,5 und +0,5 mm ergeben im Mittel 0. Kein Punkt wird jetzt exakt getroffen. Wir haben die Korrektur mit denselben Daten gewählt und brauchen für einen Vorhersagetest neue Messpaare."}
  ]
});
