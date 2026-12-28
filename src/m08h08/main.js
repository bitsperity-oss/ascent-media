import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { coordinates,point } from "../../shared/math/tasks/coordinates.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { plane,interpolate } from "../../shared/math/models/plane.js";
import { rotate } from "../../shared/math/models/geometry.js";
import { dilation } from "../../shared/math/models/similarity.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { dot,line } from "../../shared/math/view/draw.js";
import { vertex } from "../../shared/math/view/construction.js";
import { rightMark,parallelMark } from "../../shared/math/view/angles.js";
import { segmentMarks } from "../../shared/math/view/geometry.js";
const g=plane([-1,13],[-1,7],[49,39,660,321],true);
const O=[0,0],A=[5,0],B=[2,1],C=[10,0],D=[12,6],H=dilation(O,2)(B),E=interpolate(H,D,.5);
const coords=[A,B,C,D,H],letters=["A","B","C","D","B′"];
const offsets=[[0,21],[-19,-14],[17,20],[23,1],[-12,-22]];
const targets=letters.map((name,i)=>({id:"abcdh"[i],name,offset:offsets[i]}));
const pt=q=>g.point(...q);
function lines(ctx,p,origin=true){
  line(ctx,[pt(O),pt(D)],p.ink,3.8);
  line(ctx,[pt(O),pt(C)],p.ink,3.8);
  line(ctx,[pt(A),pt(B)],p.other,4.7);
  line(ctx,[pt(C),pt(H)],p.other,4.7,[9,5]);
  line(ctx,[pt(C),pt(D)],p.mark,4.7);
  for(const [a,b] of [[A,B],[C,H]])parallelMark(ctx,pt(a),pt(b),p.other,{size:11,t:.32});
  if(origin)vertex(ctx,p,pt(O),"O",{offset:[-18,18]});
}
function figure({ctx,p},u=0){
  coordinateWindow(ctx,p,g);
  lines(ctx,p);
  for(const [i,q] of coords.entries())vertex(ctx,p,pt(q),letters[i],{offset:offsets[i]});
  if(!u)return;
  vertex(ctx,p,pt(E),"E",{offset:[-6,-24]});
  const T=rotate(pt(E),Math.PI*u/2)(pt(D));
  line(ctx,[pt(E),T],p.mark,3.7);
  dot(ctx,...T,6,p.mark);
  if(u===1){
    rightMark(ctx,p,pt(C),pt(E),pt(D));
    for(const q of [D,H]){
      segmentMarks(ctx,pt(E),pt(q),p.ink,1,7);
      segmentMarks(ctx,pt(C),pt(q),p.ink,2,7);
    }
  }
}
const alt="O im Ursprung. Auf der x-Achse liegen A bei 5 und C bei 10. Der Strahl durch B(2 | 1) enthält B′(4 | 2) und D(12 | 6).";
exercise({decoration:false,lead:"Jemand behauptet, aus OC/OA = CD/AB folge immer CD ∥ AB. Hält das der Prüfung stand?",
 steps:[{tag:"Zeichnen",title:"Zwei Kandidaten auf demselben Strahl",
   question:"Setze A(5 | 0), B(2 | 1), C(10 | 0) und D(12 | 6). O liegt im Ursprung. Strecke dann B von O mit Faktor 2 zu B′. Tippe auf das Raster oder gib die Punkte ein.",
   widget:coordinates({grid:g,targets,alt:"Leeres Koordinatenraster mit Zentrum O(0 | 0). Ein Kästchen ist eine Einheit.",
     landmarks:[{at:O,name:"O",tone:"ink",r:5,offset:[-21,18]}],
     underlay({ctx,p,model}){if(model.done)lines(ctx,p,false);}}),
   fields:targets.map(({id,name},i)=>point(id,name,coords[i],{wrong:i===4?"Verdopple beide Koordinaten von B. Der Bildpunkt muss auf dem Strahl von O durch B liegen.":undefined})),
   hint:"Der Faktor 2 führt A auf C. Welcher Punkt entsteht aus B bei derselben Abbildung?",
   solution:"B′ liegt bei (4 | 2). Durch die Streckung wird AB auf CB′ abgebildet. Also ist CB′ parallel zu AB und doppelt so lang. D liegt weiter auf diesem Strahl."},
  {tag:"Längen",title:"Warum sind CD und CB′ gleich lang?",
   question:"Bestimme die Mitte E von B′D. Von E nach D gehst du 4 nach rechts und 2 nach oben. Welcher Weg führt von E nach C?",
   widget:reveal({paper:"tide",alt,explain:"Der Weg von E nach D erreicht nach einer Vierteldrehung im Uhrzeigersinn C. EC halbiert B′D senkrecht.",
     paint(s){figure(s,s.m.range(0,2.4));}}),
   fields:[point("middle","Mitte E",E,{wrong:"Bilde für jede Koordinate getrennt den Mittelwert von B′ und D."}),
     choice("turn","Von E nach C",{
       turn:"2 nach rechts und 4 nach unten. Das ist eine Vierteldrehung des Wegs ED im Uhrzeigersinn.",
       mirror:"4 nach links und 2 nach unten. Das ist eine halbe Drehung.",
       other:"2 nach links und 4 nach oben. Das ist eine Vierteldrehung gegen den Uhrzeigersinn."},"turn",{wrong:"Vergleiche C(10 | 0) mit der Mitte E(8 | 4)."}),
     choice("same","Warum ist CD = CB′?",{
       center:"E ist die Mitte. Das allein reicht für jeden Punkt C.",
       normal:"C liegt auf der Mittelsenkrechten von B′D und hat daher denselben Abstand zu beiden Endpunkten."},"normal",{wrong:"Was zeigt die Vierteldrehung zusätzlich zur Halbierung?"})],
   hint:"Zeichne die Mitte E. Prüfe, ob die Strecke von E nach C senkrecht auf der Geraden B′D steht.",
   solution:"E(8 | 4) halbiert B′D. Die Vierteldrehung führt ED in EC über, also gilt EC ⟂ B′D. Daher liegt C auf der Mittelsenkrechten von B′D und CD = CB′."},
  {tag:"Gegenbeweis",title:"Welche Richtung scheitert?",question:"Vergleiche die beiden geforderten Verhältnisse und prüfe die Folgerung.",
    paint:s=>figure(s,1),paper:"linen",alt:alt+" Die Mittelsenkrechte von B′D geht durch C.",
    fields:[number("along","OC / OA",2,{wrong:"Teile 10 durch 5."}),number("across","CD / AB",2,{wrong:"Ersetze CD durch das gleich lange CB′. Welcher Streckfaktor erzeugte CB′?"}),
      choice("logic","Dein Urteil",{
        both:"Die gleichen Verhältnisse beweisen die Parallelität von CD und AB.",
        back:"Die Umkehrung ist widerlegt. Die einzige Parallele durch C führt zu B′, und D liegt nicht auf ihr.",
        direct:"Das Beispiel widerlegt den zweiten Strahlensatz selbst."},"back",
        {wrong:"Der Satz geht von Parallelen aus. Für den Rückweg musst du zeigen, dass die Verhältnisse stimmen, obwohl CD nicht parallel zu AB ist."})],
    solution:"OC/OA = 2 und CD/AB = CB′/AB = 2. Die Parallele durch C schneidet den Strahl OB in B′. Weil D ≠ B′ ist, kann CD nicht diese Parallele sein. Die Umkehrung des zweiten Strahlensatzes ist damit im Allgemeinen falsch."}],
  ending:"Das zweite Längenverhältnis auf den Strahlen wäre hier OD/OB = 6. Der erste Strahlensatz hätte also schon vor der Rechnung gewarnt."});
