import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { group,label,line,dot } from "../../shared/math/view/draw.js";
import { prism,rectangle,cylinder } from "../../shared/math/models/nets.js";
import { vesselNet,stripLegend } from "../../shared/math/view/nets.js";
import { dimension } from "../../shared/math/view/solid.js";

function tin(round){
  const name=round?"Zylinder":"Quader";
  const factory=f=>round?cylinder(2,5,f):prism(rectangle(3,4),5,f);
  const title=round?"Zwei Kreisscheiben":"Sechs Rechtecke";
  const facts=round?"Der gerade Zylinder hat Radius 2 cm und Höhe 5 cm.":"Der Quader misst am Boden 3 cm × 4 cm. Seine Höhe ist 5 cm.";
  function paint({ctx,p,m}){
    const t=1-m.range(.25,3.8);
    const shape=factory(t);
    const c=vesselNet(ctx,shape,t,{x:40,y:48,w:630,h:281});
    group(ctx,{opacity:1-m.range(0,.35)},()=>{
      if(round){
        const a=c.project([0,2,5]),b=c.project([2,2,5]);
        line(ctx,[a,b],p.ink,3);dot(ctx,...a,5,p.ink);
        label(ctx,"2",a[0]+36,a[1]+11,{size:23,color:p.ink,halo:p.paper});
      }else{
        const o=c.project([0,0,0]);
        dimension(ctx,p,c.project([0,4,0]),o,"4",{dx:-14,dy:19,tx:-16,ty:13});
        dimension(ctx,p,o,c.project([3,0,0]),"3",{dx:-7,dy:19,tx:4,ty:15});
      }
      label(ctx,"5",round?481:506,187,{size:28,color:p.ink});
    });
    if(t===0)stripLegend(ctx,p,c,shape,{width:round?"U · h":null,height:"5",parts:round?[]:["3","4","3","4"]});
    label(ctx,"Längen in cm",380,380,{size:21,color:p.ink});
  }
  const task=round?piTerm:number;
  const [g,m,o,v]=round?["4π","20π","28π","20π"]:[12,70,94,60];
  const area=(id,label,answer,wrong)=>task(id,label,answer,{unit:"cm²",wrong});
  return {tag:name,title,question:facts+(round?" Rechne exakt mit π. Du kannst pi schreiben.":" Ermittle erst die beiden Teilflächen."),
    widget:reveal({paint,paper:round?"tide":"linen",alt:facts,duration:4,
      explain:round?"Der Mantel ist ein Rechteck der Höhe 5 und der Breite eines ganzen Umfangs. Zwei Kreise schließen das Netz.":"Der Streifen hat vier Teile der Breiten 3, 4, 3 und 4. Boden und Deckel messen je 3 mal 4."}),
    fields:[area("G","Ein Boden G",g,round?"Quadriere den Radius und multipliziere mit π.":"Multipliziere die beiden Grundkanten."),
      area("M","Mantel M",m,round?"Der Streifen beginnt mit einem Kreisumfang. Verwende 2πr als Breite.":"Der Grundumfang ist die Summe aller vier Grundkanten. Diese Länge mal 5 ergibt M."),
      area("O","Gesamte Oberfläche O",o,"Das Gefäß ist geschlossen. Addiere zum Mantel den Boden und den gleich großen Deckel."),
      task("V","Rauminhalt V",v,{unit:"cm³",wrong:"Stelle gleich große Schichten mit der Grundfläche G übereinander. V = G · h."})],
    hint:"Falte in Gedanken das Netz auseinander. O = M + 2G und M = U · h. Für den Kreis gilt U = 2πr und G = πr².",
    solution:round?"G = π · 2² = 4π cm². M = 2π · 2 · 5 = 20π cm². O = 20π + 8π = 28π cm². V = 4π · 5 = 20π cm³. Die gleichen Maßzahlen von M und V gehören zu verschiedenen Einheiten.":
      "G = 3 · 4 = 12 cm². M = (3 + 4 + 3 + 4) · 5 = 70 cm². O = 70 + 24 = 94 cm². V = 12 · 5 = 60 cm³."};
}
exercise({decoration:false,lead:"Zwei geschlossene Dosen aus sehr dünnem Blech. Wir vernachlässigen Materialstärke, Falze und Verschnitt.",steps:[tin(false),tin(true),
 {tag:"Vergleich",title:"Mehr Inhalt mit weniger Blech?",question:"Vergleiche 94 cm² mit 28π cm² und 60 cm³ mit 20π cm³. Für diese Entscheidung genügt π ≈ 3,14.",
  fields:[choice("less","Weniger Blech",{q:"Quader",c:"Zylinder"},"c",{wrong:"28 · 3,14 liegt unter 90."}),
    choice("more","Größerer Rauminhalt",{q:"Quader",c:"Zylinder"},"c",{wrong:"Vergleiche 20 · 3,14 mit 60."})],
  hint:"Vergleiche jeweils Größen gleicher Art. Kleine Näherungsfehler bei π ändern die Reihenfolge hier nicht.",
  solution:"Der Zylinder benötigt mit rund 88 cm² weniger Blech. Er fasst mit rund 62,8 cm³ sogar etwas mehr."}],
  ending:"Das gilt für diese beiden Entwürfe. Für einen allgemeinen Vergleich müsstest du weitere Maße festlegen, etwa das gewünschte Volumen."});
