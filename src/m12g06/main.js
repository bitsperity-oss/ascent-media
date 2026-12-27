import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { origin,move3,spaceFrame } from "../../shared/math/models/space-frame.js";
import { projectOnto,vectorProducts } from "../../shared/math/models/vector-products.js";
import { float3 } from "../../shared/math/models/triple.js";
import { vector3 } from "../../shared/math/view/space.js";
import { rightCorner3,angleSpace } from "../../shared/math/view/angle-space.js";
import { line,group,polygon,label } from "../../shared/math/view/draw.js";

const a=vectorProducts([1,1,0],[1,-1,0]),b=vectorProducts([3,0,0],[1,1,0]);
function drawing(q,alt,explain){
  const u=float3(q.u),v=float3(q.v),far=move3(u,v);
  const c=spaceFrame({target:origin,center:q===a?[227,198]:[71,263],pitch:Math.PI/2,yaw:0,unit:q===a?144:150});
  const foot=float3(projectOnto(v,u).projected);
  return reveal({paper:q===a?"meadow":"tide",duration:2.5,alt,explain,
    paint({ctx,p,m,model}){
      polygon(ctx,[origin,u,far,v].map(c.project),p.glow+"5a",p.ink,2.4);
      vector3(ctx,p,c,origin,u,{name:"u",offset:q===a?[-24,-10]:[0,25]});
      vector3(ctx,p,c,origin,v,{name:"v",ink:p.other,offset:q===a?[-24,9]:[-25,-8]});
      label(ctx,"Blick von +z",601,44,{size:23,color:p.ink});
      if(!model.show)return;
      group(ctx,{opacity:m.range(0,1.3)},()=>{
        line(ctx,[c.project(foot),c.project(v)],p.ink,3,[4,5]);
        rightCorner3(ctx,p,c,v,foot,u,{mark:.19});
        if(q===b)angleSpace(ctx,p,c,u,origin,v,{r:.42,text:"45°",offset:.27,size:23});
      });
    }});
}
const common=(q,alpha)=>[number("dot","Skalarprodukt",String(q.dot),{wrong:"Addiere die Produkte der entsprechenden Koordinaten mit Vorzeichen."}),
  measured("angle","Winkel",alpha,{unit:"°",mode:"deg",tolerance:1e-8,wrong:"Berechne den Winkel über den Kosinus oder erkenne ein rechtwinkliges Dreieck in der Ansicht von oben."}),
  tripleField("n","u × v",q.normal,{wrong:"Hier tragen nur die x- und y-Werte zur z-Komponente bei. Beachte die Reihenfolge u, v."}),
  number("area","Parallelogrammfläche",q.area,{unit:"FE",wrong:"Nimm den Betrag des Flächenvektors. Für das ganze Parallelogramm wird nicht halbiert."})];
shortTest({decoration:false,lead:"u = (1 | 1 | 0) und v = (1 | −1 | 0) sind die Seiten eines Rahmens. Beide Pfeile starten am Ursprung. Die Zeichnung blickt aus positiver z-Richtung auf die xy-Ebene. FE bedeutet Flächeneinheiten.",
  steps:[{title:"Zwei Wege zur Fläche",question:"Bestimme das Skalarprodukt, den Winkel in Grad, das Kreuzprodukt und den Flächeninhalt des Parallelogramms. Welche Kontrolle ist möglich?",
    widget:drawing(a,"Im Blick von oben zeigt u nach rechts oben, v nach rechts unten.","Beide Vektoren stehen im rechten Winkel. Eine Seite ist bereits die Höhe zur anderen."),
    fields:[...common(a,90),choice("height","Kontrolle ohne Kreuzprodukt",{side:"u und v sind senkrecht. Daher ist |v| die Höhe zur Grundseite |u|.",equal:"Gleich lange Seiten sind immer zueinander senkrecht.",negative:"Bei negativer z-Komponente ist die Fläche negativ."},"side",
      {wrong:"Begründe mit dem Skalarprodukt, weshalb die volle Länge einer Seite die Höhe ist."})],
    hint:"Prüfe zuerst, ob eine Höhe schon als Seite bekannt ist. Im Kreuzprodukt bleibt 1 · (−1) − 1 · 1 in der z-Komponente.",
    solution:"Das Skalarprodukt 1 − 1 = 0 zeigt den Winkel 90°. u × v = (0 | 0 | −2). Von +z aus dreht sich u im Uhrzeigersinn zu v. Der Flächeninhalt ist 2 FE. Als Kontrolle ergibt sich √2 · √2 = 2."}]},
  {title:"Der Rahmen kippt",question:"Jetzt sind u = (3 | 0 | 0) und v = (1 | 1 | 0). Gib wieder Skalarprodukt, Winkel in Grad, u × v und die Parallelogrammfläche in Flächeneinheiten an. Berechne zusätzlich die Höhe zur Grundseite |u|.",
    widget:drawing(b,"Die Grundseite läuft in x-Richtung. Die zweite Seite hat einen Schritt in x- und einen in y-Richtung.",
      "Das Lot von v auf die Grundseite trifft sie bei x = 1. Die Höhe ist eins."),
    fields:[...common(b,45),number("height","Höhe zu |u|",1,{wrong:"Die Seite v verläuft schräg. Nur die y-Komponente trägt zur Höhe bei."})],
    hint:"Die Grundseite liegt auf der x-Achse. Der Lotfuß von v ist (1 | 0 | 0). Vergleiche Anstieg und waagerechten Schritt.",
    solution:"Das Skalarprodukt ist 3. Der Winkel ist 45°, denn der Kosinus ist 3/(3√2) = 1/√2. u × v = (0 | 0 | 3). Die Fläche ist 3 FE. Das stimmt mit Grundseite 3 mal Höhe 1 überein. Die Länge √2 der schrägen Seite wäre als Höhe zu groß."});
