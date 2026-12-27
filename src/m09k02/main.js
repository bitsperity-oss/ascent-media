import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { orbitGrip } from "../../shared/math/tasks/orbit-grip.js";
import { observations } from "../../shared/math/tasks/observations.js";
import { chord } from "../../shared/math/models/chord.js";
import { sightLines } from "../../shared/math/view/chord.js";
import { label,line } from "../../shared/math/view/draw.js";
import { arc } from "../../shared/math/view/geometry.js";
import { rad } from "../../shared/math/models/geometry.js";
import { decimal } from "../../shared/math/view/plot.js";

const route=chord([214,200],158,100);
const reading=v=>v.endpoint?"fehlt":decimal(v.sight,1)+"°";
function measure(short){
  const [min,max,start]=short?[0,100,47]:[100,360,232];
  const sample=({position=start})=>route.at(position);
  const base=adjust({paper:short?"linen":"tide",
    alt:"Die Position zählt ab A gegen den Uhrzeigersinn. A und B liegen bei 0° und 100°. Der große Bogen endet wieder in A bei 360°.",
    controls:[{key:"position",label:"Uferposition",min,max,start,format:n=>n+"°"}],
    describe:v=>"Der Blickwinkel bei "+v.position+"° "+(sample(v).endpoint?"fehlt.":"beträgt "+reading(sample(v))+"."),
    paint({ctx,p,model}){
      const here=sample(model.positions);
      const ghosts=(model.values.samples??[]).map(sample).map(v=>v.C);
      sightLines(ctx,p,here,{ghosts});
      arc(ctx,route.O,route.r+9,-rad(route.start+min),-rad(route.start+max),p.other,3.8,[7,6]);
      label(ctx,"Kleiner Bogen",574,65,{size:27,color:p.ink});
      label(ctx,"100°",574,127,{size:45,color:p.mark,face:"Fraunces"});
      line(ctx,[[427,191],[720,191]],p.grid,2);
      label(ctx,here.endpoint?"Licht "+here.endpoint:"Blickwinkel",574,244,{size:27,color:p.ink});
      label(ctx,reading(here),574,312,{size:49,color:p.other,face:"Fraunces"});
    }});
  return observations(orbitGrip(base,{center:route.O,offset:route.start}),{
    value:({position=start})=>{
      const v=route.at(position);
      return v.endpoint?null:{position,angle:v.sight};
    },
    same:(a,b)=>a.position===b.position,
    describe:v=>"Position "+v.position+"°   ·   Blickwinkel "+decimal(v.angle,1)+"°"
  });
}
function validate({samples=[]}){
  if(samples.length!==3)return "Notiere drei verschiedene Messungen auf dem offenen Bogen.";
}
exercise({decoration:false,lead:"Die Uferposition zählt ab A gegen den Uhrzeigersinn. Der gestrichelte Rand zeigt, wo du messen kannst. Der Blickwinkel entsteht zwischen den Sichtlinien nach A und B.",
 steps:[{tag:"Großer Bogen",title:"Drei Stellen von B nach A",question:"Ziehe den Punkt oder nutze den Regler. Notiere drei verschiedene Messungen zwischen 100° und 360°. Welcher Blickwinkel bleibt gleich? Wie groß ist der Bogen gegenüber dem Beobachter, gemessen am Mittelpunkt?",
   widget:measure(false),validate,
   fields:[number("angle","Blickwinkel",50,{unit:"°",wrong:"Lies unten am Messgerät ab. Die Positionsangabe zählt dagegen am Mittelpunkt."}),
     number("arc","Gegenüberliegender Bogen",100,{unit:"°",wrong:"Nimm den Bogen AB, auf dem du gerade nicht stehst."})],
   hint:"Der kleine Bogen ist durchgezogen hervorgehoben. Stehst du auf dem großen, liegt dir der kleine gegenüber.",
   solution:"Alle drei Messungen ergeben 50°. Gegenüber liegt der 100° große Bogen. Der Blickwinkel ist hier die Hälfte dieses Winkelmaßes."},
 {tag:"Kleiner Bogen",title:"Drei neue Stellen von A nach B",question:"Wechsle die Seite. Miss dreimal zwischen 0° und 100°. Bestimme den zugehörigen Bogen auf der Gegenseite und erkläre, was die Messung direkt bei A oder B verhindert.",
   widget:measure(true),validate,
   fields:[number("angle","Blickwinkel",130,{unit:"°",wrong:"Vergleiche die drei Werte zwischen den Sichtlinien. Ein stumpfer Winkel ist möglich."}),
     number("arc","Gegenüberliegender Bogen",260,{unit:"°",wrong:"Zum ganzen Kreis fehlen dem kurzen Bogen 360° − 100°."}),
     choice("end","Am Endpunkt …",{zero:"ist der Blickwinkel immer null.",lost:"hat eine der beiden Sichtlinien keine Richtung.",ok:"kann man wahlweise 50° oder 130° nehmen."},"lost",{wrong:"Eine Strecke vom Punkt A zu A hat die Länge null. Sie legt keine Richtung fest."})],
   hint:"Der große Bogen hat 260°. Nimm die Hälfte und vergleiche mit deinen Messwerten.",
   solution:"Auf dem kleinen Bogen ergeben sich 130°. Dem Punkt liegt der Bogen von 260° gegenüber. In A oder B fehlt jeweils ein Strahl. Beide Endpunkte sind ausgeschlossen."},
 {tag:"Vermutung",title:"Ein neues Lichtpaar",question:"Der kleine Bogen ist jetzt 76° groß. Sage beide Blickwinkel voraus. Wie groß ist ihre Summe? Welche Art Begründung fehlt noch?",
   paper:"meadow",alt:"Ein Lichtpaar mit kleinem Bogen von 76°. Je ein Beobachter sitzt auf den beiden verschiedenen Bögen.",
   paint({ctx,p,model}){
     const newPair=chord([211,201],153,76);
     sightLines(ctx,p,newPair.at(219),{central:false,ghosts:[newPair.at(38).C]});
     label(ctx,"76°",564,89,{size:49,color:p.mark,face:"Fraunces"});
     label(ctx,model.done?"38° + 142°":"?   +   ?",564,230,{size:34,color:p.ink});
     label(ctx,model.done?"= 180°":"=   ?",564,301,{size:35,color:p.other});
   },
   fields:[number("large","Standort auf dem großen Bogen",38,{unit:"°",wrong:"Gegenüber liegt der 76° große Bogen."}),
    number("small","Standort auf dem kleinen Bogen",142,{unit:"°",wrong:"Halbiere den Rest des Vollkreises."}),
    number("sum","Summe",180,{unit:"°",wrong:"Die Hälften zweier sich zum vollen Kreis ergänzender Bögen ergeben einen halben Vollwinkel."}),
    choice("proof","Aussagekraft",{full:"Sechs Messungen beweisen den Satz für alle Sehnen.",open:"Die Messungen stützen eine Vermutung. Für beliebige Sehnen und alle Standorte fehlt der Beweis."},"open",{wrong:"Haben wir jeden möglichen Standort für jede mögliche Sehne erfasst?"})],
   hint:"Vom neuen kleinen Bogen bleiben 284° bis zum Vollkreis. Halbiere je den gegenüberliegenden Bogen.",
   solution:"76°/2 = 38°. Auf dem anderen Bogen sind es 284°/2 = 142°. Beide Winkel ergänzen sich zu 180°. Den allgemeinen Grund suchen wir mit einem Hilfsdurchmesser."}]});
