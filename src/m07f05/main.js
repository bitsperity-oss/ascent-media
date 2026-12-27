import { exercise } from "../../shared/math/tasks/exercise.js";
import { number, term } from "../../shared/math/tasks/answer.js";
import { equivalent, polynomial } from "../../shared/math/core/expression.js";
import { box, line, label, brace } from "../../shared/math/view/draw.js";
import { hazelnut } from "../../shared/math/material/nut.js";
import "./sheet.css";

function portions(step) {
  return ({ctx,p,w,model})=>{
    const tint=model.last?.pending>=0;
    for(let i=0;i<3;i++){
      const left=65+i*225;
      box(ctx,left,56,180,158,p.paper,9,p.ink);
      box(ctx,left+8,64,164,88,p.soft,5);
      const n=step===0?"x":step===1?"4":model.done?"5":"?";
      label(ctx,n,left+90,109,{color:p.ink,size:57,face:"Fraunces"});
      if(i===2) continue;
      for(let j=0;j<3;j++)hazelnut(ctx,left+44+j*46,183,25,i*3+j);
      if(tint) box(ctx,left+10,156,160,52,null,7,p.mark);
    }
    const ink={color:p.ink,size:38,face:"Fraunces"};
    if(step===0) {
      brace(ctx,65,469,235,26,p.mark,3);
      label(ctx,model.done?"3x + 6":"2(x + 3) + x",w/2,323,ink);
    } else {
      label(ctx,"2(x + 3) + x = 3x + 6",w/2,268,ink);
      line(ctx,[[63,305],[697,305]],p.grid,2);
      label(ctx,step===1 && !model.done?"x = 4":"x = 4     →     3 · 4 + 6 = 18",w/2,350,ink);
    }
  };
}
const simplified=term("rule","Ein Term ohne Klammer","x","3x+6",{
  check:text=>{
    if(equivalent(text,"3x+3","x")) return "Schau auf die beiden Dreiergruppen. Wie oft gehört die feste Portion dazu?";
    if(!equivalent(text,"3x+6","x")) return "Wie viele gleiche x-Portionen gibt es? Zähle die übrigen Nüsse getrennt.";
    if(!/^(?:(?:3\*?x|x\*3)\+6|6\+(?:3\*?x|x\*3))$/.test(text.replace(/\s/g,"").replace(/[·×]/g,"*")))
      return "Der Wert stimmt. Löse noch alle Klammern auf und fasse die x-Glieder sowie die Zahlen zusammen.";
    return true;
  }
});

exercise({lead:"Ein Buchstabe kann ganz verschiedene Aufgaben haben.",layout:"sheet",decoration:false,
  steps:[
    {title:"Eine beliebige Anzahl",tag:"Vereinfachen",question:"Zwei Schalen enthalten jeweils x Nüsse und drei weitere. In der dritten liegen nur x. Fasse 2(x + 3) + x zusammen.",
     paint:portions(0),paper:"clay",alt:"Zwei Schalen mit x und drei Nüssen, daneben eine Schale mit x.",
     fields:[simplified],hint:"Schreibe die erste Klammer zweimal hin. Welche Teile kannst du gemeinsam zählen?",
     solution:"2x + 6 + x = 3x + 6. Die Umformung gilt für alle x. Im Bild steht x für eine ganze Anzahl ab null."},
    {title:"Ein vorgegebener Wert",tag:"Einsetzen",question:"Jetzt ist jede verdeckte Portion vier Nüsse groß. Welchen Wert hat der Term für x = 4?",
     paint:portions(1),paper:"linen",alt:"Jede verdeckte Portion ist jetzt vier groß.",
     fields:[number("value","Gesamtzahl",18,{prefix:"3 · 4 + 6 =",wrong:raw=>{
       if(polynomial(raw)[0].equals(40))return "3x meint drei gleiche Portionen. Schreibe zwischen die 3 und die 4 ein Malzeichen.";
       return "Prüfe direkt am Ausgangsterm. Zwei Schalen enthalten je vier plus drei, die letzte enthält vier.";
     }})],hint:"3x ist die Kurzform von 3 mal x.",solution:"2 · (4 + 3) + 4 = 18. Auch 3 · 4 + 6 ergibt 18. Die beiden Wege stimmen überein."},
    {title:"Ein gesuchter Wert",tag:"Suchen",question:"Die drei Schalen sollen zusammen genau 21 Nüsse enthalten. Probiere einen Wert und prüfe ihn am ursprünglichen Term.",
     paint:portions(2),paper:"meadow",alt:"Drei gleiche unbekannte Portionen. Der letzte gesicherte Vergleichswert ist 18 für x gleich vier.",
     fields:[
       number("x","Wie groß ist die verdeckte Portion?",5,{prefix:"x =",wrong:s=>polynomial(s)[0].equals(4)?
         "Damit hast du 18. Es fehlen drei Nüsse. Wie wächst die Summe, wenn jede Portion um eins wächst?":"Die sechs offenen Nüsse sind fest. Verteile den Rest auf die drei Schalen."}),
       number("probe","Deine Probe als Rechnung ohne x",21,{placeholder:"Setze deinen Wert ein",check:(s,v)=>{
         const total=polynomial(s)[0];
         if(!total.equals(21)) return "Die Probe muss 21 ergeben.";
         if(!v.x||!polynomial(v.x)[0].equals(5)) return "Prüfe zuerst die gesuchte Anzahl.";
         const normal=s.replace(/\s+/g,"").replace(/[·×]/g,"*");
         if(!normal.includes("5")||!/[+*()]/.test(normal)) return "Zeige in der Probe, wo dein Wert für x auftaucht.";
         if(!equivalent(normal.replaceAll("5","x"),"3x+6","x"))return "Setze die 5 in eine der beiden Formen des Terms ein und lasse die Rechenschritte sichtbar.";
         return true;
       }})
     ],
     hint:"Bei x = 4 sind es 18 Nüsse. Probiere die nächstgrößere ganze Zahl.",
     solution:"x = 5. Die Probe 2 · (5 + 3) + 5 = 21 bestätigt es. Jede zusätzliche Nuss pro Portion erhöht die Summe um drei. Der Wert ist eindeutig."}
  ],ending:"Zuerst stand x für eine beliebige Zahl, dann für eine vorgegebene, schließlich für die eine passende Zahl."
});
