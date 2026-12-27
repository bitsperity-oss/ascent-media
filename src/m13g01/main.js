import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { bowlNote } from "../../shared/math/scenes/bowl-note.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { numberLine } from "../../shared/math/view/plot.js";
import { group,dot,line,label,arrow } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const bits=Array.from({length:30},(_,i)=>Number(![4,14,27].includes(i)));
const note=bowlNote(bits),tray=seedTray(10);
const opening=sealed({duration:3.2,checkLabel:"Testplan festlegen",
  alt:"Vor der Aussaat. Die Gärtnerei verspricht mehr als 80 Prozent. Das Ergebnis ist verdeckt.",
  explain:"Von 30 Samen der neuen Sorte sind 27 gekeimt. Die vereinbarte Grenze ist 28.",
  paint({ctx,m,model}){
    if(!model.open)note(ctx,{title:"Neue Sorte",result:"über 80 %?",detail:"vor der Saat",growth:()=>0});
    else note(ctx,{title:"Zählung",growth:i=>m.stagger(i,.066,0,.83),detail:m.t>=2.8?"Grenze 28":"…"});
  }});
const decision=reveal({duration:2.4,paper:"meadow",alt:"Drei Reihen mit je neun Keimlingen. Beobachtet 27, Verwerfung bei mindestens 28.",
  explain:"Der Zahlenstrahl zeigt 27 vor der geschlossenen Grenze 28. Erst bei 28, 29 oder 30 wird verworfen.",
  paint({ctx,p,m,model}){
    for(let i=0;i<3;i++)tray(ctx,380,58+i*78,520,bits.slice(10*i,10*i+10));
    if(!model.show){label(ctx,"27 von 30   ·   beobachtet",380,323,{size:31,color:p.ink});return;}
    const x=numberLine(ctx,24,30,83,322,588,p,{step:1,size:25});
    group(ctx,{opacity:m.range(0,.92)},()=>{
      line(ctx,[[x(28),322],[x(30),322]],p.mark,7);
      for(const k of [28,29,30])dot(ctx,x(k),322,8.5,p.mark,p.paper,2.1);
      label(ctx,"verwerfen",x(29),276,{size:24,color:p.mark,weight:600});
    });
    group(ctx,{opacity:m.range(.94,1.9)},()=>{
      arrow(ctx,[x(27),266],[x(27),310],p.other,4.2,13);
      dot(ctx,x(27),322,8,p.other,p.paper,2);
      label(ctx,"Zählung",x(26.82)-14,281,{align:"right",size:24,color:p.other});
    });
  }});
exercise({decoration:false,lead:"Die Gärtnerei möchte belegen, dass ihre neue Sorte mit mehr als 80 % Wahrscheinlichkeit keimt. Wir nehmen 30 unabhängige Versuche mit derselben unbekannten Keimchance p an.",
  steps:[{tag:"Vor der Saat",title:"Wogegen testen wir?",
    question:"Wähle die Nullhypothese H₀ für alle Fälle, in denen das Versprechen nicht gilt, und die Alternative H₁. Die Zahl der Keimlinge heißt X. Welche Werte von X sollen gegen H₀ sprechen? Die Versuchsleitung hat 28 als Entscheidungsgrenze vorbereitet.",
    ...opening,fields:[
      choice("null","Nullhypothese H₀",{claim:"p > 0,8",less:"p < 0,8",all:"p ≤ 0,8",one:"p = 0,8 allein"},"all",
        {wrong:"Ist das Versprechen „mehr als 80 %“ bei genau 80 % erfüllt? Was ist mit weniger als 80 %?"}),
      choice("other","Alternative H₁",{both:"p ≠ 0,8",more:"p > 0,8",equal:"p ≥ 0,8"},"more",
        {wrong:"Die Alternative soll genau das Versprechen ausdrücken. Was bedeutet „mehr als“?"}),
      choice("side","Verwerfungsregel",{lower:"Bei wenigen Keimlingen, denn wir suchen eine Abweichung nach unten.",
        upper:"Bei mindestens 28 Keimlingen, denn eine größere Chance macht viele Treffer wahrscheinlicher.",
        later:"Wir sehen nach und entscheiden dann, welches Ende ungewöhnlicher aussieht."},"upper",
        {wrong:"In welche Richtung verschiebt sich die erwartete Keimzahl, wenn p steigt? Lege die Richtung vor dem Abzählen fest."})],
    hint:"Die Alternative ist die Behauptung, für die du Belege suchst. Ordne alle übrigen Keimchancen H₀ zu. Eine ungewöhnlich große Keimzahl spricht für eine größere Chance.",
    solution:"H₀ umfasst p ≤ 0,8 und H₁ umfasst p > 0,8. Genau 0,8 reicht für das Versprechen nicht. Der Test ist rechtsseitig. Nach der vereinbarten Regel verwerfen wir H₀ bei 28, 29 oder 30 Keimlingen. Jetzt sind die Daten offen."},
  {tag:"Nach der Saat",title:"Die Probe sieht gut aus",
    question:"27 der 30 Samen keimen. Die Gärtnerin rechnet 27/30 = 90 % und möchte die Sorte sofort mit „über 80 %“ auszeichnen. Was entscheidet die vereinbarte Regel? Wie begründest du dein Urteil?",
    widget:decision,fields:[
      choice("result","Entscheidung",{yes:"H₀ verwerfen, da 90 % größer als 80 % sind.",keep:"H₀ nicht verwerfen, weil 27 unter der vereinbarten Grenze liegt.",
        change:"Die Grenze auf 27 absenken und H₀ verwerfen."},"keep",
        {wrong:"Vergleiche die gezählte Anzahl mit der zuvor gewählten Regel. Lässt sich die Grenze nach Kenntnis der Daten noch unverändert als vorher festgelegt bezeichnen?"}),
      choice("meaning","Folgerung",{proof:"Nun steht fest, dass p höchstens 0,8 ist.",
        unknown:"Der Anteil 0,9 schätzt p. Für den verlangten Nachweis reicht das Ergebnis nach dieser Regel nicht. Die wahre Chance könnte trotzdem über 0,8 liegen.",
        rate:"Der beobachtete Anteil beweist p = 0,9."},"unknown",
        {wrong:"Auch bei p über 0,8 kann die Stichprobe kleiner als die geforderte Zahl ausfallen. Unterscheide p von X/30."})],
    hint:"Der Test kann auch bei einer guten Sorte den Nachweis verfehlen. Trenne die Entscheidung im Versuch von einer sicheren Aussage über p.",
    solution:"27 liegt außerhalb des Verwerfungsbereichs. Die Daten reichen nach der vereinbarten Regel nicht zum Verwerfen von H₀. Damit ist H₀ auch nicht bewiesen. Ob 28 eine passende Grenze ist, lässt sich an der Verteilung unter H₀ prüfen."}
  ]});
