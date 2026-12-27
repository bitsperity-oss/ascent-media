import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { graph } from "../../shared/math/tasks/graph.js";
import { plane } from "../../shared/math/models/plane.js";
import { trip,totals,landing } from "../../shared/math/scenes/skiff-run.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const grid=plane([0,8],[0,8],[76,54,595,262]);
const scene=landing();
exercise({decoration:false,
  lead:"Ein Modellboot fährt geradlinig zu einem Steg und zurück. Wir messen die Mitte des Boots. Vom Start zum Steg ist die positive Richtung. Zwischen je zwei Messungen ist die Geschwindigkeit konstant.",
  steps:[
    {title:"Den Verlauf aufbauen",tag:"Zeichnen",
      question:"Stelle die Messpaare (Zeit in s | Ort in m) ein. A (0 | 0), B (3 | 6), C (5 | 6), D (8 | 0). Die Zeiten sind fest. Was bedeutet der Abschnitt BC?",
      ...graph({grid,paper:"meadow",axes:{xTitle:"Zeit t in s",yTitle:"Ort s in m",dy:2},
        alt:"Vier Punkte bei den Zeiten 0, 3, 5 und 8 Sekunden. Die Punkte sind durch Geradenstücke verbunden.",
        names:["A","B","C","D"],points:[[0,"A"],[3,"B"],[5,"C"],[8,"D"]],
        controls:["A","B","C","D"].map((key,i)=>({key,label:"Ort "+key,min:0,max:8,start:[1,3,4,2][i],format:v=>v+" m"})),
        check:points=>{
          const i=points.findIndex(([,s],j)=>s!==trip[j][1]);
          return i<0?null:"Bei t = "+trip[i][0]+" s stimmt der Ort noch nicht. Vergleiche mit der zweiten Zahl im Messpaar.";
        }}),
      fields:[choice("stop","Abschnitt BC",{wait:"Zwei Sekunden vergehen, der Ort bleibt gleich.",side:"Das Boot fährt zwei Meter nach rechts.",zero:"Das Boot ist zum Nullpunkt zurückgekehrt."},"wait",{wrong:"In welche Richtung läuft die Zeitachse und welche Größe bleibt auf einem waagerechten Stück konstant?"})],
      hint:"Die zweite Koordinate ist die Höhe. B und C haben denselben Ort, aber verschiedene Zeiten.",
      solution:"Die vier Höhen sind 0, 6, 6 und 0. Zwischen 3 und 5 Sekunden zeigt die waagerechte Strecke einen Halt am Steg. Der Ort ist 6 m, obwohl die Geschwindigkeit null ist."},
    {title:"Drei gerichtete Geschwindigkeiten",tag:"Steigungen",
      question:"Berechne die mittlere Geschwindigkeit in jedem Zeitabschnitt. Nutze das Vorzeichen, um die Richtung zu kennzeichnen.",
      widget:reveal({duration:8,paper:"tide",alt:"Das Boot startet bei 0 m. Nach 3 Sekunden erreicht es 6 m, bleibt dort bis Sekunde 5 und kehrt bis Sekunde 8 zurück.",
        explain:"Die Fahrt zeigt den Halt am Steg und die Rückkehr bei fallender Ortskoordinate.",
        paint:({ctx,m})=>scene(ctx,m.t)}),
      fields:totals.legs.map(({a,b,velocity},i)=>number("v"+i,"Von "+a+" bis "+b+" s",velocity,{unit:"m/s",wrong:[
        "Die ersten 6 m verteilen sich auf drei Sekunden.",
        "Von 6 m auf 6 m ergibt eine Ortsänderung von null.",
        "Rechne beim Rückweg (Endort − Startort) / (Endzeit − Startzeit). Die Zeit wächst, der Ort fällt."
      ][i]})),
      hint:"Jedes Geradenstück hat genau eine Steigung. Berechne die Ortsdifferenz und teile durch die zugehörige Zeitdifferenz.",
      solution:"AB hat 6/3 = 2 m/s, BC hat 0/2 = 0 m/s und CD hat (0 − 6)/(8 − 5) = −2 m/s. Das Minuszeichen kennzeichnet die Rückfahrt. Die abrupten Wechsel an B und C sind eine Vereinfachung im Modell."}
  ]
});
