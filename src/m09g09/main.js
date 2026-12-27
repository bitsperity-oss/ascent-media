import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { prism,rectangle } from "../../shared/math/models/nets.js";
import { squarePeak } from "../../shared/math/models/pyramids.js";
import { fit,paintPanels,groundShadow } from "../../shared/math/view/panels.js";
import { line,label,dot } from "../../shared/math/view/draw.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { bark,forestTable } from "../../shared/math/material/bark.js";

const block=prism(rectangle(6,6),4),roof=squarePeak(6,4);
const table=forestTable(),wall=bark("wall",3301),tile=bark("roof",771);
function draw(ctx,plates){
  const c=fit(plates,{pitch:.45,yaw:-.58,h:317,y:29});
  table(ctx);
  groundShadow(ctx,c,plates,{dx:.42,dy:.16});
  paintPanels(ctx,c,plates,(f,d)=>({fill:"#edb654",texture:f.name.endsWith("roof")?tile:f.name.startsWith("side")?wall:null,
    glaze:"rgba(41,26,6,"+(.31*(1-Math.abs(d)))+")",width:1.6,stroke:"#442a1d"}));
}
function assemble({ctx,m}){
  const z=4+3.3*(1-m.range(0,3.8));
  const top=squarePeak(6,4,{x:0,lift:z}).panels.map(f=>{
    // Translation of the roof and the underlying texture frame together.
    const add=([x,y,h])=>[x+3,y+3,h];
    return {...f,name:f.name==="base"?"bottom":f.name+"roof",origin:add(f.origin),vertices:f.vertices.map(add)};
  });
  const panels=z===4?[...block.sides,...block.panels.slice(-2,-1),...top.slice(1)]:[...block.panels,...top];
  draw(ctx,panels);
}
const area=(id,name,n,wrong)=>number(id,name,n,{unit:"cm²",wrong});
const volume=(id,name,n,wrong)=>number(id,name,n,{unit:"cm³",wrong});
exercise({decoration:false,lead:"Ein Modellhaus steht auf einem Quadrat mit 6 cm Seitenlänge. Die Wände sind 4 cm hoch. Das Dach ist eine gerade quadratische Pyramide, ebenfalls 4 cm hoch.",
 steps:[{tag:"Wände",title:"Der geschlossene Unterbau",question:"Betrachte den Unterbau zunächst allein. Berechne die Fläche der vier Wände, die ganze Oberfläche des Prismas mit Boden und Deckel sowie sein Volumen. Die Fenster sind nur aufgemalt.",
  paper:"linen",paint:({ctx})=>draw(ctx,block.panels),alt:"Ein gerades Prisma mit quadratischer Grundfläche, Seitenlänge 6 cm, Höhe 4 cm.",
  fields:[area("M","Vier Wände",block.M,"Jede Wand ist ein Rechteck von 6 cm mal 4 cm."),
    area("O","Oberfläche des Prismas",block.O,"Boden und Deckel sind jeweils 6 cm mal 6 cm groß."),
    volume("V","Volumen des Prismas",block.V,"Multipliziere die Grundfläche mit der Höhe.")],
  hint:"Grundfläche G = 36 cm², Umfang der Grundfläche 24 cm. Mantel und Volumen verwenden beide die Höhe 4 cm.",
  solution:"M = 4 · 6 · 4 cm² = 96 cm². Mit Deckel und Boden hat das Prisma O = (96 + 72) cm² = 168 cm². V = 36 · 4 cm³ = 144 cm³."},
 {tag:"Dach",title:"Welches Dreieck misst die Dachfläche?",question:"Ein Schnitt geht durch die Spitze, die Bodenmitte und die Mitte einer Grundkante. Bestimme die Höhe s eines Seitendreiecks. Berechne die vier Dachflächen zusammen, die Oberfläche der ganzen Pyramide und ihr Volumen.",
  paper:"clay",alt:"Im Schnitt von der Dachspitze bis zur Mitte einer Grundkante sind die Katheten 3 und 4 cm lang.",
  paint({ctx,p,model}){
    const a=[111,319],b=[303,319],c=[111,63];
    line(ctx,[c,a,b],p.ink,3.6);line(ctx,[c,b],p.mark,5);rightMark(ctx,p,b,a,c);
    for(const pt of [a,b,c])dot(ctx,...pt,5,p.ink);
    label(ctx,"3",207,348,{size:31,color:p.ink});
    label(ctx,"4",82,195,{size:31,color:p.ink});
    label(ctx,model.done?"5":"s",235,162,{size:32,color:p.mark});
    const v=[[391,310],[721,310],[556,35]];
    line(ctx,[...v,v[0]],p.ink,3.6);
    line(ctx,[[556,310],v[2]],p.mark,4,[6,6]);
    label(ctx,"s",577,200,{size:30,color:p.mark});
    label(ctx,"6",556,344,{size:31,color:p.ink});
  },
  fields:[number("slant","Dreieckshöhe s",5,{unit:"cm",wrong:"Pythagoras verwendet 4 cm und die halbe Grundkante."}),
    area("M","Vier Dachflächen",roof.M,"Jedes Seitendreieck hat Grundseite 6 cm und Dreieckshöhe 5 cm. Halbiere das Produkt."),
    area("O","Ganze Pyramidenoberfläche",roof.O,"Unter die Dachflächen kommt beim einzelnen Modell noch der quadratische Boden."),
    volume("V","Volumen der Pyramide",roof.V,"Nimm die senkrechte Höhe 4 cm und ein Drittel des Prismenvolumens.")],
  hint:"s² = 3² + 4². Für den Mantel nimmst du vier Dreiecke mit Höhe s. Für das Volumen zählt die Höhe über der Grundfläche.",
  solution:"s = 5 cm. Die vier Dreiecke zusammen ergeben 4 · 6 · 5/2 cm² = 60 cm². O = (60 + 36) cm² = 96 cm² und V = 36 · 4/3 cm³ = 48 cm³."},
 {tag:"Haus",title:"Was verschwindet beim Aufsetzen?",question:"Setze das Dach ohne Überstand auf den Unterbau. Berechne die Außenfläche einschließlich Hausboden und den umbauten Raum. Erkläre den Unterschied zur Summe der beiden Einzeloberflächen.",
  widget:reveal({paint:assemble,paper:"dusk",duration:4,alt:"Das Dach schwebt über dem Unterbau. Beide haben dieselbe quadratische Grundfläche.",
    explain:"Das Dach sitzt bündig auf dem Unterbau. Beide Berührungsflächen liegen jetzt innen."}),
  fields:[area("outer","Außenfläche inklusive Boden",192,"Lass den Dachboden und den Deckel des Prismas weg. Der unterste Boden bleibt."),
    volume("inside","Gesamtes Volumen",192,"Die Körper teilen sich nur eine dünne Grenzfläche ohne Volumen. Addiere 144 und 48."),
    choice("why","Warum ändert sich die Flächensumme?",{one:"Nur ein Quadrat wird innen unsichtbar.",two:"Zwei vorher gezählte Quadratflächen liegen jetzt innen.",none:"Die Flächensumme bleibt gleich."},"two",{wrong:"In welcher Einzeloberfläche war das Kontaktquadrat schon enthalten? Prüfe beide."})],
  hint:"Außen bleiben vier Wände, vier Dachdreiecke und der Hausboden.",
  solution:"O = (168 + 96 − 2 · 36) cm² = 192 cm². V = (144 + 48) cm³ = 192 cm³. Die Maßzahlen stimmen zufällig überein. Bei doppelten Längen würde sich die Fläche vervierfachen und das Volumen verachtfachen."}]});
