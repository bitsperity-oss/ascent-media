import { exercise } from "../../shared/math/tasks/exercise.js";
import { crossLines } from "../../shared/math/tasks/cross-lines.js";
import { point } from "../../shared/math/tasks/coordinates.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { plane } from "../../shared/math/models/plane.js";
import { reciprocal } from "../../shared/math/models/reciprocal.js";
import { hyperbola,guides } from "../../shared/math/view/reciprocal.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { label,line,dot } from "../../shared/math/view/draw.js";
import { notation,frac } from "../../shared/math/view/notation.js";

const g=plane([-2,8],[-1,5],[64,83,576,270]),f=reciprocal(1,3,2);
const lines=crossLines({
  alt:"Leeres Koordinatensystem. Gestrichelte Linien zum Verschieben.",grid:g,paper:"meadow",
  x:{key:"h",label:"Senkrechte",min:-1,max:7,start:1},y:{key:"v",label:"Waagerechte",min:0,max:4,start:1},
  overlay({ctx,p,model}){
    if(model.done){
      hyperbola(ctx,p,g,f);
      dot(ctx,...g.point(3,2),8,p.glow,p.ink,3);
    }
  }});
const full=plane([-1,7],[-2,6],[51,48,420,301]);
exercise({lead:"f(x) = 2 + 1/(x − 3). Welche zwei Geraden geben den Ästen dieser verschobenen Hyperbel ihre Richtung?",
  decoration:false,steps:[
    {tag:"Asymptoten",title:"Setze beide Asymptoten",question:"Ziehe die Griffe oder nutze die Regler. Trage zusätzlich das Zentrum der Punktsymmetrie ein. Gehört es zum Graphen?",
     widget:lines,
     fields:[
       point("center","Zentrum M",[3,2],{wrong:(_,i)=>i?"Wohin nähert sich f für sehr große Eingaben?":"Welche Eingabe macht den Nenner null?"}),
       choice("on","Liegt M auf der Kurve?",{yes:"Ja, weil es das Zentrum ist.",no:"Nein, seine erste Koordinate ist nicht erlaubt."},"no",{wrong:"Setze die erste Koordinate des Zentrums in den Nenner ein."})],
     validate:({h=1,v=1},record)=>{
       if(record.last.pending!==-1)return;
       if(h===2&&v===3)return "Beide Zahlen kommen vor. Die Senkrechte legt eine x-Koordinate fest. Die Waagerechte legt eine Höhe fest.";
       if(h!==3)return "Verschiebe die Senkrechte zur gesperrten Stelle. Nahe dieser Zahl ist der Kehrwert dem Betrag nach beliebig groß.";
       if(v!==2)return "Für große |x| geht der Bruch gegen null. Welcher Summand bleibt?";
     },
     hint:"Beide Asymptoten gehen durch das gesuchte Zentrum. Betrachte den Nenner für die senkrechte und den Summanden vor dem Bruch für die waagerechte Gerade.",
     solution:"x = 3 ist der Pol. Je näher x an 3 liegt, desto größer wird |1/(x − 3)|. Für |x| gegen unendlich verschwindet dieser Abstand zur Geraden y = 2. Die Geraden schneiden sich in M(3 | 2). Bei x = 3 gibt es keinen Funktionswert."},
    {tag:"Mitte",title:"Zwei Schritte nach beiden Seiten",question:"Setze x = 1 und x = 5 ein. Berechne beide Höhen und die Höhe des Mittelpunkts ihrer Verbindung. Was ändert sich bei einem beliebigen Abstand d > 0?",
     paper:"tide",alt:"M ist der Schnittpunkt der Asymptoten. Zwei Eingabemarken liegen je zwei Einheiten links und rechts von x = 3.",
     paint({ctx,p,model}){
       coordinateWindow(ctx,p,full);
       guides(ctx,p,full,3,2);
       if(model.done){
         hyperbola(ctx,p,full,f);
         line(ctx,[full.point(1,f.at(1)),full.point(5,f.at(5))],p.ink,3);
       }
       for(const x of [1,5]){
         const h=model.done?f.at(x):0;
         if(model.done)line(ctx,[full.point(x,0),full.point(x,h)],p.other,2,[5,6]);
         dot(ctx,...full.point(x,h),8,p.glow,p.other,3);
       }
       dot(ctx,...full.point(3,2),7,p.mark,p.ink,2.4);
       label(ctx,"M",full.x(3)-19,full.y(2)-22,{size:23,color:p.ink});
       for(const [i,s] of ["−","+"].entries()){
         const y=77+i*174;
         notation(ctx,p,["f(3 "+s+" d)"],618,y,{size:34});
         notation(ctx,p,model.done?["2",s,frac(1,"d")]:"?",618,y+75,{size:33,ink:p.other});
       }
     },
     fields:[number("l","f(1)","3/2",{wrong:"Eins minus drei ist −2. Addiere den Kehrwert davon zu 2."}),
       number("r","f(5)","5/2",{wrong:"Fünf minus drei ist 2. Addiere 1/2."}),
       number("mid","Mittlere Höhe",2,{wrong:"Addiere beide Höhen und halbiere die Summe."}),
       choice("general","Für welches d > 0 bleibt der Mittelpunkt M?",{one:"Nur bei d = 2",all:"Für alle, denn −1/d und +1/d heben sich auf.",none:"Für keines, denn M ist ausgeschlossen."},"all",{wrong:"Der Mittelpunkt gehört zur Verbindungsstrecke. Er muss kein Punkt des Graphen sein."})],
     hint:"Schreibe die beiden Eingaben als 3 − d und 3 + d. Nach dem Abziehen von drei bleiben entgegengesetzte Nenner.",
     solution:"f(1) = 1,5 und f(5) = 2,5. Der Mittelpunkt ist ((1 + 5)/2 | (1,5 + 2,5)/2) = (3 | 2). Allgemein liegen die Höhen bei 2 − 1/d und 2 + 1/d. Mit den Eingaben mitteln sich auch die Höhen für jedes d > 0 zum Zentrum."}
 ]});
