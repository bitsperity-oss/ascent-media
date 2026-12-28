import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { blocks } from "../../shared/math/tasks/blocks.js";
import { voxelField } from "../../shared/math/models/voxel.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { orbit,brick } from "../../shared/math/view/solid.js";
import { group,label,line } from "../../shared/math/view/draw.js";

const start=[0,0,0,0,0,0,1,0,0];
const widget=blocks({cols:3,start,caption:f=>"Bausteine · "+f.volume});
function inspect({levels=start}){
  const field=voxelField(3,levels);
  if(field.height(0,0)===0)return "Die Ecke C1 soll besetzt bleiben.";
  if(levels.some(h=>h>2))return "Ein Stapel ist mehr als doppelt so hoch wie der kleine Würfel.";
  if(field.blocks.some(([x,y])=>x>=2||y>=2))return "Das Modell reicht zu weit. Gehe von C1 nur einen Platz nach rechts und einen Platz nach hinten.";
  if(field.base<4)return "Decke die quadratische Grundfläche lückenlos ab. Die Seiten sollen je zwei kleine Kanten lang sein.";
  if(field.volume<8)return "Die Grundfläche passt. Prüfe nun jeden Stapel. Ist die obere Fläche eben und hoch genug?";
  return null;
}
const edges=[1.5,1.05,1.1];
function carton(ctx,center,k,split){
  const sizes=edges.map(a=>a*k);
  const c=orbit({target:sizes.map(a=>a/2),center,scale:46,yaw:-.58,pitch:.42});
  const at=brick(ctx,c,[0,0,0],sizes,{colors:["#59999f","#92c5bb","#e6bd77"]});
  group(ctx,{opacity:split},()=>{
    for(let i=1;i<k;i++){
      const t=i/k;
      for(const [a,b,d] of [[[t,0,0],[t,0,1],[t,1,1]],[[0,t,0],[0,t,1],[1,t,1]]])line(ctx,[at(a),at(b),at(d)],"#114848",1.7);
      line(ctx,[at([1,0,t]),at([0,0,t]),at([0,1,t])],"#114848",1.7);
    }
  });
}
const cartons=reveal({paper:"tide",alt:"Links das kleine Modell mit 40 cm² Oberfläche und 12 cm³ Volumen, rechts die Schachtel mit dreifachen Längen.",
  explain:({done})=>done?"Jede Fläche wächst auf das Neunfache, der Raum auf das Siebenundzwanzigfache.":"Auf jeder Seite der großen Schachtel siehst du, wie oft das kleine Modell hineinpasst.",
  paint({ctx,p,m,model}){
    const u=model.show?m.range(.2,1.6):0,v=model.done?m.range(1.4,2.2):0;
    carton(ctx,[150,212],1,0);
    carton(ctx,[500,164],3,u);
    label(ctx,"· 3",270,212,{size:36,color:p.mark,face:"Fraunces"});
    label(ctx,"40 cm²   ·   12 cm³",150,362,{size:27,color:p.ink});
    group(ctx,{opacity:1-v},()=>label(ctx,"? cm²   ·   ? cm³",500,362,{size:27,color:p.mark}));
    group(ctx,{opacity:v},()=>label(ctx,"360 cm²   ·   324 cm³",500,362,{size:27,color:p.mark}));
  }});
shortTest({decoration:false,lead:"Ein kleiner Würfel steht auf C1. Verdopple seine Kantenlänge in jeder Richtung. Baue von C1 nach rechts, nach hinten und nach oben.",
 steps:[{tag:"Modell",title:"Der Bauplan von oben",
   question:"Jede Zahl ist eine Stapelhöhe. Tippe auf ein Feld, um einen Würfel aufzusetzen. Nach drei geht es bei null weiter. Mit ↑ und ↓ kannst du die Höhe ändern. Baue den großen Würfel. Gib zu jeder Größe den Faktor gegenüber dem kleinen Würfel an.",
   widget,validate:inspect,
   fields:[number("o","Oberflächenfaktor",4,{wrong:"Eine große Seitenfläche hat zwei Reihen mit je zwei kleinen Quadraten. Die Zahl der Seitenflächen bleibt sechs."}),
    number("v","Volumenfaktor",8,{wrong:"Zähle alle Steine beider Schichten."}),
    choice("why","Warum unterscheiden sich die Faktoren?",{add:"Drei verdoppelte Kanten ergeben zusammen 2 + 2 + 2.",
      faces:"Alle Flächen der kleinen Würfel bleiben außen sichtbar.",axes:"Eine Fläche hat zwei Längenfaktoren. Beim Volumen kommt die Anzahl der Schichten hinzu."},"axes",
      {wrong:"Die Berührungsflächen im Innern gehören nicht zur Außenhaut. Denke an die beiden Richtungen auf einer Fläche und die dritte Richtung im Raum."})],
   hint:"Von C1 aus bilden C1, C2, B1 und B2 den Boden. Alle vier Stapel erreichen dieselbe Höhe.",
   solution:"Vier Grundplätze mit je zwei Steinen ergeben acht Würfel. Jede der sechs Außenflächen enthält vier kleine Quadrate. Die Oberfläche wächst von 6 auf 24 Flächeneinheiten."}],
 ending:"Auf der Hülle wirkt 2 · 2 = 4. Im Innern wirkt 2 · 2 · 2 = 8. Das gilt bei jeder ursprünglichen Kantenlänge."}, {title:"Vom Modell zur Schachtel",widget:cartons,
  question:"Alle Längen einer geschlossenen Schachtel sind dreimal so groß wie am Modell. Das Modell hat eine Oberfläche von 40 cm² und ein Volumen von 12 cm³. Welche Werte hat die große Schachtel?",
  fields:[number("o","Oberfläche",360,{unit:"cm²",wrong:"Länge und Breite jeder Fläche werden verdreifacht. Wie oft tritt der Faktor drei auf?"}),
    number("v","Volumen",324,{unit:"cm³",wrong:"Das Volumen erfasst drei Richtungen. Multipliziere den alten Wert mit drei Faktoren drei."})],
  hint:"Teste den Maßstab an einem Einheitsquadrat und einem Einheitswürfel. Was kann jeweils mit dem Faktor drei skaliert werden?",
  solution:"Flächen wachsen mit 3² = 9, das Volumen mit 3³ = 27. Die neue Oberfläche beträgt 40 · 9 = 360 cm². Das Volumen beträgt 12 · 27 = 324 cm³."});
