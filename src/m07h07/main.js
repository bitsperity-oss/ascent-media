import { exercise } from "../../shared/math/tasks/exercise.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { label,polygon,line,group } from "../../shared/math/view/draw.js";
import { wedge } from "../../shared/math/view/angles.js";
import { polar,rad } from "../../shared/math/models/geometry.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const error=reveal({paper:"tide",alt:"Eine schiefe Hilfslinie durch C steigt nach rechts um 12 Grad. Der Winkel bei A misst 52 Grad. Die Basis ist waagerecht.",
  explain:"Die Hilfslinie geht durch C, ist aber um zwölf Grad gegen die Parallele gedreht. Die beiden markierten Winkel sind verschieden.",
  paint({ctx,p,m,model}){
    const A=[87,340],B=[667,340],C=polar(A,284,-rad(52));
    polygon(ctx,[A,C,B],p.soft,p.ink,3);
    const L=polar(C,-219,-rad(12));
    line(ctx,[L,polar(C,415,-rad(12))],p.other,3);
    wedge(ctx,p,B,A,C,{r:53,ink:p.mark,text:"52°",offset:31});
    wedge(ctx,p,L,C,A,{r:57,ink:p.other,arcs:2,text:model.done?"40°":"?",offset:38});
    group(ctx,{opacity:m.range(0,1.3)},()=>{
      line(ctx,[[42,C[1]],[717,C[1]]],p.mark,2.4,[7,6]);
      wedge(ctx,p,[42,C[1]],C,L,{r:132,ink:p.mark,text:"12°",offset:37});
    });
    for(const [i,[x,y]] of [A,B,C].entries())label(ctx,"ABC"[i],x,y+(i===2?-34:31),{size:26,color:p.ink});
  }});
exercise({decoration:false,lead:"Eine gute Zeichnung kann auf eine Idee bringen. Dein Argument soll für jedes Dreieck in der Ebene gelten.",
 steps:[proof({tag:"Beweis",title:"Warum genau 180 Grad?",question:"Begründe die Winkelsumme im Dreieck ABC. AB ist die Grundseite. Eine Karte berichtet nur von einer Messung.",
   cards:{
     right:{text:"Die Seite BC liefert bei C einen Wechselwinkel der gleichen Größe wie der Winkel bei B.",needs:["parallel"]},
     example:{text:"Bei meiner Zeichnung messe ich 43°, 52° und 85°.",error:"Die Messung betrifft nur ein Dreieck. Was überträgt die Winkel unabhängig von ihrer Größe?"},
     all:{text:"Die beiden übertragenen Winkel bilden mit dem Winkel ACB einen gestreckten Winkel von 180°.",needs:["left","right"]},
     parallel:{text:"Ziehe durch C die Parallele zur Geraden AB."},
     left:{text:"Weil AC die beiden Parallelen schneidet, tritt der Winkel bei A als Wechselwinkel an C auf.",needs:["parallel"]}
   },
   hint:"Verschiebe die Grundseite parallel durch die Spitze. Welche zwei Winkel haben dort jeweils einen Partner?",
   solution:"Die Parallele durch C liefert an den Seiten AC und BC die beiden Wechselwinkel zu den Basiswinkeln. Zusammen mit dem Innenwinkel bei C füllen sie eine Gerade. Ihre Summe beträgt 180°.",
   criteria:["Ich verwende eine Parallele durch die gegenüberliegende Ecke.","Ich begründe beide Winkelgleichheiten.","Ich erkläre, warum die drei Winkel lückenlos einen gestreckten Winkel bilden."]}),
  {tag:"Gegenprobe",title:"Genügt jede Gerade durch C?",question:"Die blaue Hilfslinie geht durch C, steigt aber um 12° gegen die waagerechte Basis. AC steigt um 52°. Wie groß ist der blaue Winkel links bei C? Darf er den Winkel bei A ersetzen?",
   widget:error,fields:[
    number("angle","Blauer Winkel",40,{unit:"°",wrong:"Vergleiche die beiden Neigungen zur Waagerechten. Der blaue Winkel liegt zwischen ihnen."}),
    choice("claim","Dein Urteil",{yes:"Ja, jede Gerade durch C genügt.",no:"Nein. Der gestreckte Winkel bleibt, aber der Wechselwinkel ist hier anders groß."},"no",
     {wrong:"Eine Gerade durch C sichert 180° an C. Was fehlt, damit die äußeren Teile genau den Basiswinkeln entsprechen?"})],
    solution:"Der blaue Winkel misst 52° − 12° = 40°. Er ist kein Ersatz für die 52° bei A. Erst die Parallelität begründet die benötigte Gleichheit."}]});
