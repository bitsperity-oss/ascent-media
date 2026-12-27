import { exercise } from "../../shared/math/tasks/exercise.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { group,line,polygon } from "../../shared/math/view/draw.js";
import { measure,vertex } from "../../shared/math/view/construction.js";
import { rightMark,wedge,parallelMark } from "../../shared/math/view/angles.js";
import { segmentMarks } from "../../shared/math/view/geometry.js";
import { dilation } from "../../shared/math/models/similarity.js";
const A=[164,306],B=[596,306],C=[380,49],H=[380,306];
const [P,Q,M]=[A,B,H].map(dilation(C,.5));
function tent({ctx,p},done){
  polygon(ctx,[C,H,A],p.mark+"22",p.ink,3.8);
  polygon(ctx,[C,H,B],p.other+"22",p.ink,3.8);
  measure(ctx,p,C,A,"",{n:2});
  measure(ctx,p,C,B,"",{n:2,ink:p.other});
  wedge(ctx,p,A,C,H,{r:46,ink:p.ink});
  wedge(ctx,p,B,C,H,{r:46,ink:p.ink});
  for(const [q,n,offset] of [[A,"A",[-24,14]],[B,"B",[24,14]],[C,"C",[0,-28]],[H,"H",[0,28]]])vertex(ctx,p,q,n,{offset});
  if(done){
    for(const q of [A,B]){
      rightMark(ctx,p,q,H,C);
      segmentMarks(ctx,H,q,p.ink,1,9);
    }
  }
}
const why=proof({tag:"Beweis",title:"Aus der Mitte des Winkels",question:"CA und CB sind gleich lang. CH halbiert den Winkel ACB. Beweise mit SWS, dass CH auch eine Höhe ist.",
  cards:{
    right:{text:"Die beiden Winkel bei H sind gleich groß und bilden zusammen 180°. Also ist jeder 90° und CH eine Höhe.",needs:["equal"]},
    middle:{text:"CH ist eine gemeinsame Seite der Dreiecke ACH und BCH."},
    guess:{text:"Eine Winkelhalbierende steht immer senkrecht auf der Gegenseite.",error:"In einem schiefen Dreieck muss das nicht gelten. Wo brauchst du CA = CB?"},
    same:{text:"Die beiden an C eingeschlossenen Winkel sind gleich groß, und CA = CB ist gegeben."},
    congruent:{text:"Nach SWS sind ACH und BCH kongruent.",needs:["same","middle"]},
    equal:{text:"Also sind die entsprechenden Winkel AHC und BHC gleich groß.",needs:["congruent"]}},
  hint:"Suche die zwei Paare gleich langer Seiten und den Winkel dazwischen. Übertrage danach erst die Winkel an H.",
  solution:"CA = CB, die Seite CH ist gemeinsam und die eingeschlossenen Winkel an C sind gleich. Nach SWS sind beide Teildreiecke kongruent. Die Winkel bei H sind somit gleich. Als Nebenwinkel ergeben sie 180°, also je 90°. Auch AH = HB folgt.",
  criteria:["Ich nenne für SWS beide Seitenpaare und den eingeschlossenen Winkel.","Ich folgere die Gleichheit der Winkel an H aus der Kongruenz.","Ich nutze den gestreckten Winkel an H, um 90° zu begründen."]});
exercise({decoration:false,lead:"Ein Zeltdach hat im Querschnitt zwei gleich lange Schrägen. Seine Basis AB misst 8 cm im Modell. Zeige, warum die Winkelhalbierende CH der Spitze auch eine Höhe ist.",
 steps:[illustrated(why,{alt:"Gleich lange Schenkel CA und CB. CH trifft die Basis in H und teilt den Winkel an der Spitze in zwei gleiche Teile.",
    paint:s=>tent(s,s.model.done),paper:"linen"}),
  {tag:"Ähnlichkeit",title:"Eine Leiste durch M",question:"M ist die Mitte von CH. Durch M legen wir eine Parallele zur Basis AB. Sie trifft CA in P und CB in Q. Begründe und berechne die ganze Breite PQ.",
   widget:reveal({paper:"tide",alt:"CH steht senkrecht auf AB. Die Parallele PQ zu AB liegt auf halber Höhe.",
     explain:"Die Streckung mit Zentrum C und Faktor ein Halb bildet die Basis AB auf PQ ab.",
     paint(s){
       const {ctx,p,m}=s;
       tent(s,true);
       for(const [l,r] of [[C,M],[M,H]])segmentMarks(ctx,l,r,p.ink,3,10);
       for(const [a,b] of [[A,B],[P,Q]])parallelMark(ctx,a,b,p.ink,{t:.7,size:9,count:2});
       measure(ctx,p,P,Q,"",{ink:p.other});
       for(const [q,n,d] of [[P,"P",-1],[Q,"Q",1],[M,"M",1]])vertex(ctx,p,q,n,{offset:[d*20,-21]});
       group(ctx,{opacity:m.range(0,.3)},()=>{
         const tri=[C,A,B].map(dilation(C,1-.5*m.range(.2,2.9)));
         polygon(ctx,tri,p.mark+"1f",p.mark,3.5);
       });
     }}),
   fields:[choice("why","Warum sind CPQ und CAB ähnlich?",{
     same:"Beide haben dieselbe Spitze. Das genügt immer.",
     angles:"Sie teilen den Winkel bei C und haben wegen der Parallelen gleiche Stufenwinkel.",
     sides:"Sie sind beide gleichschenklig. Das genügt immer."},"angles",{wrong:"Welches zweite Winkelpaar lässt sich an den parallelen Strecken ablesen?"}),
     number("k","Faktor von CAB zu CPQ",.5,{wrong:"Vergleiche CM mit CH in dieser Reihenfolge."}),
     number("width","Breite PQ im Modell",4,{unit:"cm",wrong:"Wende den Höhenfaktor auf die ganze Basis von 8 cm an."})],
   hint:"Der Abstand von der Spitze C bis zur Leiste ist halb so groß wie der bis zum Boden.",
   solution:"Da PQ parallel zu AB ist, sind CPQ und CAB ähnlich. CM ist eine Höhe im kleinen Dreieck. Also gilt PQ/AB = CM/CH = 1/2. Damit ist PQ = 4 cm."}],
  ending:"Für die Breite auf halber Höhe genügt bei jedem Dreieck ein Schnitt parallel zur Basis. Die gleichen Schenkel brauchten wir für den ersten Beweis."});
