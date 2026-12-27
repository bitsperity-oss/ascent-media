import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { coordinates,point } from "../../shared/math/tasks/coordinates.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { chord } from "../../shared/math/models/chord.js";
import { plane,interpolate } from "../../shared/math/models/plane.js";
import { label,dot,line } from "../../shared/math/view/draw.js";
import { segmentMarks,arc } from "../../shared/math/view/geometry.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { vertex } from "../../shared/math/view/construction.js";

const g=plane([-6,6],[-4,8],[42,41,650,304],true);
const route=chord([216,201],157,180,{start:23}).at(244);
const A=g.point(-4,-1),B=g.point(4,5),C=g.point(-4,5),O=interpolate(A,B,.5);
exercise({decoration:false,lead:"Drei verschiedene Punkte A, B und C liegen auf einer Kreislinie. Der Blickwinkel ACB ist genau 90°. Über den Mittelpunkt wurde bisher nichts gesagt.",
 steps:[{tag:"Richtung",title:"Was folgt aus den 90°?",question:"Welches Maß hat der Bogen AB ohne C? Wähle die Schlussrichtung, die den Mittelpunkt jetzt begründet.",
   widget:reveal({paper:"tide",duration:4,alt:"C sieht die Strecke AB unter einem rechten Winkel.",
     explain:"Der Gegenbogen ist ein Halbkreis. AB geht durch O und die beiden Hälften OA und OB sind gleich lang.",
     paint({ctx,p,m,model}){
       const {A,B,C,O,r}=route;
       dot(ctx,...O,r,null,p.ink,2.1);
       line(ctx,[A,C,B],p.other,4);line(ctx,[A,B],p.mark,3);
       rightMark(ctx,p,A,C,B,{size:23,ink:p.ink});
       for(const [a,t,offset] of [[A,"A",[21,-13]],[B,"B",[-21,13]],[C,"C",[-13,25]]])vertex(ctx,p,a,t,{offset});
       label(ctx,"∠ACB = 90°",566,120,{color:p.other,size:36});
       if(model.show){
         arc(ctx,O,r,-23*Math.PI/180,-(23+180*m.range(0,2.2))*Math.PI/180,p.mark,6);
         if(m.t>2.2){
           vertex(ctx,p,O,"O",{offset:[-9,-27]});
           for(const a of [A,B])segmentMarks(ctx,O,a,p.mark,1,10);
           label(ctx,"OA = OB",566,260,{color:p.mark,size:37});
         }
       }
     }}),
   fields:[number("arc","Gegenbogen",180,{unit:"°",wrong:"Verdopple den Umfangswinkel."}),
     choice("proof","Begründung",{direct:"Wenn AB ein Durchmesser ist, folgt ein rechter Winkel. Damit ist die Aufgabe schon erledigt.",back:"Der rechte Winkel erzwingt einen Halbkreis gegenüber. Also ist AB ein Durchmesser und O seine Mitte.",perp:"O liegt immer in der Mitte der längeren Kathete."},"back",{wrong:"Du kennst den Winkel und suchst den Durchmesser. In welcher Richtung musst du schließen?"})],
   hint:"Der Satz des Thales geht vom Durchmesser zum rechten Winkel. Für die andere Richtung kannst du den Umfangswinkelsatz benutzen.",
   solution:"Der Bogen ohne C misst 2 · 90° = 180°. Also liegen A und B einander gegenüber. Die Strecke AB ist ein Durchmesser und ihr Mittelpunkt ist der Kreismittelpunkt. Das ist die Umkehrung des Satzes von Thales."},
 {tag:"Kreismitte",title:"Ein schräger Durchmesser",question:"A(−4 | −1), B(4 | 5), C(−4 | 5). Setze O im Raster oder gib die Koordinaten ein. Bestimme den Radius und erkläre, warum der Durchmesser gerade AB ist.",
  widget:coordinates({grid:g,targets:[{id:"o",name:"O",offset:[19,16]}],axes:{dx:2,dy:2},
    alt:"Das Dreieck hat die Ecke C links oben. CA verläuft senkrecht und CB waagerecht. A liegt bei (−4 | −1), B bei (4 | 5).",
    underlay({ctx,p,model}){
      if(model.done)dot(ctx,...O,5*g.sx,null,p.other,3.8);
      line(ctx,[A,C,B],p.ink,3);line(ctx,[A,B],p.other,4);
      rightMark(ctx,p,A,C,B,{size:17});
      for(const [q,n,offset] of [[A,"A",[-15,18]],[B,"B",[18,-17]],[C,"C",[-19,-19]]])vertex(ctx,p,q,n,{offset});
      label(ctx,"CA = 6",128,174,{size:26,color:p.ink});
      label(ctx,"CB = 8",128,227,{size:26,color:p.ink});
    }}),
  fields:[point("o","Mitte O",[0,2],{wrong:"Bilde für jede Koordinate von A und B den Mittelwert. Die y-Werte sind −1 und 5."}),
    number("radius","Radius",5,{wrong:"Mit den Katheten 6 und 8 findest du erst den Durchmesser. Halbiere ihn."}),
    choice("which","Warum AB?",{right:"CA ist senkrecht zu CB. AB liegt dem rechten Winkel gegenüber.",axes:"AB schneidet beide Koordinatenachsen.",length:"Jede längste Seite jedes Dreiecks ist ein Durchmesser."},"right",{wrong:"Begründe zuerst die 90° bei C. Ein langer Abschnitt allein reicht nicht."})],
  hint:"C teilt mit A die x-Koordinate und mit B die y-Koordinate. Prüfe den Abstand von deiner Mitte zu jeder Ecke.",
  solution:"Der rechte Winkel liegt bei C. AB hat die Länge √(6² + 8²) = 10. Seine Mitte ist O(0 | 2), der Radius ist 5. Von O unterscheiden sich die Koordinaten aller drei Punkte betragsmäßig um 4 und 3."}]});
