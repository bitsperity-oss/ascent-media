import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { coordinates,point } from "../../shared/math/tasks/coordinates.js";
import { onLine } from "../../shared/math/tasks/on-line.js";
import { plane } from "../../shared/math/models/plane.js";
import { lineThrough } from "../../shared/math/models/system.js";
import { pair } from "../../shared/math/models/coordinates.js";
import { filling,stairs } from "../../shared/math/models/iteration.js";
import { straight } from "../../shared/math/view/system.js";
import { staircase } from "../../shared/math/view/iteration.js";
import { label,dot,line } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const law=filling(20,.25).law;
const {values}=stairs(law.next,4,3);
const g=plane([0,24],[0,24],[62,50,304,304],true);
const zoom=plane([0,16],[0,16],[62,50,304,304],true);
const rules=[[3,-4,-20],[1,-1,0]];
function draw(ctx,p,g,lines=rules){
  lines.forEach((s,i)=>{
    const ink=i?p.other:p.ink,dash=i?[8,7]:[];
    const y=95+i*81;
    if(s)straight(ctx,g,s,ink,{width:3.9,dash});
    line(ctx,[[425,y],[472,y]],ink,4,dash);
    label(ctx,i?"y = x":"y = 0,75x + 5",488,y,{size:31,color:ink,align:"left",max:246});
  });
}
function entered(model,key,anchor){
  const raw=model.values[key];
  if(!raw)return null;
  try{return lineThrough(anchor,pair(raw));}catch{return null;}
}
const axes={dx:4,dy:4,size:23};
const markers=["A","B","C"];
exercise({decoration:false,
 lead:"Das Glas enthält zu Beginn 4 l. Pro Schritt kommt ein Viertel der Lücke bis 20 l hinzu. Aus x + 0,25(20 − x) wird 0,75x + 5. Alle Zahlen im Diagramm stehen für Liter.",
 steps:[
 {tag:"Geraden",title:"Lege beide Geraden fest",question:"Die Schrittgerade y = 0,75x + 5 geht durch (0 | 5). Die Diagonale y = x geht durch (0 | 0). Setze auf jede Gerade einen weiteren Punkt im Fenster. Tippe auf das Raster oder gib die Punkte ein.",
  widget:coordinates({grid:g,axes,paper:"linen",alt:"Beide Achsen gehen von 0 bis 24. Fest sind (0 | 5) für die Schrittgerade und (0 | 0) für die Diagonale.",
    targets:[{id:"s",name:"S",offset:[-17,-21]},{id:"d",name:"D",offset:[19,16]}],
    underlay({ctx,p,model}){
      draw(ctx,p,g,[entered(model,"s",[0,5]),entered(model,"d",[0,0])]);
      for(const [a,ink] of [[5,p.ink],[0,p.other]])dot(ctx,...g.point(0,a),7,ink,p.paper,2.4);
      label(ctx,"Ein Tipp rastet bei ganzen Litern ein.",563,298,{size:21,color:p.ink,max:336});
    }}),
  fields:[onLine("s","S auf der Schrittgeraden",rules[0],{grid:g,apart:[0,5],wrong:"Nimm drei Viertel der ersten Koordinate und addiere fünf. Stimmt das mit der Höhe überein?"}),
    onLine("d","D auf der Diagonalen",rules[1],{grid:g,apart:[0,0],wrong:"Jeder Punkt auf y = x hat zwei gleiche Koordinaten."})],
  hint:"Versuche x = 4 für die Schrittgerade. Für die Diagonale darfst du eine positive Zahl bis 24 für beide Koordinaten einsetzen.",
  solution:"Möglich sind S(4 | 8) und D(12 | 12). Jede Gerade ist durch zwei verschiedene Punkte eindeutig festgelegt."},
 {tag:"Treppe",title:"Baue die ersten drei Stufen",question:"Beginne bei (4 | 0). Gehe senkrecht zur Schrittgeraden und markiere den Treffer A. Der waagerechte Weg bis zur Diagonalen übernimmt die Höhe als neues x. Setze die nächsten beiden Treffer B und C auf der Schrittgeraden. Das vergrößerte Raster rastet in Viertellitern ein.",
  widget:coordinates({grid:zoom,axes:{dx:2,dy:2,size:21},step:.25,paper:"tide",
    alt:"Vergrößerter Ausschnitt bis 16. Drei aufeinanderfolgende Treffer auf der Schrittgeraden, beginnend bei x = 4.",
    targets:markers.map(id=>({id,name:id,offset:[-16,-20]})),
    underlay({ctx,p},points){
      draw(ctx,p,zoom);
      const v=[4];
      for(const q of points){
        if(!q||q[0]!==v.at(-1)||q[1]<0||q[1]>16)break;
        v.push(q[1]);
      }
      staircase(ctx,p,zoom,v,{r:5});
      label(ctx,v.map(x=>decimal(x)).join(" → "),574,290,{size:30,color:p.mark,max:323});
    }}),
  fields:markers.map((id,i)=>point(id,"Treffer "+id,[values[i],values[i+1]],{wrong:(_,j)=>j?"Setze die erste Koordinate dieses Punkts in 0,75x + 5 ein.":i?"Die vorangegangene Höhe ist deine neue Eingabe.":"Steige genau über der 4 auf."})),
  hint:"Von (4 | 0) geht es zu (4 | 8). Auf der Diagonalen erreichst du dann (8 | 8). Berechne dort die nächste Ausgabe.",
  solution:"Die Treffer sind A(4 | 8), B(8 | 11) und C(11 | 13,25). Die waagerechten Wege enden bei (8 | 8), (11 | 11) und (13,25 | 13,25). Damit kann jede Ausgabe zur nächsten Eingabe werden."},
 {tag:"Fixpunkt",title:"Wo verschwindet die Stufe?",question:"Setze den Fixpunkt F. Erkläre, warum es an genau dieser Stelle keinen nächsten Sprung mehr gibt.",
  widget:coordinates({grid:g,axes,paper:"dusk",alt:"Die Treppe ausgehend von vier Litern nähert sich dem Schnitt der beiden Geraden.",targets:[{id:"f",name:"F",offset:[-21,-18]}],
    underlay({ctx,p,model}){
      draw(ctx,p,g);staircase(ctx,p,g,stairs(law.next,4,model.done?10:3).values,{r:3.7});
      label(ctx,"0,75x + 5 = x",566,299,{color:p.mark,size:32});
    }}),
  fields:[point("f","Fixpunkt F",[20,20],{wrong:"Am Schnittpunkt gilt 0,75x + 5 = x. Ziehe 0,75x auf beiden Seiten ab."}),
    choice("why","Bedeutung",{a:"Die Ausgabe ist dort null.",b:"Die Ausgabe stimmt mit der Eingabe überein.",c:"Die beiden Geraden haben dieselbe Steigung."},"b",{wrong:"Die Diagonale enthält genau die Punkte mit gleichen Koordinaten."})],
  hint:"Ein Viertel von x ist fünf. Die zweite Koordinate erhältst du durch Einsetzen.",
  solution:"Aus 0,25x = 5 folgt x = 20. Die Regel liefert wieder 20. In F(20 | 20) trifft der senkrechte Weg beide Geraden sofort am selben Punkt."}],
 ending:"Der Schnitt zeigt, welcher Stand fest bleibt. Ob ein anderer Start dorthin führt, ist eine zweite Frage."});
