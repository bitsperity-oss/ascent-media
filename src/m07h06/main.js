import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { label,line,group,polygon } from "../../shared/math/view/draw.js";
import { wedge } from "../../shared/math/view/angles.js";
import { segmentMarks } from "../../shared/math/view/geometry.js";
import { rad } from "../../shared/math/models/geometry.js";
import { quadrilateral,fan } from "../../shared/math/models/polygon.js";
import { mix } from "../../shared/math/core/numbers.js";

const dist=268*Math.tan(rad(19)),A=[380-dist,323],B=[380+dist,323],C=[380,55];
const triangle=reveal({paper:"tide",alt:"Dreieck ABC mit AC gleich BC und Winkel ACB von 38 Grad.",
  explain:"Die Markierungen an AC und BC begründen zwei gleiche Basiswinkel. Beide erhalten die Hälfte des nach Abzug der Spitze verbleibenden Winkels.",
  paint({ctx,p,m,model}){
    polygon(ctx,[A,B,C],p.soft,p.ink,3);
    group(ctx,{opacity:m.range(0,1.4)},()=>{
      for(const [a,b] of [[55,122],[162,323]])line(ctx,[[380,a],[380,b]],p.other,2,[7,6]);
    });
    wedge(ctx,p,A,C,B,{r:60,text:"38°",size:26,ink:p.other,offset:28});
    for(const [j,P] of [A,B].entries()){
      segmentMarks(ctx,P,C,p.ink,2,15);
      label(ctx,j?"B":"A",P[0],354,{size:31,color:p.ink});
      wedge(ctx,p,C,P,j?A:B,{r:46,text:model.done?"71°":"?",offset:29});
    }
    label(ctx,"C",380,26,{size:28,color:p.ink});
    group(ctx,{opacity:m.range(0,1.4)},()=>{
      label(ctx,"α = β",138,175,{color:p.mark,size:40,face:"Fraunces"});
      label(ctx,"180° − 38°",589,152,{color:p.ink,size:30});
      label(ctx,"= 142°",589,203,{color:p.ink,size:30});
    });
  }});
const points=quadrilateral([130,323],[601,323],124,[80,90,110]);
const triangles=fan(points);
const quad=reveal({paper:"linen",alt:"Konvexes Viereck mit Winkeln 80, 90, 110 und 80 Grad in dieser Reihenfolge.",
  explain:"Eine Diagonale durch die beiden nicht benachbarten Ecken teilt das Viereck in genau zwei Dreiecke.",
  paint({ctx,p,m,model}){
    polygon(ctx,points,p.soft,p.ink,3);
    if(model.show){
      group(ctx,{opacity:m.range(1,2.4)},()=>{
        polygon(ctx,triangles[0],p.glow,p.ink,3);
      });
      const u=m.range(0,1.3);
      line(ctx,[points[0],points[0].map((x,i)=>mix(x,points[2][i],u))],p.ink,3,[5,6]);
    }
    for(const [i,o] of points.entries()){
      wedge(ctx,p,points[(i+3)%4],o,points[(i+1)%4],{r:33,text:[80,90,110,80][i]+"°",offset:30,ink:p.mark});
    }
    if(model.done)label(ctx,"2 · 180° = 360°",380,369,{color:p.ink,size:31});
  }});
exercise({decoration:false,lead:"Nutze für jedes Dreieck die Winkelsumme 180°. Mache dir im Heft jeweils klar, welche Information noch fehlt.",
 steps:[{tag:"Dreieck",title:"Gleiche Seiten, gleiche Anteile",question:"AC und BC sind gleich lang. Der Winkel bei C misst 38°. Wie viel bleibt für A und B zusammen? Bestimme die beiden Winkel.",
   widget:triangle,fields:[number("sum","Summe bei A und B",142,{unit:"°",wrong:"Ziehe den Winkel an der Spitze von 180° ab."}),
    number("a","Winkel bei A",71,{unit:"°",wrong:"AC und BC sind gleich lang. Die beiden Basiswinkel sind also gleich groß."}),
    number("b","Winkel bei B",71,{unit:"°",wrong:"Prüfe, ob deine beiden Basiswinkel gleich sind und zusammen den Rest ergeben."})],
   hint:"Der Basiswinkelsatz erlaubt dir, den Rest nach Abzug der Spitze zu halbieren.",
   solution:"180° − 38° = 142°. Der Basiswinkelsatz liefert α = β. Daher α = β = 142° : 2 = 71°. Zur Probe 71° + 71° + 38° = 180°."},
  {tag:"Viereck",title:"Passt die Messreihe?",question:"Ein konvexes Viereck soll die Innenwinkel 80°, 90°, 110° und 80° haben. Prüfe die Winkelsumme durch Zerlegen mit einer Diagonalen.",
   widget:quad,fields:[number("count","Entstandene Dreiecke",2,{wrong:"Eine Diagonale verbindet zwei nicht benachbarte Ecken."}),
    number("sum","Summe der vier Messwerte",360,{unit:"°",wrong:"Addiere 80 + 90 + 110 + 80."}),
    choice("why","Was zeigt die Zerlegung?",{a:"Die Diagonale erzeugt neue Ecken, also muss man 180° abziehen.",b:"Die Teilwinkel füllen zusammen genau die alten Winkel aus."},"b",
     {wrong:"Die Diagonale teilt zwei Winkel. Gibt es nach dem Teilen einen zusätzlichen Punkt im Innern?"})],
   solution:"Die vier Winkel ergeben 360°. Die Diagonale zerlegt das Viereck in zwei Dreiecke. Ihre sechs Innenwinkel füllen genau die vier alten Winkel aus. Die Messreihe passt also zur erwarteten Summe 2 · 180°."}],
 ending:"Die Summe prüft die Messreihe als Ganzes. Zwei entgegengesetzte Messfehler könnten sich dabei ausgleichen."});
