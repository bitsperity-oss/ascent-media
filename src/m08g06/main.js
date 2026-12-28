import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,multi,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { diameter } from "../../shared/math/models/thales.js";
import { thales } from "../../shared/math/view/thales.js";
import { label,line } from "../../shared/math/view/draw.js";
import { segmentMarks } from "../../shared/math/view/geometry.js";
const s=diameter([133,314],[627,314]).at(112);
const {O:M,A,B,C}=s;
const segments={MA:[M,A],AC:[A,C],MB:[M,B],BC:[B,C],MC:[M,C]};
const below=diameter([133,82],[627,82]).at(292);
const under=reveal({paper:"meadow",alt:"Unter dem Durchmesser AB liegt C auf dem Halbkreis. Der Winkel an A misst 34°.",
  explain:({done})=>done?"An C liegt ein rechter Winkel, an B bleiben 56°.":"MA, MB und MC sind gleich lang. So entstehen wieder zwei gleichschenklige Dreiecke.",
  paint({ctx,p,m,model}){
    const u=model.show?m.range(0,1):0,v=model.done?m.range(1,2):0;
    thales(ctx,p,below,{helper:u,ticks:u,alpha:1,beta:v,right:v});
    label(ctx,"α = 34°",84,190,{size:30,color:p.other});
    label(ctx,model.done&&v===1?"β = 56°":"β = ?",688,190,{size:30,color:p.mark});
  }});
shortTest({decoration:false,lead:"AB ist ein Durchmesser. M ist der Mittelpunkt. C darf überall auf der Kreislinie liegen, außer in A oder B.",
  steps:[{tag:"Strecken",title:"Was ist sicher gleich lang?",question:"Markiere die drei Radien. Deine Auswahl wird in der Zeichnung hervorgehoben.",
    paint({ctx,p,model}){
      thales(ctx,p,s,{helper:1,ticks:model.done?1:0});
      for(const key of model.values.parts??[]){
        const [u,v]=segments[key];
        line(ctx,[u,v],p.mark,6);
        if(model.done)segmentMarks(ctx,u,v,p.ink,2,10);
      }
    },paper:"linen",alt:"Über AB verläuft ein Halbkreis von A über C nach B. Gezeichnet sind AB, MC, AC und BC.",
    fields:[multi("parts","Radien des Kreises",Object.fromEntries(Object.keys(segments).map(k=>[k,k])),["MA","MC","MB"],
      {wrong:"Ein Radius verbindet den Mittelpunkt mit einem Punkt auf der Kreislinie. Eine beliebige Sehne verbindet zwei Randpunkte."})],
    hint:"Suche alle Strecken, die M als Ende haben.",
    solution:"MA, MB und MC führen genau von der Mitte zum Rand. Das macht AMC und BMC zu gleichschenkligen Dreiecken."},
  {tag:"Winkel",title:"Wie oft kommt jeder Winkel vor?",question:"α ist der Winkel an A und β der Winkel an B. Begründe den Winkel ACB mit allen drei Ecken des großen Dreiecks.",
    widget:reveal({paper:"tide",alt:"MA, MB und MC sind gleich markiert. Zu den Winkeln an A und B werden die zugehörigen Winkel bei C gesucht.",
      explain:"An C liegen die beiden gleichen Partner α und β nebeneinander. Sie ergeben einen rechten Winkel.",
      paint({ctx,p,m,model}){thales(ctx,p,s,{helper:1,ticks:1,alpha:m.range(0,.8),beta:m.range(1,1.9),right:model.done?m.range(2,3):0});}}),
    fields:[
      choice("reason","Welche Summe zählt jede Ecke genau einmal?",{
        single:"α + β = 180°",
        twice:"α + β + (α + β) = 180°",
        extra:"α + β + 2(α + β) = 180°"},"twice",{wrong:"In AMC ist der Winkel an C gleich α. In BMC ist er gleich β. Was liegt nun insgesamt an C?"}),
      number("angle","Winkel ACB",90,{unit:"°",wrong:"Teile 2(α + β) = 180° auf beiden Seiten durch zwei."}),
      choice("limit","Warum sind die Endpunkte ausgeschlossen?",{same:"Dort sind die Radien nicht mehr gleich lang.",flat:"Dort verschwindet einer der Schenkel und damit der Blickwinkel."},"flat",
        {wrong:"Setze zum Beispiel C = A. Gibt es dann eine Richtung von C nach A?"})],
    hint:"Markiere drei gleiche Radien. Zähle für jedes der beiden gleichschenkligen Dreiecke die gleichen Basiswinkel.",
    solution:"Zu α und β gehören wegen der Radien je gleich große Basiswinkel an C. Im großen Dreieck gilt 2α + 2β = 180°. Also misst α + β genau 90°. Die Begründung gilt auf beiden Bögen ohne A und B."}]}, {title:"Auf der anderen Seite des Durchmessers",widget:under,
  question:"A und B sind die Endpunkte eines Durchmessers eines Kreises mit Mittelpunkt M. C liegt auf dem unteren Halbkreis, verschieden von A und B. Der Winkel BAC misst 34°. Bestimme ACB und ABC.",
  fields:[number("c","Winkel ACB",90,{unit:"°",wrong:"Thales gilt auf beiden Halbkreisen. Welche Strecke ist der Durchmesser?"}),
    number("b","Winkel ABC",56,{unit:"°",wrong:"Nutze die Winkelsumme im Dreieck ABC."}),
    choice("radii","Was bleibt im Beweis beim Wechsel des Halbkreises erhalten?",{length:"MA, MB und MC sind gleich lange Radien.",side:"AC und BC sind immer gleich lang.",centre:"Der Mittelpunkt wird zum Punkt C."},"length",{wrong:"Zeichne die drei Strecken vom Mittelpunkt zum Kreis. Welche Gleichheiten folgen aus der Kreisdefinition?"})],
  hint:"C sieht den Durchmesser unter einem rechten Winkel. Die beiden übrigen Innenwinkel ergänzen einander zu 90°.",
  solution:"Die gleichen Radien erzeugen wieder zwei gleichschenklige Teildreiecke. Nach Thales ist ACB ein rechter Winkel. Es bleibt ABC = 180° − 90° − 34° = 56°."});
