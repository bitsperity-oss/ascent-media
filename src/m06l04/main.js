import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { rainGauge } from "../../shared/math/models/rain-gauge.js";
import { rainScale } from "../../shared/math/scenes/rain-scale.js";

const scale=rainScale(),direct=rainGauge([10,10]),wide=rainGauge([10,10],[20,10]);
function setMark(amount,start,label,initial=0){
  const goal=direct.height(amount).number();
  return {
    widget:afterAnswer(pointer,{min:0,max:10,start,label,paper:"night",
      duration:3.3,vertical:true,pick:scale.pick,describe:n=>"Deine Marke bei "+n+" mm",
      alt:"Vergrößerter Innenrand mit Millimeterstrichen von 0 bis 10."+(initial?" Schon "+initial+" ml bei 5 mm.":" Die Null liegt am Boden."),
      paint(frame){scale.mark(frame,amount,initial);}}),
    validate:({position=start})=>position===goal?null:initial&&position<=5?
      "Die bisherige Marke liegt bei 5 mm. Das erste Wasser bleibt im Glas.":"Die Marke liegt zu "+(position>goal?"hoch":"tief")+". Auf 100 cm² ergeben 100 ml genau 1 cm Höhe."
  };
}
exercise({decoration:false,steps:[
  {title:"Welcher Platz am Zaun?",tag:"Standort",
    question:"Du möchtest den Regen messen, der auf die freie Wiese fällt. A liegt unter Blättern, B steht schief, C steht frei und gerade. Alle Wände stehen im rechten Winkel zum dicken, flachen Glasboden. Wo misst du und wo beginnt die Skala?",
    widget:reveal({duration:3.2,requireAnswer:true,paper:"night",
      alt:"A waagerecht unter Laub, B schräg im Freien, C waagerecht im Freien.",
      explain:"Die Tropfen fallen ungehindert durch die waagerechte Öffnung von C.",paint:scale.location}),
    fields:[choice("site","Messplatz",{a:"A",b:"B",c:"C"},"c",{wrong:"An Blättern bleibt Wasser hängen oder tropft gesammelt ab. Eine schräge Öffnung verfälscht ebenfalls die Messung."}),
      choice("zero","Nullstrich",{under:"außen an der Unterkante",floor:"auf Höhe des Innenbodens",rim:"am oberen Rand"},"floor",
        {wrong:"Die Dicke des Bodens gehört zum Glas. Wo beginnt das Wasser?"})],
    hint:"Die Öffnung soll waagerecht sein. Über dem Glas darf weder ein Ast noch eine Dachrinne das Ergebnis beeinflussen.",
    solution:"C steht waagerecht im Freien. Der Nullpunkt ist die Oberseite des Bodens im Glas. Miss die Höhe auf Augenhöhe an der Wand und leere das Glas nach jeder Ablesung."},
  {title:"Ein Strich für 50 ml",tag:"Erste Marke",
    question:"Das Glas misst innen 10 cm × 10 cm. 1 ml füllt 1 cm³. Wie viele Milliliter entsprechen 1 mm Höhe? Ziehe dann die goldene Marke dorthin, wo 50 ml stehen werden. Du siehst nur den vergrößerten Rand.",
    ...setMark(50,9,"Erste Marke"),
    fields:[number("unit","Wasser für 1 mm",direct.amount(1).number(),{unit:"ml",
      wrong:"1 mm ist 0,1 cm. Multipliziere diese Höhe mit der Grundfläche in cm²."})],
    hint:"Auf 100 cm² Grundfläche ergibt eine Schicht von 1 cm Höhe 100 ml. Ein Millimeter ist der zehnte Teil dieser Höhe.",
    solution:"10 cm · 10 cm · 0,1 cm = 10 cm³. Für 1 mm brauchen wir 10 ml. Füllen wir mit dem Messbecher 50 ml ins leere Glas, sind es fünf solche Schichten. Die Marke gehört zu 5 mm."},
  {title:"Die Skala prüfen",tag:"Nachfüllen",
    question:"Das Wasser steht bei 5 mm. Wir gießen weitere 30 ml zu den 50 ml. Wie viel Wasser ist jetzt im Glas? Setze die zweite Marke für die neue Höhe. Abgelesen wird wieder vom Innenboden aus.",
    ...setMark(80,3,"Zweite Marke",50),
    fields:[number("total","Jetzt im Glas",80,{unit:"ml",wrong:"Die erste Füllung ist noch da. Zähle 30 ml dazu."})],
    hint:"Die Wände stehen senkrecht. Jede weitere Portion von 10 ml hebt den Spiegel um denselben Abstand.",
    solution:"50 ml + 30 ml = 80 ml. Drei weitere Millimeter kommen zu den ersten fünf. Die Marke liegt bei 8 mm. Zwischen zwei benachbarten Millimeterstrichen liegen hier stets 10 ml."},
  {title:"Ein Trichter verändert die Skala",tag:"Öffnung",
    question:"Wir leeren das Glas. Ein Trichter mit waagerechter Öffnung von 20 cm × 10 cm leitet alles Wasser ins Glas von 10 cm × 10 cm. Nur der Trichter fängt Regen auf. Wie hoch steht das Wasser bei 4 mm Regen? Bei einer anderen Messung stehen 6 mm im Glas. Wie viel Regen war das?",
    widget:reveal({duration:4,requireAnswer:true,paper:"night",
      alt:"Vergleich von oben. Das Glas misst innen 10 cm mal 10 cm. Der Trichter ist doppelt so breit.",
      explain:"Bei 4 mm Regen sammelt der Trichter zwei gleiche Portionen. Übereinander ergeben sie 8 mm im Glas.",
      paint:scale.funnel}),
    fields:[number("level","Bei 4 mm Regen im Glas",wide.height(wide.amount(4)).number(),{unit:"mm",wrong:"Der Trichter sammelt auf der doppelten Fläche. Die zwei Portionen landen im selben schmalen Glas."}),
      number("rain","Regen bei 6 mm Wasserstand",wide.reading(6).number(),{unit:"mm",wrong:"Gehe rückwärts. Welcher Regen führte nach dem Verdoppeln zu 6 mm?"})],
    hint:"Zerlege die Öffnung oben in zwei gleich große Quadrate, jedes so groß wie der Glasboden.",
    solution:"Der Trichter fängt bei 4 mm Regen zweimal 40 ml auf. Im Glas reichen die 80 ml also 8 mm hoch. Umgekehrt bedeutet der Strich bei 6 mm nur 3 mm Regen. Beschrifte bei diesem Trichter jeden zweiten Millimeter als einen Millimeter Regen."}
],ending:"Nur bei gleich großer Öffnung und gleich großem Querschnitt bis zum Boden kannst du die Wasserhöhe unmittelbar als Regenhöhe ablesen. Ein breiterer Trichter braucht eine eigene Skala."});
