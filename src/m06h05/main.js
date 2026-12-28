import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,multi } from "../../shared/math/tasks/answer.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { wellPlan } from "../../shared/math/scenes/well-plan.js";

const plan=wellPlan();
const cm=(id,label,n,wrong)=>number(id,label,n,{unit:"cm",wrong});
const tray=(min,max,start,goal,options,miss)=>({
  widget:afterAnswer(pointer,{min,max,start,...options}),
  validate:({position=start})=>position===goal?null:miss(position)
});
exercise({decoration:false,steps:[
  {title:"Eine Parallele durch M",tag:"Parallele",
    question:"Die Gerade g ist der Wegrand. Eine Hilfslinie auf dem Geodreieck soll genau auf g liegen. Schiebe die rote Grundkante auf den Brunnenmittelpunkt M. Zwischen zwei Querlinien liegt 1 cm. Wie groß ist der Abstand zur Geraden g?",
    ...tray(2,7,6,4,{vertical:true,pick:(x,y)=>(y-130)/30,label:"Höhe der Grundkante",
      describe:v=>"Abstand zu g · "+v+" cm",alt:"Waagerechter Wegrand g, M liegt vier Zentimeter darunter. Jede Querlinie steht für einen Zentimeter.",
      paint({ctx,p,m,model}){plan.ruler(ctx,p,model.pos,false,m);}},
      v=>v>4?"Die Kante liegt zu weit unten. Schiebe sie bis zur roten Mitte von M nach oben.":"Die Kante muss noch ein Stück von g weg. Sie soll durch M gehen."),
    fields:[cm("gap","Abstand der Parallelen",4,"Zähle die Zwischenräume ab der Weglinie, die Linie selbst zählt noch nicht mit.")],
    hint:"Alle Querlinien verlaufen parallel zur Grundkante. Verschiebe das Dreieck ohne Drehung, bis die Grundkante durch M geht.",
    solution:"Die vierte Querlinie liegt auf g. Die Grundkante verläuft durch M, überall 4 cm von g entfernt. Wenn du sie auf Papier nachziehst, erhältst du die Parallele."},
  {title:"Wo führt das Lot hin?",tag:"Lot",
    question:"Die lange Kante liegt jetzt auf g. Schiebe das Dreieck seitlich, bis seine rote Mittellinie durch M verläuft. Der Ring ist dann der Lotfußpunkt F. Welchen Winkel bildet MF mit g?",
    ...tray(-3,3,3,0,{left:290,right:470,label:"Ring an der langen Kante",
      describe:v=>v?Math.abs(v)+" cm "+(v<0?"links":"rechts")+" von der Linie durch M":"genau über M",
      alt:"Die Mittellinie steht senkrecht zur langen Kante. Die lange Kante liegt auf g.",
      paint({ctx,p,m,model}){plan.ruler(ctx,p,model.pos,true,m);}},
      v=>"Die Mittellinie läuft noch "+(v<0?"links":"rechts")+" an M vorbei. Triff M mit der Linie."),
    fields:[number("angle","Winkel am Fußpunkt",90,{unit:"°",wrong:"Wie groß ist eine Vierteldrehung?"})],
    hint:"Setze am Ring einen Punkt F. Auf Papier verbindest du F und M danach mit der langen Kante.",
    solution:"Die Mittellinie steht senkrecht auf der Grundkante. Weil die Grundkante auf g liegt, treffen sich MF und g im rechten Winkel. Die Strecke MF misst 4 cm."},
  {title:"Ein Kreis um M",tag:"Zirkel",
    question:"Der Brunnen soll im Plan von Rand zu Rand durch M genau 6 cm messen. Das ist sein Durchmesser. Die Zirkelspitze steht in M. Ziehe die Mine auf der Skala zur passenden Öffnung. Wie heißt diese Länge von M bis zum Rand?",
    ...tray(1,6,5,3,{left:410,right:560,label:"Zirkelöffnung",duration:3.7,describe:v=>v+" cm zwischen Spitze und Mine",
      alt:"Die feste Spitze in M steht auf der Null der Zentimeterskala. Die Mine lässt sich nach rechts verschieben.",
      paint({ctx,p,m,model}){plan.compass(ctx,p,model.pos,m);}},
      v=>v===6?"Damit reicht schon der Weg von der Mitte zum Rand über 6 cm. Halbiere die Öffnung.":"Zwei Zirkelöffnungen müssen zusammen genau den Durchmesser ergeben."),
    fields:[choice("radius","Länge von der Mitte zum Rand",{r:"Radius",d:"Durchmesser",u:"Umfang"},"r",{wrong:"Der Durchmesser geht ganz hindurch, der Umfang außen herum."})],
    hint:"Die Mitte teilt den Durchmesser in zwei gleich lange Stücke. Drehst du den Zirkel, bleibt der Abstand der Mine zu M gleich.",
    solution:"Die Zirkelöffnung ist der Radius r. Zweimal 3 cm ergeben den Durchmesser von 6 cm. Bei einer vollen Drehung zeichnet die Mine die ganze Kreislinie."},
  {title:"Wasser oder Rand?",tag:"Abstände",
    question:"A, B und C liegen 1 cm, 3 cm und 5 cm von M entfernt. Der Radius ist 3 cm. Welche dieser Punkte gehören zur gefüllten Kreisfläche einschließlich Rand? Wer liegt genau auf der Kreislinie? Wie breit ist die engste Lücke zum Weg, der 4 cm von M entfernt ist?",
    widget:reveal({duration:2.7,requireAnswer:true,
      alt:"Kreis um M. A ist 1 cm, B ist 3 cm, C ist 5 cm von M entfernt. Das Lot von M zum Weg misst 4 cm.",
      explain:"Die zusätzliche Linie mit Radius 4 cm berührt den Weg. Der vorhandene Rand liegt einen Zentimeter davor.",
      paint({ctx,p,m,model}){plan.pool(ctx,p,model.show?m.range(0,1.9):0);}}),
    fields:[multi("disc","In der Kreisfläche mit Rand",{a:"A",b:"B",c:"C"},["a","b"],{wrong:"Nimm alle Punkte, deren Abstand zu M höchstens so groß ist wie der Radius."}),
      choice("edge","Genau auf dem Rand",{a:"A",b:"B",c:"C"},"b",{wrong:"Auf der Kreislinie ist der Abstand zu M genau so groß wie der Radius."}),
      cm("rest","Engste Lücke",1,"Gehe von M auf dem Lot zum Weg. Den ersten Teil füllt schon der Brunnen aus.")],
    hint:"Vergleiche jeden Abstand mit 3 cm. Für die Lücke ziehst du vom Lot nur einen Radius ab.",
    solution:"A ist innen. B gehört zum Rand und damit zur Fläche. C liegt außerhalb. Auf dem Lot bleiben 4 cm − 3 cm = 1 cm frei. Erst ein Kreis mit Radius 4 cm würde den Wegrand berühren."}
],ending:"Eine Parallele hält den Abstand zu einer Geraden. Eine Kreislinie hält den Abstand zu einem Punkt. Das Lot zeigt dir, wo du den kürzesten Abstand misst."});
