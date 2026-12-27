import { sequence } from "../../shared/math/stage/sequence.js";
import { boughShadow } from "../../shared/math/scenes/bough-shadow.js";
import { delta3,move3,shadow3 } from "../../shared/math/models/space-frame.js";
import { group,dot,line,label,arrow,polygon } from "../../shared/math/view/draw.js";
import { rightSpace } from "../../shared/math/view/right-space.js";
import { angleSpace } from "../../shared/math/view/angle-space.js";

const A=[-2,0,1.2],B=[2,0,4.2],P=shadow3(A,2),Q=shadow3(B,2);
const scene=boughShadow(A,B);
function paint({ctx,p,m}){
  const turn=m.range(17,38),fade=m.range(24,36);
  const c=scene(ctx,{turn,fade});
  const down=m.range(34,43),a=move3(A,delta3(A,P),down),b=move3(B,delta3(A,P),down);
  const pts=arr=>arr.map(c.project);
  const dark="#113b3a",light="#ffeb9b";
  group(ctx,{opacity:m.range(4,9)*(1-fade)},()=>{
    for(const [u,v] of [[A,P],[B,Q]]){
      const high=move3(u,[0,0,4]),low=move3(u,delta3(u,v),m.range(8,15));
      line(ctx,pts([high,low]),light,3,[10,7]);
      arrow(ctx,c.project(u),c.project(low),dark,2.7,12);
      dot(ctx,...c.project(low),7,light,dark,2);
    }
  });
  group(ctx,{opacity:m.range(10,16)},()=>{
    line(ctx,pts([P,Q]),dark,10);
    line(ctx,pts([P,Q]),light,4,[9,7]);
    line(ctx,pts([a,b]),dark,10);
    line(ctx,pts([a,b]),m.t>=34?p.mark:light,4.5);
    for(const u of [a,b,P,Q])dot(ctx,...c.project(u),7,light,dark,2.2);
  });
  group(ctx,{opacity:fade*(1-down)},()=>{
    line(ctx,pts([P,a]),p.ink,2.5,[6,6]);
    line(ctx,pts([Q,b]),p.ink,2.5,[6,6]);
    polygon(ctx,pts([P,Q,b,a]),p.other+"16");
  });
  if(m.t>=43){
    rightSpace(ctx,p,c,P,Q,b,{mark:.28,names:m.t>=52?["4","3","5"]:["Schatten","Höhe","Ast"],opacity:m.range(43,46),fill:p.glow+"55",offset:22});
    angleSpace(ctx,p,c,b,P,Q,{r:1.04,t:m.range(54,58),ink:p.other,text:"α",offset:.37});
    group(ctx,{opacity:m.range(58,62)},()=>{
      label(ctx,"5 · cos α = 4",380,47,{color:p.ink,size:35,face:"Fraunces"});
    });
  }
}
sequence([{paint,paper:"meadow",lines:[
  [0,"Durch eine Lücke zwischen den Fichten reicht ein gerader Ast über den Weg. Betrachte die Strecke zwischen Ansatz und Spitze."],
  [7,"Stell dir senkrechtes Licht vor. Ein Strahl trifft den Ansatz, ein zweiter die Spitze. Beide laufen gerade nach unten."],
  [15,"Verbinde ihre Treffer auf dem ebenen Boden. Wie viel von der ursprünglichen Länge bleibt im Schatten?"],
  [22,"Wir drehen den Blick, bis der Ast und sein Schatten genau von der Seite zu sehen sind."],
  [30,"Die Höhen beider Enden über dem Weg sind verschieden. Schiebe den ganzen Ast abwärts, bis sein Anfang auf dem Boden liegt."],
  [38,"Dabei drehen wir den Ast kein bisschen. Seine Richtung und seine Länge bleiben erhalten."],
  [45,"Es entsteht ein rechtwinkliges Dreieck. Sein senkrechtes Stück misst den Höhenunterschied der beiden Enden."],
  [52,"Drei Einheiten nach oben und vier am Boden ergeben fünf auf der schrägen Strecke."],
  [59,"Der Kosinus des Winkels zum Boden ist vier Fünftel. Multipliziere ihn mit der Astlänge. Du erhältst die Länge des Schattens."],
  [66,"Wie viel des Astes zeigt in eine ganz bestimmte Richtung auf dem Weg?"]
]}],{cover:16});
