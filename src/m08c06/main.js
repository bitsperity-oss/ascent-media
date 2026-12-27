import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { graph } from "../../shared/math/tasks/graph.js";
import { plane } from "../../shared/math/models/plane.js";
import { lineChart } from "../../shared/math/models/line-chart.js";
import { chart,series,crosshair } from "../../shared/math/view/chart.js";
const data=[[6,4],[8,9],[10,7],[12,2]],gauge=lineChart(data);
const grid=plane([6,12],[0,10],[75,55,599,274]);
const axes={dx:1,dy:2,xTitle:"Uhrzeit in h",yTitle:"Höhe in cm",size:23};
exercise({decoration:false,lead:"Messbuch am Bach. Um 6 Uhr sind es 4 cm, um 8 Uhr 9 cm, um 10 Uhr 7 cm und um 12 Uhr 2 cm. Zwischen den Messungen nehmen wir einen geradlinigen Verlauf an.",
 steps:[
  {tag:"Messpunkte",title:"Rekonstruiere das Höhenprofil",
    question:"Ziehe die Punkte auf die gemessenen Höhen. Du kannst auch die Regler benutzen. Bestimme dann die erste Uhrzeit, ab der der Pegel bis zum Ende fällt.",
    ...graph({grid,axes,paper:"linen",points:data.map(([x],i)=>[x,"v"+i]),
      controls:data.map(([t],i)=>({key:"v"+i,label:t+" Uhr",start:5,min:0,max:10,format:v=>v+" cm"})),
      alt:"Vier Messstellen von 6 bis 12 Uhr. Jeder Regler verändert genau eine Höhe.",
      format:(x,y)=>x+" Uhr bei "+y+" cm",
      check:points=>{
        const i=points.findIndex(([,v],j)=>v!==data[j][1]);
        if(i!==-1)return "Prüfe den Messwert um "+data[i][0]+" Uhr. Jeder zweite Zentimeter hat eine eigene Beschriftung.";
      }}),
    fields:[number("from","Beginn der durchgehenden Abnahme",8,{unit:"Uhr",wrong:"Finde den höchsten Punkt. Ab wann gehen alle folgenden Strecken abwärts?"}),
      number("change","Gesamte Abnahme ab diesem Zeitpunkt",7,{unit:"cm",wrong:"Gib an, um wie viele Zentimeter der Pegel insgesamt sinkt. Ziehe den Endwert vom höchsten Wert ab."})],
    hint:"Ein Teilstrich auf der Zeitachse entspricht einer Stunde. Die Messpunkte liegen jeweils zwei Stunden auseinander.",
    solution:"Der Pegel steigt zunächst von 4 auf 9 cm, fällt von 9 auf 7 cm und weiter auf 2 cm. Die Abnahme zwischen 8 und 12 Uhr beträgt 9 − 2 = 7 cm."},
  {tag:"Zwischenwert",title:"Was wissen wir über 9 Uhr?",
    question:"Gib die größte und die kleinste Höhe mit Uhrzeit im Modell an. Lies dann den Wert für 9 Uhr ab und beurteile seine Aussagekraft.",
    paper:"tide",alt:"Strecken zwischen (6 | 4), (8 | 9), (10 | 7) und (12 | 2).",
    paint({ctx,p,model}){
      chart(ctx,p,grid,axes);
      series(ctx,p,grid,data,{active:model.assisted||model.done?[1,3]:[]});
      if(model.done||model.assisted)crosshair(ctx,p,grid,9,gauge.at(9));
    },
    fields:[number("top","Maximum",gauge.max,{unit:"cm"}),number("high","Uhrzeit des Maximums",8,{unit:"Uhr"}),
      number("bottom","Minimum",gauge.min,{unit:"cm"}),number("low","Uhrzeit des Minimums",12,{unit:"Uhr"}),
      number("at","Pegel um 9 Uhr",gauge.at(9),{unit:"cm",wrong:"9 Uhr liegt auf halber Strecke zwischen den Messungen um 8 und 10 Uhr."}),
      choice("claim","Was bedeutet dieser letzte Wert?",{measured:"Er ist im Messbuch belegt.",estimate:"Er ist eine Schätzung unter der Annahme eines geradlinigen Verlaufs."},"estimate",
        {wrong:"Vergleiche die eingezeichneten Punkte mit den Verbindungsstrecken."})],
    hint:"Lies für den höchsten und niedrigsten Punkt beide Koordinaten ab. Denke an die Randpunkte.",
    solution:"Im Modell liegen 9 cm um 8 Uhr oben und 2 cm um 12 Uhr unten. Die Mitte zwischen 9 und 7 cm liefert 8 cm für 9 Uhr. Das ist eine lineare Interpolation, also eine Schätzung zwischen Messpunkten."}],
 ending:"Ein kurzer Anstieg zwischen zwei Messungen wäre im Messbuch unsichtbar. Das Maximum der wirklichen Wasserhöhe könnte deshalb größer gewesen sein."});
