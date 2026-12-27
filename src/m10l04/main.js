import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { line,box,dot,label } from "../../shared/math/view/draw.js";
import { decimal,numberLine } from "../../shared/math/view/plot.js";
import { book } from "../../shared/math/view/book.js";

const at=v=>65+(v-140)*14;
const band=handles({paper:"linen",axes:"x",alt:"Skala von 14 bis 18,5 Quadratzentimetern. Feste Prognosen L bei 16 und E bei 18. Zwei bewegliche Grenzen.",
  controls:[{key:"low",label:"Untere Grenze",min:140,max:185,start:143,format:v=>decimal(v/10)},
    {key:"high",label:"Obere Grenze",min:140,max:185,start:169,format:v=>decimal(v/10)}],
  describe:({low,high})=>"Gewählt sind "+decimal(low/10)+" und "+decimal(high/10)+".",
  points:({low,high})=>[{at:[at(low),186],pick:x=>({low:140+(x-65)/14})},{at:[at(high),275],pick:x=>({high:140+(x-65)/14})}],
  paint({ctx,p,model}){
    const {low,high}=model.positions;
    label(ctx,"15 ± 0,2 cm²",380,41,{size:35,color:p.ink});
    if(low<=high)box(ctx,at(low),148,(high-low)*14,143,p.other+"3a");
    numberLine(ctx,14,18.5,65,215,630,p,{size:21,step:.5});
    for(const [k,v] of [["L",160],["E",180]]){
      const x=at(v);
      line(ctx,[[x,119],[x,215]],p.mark,3,[4,6]);
      dot(ctx,x,215,7,p.mark);
      label(ctx,k+" = "+v/10,x,99,{size:26,color:p.mark});
    }
    for(const [n,y] of [[low,186],[high,275]]){
      const x=at(n);
      line(ctx,[[x,215],[x,y]],p.other,4);
      dot(ctx,x,y,15,p.other,p.paper,2);
    }
    label(ctx,low<=high?"["+decimal(low/10)+" ; "+decimal(high/10)+"] cm²":"Grenzen vertauscht",380,345,{size:32,color:p.ink});
  }});
exercise({decoration:false,
  lead:"Startwerte 8 und 12 cm² gelten als exakt. Für Tag 2 erwarten wir linear 16 cm², exponentiell 18 cm². Die Messung 15 ± 0,2 cm² verstehen wir als Bereich mit beiden Grenzen.",
  steps:[
    {title:"Wie nah ist nah genug?",tag:"Messbereich",widget:band,
      question:"Ziehe beide Grenzen auf die erlaubten Werte. Prüfe, welche exakte Vorhersage in den Bereich fällt. Wie weit ist die nähere Vorhersage vom nächstgelegenen Rand entfernt?",
      validate:({low,high})=>low!==148?"Ziehe die Unsicherheit einmal vom Messwert ab.":high!==152?"Addiere die Unsicherheit zum Messwert.":null,
      fields:[choice("match","Vereinbar mit der Messung",{l:"Nur L, denn 16 ist näher an 15.",e:"Nur E, weil die Fläche wächst.",both:"Beide, da sie die Startwerte treffen.",neither:"Keine der beiden exakten Prognosen."},"neither",{wrong:"Eine kleinere Abweichung kann immer noch außerhalb des Intervalls liegen."}),
        number("gap","Kleinster Abstand zum Rand","0,8",{unit:"cm²",wrong:"Wähle die obere Messgrenze und ziehe sie vom kleineren Prognosewert ab."})],
      hint:"Die Zahl 0,2 ist die Entfernung der Mitte zu jeder Grenze. Verwechsle eine Grenze nicht mit der Mitte.",
      solution:"Der Bereich ist [14,8 ; 15,2] in cm². 16 und 18 liegen beide darüber. Selbst die nähere Vorhersage 16 liegt noch 16 − 15,2 = 0,8 cm² außerhalb. Unter unseren Annahmen verfehlen beide Modelle diese Kontrolle."},
    {title:"Wie viel ist hinzugekommen?",tag:"Änderung",
      question:"Gib die kleinste und größte mögliche Flächenzunahme von Tag 1 zu Tag 2 an. Was lässt sich daraus sicher schließen?",
      paper:"meadow",alt:"Die Fläche beträgt anfangs 8 cm², nach einem Tag 12 cm² und am zweiten Tag 14,8 bis 15,2 cm².",
      paint({ctx,p,model}){
        book(ctx,p,[["Tag",0,1,2],["Fläche",8,12,"14,8 bis 15,2"],["Zuwachs","–",4,model.done?"2,8 bis 3,2":null]],
          {weights:[1.2,.7,.7,1.9],h:79,y:77,size:26});
      },
      fields:[number("min","Kleinste Zunahme","2,8",{unit:"cm²",wrong:"Berechne die kleinste erlaubte Fläche minus 12."}),
        number("max","Größte Zunahme","3,2",{unit:"cm²",wrong:"Rechne mit der oberen Grenze."}),
        choice("scope","Reichweite",{smaller:"Die Fläche wächst noch. Der Zuwachs ist diesmal sicher kleiner als zuvor.",shrink:"Die Fläche hat abgenommen.",forever:"Von nun an muss jeder Zuwachs kleiner sein als der vorherige."},"smaller",{wrong:"Vergleiche das Intervall zuerst mit 0, dann mit 4. Welche Zeitspanne ist beobachtet?"})],
      hint:"Bei exaktem Ausgangswert verschiebt Subtraktion den ganzen Bereich um 12 nach unten.",
      solution:"14,8 − 12 = 2,8 und 15,2 − 12 = 3,2 cm². Der Zuwachs ist 3 ± 0,2 cm² und damit positiv, aber kleiner als 4 cm². Ob dieses Muster anhält, muss eine weitere Messung zeigen."}
  ]
});
