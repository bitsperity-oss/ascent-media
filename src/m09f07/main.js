import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { orbitGrip } from "../../shared/math/tasks/orbit-grip.js";
import { observations } from "../../shared/math/tasks/observations.js";
import { chord } from "../../shared/math/models/chord.js";
import { sightLines } from "../../shared/math/view/chord.js";
import { label,line } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const route=chord([210,201],154,100);
const read=({position=154})=>route.at(position);
const angle=v=>decimal(read(v).sight,2)+"°";
const instrument=adjust({paper:"tide",alt:"A und B sind feste Uferpunkte. Die bewegliche Position auf dem großen Bogen ist von A aus gegen den Uhrzeigersinn gemessen.",
  controls:[{key:"position",label:"Uferposition",min:110,max:350,start:154,format:n=>n+"°"}],
  describe:v=>"Bei Position "+v.position+"° zeigt das Messgerät den Blickwinkel "+angle(v)+".",
  paint({ctx,p,model}){
    const ghosts=(model.values.samples??[]).map(v=>read(v).C);
    sightLines(ctx,p,read(model.positions),{ghosts});
    for(const [i,t] of ["am Mittelpunkt","am Ufer"].entries()){
      const y=79+165*i,ink=i?p.other:p.mark;
      label(ctx,t,566,y,{size:29,color:p.ink});
      label(ctx,i?angle(model.positions):"100°",566,y+68,{size:48,color:ink,face:"Fraunces"});
    }
    line(ctx,[[417,198],[713,198]],p.grid,2);
  }});
const sample=observations(orbitGrip(instrument,{center:route.O,offset:route.start}),{
  value:({position=154})=>({position,reading:angle({position})}),
  same:(a,b)=>a.position===b.position,
  describe:v=>"Position "+v.position+"°  ·  Blickwinkel "+v.reading
});
exercise({decoration:false,lead:"Die beiden Uferlichter A und B stehen diesmal nicht gegenüber. Der kleine Bogen AB misst am Mittelpunkt 100°. Wir bleiben auf dem großen Gegenbogen, ohne seine Endpunkte.",
 steps:[{tag:"Messreihe",title:"Wandert der Blickwinkel mit?",question:"Ziehe den Punkt am Ufer oder nutze den Regler. Notiere drei Messungen an verschiedenen Stellen. Die Position zählt von A gegen den Uhrzeigersinn. Welchen Blickwinkel erwartest du an einer weiteren Stelle auf dem großen Bogen?",
   widget:sample,
   validate({samples=[]}){if(samples.length!==3)return "Halte erst drei verschiedene Messungen über „Messung notieren“ fest.";},
   fields:[number("predict","Vermuteter Blickwinkel",50,{unit:"°",wrong:"Lies jeweils den Winkel zwischen den beiden blauen Sichtlinien ab. Die Positionsangabe am Regler ist ein anderer Winkel."})],
   hint:"Wähle eine Stelle nahe B, eine auf der gegenüberliegenden Seite und eine nahe A. Vergleiche die Messwerte zwischen den blauen Strahlen.",
   solution:"Alle drei Messungen ergeben 50°. Die Vermutung lautet, dass der Blickwinkel auf dem gesamten offenen Gegenbogen gleich bleibt. Die Messwerte stammen aus den jeweiligen Richtungen nach A und B."},
 {tag:"Vermutung",title:"Was genau ist noch offen?",question:"Stell dir ein zweites Uferpaar mit einem kleinen Mittelpunktswinkel von 140° vor. Übertrage die Vermutung „halber Mittelpunktswinkel“ auf den großen Gegenbogen. Was ist durch unsere drei Messungen abgesichert?",
   paper:"linen",alt:"Ein neuer Kreis mit 140 Grad am Mittelpunkt. Der Punkt am Ufer liegt im Inneren des großen Bogens.",
   paint({ctx,p,model}){
     const f=chord([217,197],151,140).at(212);
     sightLines(ctx,p,f);
     label(ctx,"140°",556,137,{size:41,color:p.mark});
     label(ctx,model.done?"70°":"?",556,246,{size:50,color:p.other,face:"Fraunces"});
   },
   fields:[number("new","Vorhersage für 140°",70,{unit:"°",wrong:"Halbiere den Winkel des Bogens, auf dem du nicht stehst."}),
     choice("proof","Reichweite der Messung",{all:"Für alle Punkte beider Bögen ist die Vermutung schon bewiesen.",
       some:"Die drei Messwerte passen zur Vermutung für den großen Bogen. Der allgemeine Beweis und der andere Bogen sind noch offen.",
       end:"Auch für A und B selbst muss der Blickwinkel gleich sein."},"some",{wrong:"In A selbst hätte ein Blickstrahl keine Richtung. Und wie viele ungetestete Punkte gibt es zwischen zwei Messorten?"})],
   hint:"Eine einzelne Gegenmessung kann eine allgemeine Vermutung widerlegen. Drei passende Messungen können unendlich viele Fälle noch nicht beweisen.",
   solution:"Die Vermutung sagt 70° voraus. Für die beobachteten Punkte im ersten Kreis haben wir 50° gemessen. In 9K prüfen wir den Bogenwechsel und suchen einen Beweis für alle zulässigen Punkte."}],
 ending:"Merke dir für 9K die Bedingung, auf welchem Bogen du stehst. Die Endpunkte selbst sind ausgeschlossen, weil dort eine der beiden Blickrichtungen fehlt."});
