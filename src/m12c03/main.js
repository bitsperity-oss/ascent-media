import { exercise } from "../../shared/math/tasks/exercise.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { plane } from "../../shared/math/models/plane.js";
import { vertexForm } from "../../shared/math/models/quadratic.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { line,dot,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { frac,pow,parens } from "../../shared/math/view/notation.js";
import { mathLines } from "../../shared/math/view/math-lines.js";

const g=plane([-3,5],[-6,14],[79,31,535,319]);
const f=a=>vertexForm(a,1,2);
const fit=handles({paper:"linen",alt:"S liegt bei (1 | 2), das Ziel P bei (3 | 10). Die goldene Marke auf der Kurve steht senkrecht über oder unter x = 3.",
  controls:[{key:"k",label:"Faktor a",start:2,min:-8,max:12,format:k=>decimal(k/4)}],axes:"y",
  points:({k})=>[{at:g.point(3,k+2),pick:(x,y)=>({k:g.model(x,y)[1]-2})}],
  describe:({k})=>"Die Marke liegt bei Höhe "+(2+k)+(k===0?". Die Kurve ist eine Gerade.":"."),
  paint({ctx,p,model}){
    const {k}=model.positions;
    coordinateWindow(ctx,p,g,{dy:2});
    const [u,v]=g.point(3,k+2);
    line(ctx,[g.point(3,14),g.point(3,-6)],p.other,2,[7,7]);
    if(k)parabola(ctx,p,g,f(k/4),{axis:true});
    else line(ctx,[g.point(-3,2),g.point(5,2)],p.other,4);
    dot(ctx,...g.point(1,2),8,p.other,p.paper,2);
    label(ctx,k?"S":"a = 0",g.x(1)+20,g.y(2)+(k<0?-25:15),{color:p.ink,size:23,align:"left"});
    dot(ctx,...g.point(3,10),17,null,p.ink,3);
    dot(ctx,u,v,11,p.glow,p.ink,2.4);
    label(ctx,"P (3 | 10)",632,g.y(10),{align:"left",size:24,color:p.ink});
  }});
exercise({decoration:false,lead:"Alle Parabeln dieser Schar haben den Scheitel S (1 | 2). Es gilt fₐ(x) = a(x − 1)² + 2 mit reellem a ≠ 0. Der Regler zeigt einen Ausschnitt der möglichen Werte.",
  steps:[{tag:"Festlegen",title:"Triff den Ring bei P",
    question:"Zieh die Marke bei x = 3 in den Ring um P (3 | 10) oder stelle den Regler ein. Welche Zahl steht nach dem Einsetzen vor a? Gib auch die gefundene Funktionsgleichung als Term in x an.",
    widget:fit,validate:({k=2})=>k===8?null:k===0?"a = 0 lässt die Parabel zu einer Konstanten werden.":"Die Marke liegt bei "+(2+k)+". Die Höhe soll 10 sein.",
    fields:[number("factor","Faktor vor a in fₐ(3)",4,{wrong:"Erst 1 von 3 abziehen. Dann die gesamte Differenz quadrieren."}),
      term("result","fₐ(x) für den Treffer","x","2(x-1)^2+2",{wrong:"Setze den gefundenen Wert nur für a ein. Der Scheitel muss bei (1 | 2) bleiben."})],
    hint:"Die waagerechte Entfernung vom Scheitel ist 2. Die Änderung der Höhe beträgt 8. Durch welches Quadrat musst du 8 teilen?",
    solution:"10 = a(3 − 1)² + 2 = 4a + 2 liefert a = 2. Also f₂(x) = 2(x − 1)² + 2 = 2x² − 4x + 4. Der Scheitel allein hätte für a jeden Wert außer null zugelassen."},
  {tag:"Spiegelung",title:"Die Öffnung wechselt",
    question:"Setze a = −½. Welche reellen Nullstellen hat diese Funktion? Trenne sie mit einem Semikolon. Was bleibt beim Wechsel von a = 2 zu a = −½ gleich?",
    alt:"Die Kurven mit a = 2 und a = −½ im gleichen Koordinatensystem.",paper:"meadow",
    paint({ctx,p,model}){
      const grid=plane([-3,5],[-6,6],[97,36,564,308]);
      coordinateWindow(ctx,p,grid,{dy:2});
      parabola(ctx,p,grid,f(2),{ink:p.other,dash:[8,8]});
      parabola(ctx,p,grid,f(-.5),{vertex:true,zeros:model.done,axis:true});
    },
    fields:[solutionSet("roots","Nullstellen",f(-.5).intersections(),{domain:"R",wrong:"Löse (x − 1)² = 4. Beide Abstände von der Achse x = 1 sind möglich."}),
      choice("same","Unverändert",{flat:"Die Breite in einer Einheit Abstand zur Scheitelhöhe",fixed:"Die Symmetrieachse und der Scheitelpunkt",min:"Die kleinste Höhe"},"fixed",{wrong:"Vergleiche Öffnungsrichtung, Betrag des Streckfaktors und die Verschiebung."})],
    hint:"Stelle zuerst die Höhe auf null. Multipliziere danach die Gleichung mit −2 und isoliere das Quadrat.",
    solution:"(x − 1)² = 4 führt zu x − 1 = −2 oder 2. Die Nullstellen −1 und 3 liegen symmetrisch zu x = 1. S bleibt fest und wird zum Hochpunkt. Der kleinere Betrag von a macht die Parabel breiter."},
  {tag:"Alle reellen a",title:"Kein Bild reicht so weit",
    question:"Wie viele reelle Nullstellen gibt es für jedes positive und für jedes negative a? Begründe die Anzahl auch für Faktoren, deren Nullstellen außerhalb des Bildes liegen.",
    paper:"tide",alt:"Die Gleichung fₐ(x) = 0 wird nach dem Quadrat von x minus eins umgestellt.",
    paint({ctx,p,m}){
      const square=pow(parens("x − 1"),2);
      mathLines(ctx,p,m,[[0,["a",square," + 2 = 0"]],[0,["a",square," = −2"]],[0,[square," = ",frac("−2","a")]]],{size:49});
    },
    fields:[number("pos","Anzahl für a > 0",0,{wrong:"Kann ein reelles Quadrat negativ sein?"}),
      number("neg","Anzahl für a < 0",2,{wrong:"Ist −2/a positiv, gibt es zwei verschiedene Vorzeichen beim Wurzelziehen."}),
      choice("reason","Welche Begründung trägt?",{only:"Jede Parabel mit Achse x = 1 hat zwei Nullstellen.",sign:"Nur bei negativem a ist −2/a positiv. Dann sind zwei entgegengesetzte Werte von x − 1 möglich.",hit:"a = 0 ergibt genau eine Nullstelle, weil das Quadrat wegfällt."},"sign",{wrong:"Behalte die Höhe 2 im Blick. Prüfe, ob −2/a jemals null werden kann."})],
    hint:"Eine Berührung würde −2/a = 0 verlangen. Probiere a = 100 und a = −0,001, bevor du allgemein entscheidest.",
    solution:"Für a > 0 liegt der Tiefpunkt bereits über null. Für a < 0 ergeben sich x = 1 ± √(−2/a), also zwei verschiedene Stellen. Eine einzige gibt es in dieser Schar nie. Beim ausgeschlossenen Wert a = 0 bliebe die konstante Funktion 2 ohne Nullstelle und ohne eindeutigen Scheitel."}]});
