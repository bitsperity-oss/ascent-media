import { sequence } from "../../shared/math/stage/sequence.js";
import { chord } from "../../shared/math/models/chord.js";
import { splitSight } from "../../shared/math/models/inscribed.js";
import { splitDiagram,inscribedTriangle } from "../../shared/math/view/inscribed.js";
import { notation } from "../../shared/math/view/notation.js";
import { label,group,line,dot } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { wedge } from "../../shared/math/view/angles.js";
import { track } from "../../shared/math/core/motion.js";

const route=chord([216,201],151,100),base=splitSight(route,230);
const deg=x=>decimal(x,1)+"°";
function words(ctx,p,x,y,text,ink=p.ink,size=29){
  label(ctx,text,x,y,{color:ink,size,max:315});
}
function start({ctx,p,m,index}){
  splitDiagram(ctx,p,base,{diameter:m.range(8,12),angles:m.range(16,19),center:0,opposite:m.range(1,5)});
  if(index===0)wedge(ctx,p,base.A,base.C,base.B,{ink:p.other,r:47});
  words(ctx,p,565,98,index===0?"Bogen gegenüber":"Hilfsdurchmesser");
  words(ctx,p,565,171,index===0?"100°":"C – O – D",p.mark,43);
  words(ctx,p,565,275,index<2?"∠ACB = 50°":"∠ACD + ∠DCB",p.other,33);
}
function triangle({ctx,p,m,index}){
  inscribedTriangle(ctx,p,base,{side:m.range(0,3),arcs:m.range(34,39),bases:m.range(8,11),central:m.range(25,28)});
  const steps=[["OA = OC",0],["∠OCA = ∠CAO = α",8],["∠AOC = 180° − 2α",17],["∠AOD = 2α",25],["Bogen AD   ·   2α",34]];
  for(const [i,[t,at]] of steps.entries()){
    group(ctx,{opacity:m.range(at,at+1.6)},()=>words(ctx,p,565,58+i*72,t,i===index?p.mark:p.ink,30));
  }
}
function join({ctx,p,m}){
  const v=splitSight(route,216);
  splitDiagram(ctx,p,v,{a:1,b:m.range(0,3),angles:1,center:1,marks:true,opposite:m.range(17,21)});
  for(const [i,s] of ["18°  →  36°","32°  →  64°","18° + 32° = 50°","36° + 64° = 100°"].entries()){
    group(ctx,{opacity:m.stagger(i,6,0,1.3)},()=>words(ctx,p,566,73+i*86,s,i===0?p.mark:i===1?p.other:p.ink,32));
  }
}
function compare({ctx,p,m,data,beat}){
  const v=splitSight(route,data);
  splitDiagram(ctx,p,v,{opposite:beat.range(0,3.8)});
  const {kind,a,b,sight,opposite}=v;
  const edge=kind==="edge",outside=kind==="outside";
  const sum=(x,y)=>edge?deg(x+y):outside?deg(Math.max(x,y))+" − "+deg(Math.min(x,y)):deg(x)+" + "+deg(y);
  words(ctx,p,565,52,edge?"O auf dem Schenkel":outside?"O außerhalb":"O im Winkel",p.ink,30);
  words(ctx,p,565,118,"bei C",p.other,24);
  words(ctx,p,565,169,sum(a.alpha,b.alpha)+" = "+deg(sight),p.ink,32);
  group(ctx,{opacity:beat.range(1.7,3.6)},()=>{
    words(ctx,p,565,242,"Gegenbogen",p.mark,24);
    words(ctx,p,565,296,sum(a.central,b.central)+" = "+deg(opposite),p.ink,30);
  });
}
function sweep({ctx,p,m}){
  const n=m.at(track([0,151],[6,217],[11,260],[16,305],[22,228]));
  const v=splitSight(route,n);
  splitDiagram(ctx,p,v,{names:false});
  words(ctx,p,565,62,"Teilwinkel bei C");
  const values=[v.a.alpha,v.b.alpha];
  for(let i=0;i<2;i++){
    const y=123+60*i;
    line(ctx,[[425,y],[425+values[i]*2.33,y]],i?p.other:p.mark,12);
    words(ctx,p,685,y,deg(values[i]),p.ink,23);
  }
  words(ctx,p,565,260,v.kind==="outside"?"Differenz":v.kind==="edge"?"Ein Winkel":"Summe");
  notation(ctx,p,deg(v.sight),565,330,{size:55,ink:p.other});
}
function finish({ctx,p,m,index}){
  const d=chord([216,200],150,180).at(m.at(track([0,226],[12,308],[23,248])));
  const {A,B,C,O,r}=d;
  dot(ctx,...O,r,null,p.ink,2.4);
  line(ctx,[A,B],p.mark,4);
  line(ctx,[A,C,B],p.other,4);
  wedge(ctx,p,A,C,B,{r:39,ink:p.other});
  for(const pt of [A,C,B,O])dot(ctx,...pt,6,p.glow,p.ink,2);
  words(ctx,p,566,109,"Halbkreis",p.mark,31);
  notation(ctx,p,"180° : 2 = 90°",566,213,{size:38,width:320});
  if(index>0)words(ctx,p,566,325,"Satz des Thales",p.other,28);
}
sequence([
 {paint:start,paper:"meadow",lines:[
  [0,"A, B und C liegen auf einem Kreis. C ist der Beobachter. Der Bogen von A nach B ohne C misst hier 100°. Wir wollen die gemessenen 50° erklären."],
  [8,"Zeichne von C aus durch den Mittelpunkt O bis zum anderen Ufer. Der neue Punkt heißt D. CD ist ein Durchmesser."],
  [16,"In diesem Bild liegt O im Winkel ACB. Der Strahl CD zerlegt ihn in zwei kleinere Winkel. Wir beginnen rechts mit dem Teil bei A."]]},
 {paint:triangle,paper:"linen",lines:[
  [25,"Verbinde A mit O. Die Seiten OA und OC sind Radien desselben Kreises. Das Dreieck OAC ist also gleichschenklig."],
  [33,"Die Basis ist AC. Beide Basiswinkel sind gleich. Wir nennen jeden von ihnen α. Der bei C ist zugleich der Winkel ACD."],
  [42,"Die drei Innenwinkel ergänzen sich zu 180°. Ziehen wir die beiden Basiswinkel ab, bleibt der Innenwinkel bei O.","∠AOC = 180° − 2α"],
  [50,"Jetzt wirkt der Hilfsdurchmesser. OC und OD zeigen in entgegengesetzte Richtungen. Der Nebenwinkel zu AOC ist genau doppelt so groß wie α.","∠AOD = 180° − (180° − 2α) = 2α"],
  [59,"Dieser Außenwinkel bei O misst den Bogen AD ohne C. Sein Maß ist zweimal der zugehörige Winkel am Ufer."]]},
 {paint:join,paper:"tide",lines:[
  [69,"Verschieben wir den Beobachter ein Stück. Für A sehen wir nun 18° am Ufer und daher 36° am Mittelpunkt."],
  [76,"Für B wiederholt sich der Beweis mit den Radien OB und OC. Aus dem zweiten Basiswinkel von 32° werden 64°."],
  [82,"Der gesamte Blickwinkel ist die Summe der beiden Basiswinkel bei C. Bei O addieren sich die beiden zugehörigen Bogenwinkel."],
  [90,"Verdoppeln verteilt sich über die Summe. Darum genügt es, die Teilwinkel einzeln zu verstehen.","2α + 2β = 2(α + β)"]]},
 {paint:compare,paper:"linen",lines:[
  [100,"Jetzt fällt D auf A. Der Mittelpunkt liegt auf einem Schenkel. Der erste Teil ist null. Für den zweiten genügt ein einziges gleichschenkliges Dreieck.","∠ACB = 50°",180],
  [112,"Auf der nächsten Fahrt liegt O außerhalb des Blickwinkels. Vom Hilfsstrahl aus gemessen, stecken die beiden Teilwinkel ineinander.","Jetzt die Differenz bilden",132],
  [123,"Der kleinere muss vom größeren abgezogen werden. Dasselbe geschieht mit den zugehörigen Bögen. Verdoppeln verteilt sich auch über die Differenz.","2β − 2α = 2(β − α)",132],
  [135,"Und auf dem kurzen Bogen? Hier zeigt der Hilfsstrahl in den Winkel. Der gegenüberliegende Bogen führt außen herum und misst mehr als 180°.","140° + 120° = 260°",40],
  [147,"Der Blickwinkel misst deshalb 130°. Einfach den kleineren Winkel bei O zu halbieren würde hier den falschen Bogen wählen.","260° : 2 = 130°",40]]},
 {paint:sweep,paper:"meadow",lines:[
  [157,"Zurück auf dem langen Bogen. Die Teilwinkel ändern sich laufend. Mal brauchen wir die Summe, mal die Differenz."],
  [168,"Das Ergebnis bleibt gleich. Für jede Lage zählt der Bogen zwischen A und B, auf dem C nicht liegt."],
  [180,"Der Umfangswinkel misst die Hälfte des Winkels, den dieser Gegenbogen am Mittelpunkt überstreicht. Die Endpunkte selbst bleiben ausgeschlossen."]]},
 {paint:finish,paper:"tide",lines:[
  [191,"Was wird daraus, wenn die Sehne ein Durchmesser ist? Beide Bögen sind dann Halbkreise."],
  [202,"Die Hälfte von 180° ist 90°. So finden wir den Satz des Thales im allgemeineren Umfangswinkelsatz wieder.","AB ist Durchmesser   ⇒   ∠ACB = 90°"]]}
],{cover:94});
