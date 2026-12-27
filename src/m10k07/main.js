import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { plane } from "../../shared/math/models/plane.js";
import { secant } from "../../shared/math/models/rates.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { secantView } from "../../shared/math/view/rates.js";
import { line,dot } from "../../shared/math/view/draw.js";

const grid=plane([0,4],[0,9],[79,60,601,252]);
const level=t=>t<=2?5-t:3+3*(t-2);
const points=[[0,5],[2,3],[4,9]];
function graph(mode){
  return {paper:"tide",alt:"Zwei gerade Abschnitte im Zeit-Pegel-Diagramm von (0 | 5) nach (2 | 3) und weiter nach (4 | 9).",
    paint({ctx,p,model}){
      chart(ctx,p,grid,{xTitle:"Zeit in min",yTitle:"Pegel in cm",dx:.5,dy:1,size:21});
      series(ctx,p,grid,points,{ink:p.ink,width:4});
      if(mode==="both"){
        for(const [i,t] of [1.5,2.5].entries()){
          secantView(ctx,p,grid,secant(level,2,t),{through:model.done?1:0,ink:i?p.mark:p.other,dash:[8,7]});
        }
      }else if(mode==="middle"){
        const q=secant(level,1.5,2.5);
        secantView(ctx,p,grid,q,{through:1,ink:p.mark,triangle:false});
        line(ctx,[grid.point(2,q.at(2)),grid.point(2,level(2))],p.mark,3,[4,4]);
      }else{
        dot(ctx,...grid.point(2,3),15,null,p.mark,3.8);
      }
    }};
}
exercise({decoration:false,
  lead:"Im Modell sinkt der Pegel gleichmäßig von 5 cm bei Minute 0 auf 3 cm bei Minute 2. Anschließend steigt er gleichmäßig und erreicht bei Minute 4 genau 9 cm.",
  steps:[
    {title:"Je eine halbe Minute",tag:"Einseitig",...graph("both"),
      question:"Berechne die Steigungen direkt links und rechts von Minute 2. Was ändert sich, wenn du die Dauer jeder Messung auf eine Hundertstelminute verkürzt?",
      fields:[number("left","Von 1,5 bis 2 min",-1,{unit:"cm/min",wrong:"Links fällt der Pegel um 0,5 cm in 0,5 Minuten."}),
        number("right","Von 2 bis 2,5 min",3,{unit:"cm/min",wrong:"Rechts steigt er um 1,5 cm in 0,5 Minuten."}),
        choice("short","Kürzere Intervalle",{equal:"Beide Steigungen gehen gegen null.",same:"Die Steigungen bleiben auf den geraden Abschnitten gleich.",mean:"Beide Steigungen nähern sich ihrem Mittel."},"same",{wrong:"Eine Gerade hat in jedem Teilintervall dieselbe Steigung."})],
      hint:"Die Steigungen sind auch am gesamten linken und rechten Abschnitt zu erkennen. Steigung ist die Änderung pro Minute, keine absolute Höhe.",
      solution:"Links (3 − 3,5)/0,5 = −1 cm/min, rechts (4,5 − 3)/0,5 = 3 cm/min. Auf jedem der geraden Abschnitte bleibt seine Rate konstant, unabhängig von der Länge des Intervalls."},
    {title:"Eine trügerische Mitte",tag:"Symmetrisch",...graph("middle"),
      question:"Eine Messung von 1,5 bis 2,5 Minuten überspannt den Knick. Welche mittlere Änderungsrate ergibt sich? Kannst du damit die Steigung genau bei Minute 2 begründen?",
      fields:[number("middle","Über den Knick",1,{unit:"cm/min",wrong:"Ziehe den Pegel bei Minute 1,5 vom Pegel bei Minute 2,5 ab und teile durch die Dauer."}),
        choice("why","Aussage",{yes:"Ja, weil die Zeiten gleich weit vom Knick entfernt sind.",no:"Nein. Das symmetrische Intervall mittelt zwei verschiedene einseitige Raten.",zero:"Nein. An jedem Tiefpunkt ist die Steigung immer null."},"no",{wrong:"Bei einer gemeinsamen Steigung müssten die einseitigen Quotienten auf denselben Wert zulaufen."})],
      hint:"Vergleiche die Punkte (1,5 | 3,5) und (2,5 | 4,5). Liegt der Knick auf dieser Sekante?",
      solution:"Die Sekante steigt um 1 cm in 1 min. Sie läuft bei Minute 2 durch die Höhe 4 cm, der Knick liegt bei 3 cm. Auch bei immer kleineren symmetrischen Intervallen bleibt die mittlere Rate 1. Das allein liefert keine Steigung am Knick."},
    illustrated(proof({title:"Für jede Fensterbreite",tag:"Begründen",
      question:"Nutze für eine kleine positive Dauer h die beiden Zeitpunkte 2 − h und 2 + h. Begründe, warum die Kurve bei Minute 2 keine gemeinsame Steigung hat.",
      cards:{
        right:{text:"Rechts ist der Pegel 3 + 3h. Also beträgt der Quotient 3h/h = 3.",needs:["start"]},
        same:{text:"Die beiden einseitigen Raten bleiben verschieden, wie klein h auch wird.",needs:["left","right"]},
        trap:{text:"Der Mittelwert 1 der beiden Raten ist daher die Steigung bei 2.",error:"Ein Mittelwert liefert keine Übereinstimmung der beiden einseitigen Grenzwerte."},
        start:{text:"Wähle 0 < h ≤ 2. Der Pegel im Knick ist 3 cm."},
        left:{text:"Links ist der Pegel 3 + h. Bis zum Knick beträgt der Quotient −h/h = −1.",needs:["start"]},
        end:{text:"Es gibt keine gemeinsame Steigung im Knick.",needs:["same"]}
      },
      hint:"Zeige für jede Seite, dass der Quotient nicht von h abhängt. Vergleiche beide Ergebnisse.",
      solution:"Für 0 < h ≤ 2 gilt links [3 − (3 + h)]/h = −1 und rechts [(3 + 3h) − 3]/h = 3. Bei beliebig kleiner Dauer bleiben es −1 und 3 cm/min. Eine einzige Steigung ist im Knick nicht definiert.",
      criteria:["Ich bleibe im angegebenen Zeitbereich und nehme h positiv.","Ich berechne beide einseitigen Quotienten allgemein.","Ich begründe die fehlende gemeinsame Steigung durch die verschiedenen Grenzwerte."]}),graph("corner"))
  ]
});
