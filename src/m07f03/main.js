import { exercise } from "../../shared/math/tasks/exercise.js";
import { number, term } from "../../shared/math/tasks/answer.js";
import { el,button } from "../../shared/math/stage/dom.js";
import { picture } from "../../shared/math/view/picture.js";
import { garden } from "../../shared/math/view/garden.js";
import { border } from "../../shared/math/models/rectangle.js";
import { equivalent, polynomial } from "../../shared/math/core/expression.js";
import "./bed.css";

const segments=border(8,2);
function bed({container,record,update}){
  const scene=el("canvas",{role:"img"});
  const prompt=el("p",{class:"garden-tip",role:"status"});
  const placed=record.values.sticks??[];
  const actions=el("div",{class:"sides"});
  const sides=["oben","rechts","unten","links"];
  const buttons=sides.map(side=>button(side[0].toUpperCase()+side.slice(1),()=>{
    const index=segments.findIndex((s,i)=>s.name===side && !placed.includes(i));
    if(index>=0) { placed.push(index); refresh(side); }
  }));
  const undo=button("Letzten Stab wegnehmen",()=>{placed.pop();refresh("");},"undo","round");
  actions.append(...buttons,undo);
  container.append(scene,actions,prompt);
  const view=picture(scene,()=>({
    paint:garden, paper:"meadow",
    model:{n:8,b:2,placed,check:record.done}
  }));
  function refresh(side) {
    if(side!==undefined || !record.done) update("sticks",placed);
    buttons.forEach((b,i)=>{
      b.disabled=!segments.some((s,j)=>s.name===sides[i]&&!placed.includes(j));
    });
    undo.disabled=!placed.length;
    const gaps=segments.filter((s,i)=>!placed.includes(i));
    prompt.textContent=gaps.length===0 ? "Der Rand ist geschlossen." :
      (side?"Ein Stab "+side+" liegt. ":"")+"Lege die Stäbe Seite für Seite.";
    scene.setAttribute("aria-label","Rechteck 8 mal 2. Bisher gelegt "+sides.map(s=>s+" "+placed.filter(i=>segments[i].name===s).length).join(", ")+".");
    view.request();
  }
  refresh();
  return view;
}
function redraw({ctx,w,h,p,model}){
  const text=model.values.rule?.replace(/\s/g,"");
  const wrong=model.last?.pending===0;
  let constant=false, narrow=false;
  if(wrong) try {
    constant=polynomial(text,"n").length===1;
    narrow=equivalent(text,"2n","n");
  } catch { /* Invalid text leaves the original diagram intact. */ }
  garden({ctx,w,h,p,model:{n:constant?9:8,b:narrow?3:2,check:!!model.last,variable:true}});
}
exercise({decoration:false,
  lead:"Jeder Stab ist genau eine Einheit lang.",
  steps:[
    {tag:"Rand",title:"Schließe den Zaun",
      question:"Acht Stäbe lang, zwei breit. Lege den Rand so, dass sich die Stäbe nur mit den Enden berühren.",
      widget:bed,
      fields:[number("count","Wie viele Stäbe brauchst du insgesamt?",20,{unit:"Stäbe",wrong:raw=>
        raw==="16"?"Zwei lange Seiten sind erfasst. Was bleibt an den beiden kurzen Seiten?":"Gehe alle vier Seiten entlang. An jeder Ecke wechselt die Richtung."})],
      validate:v=>v.sticks?.length!==20?"Im Rand sind noch Lücken. Wähle die fehlenden Seiten am Beet.":null,
      hint:"Die langen Seiten liegen einander gegenüber. Gibt es auch zwei kurze Seiten?",
      solution:"Oben und unten je acht, links und rechts je zwei. 8 + 8 + 2 + 2 = 20. Die Ecken sind gemeinsame Endpunkte."},
    {tag:"Regel",title:"Und wenn das Beet wächst?",
      question:"Die Breite bleibt zwei. Für die Länge steht jetzt n. Wie lässt sich die Zahl der Stäbe für jede positive ganze Länge bestimmen?",
      paint:redraw,paper:"meadow",alt:"Im Beispiel steht n für die Länge 8. Die beiden kurzen Seiten haben je zwei Stäbe.",
      fields:[term("rule","Dein Term für den ganzen Rand","n","2n+4",{prefix:"U =",wrong:text=>{
        if(equivalent(text,"2n","n")) return "Vergleiche mit dem jetzt drei Stäbe breiten Beet. Dein Term bliebe gleich. Welche Seiten fehlen? Beim Weiterschreiben gilt wieder Breite zwei.";
        if(polynomial(text,"n").length===1) return "Im Bild wächst n auf 9. Dein Ergebnis bleibt gleich. Welche zwei Seiten wachsen mit?";
        return "Prüfe deinen Term für n = 8 und n = 9. Der Rand muss um zwei Stäbe wachsen.";
      }})],
      hint:"Schreibe die vier Seiten einzeln als Summe. An zwei Stellen steht n.",
      solution:"n + 2 + n + 2 = 2n + 4. Die beiden langen Seiten wachsen mit. Die vier Stäbe an den Enden bleiben."}
  ]
});
