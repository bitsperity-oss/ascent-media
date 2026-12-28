import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { revolution } from "../../shared/math/models/revolution.js";
import { meshLayer } from "../../shared/math/view/mesh-buffer.js";
import { turned } from "../../shared/math/view/turned.js";
import { orbit,dimension } from "../../shared/math/view/solid.js";
import { maple } from "../../shared/math/material/lathe.js";
import { openCone } from "../../shared/math/view/cone-net.js";
import { coneNet } from "../../shared/math/models/cone-net.js";
import { cylinder } from "../../shared/math/models/nets.js";
import { vesselNet,stripLegend } from "../../shared/math/view/nets.js";
import { label,line,dot } from "../../shared/math/view/draw.js";

const render=meshLayer([14,12,732,376],1.3);
const bodies=[revolution("cylinder",3,4),revolution("cone",3,4)];
function lathe(ctx,p,i){
  const c=orbit({yaw:0,pitch:.42,center:[227,209],scale:48,target:[0,0,2]});
  render(ctx,c,mesh=>turned(mesh,bodies[i],{material:maple(2.1)}));
  dimension(ctx,p,c.project([3,0,0]),c.project([3,0,4]),"4 cm",{dx:48,dy:0,tx:47,ty:0,size:28});
  const base=c.project([0,0,0]),q=c.project([-3,0,0]);
  line(ctx,[base,q],p.ink,3.8,[7,6]);dot(ctx,...base,5,p.ink);
  label(ctx,"3 cm",150,base[1]+24,{size:27,color:p.ink,halo:p.paper});
  label(ctx,i?"Kegel":"Zylinder",602,141,{size:36,color:p.ink});
  label(ctx,"r = 3 cm",602,224,{size:28,color:p.other});
  label(ctx,"h = 4 cm",602,281,{size:28,color:p.other});
}
function figure(i){
  return reveal({paper:i?"meadow":"linen",duration:4,alt:"Holzkörper mit Grundradius 3 cm und senkrechter Höhe 4 cm.",
    explain:i?"Der Kegelmantel ist ein Kreisausschnitt mit der Mantellinie als Radius. Dazu gehört ein Boden.":"Der Mantel ist ein Rechteck mit den Seiten 6π und 4. Dazu gehören zwei Kreise.",
    paint({ctx,p,m,model}){
      if(!model.show){lathe(ctx,p,i);return;}
      const t=m.range(0,3.4);
      if(i){
        openCone(ctx,p,render,coneNet(3,4,t),t,{x:40,y:40,w:398,h:294});
        label(ctx,"+ ein Kreis",600,147,{size:33,color:p.ink});
        label(ctx,"Radius 3 cm",600,230,{size:27,color:p.mark});
      }else{
        const net=cylinder(3,4,1-t);
        const c=vesselNet(ctx,net,1-t,{x:69,w:611,y:30,h:330});
        if(t===1)stripLegend(ctx,p,c,net,{width:"6π",height:"4"});
      }
    }});
}
const surface=(id,name,n,wrong)=>piTerm(id,name,n+"π",{unit:"cm²",wrong});
const capacity=(id,name,n,wrong)=>piTerm(id,name,n+"π",{unit:"cm³",wrong});
// The finished cone stands inside the outline of the wood it was cut from.
function shavings({ctx,p,model}){
  const c=orbit({yaw:0,pitch:.42,center:[227,209],scale:48,target:[0,0,2]});
  render(ctx,c,mesh=>turned(mesh,bodies[1],{material:maple(2.1)}));
  const ring=z=>Array.from({length:73},(_,i)=>c.project([3*Math.cos(i*Math.PI/36),3*Math.sin(i*Math.PI/36),z]));
  line(ctx,ring(4),p.mark,3,[9,7]);line(ctx,ring(0),p.mark,3,[9,7]);
  for(const x of [-3,3])line(ctx,[c.project([x,0,0]),c.project([x,0,4])],p.mark,3,[9,7]);
  label(ctx,"Zylinder − Kegel",580,130,{size:32,color:p.ink,face:"Fraunces"});
  label(ctx,model.done?"36π − 12π":"= ?",580,204,{size:35,color:p.ink});
  if(model.done)label(ctx,"24π cm³ Späne",580,274,{size:33,color:p.mark});
}
exercise({decoration:false,lead:"Wir drechseln aus einem zylindrischen Holzstück einen geraden Kegel. Grundradius 3 cm und senkrechte Höhe 4 cm bleiben gleich. Rechne exakt mit π oder pi.",
 steps:[{tag:"Zylinder",title:"Vor dem Drechseln",question:"Das ganze Holzstück wird außen versiegelt. Bestimme seine Mantelfläche, die Oberfläche einschließlich beider Stirnflächen und sein Volumen.",
   widget:figure(0),
   fields:[surface("M","Mantelfläche",24,"Der Mantel ist ein Rechteck. Multipliziere 2πr mit der Höhe."),
    surface("O","Gesamte Oberfläche",42,"Zähle zum Mantel die beiden Kreisscheiben mit je 9π cm² dazu."),
    capacity("V","Volumen",36,"Multipliziere die Grundfläche mit der senkrechten Höhe.")],
   hint:"Der Kreisrand wird beim Abrollen zur Rechteckseite der Länge 6π cm. Zum Mantel kommen zwei Kreise, für das Volumen zählt ein Grundkreis mal Höhe.",
   solution:"M = 2π · 3 · 4 cm² = 24π cm². O = (24π + 2 · 9π) cm² = 42π cm². V = 9π · 4 cm³ = 36π cm³."},
 {tag:"Kegel",title:"Nach dem Drechseln",question:"Berechne zuerst die Länge von der Spitze zum Rand. Welche der beiden Längen s und h brauchst du für welche Größe? Nimm bei der Oberfläche den Boden dazu.",
   widget:figure(1),fields:[number("s","Mantellinie s",5,{unit:"cm",wrong:"Radius und Höhe sind die Katheten. Ziehe die Wurzel aus 3² + 4²."}),
     surface("M","Mantelfläche",15,"Setze in πrs die schräge Mantellinie ein."),
     surface("O","Gesamte Oberfläche",24,"Es gibt nur einen Grundkreis. Addiere seine Fläche zum Sektor."),
     capacity("V","Volumen",12,"Das Kegelvolumen verwendet h = 4 cm. Teile das Zylindervolumen durch drei.")],
   hint:"s² = r² + h². M ist die Hälfte von 2πr mal s. Für V zählt die Höhe senkrecht zum Boden.",
   solution:"s = 5 cm, M = 15π cm², O = (15π + 9π) cm² = 24π cm². Für V gilt 9π · 4/3 cm³ = 12π cm³."},
 {tag:"Bilanz",title:"Wie viel wird abgetragen?",paper:"linen",alt:"Der Kegel steht im gestrichelten Umriss des Zylinders, aus dem er gedreht wurde.",paint:shavings,question:"Wie viel kompaktes Holz wird entfernt? Vergleiche die neue Oberfläche mit der ursprünglichen. Wird auch die Oberfläche gedrittelt?",
   fields:[capacity("cut","Abgetragenes Volumen",24,"Ziehe das Kegelvolumen vom Zylindervolumen ab."),
     number("share","Verhältnis O Kegel zu O Zylinder","4/7",{wrong:"Teile 24π durch 42π. Der gemeinsame Faktor π fällt weg."}),
     choice("compare","Welche Aussage ist richtig?",{third:"Oberfläche und Volumen schrumpfen im selben Verhältnis.",different:"Das Volumen wird gedrittelt. Das Flächenverhältnis hängt zusätzlich von der Mantellinie ab."},"different",{wrong:"Vergleiche das Verhältnis der ganzen Oberflächen mit 1/3."})],
   hint:"Stelle 12π/36π und 24π/42π nebeneinander. Fläche und Volumen messen verschiedene Dinge.",
   solution:"24π cm³ Holz werden abgetragen. Der Kegel braucht 4/7 so viel Versiegelungsfläche, enthält aber nur 1/3 des Volumens. Das Schüttvolumen lockerer Späne wäre eine andere Frage."}]});
