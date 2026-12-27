import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number,term } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { linear } from "../../shared/math/models/linear.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { group,dot,box,line,label } from "../../shared/math/view/draw.js";
import { landscape } from "../../shared/math/material/valley.js";
import { layer } from "../../shared/math/view/surface.js";
import { wood } from "../../shared/math/material/wood.js";

const grove=landscape(),oak=layer(167,300,ctx=>wood(ctx,167,300,84),1.6);
const rules=[linear("2x+3","=","11"),linear("2(x+1)","=","2x+2"),linear("x+1","=","x+2")];
function door(n,formula,reason,result){
  return reveal({paper:"linen",duration:3.7,alt:"Gleichung "+formula+". Gesucht sind alle rationalen Lösungen.",explain:formula+". "+reason,
    paint({ctx,p,m,model}){
      grove(ctx,760,400,["dawn","lake","autumn"][n]);
      const open=model.done?1:0;
      for(let j=0;j<3;j++){
        const x=41+240*j,hot=j===n;
        group(ctx,{x,y:116,opacity:hot?1:.73},()=>{
          ctx.beginPath();ctx.roundRect(0,0,191,303,[95,95,0,0]);
          ctx.fillStyle=hot?"#ffdfa6":"#64432a";ctx.fill();
          ctx.save();ctx.clip();
          if(hot)group(ctx,{x:-x,y:-116},()=>grove(ctx,760,400,["dawn","lake","autumn"][n]));
          const color=j===1?"#164b4290":j===2?"#7d2c28a1":"#93502933";
          group(ctx,{x:10,y:11,sx:hot?1-open*m.range(.3,2.4)*.87:1,sy:1},()=>{
            ctx.drawImage(oak,0,0,171,300);
            box(ctx,0,0,171,300,color);
            for(let i=1;i<5;i++)line(ctx,[[34*i,0],[34*i,300]],"#4d271b6f",2.4);
            for(const y of [83,203])box(ctx,0,y,60,10,"#443822",4);
            dot(ctx,85,84,29,"#fff4d5","#70421f",3);
            label(ctx,["I","II","III"][j],85,84,{size:31,face:"Fraunces"});
            dot(ctx,142,155,13,"#975615","#46260f");
            dot(ctx,141,151,9,"#fbd678");
          });
          ctx.restore();
          ctx.beginPath();ctx.roundRect(0,0,191,303,[95,95,0,0]);
          ctx.strokeStyle=hot?"#ffdb7b":"#492e23";ctx.lineWidth=7;ctx.stroke();
        });
      }
      box(ctx,101,15,558,79,"#143b34f5",22);
      label(ctx,formula,380,54,{size:42,color:p.paper,face:"Fraunces"});
      if(model.show)group(ctx,{opacity:m.range(0,1.3)},()=>{
        box(ctx,72,299,616,76,p.paper,25);
        label(ctx,model.done?result:reason,380,338,{size:31,color:p.ink,max:582});
      });
    }});
}
const answer=(i,wrong)=>solutionSet("set","Lösungsmenge",rules[i].solution,{wrong,placeholder:"Zahl, alle oder leer"});
exercise({decoration:false,lead:"Zugelassen sind alle rationalen Zahlen, kurz ℚ. Schreibe als Lösung eine Zahl, „alle“ oder „leer“. Auch die Mengenschreibweise ist möglich.",
 steps:[
  {tag:"I",title:"2x + 3 = 11",question:"Ziehe auf beiden Seiten drei ab. Löse die Gleichung und prüfe in der ersten Zeile.",
   widget:door(0,"2x + 3 = 11","2x = 11 − 3","L = {4}"),
   fields:[number("right","Rechte Seite nach Abzug von 3",8,{wrong:"Rechne 11 minus 3."}),
     answer(0,"Wenn 2x gleich acht ist, wie groß ist dann ein x?"),
     number("probe","Linke Seite nach dem Einsetzen",11,{wrong:"Verdopple deine Lösung und addiere erst danach drei."})],
   hint:"Nach dem Abziehen durch zwei teilen. Du kannst beide Schritte umkehren.",
   solution:"2x = 8, also x = 4. Die Probe 2 · 4 + 3 = 11 stimmt. Beide Schritte sind umkehrbar. Deshalb ist L = {4}."},
  {tag:"II",title:"2(x + 1) = 2x + 2",question:"Multipliziere links aus. Bestimme die Lösungsmenge. Warum reicht deine Rechnung als Begründung?",
   widget:door(1,"2(x + 1) = 2x + 2","2 · x + 2 · 1 = 2x + 2","L = ℚ"),
   fields:[term("expanded","Gleichwertiger linker Term","x","2x+2",{wrong:"Verteile die zwei auf beide Summanden in der Klammer."}),
     answer(1,"Prüfe, ob die Terme für irgendein x unterschiedliche Werte liefern können."),
     choice("proof","Welches Argument gilt?",{a:"Bei null stimmen beide Seiten, also immer.",b:"Nach dem Verteilen stehen links und rechts dieselben Terme."},"b",
       {wrong:"Ein einzelner Test bestätigt nur die eingesetzte Zahl. Welcher Schritt erfasst alle x gleichzeitig?"})],
   hint:"Subtrahiere 2x auf beiden Seiten. Hängt der verbleibende Satz noch von x ab?",
   solution:"2(x + 1) = 2x + 2 ist das Verteilungsgesetz. Nach Abzug von 2x steht 2 = 2. Die Gleichung ist eine Identität. Jede rationale Zahl passt, also L = ℚ."},
  {tag:"III",title:"x + 1 = x + 2",question:"Ziehe x auf beiden Seiten ab. Gib den verbleibenden Satz und die Lösungsmenge an. Prüfe eigens, ob null passt.",
   widget:door(2,"x + 1 = x + 2","Links und rechts fällt dasselbe x weg.","L = ∅"),
   fields:[choice("reduced","Nach Abzug von x",{a:"x = 0",b:"1 = 2",c:"1 = 1"},"b",{wrong:"Auf beiden Seiten fällt x weg. Welche Konstanten bleiben?"}),
     answer(2,"Gibt es eine Einsetzung, durch die eins und zwei gleich werden?"),
     choice("zero","Ist null eine Lösung?",{a:"Ja, weil x verschwunden ist.",b:"Nein, 0 + 1 und 0 + 2 unterscheiden sich."},"b",
       {wrong:"Setze x = 0 wirklich ein."})],
   solution:"Nach Abzug von x steht 1 = 2. Diese Aussage ist unabhängig von x falsch. Der Widerspruch zeigt L = ∅. Auch 0 passt nicht."}],
 ending:"Wenn die Variable verschwindet, lies den verbleibenden Satz. Von seiner Wahrheit hängt ab, ob alle Werte oder gar keiner passen."});
