import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { landing,trip,totals } from "../../shared/math/scenes/skiff-run.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { plane } from "../../shared/math/models/plane.js";

const scene=landing();
const g=plane([0,8],[0,8],[84,52,589,260]);
exercise({decoration:false,
  lead:"Das Boot fährt in 3 s sechs Meter hinaus, hält am Steg 2 s und fährt in 3 s zum Start zurück. Zwei Protokolle nennen für die ganze Fahrt 0 m/s und 1,5 m/s.",
  steps:[
    {title:"Zwei richtige Protokolle?",tag:"Einordnen",
      question:"Berechne über alle acht Sekunden die Ortsänderung und die zurückgelegte Strecke. Ordne dann den beiden Begriffen ihre Zahlenwerte zu.",
      widget:reveal({duration:8,paper:"meadow",alt:"Start und Ende liegen bei 0 m. Der Steg liegt bei 6 m.",
        explain:"Der Streckenzähler wächst auch auf dem Rückweg. Am Ziel steht der Ort wieder bei null und der Zähler bei zwölf Metern.",
        paint:({ctx,m})=>scene(ctx,m.t,{count:true})}),
      fields:[number("change","Ortsänderung",totals.displacement,{unit:"m",wrong:"Berechne den Endort minus den Anfangsort."}),
        number("length","Zurückgelegte Strecke",totals.distance,{unit:"m",wrong:"Addiere beide Abschnittslängen. Beim Halt kommt keine Strecke hinzu."}),
        number("velocity","Mittlere gerichtete Geschwindigkeit",totals.velocity,{unit:"m/s",wrong:"Teile die Ortsänderung mit Vorzeichen durch die gesamte Dauer."}),
        number("speed","Mittleres Tempo",totals.speed,{unit:"m/s",wrong:"Teile die Strecke durch die gesamte Dauer. Der Halt zählt zur Zeit."})],
      hint:"Die Ortsänderungen sind +6 m, 0 m und −6 m. Für die Strecke addierst du ihre Beträge.",
      solution:"Die Ortsänderung ist 0 − 0 = 0 m. Die Strecke ist 6 + 0 + 6 = 12 m. Die mittlere gerichtete Geschwindigkeit ist 0/8 = 0 m/s, das mittlere Tempo 12/8 = 1,5 m/s. Die beiden Protokolle beruhen auf verschiedenen Zählern."},
    {title:"Diesmal ohne Halt",tag:"Übertragen",
      question:"Lass nur die Pause weg. Hin- und Rückfahrt dauern weiterhin jeweils drei Sekunden. Berechne beide Mittel erneut und entscheide, warum eines gleich bleibt.",
      paper:"tide",alt:"Der ursprüngliche Zeit-Ort-Graph hat einen zweisekündigen Halt bei sechs Metern. Der Halt entfällt in der neuen Fahrt.",
      paint({ctx,p,model}){
        chart(ctx,p,g,{xTitle:"Zeit in s",yTitle:"Ort in m",dy:2});
        series(ctx,p,g,trip,{ink:p.other,dash:[7,7]});
        if(model.done||model.assisted)series(ctx,p,g,[[0,0],[3,6],[6,0]],{ink:p.mark,r:8});
      },
      fields:[number("newV","Mittlere gerichtete Geschwindigkeit",0,{unit:"m/s",wrong:"Das Ziel ist geblieben. Was ist der neue Zähler?"}),
        number("newS","Mittleres Tempo",2,{unit:"m/s",wrong:"Verteile 12 m jetzt auf 6 s."}),
        choice("why","Begründung",{fixed:"Die Ortsänderung bleibt null. Die gleiche Strecke verteilt sich auf weniger Zeit.",same:"Die mittlere gerichtete Geschwindigkeit bleibt immer gleich, wenn man eine Pause entfernt.",later:"Die Strecke nimmt durch das Entfernen der Pause zu."},"fixed",{wrong:"Prüfe, was ohne die Rückkehr zum Ausgangsort passieren würde."})],
      hint:"Gleiche Strecke, andere Gesamtdauer. Der Bruch mit dem Zähler null ist ein Sonderfall.",
      solution:"Ohne Pause vergehen 6 s. Das ergibt 0/6 = 0 m/s und 12/6 = 2 m/s. Bei einem anderen Endort würde sich mit der Dauer auch die mittlere gerichtete Geschwindigkeit ändern."}
  ]
});
