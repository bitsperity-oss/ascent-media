import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { gauge } from "../../shared/math/tasks/gauge.js";
import { basin } from "../../shared/math/models/basin.js";
import { Fraction } from "../../shared/math/core/numbers.js";
import { sectionView,elevation } from "../../shared/math/view/basin.js";
import { line,label } from "../../shared/math/view/draw.js";
import { linear } from "../../shared/math/core/motion.js";

const cup=basin("cone",6,12),y=342,height=264;
const marks=[{key:"one",name:"A",start:2,n:1},{key:"eight",name:"B",start:10,n:8}];
const views=[158,602].map(x=>elevation(cup,{x,y,height}));
const ruler=gauge({marks,max:12,y,height,duration:4.7,paper:"linen",
  alt:"Zwei Ansichten derselben Schale links und rechts von einer Skala von 0 bis 12 cm. A steht für 1/27 und B für 8/27 des Inhalts.",
  draw({ctx,p,m,model},positions){
    for(const [i,{value,ink,x:X,y:Y}] of positions.entries()){
      const {x}=views[i],{name,n}=marks[i];
      const s=views[i].cut(value/12);
      const u=cup.fill(n/27*m.range(.1,4.2,linear)).u;
      sectionView(ctx,p,views[i],u,{marks:m.range(4.2,4.6)});
      line(ctx,[[X,Y],[i?s.right[0]:s.left[0],Y]],ink,3.8,[7,5]);
      line(ctx,[s.left,s.right],ink,3.8);
      label(ctx,name+"    "+n+"/27",x,34,{color:ink,size:32});
      label(ctx,model.done?"r = "+s.r+" cm":value+" cm",x,377,{color:p.ink,size:26});
    }
  }});
function validate(v){
  for(const {key,name,start,n} of marks){
    const t=new Fraction(v[key]??start,12),q=cup.share(t);
    if(!q.equals(new Fraction(n,27)))return "Dein Strich "+name+" ergibt den Volumenanteil "+q+". Welche Zahl ergibt hoch drei genau "+n+"/27?";
  }
}
exercise({decoration:false,lead:"Die gerade Kegelschale ist 12 cm hoch. Ihr oberer Radius beträgt 6 cm. Die Spitze zeigt nach unten. Beide Bilder zeigen dieselbe Schale.",
 steps:[{tag:"Eichen",title:"Zwei Striche vor dem Eingießen",
   question:"Setze A für 1/27 und B für 8/27 des ganzen Volumens. Ziehe die Kreise am Holz oder benutze die Regler. Wie hoch liegt B über A?",
   widget:ruler,validate,
   fields:[number("gap","Höhenunterschied",4,{unit:"cm",wrong:"Berechne zuerst die beiden Höhen von der Spitze aus. Subtrahiere dann die kleinere von der größeren."})],
   hint:"Zerlege 27 in 3 · 3 · 3. Suche zwei Brüche, deren dritte Potenzen 1/27 und 8/27 sind. Multipliziere jeden Höhenanteil mit 12 cm.",
   solution:"(1/3)³ = 1/27 und (2/3)³ = 8/27. Daher liegt A bei 4 cm und B bei 8 cm. Der Abstand beträgt 4 cm."},
 {tag:"Kontrolle",title:"Ein zweiter Weg über den Radius",question:"Vergleiche für beide Füllungen den kleinen mit dem großen Achsenschnitt. Wie groß sind die Radien an A und B? Erkläre damit das Achtfache des Inhalts.",
  paper:"tide",alt:"In zwei Achsenschnitten sind die ähnlichen rechtwinkligen Dreiecke zu 4 und 8 cm Höhe hervorgehoben.",
  paint({ctx,p}){
    for(const [i,u] of [1/3,2/3].entries()){
      const v=elevation(cup,{x:i?568:192,y,height});
      const s=sectionView(ctx,p,v,u,{ratio:1,labels:1,marks:1});
      label(ctx,"AB"[i]+"    h = "+s.h+" cm",v.x,375,{color:p.ink,size:27});
    }
  },
  fields:[number("a","Radius bei A",2,{unit:"cm",wrong:"Im großen Dreieck ist der Radius halb so groß wie die Höhe. Verwende dieselbe Proportion bei A."}),
    number("b","Radius bei B",4,{unit:"cm",wrong:"Die Höhe verdoppelt sich von A zu B. Was geschieht mit der Länge des Radius?"}),
    choice("why","Von A zu B",{two:"Doppelte Höhe bedeutet doppelten Inhalt.",four:"Der Radius verdoppelt sich. Damit ist der Inhalt viermal so groß.",eight:"Doppelter Radius gibt die vierfache Fläche. Die doppelte Höhe liefert einen weiteren Faktor 2."},"eight",
      {wrong:"Vergleiche die beiden Produkte aus Kreisfläche und Höhe. Das Drittel kürzt sich heraus."})],
  hint:"Die waagerechten Strecken sind parallel. Wegen der ähnlichen Dreiecke gilt r/h = 6/12. Vergleiche dann πr²h/3.",
  solution:"r = h/2. Die Radien sind 2 und 4 cm. Bei A sind es 16π/3 cm³, bei B 128π/3 cm³. Für doppelte Höhe ergibt sich also das achtfache Volumen."}]});
