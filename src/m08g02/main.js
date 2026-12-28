import { haloLabel } from "../../shared/math/view/halo.js";
import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { diameter } from "../../shared/math/models/thales.js";
import { thales } from "../../shared/math/view/thales.js";
import { group,label,line,dot } from "../../shared/math/view/draw.js";
import { proofLines } from "../../shared/math/view/reason.js";
import { lilyPond } from "../../shared/math/material/jetty.js";
import { skiff } from "../../shared/math/material/skiff.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { rad } from "../../shared/math/models/geometry.js";
import { rightMark } from "../../shared/math/view/angles.js";
const pond=lilyPond(927),route=diameter([218,200],[542,200]);
const sweep=track([0,57],[6,57],[14,121],[21,66]);
function lake({ctx,p,m}){
  const t=m.reduced?0:m.t,a=m.at(sweep);
  const {A,B,C,O,r}=route.at(a);
  pond(ctx,t);
  dot(ctx,...O,r,"#063c4490","#fdf4d69e",2.5);
  for(const [i,t] of [A,B].entries()){
    const color=i?"#ceff9b":"#ffd47a";
    line(ctx,[C,t],color,4);
    glow(ctx,...t,44,color);
    haloLabel(ctx,p,i?"B":"A",t[0]+(i?47:-47),t[1],{color,size:30,halo:"#103439"});
  }
  skiff(ctx,C,{angle:-rad(a)-Math.PI/2,t});
  group(ctx,{opacity:m.range(4,8)},()=>rightMark(ctx,p,A,C,B,{ink:"#fffceb",size:32}));
  group(ctx,{opacity:m.range(14,19)},()=>{
    line(ctx,[A,B],"#fbe7ad",2.5,[9,7]);
    dot(ctx,...O,6,"#ffdf95");
    label(ctx,"M",O[0],O[1]+27,{size:25,color:"#fffce2"});
  });
}
const circle=diameter([147,288],[613,288]);
const pos=track([0,66],[55,66],[65,111],[72,75]);
function split({ctx,p,m}){
  const a=m.at(pos);
  thales(ctx,p,circle.at(a),{helper:m.range(6,12),ticks:m.range(14,17),alpha:m.range(26,30),beta:m.range(42,46)});
  const note=m.t<6?"AB ist ein Durchmesser":m.t<22?"MA = MB = MC":m.t<38?"MA = MC":m.t<53?"MB = MC":"∠ACB = α + β";
  label(ctx,note,380,370,{size:32,color:p.ink});
}
const compact=diameter([39,265],[392,265]);
function count({ctx,p,m}){
  thales(ctx,p,compact.at(75),{helper:1,alpha:1,beta:1});
  proofLines(ctx,p,m,[
    [-2,"α + β + (α + β) = 180°"],
    [10,"2α + 2β = 180°"],
    [18,"2(α + β) = 180°"],
    [26,"α + β = 90°"]
  ],{top:74,left:433,right:752,gap:78,size:30});
}
const last=track([0,57],[10,122],[11,244,"cut"],[22,298],[23,360,"cut"],[30,360],[31,103,"cut"]);
function whole({ctx,p,m}){
  const s=route.at(m.at(last));
  thales(ctx,p,s,{half:false,right:1,helper:s.endpoint?0:1});
  label(ctx,s.endpoint?"C = B":"90°",95,102,{size:32,color:p.mark});
  if(!s.endpoint)label(ctx,"α + β",95,156,{size:28,color:p.ink});
}
sequence([
 {paper:"night",paint:lake,lines:[
   [0,"Zwei Laternen an gegenüberliegenden Punkten der Kreisbahn. Vom Boot aus sehen wir beide gleichzeitig."],
   [7,"Das Boot wechselt seinen Ort. Die Lichtfäden ändern ihre Länge. Die Ecke zwischen ihnen scheint immer rechtwinklig zu sein."],
   [15,"Die Strecke von Licht zu Licht führt genau durch die Mitte. Das macht sie zum Durchmesser. Reicht das für eine Begründung?"]
 ]},
 {paper:"linen",paint:split,lines:[
   [23,"Die Lichter heißen A und B, die Mitte M. Boot C fährt auf dem Halbkreis. Die Endpunkte A und B sind ausgenommen."],
   [30,"Eine neue Strecke vom Boot zum Mittelpunkt teilt den Winkel bei C und das große Dreieck in zwei kleinere."],
   [37,"MA, MB und MC sind Radien desselben Kreises. Alle drei Strecken sind also gleich lang."],
   [46,"Links gehören MA und MC zum Dreieck AMC. Es ist gleichschenklig. Seine Basis ist AC."],
   [53,"Darum sind die beiden Winkel an der Basis AC gleich. Beide bekommen einen Bogen und den Namen Alpha."],
   [61,"Rechts sind MB und MC gleich lang. Hier ist BC die Basis."],
   [68,"Die Winkel an B und an C in diesem Dreieck sind gleich. Wir markieren beide mit zwei Bögen und nennen sie Beta."],
   [76,"Der Winkel beim Boot besteht aus einem Alpha und einem Beta. An A liegt das zweite Alpha, an B das zweite Beta."],
   [85,"Auch wenn C wandert, bleiben die drei Radien gleich lang. Die Paarung der Winkel bleibt erhalten."]
 ]},
 {paper:"meadow",paint:count,lines:[
   [95,"Gehen wir im großen Dreieck die drei Ecken durch. An A steht Alpha, an B Beta, an C die Summe aus beiden."],
   [105,"Diese drei Innenwinkel ergeben zusammen 180 Grad. Wir haben also zweimal Alpha und zweimal Beta."],
   [113,"Klammern wir die Zwei aus, steht in der Klammer genau der Winkel am Boot."],
   [121,"Halbieren liefert Alpha plus Beta gleich 90 Grad. Damit ist der rechte Winkel bewiesen."],
   [129,"Es war keine bestimmte Position auf dem Bogen nötig. Entscheidend waren die drei Radien und die Winkelsumme."]
 ]},
 {paper:"tide",paint:whole,lines:[
   [139,"C bewegt sich wieder. Jede Position zwischen den beiden Endpunkten auf dem oberen Bogen liefert einen rechten Winkel."],
   [150,"Unterhalb des Durchmessers gilt dieselbe Begründung. Man kann die Zeichnung an AB spiegeln."],
   [162,"Direkt bei einem Licht verschwindet einer der beiden Schenkel. Aus drei verschiedenen Ecken werden zwei. Hier ist kein Blickwinkel definiert."],
   [170,"Das ist der Satz des Thales. Jeder weitere Kreispunkt sieht den Durchmesser unter einem rechten Winkel.","C ≠ A   und   C ≠ B"]
 ]}
],{cover:79});
