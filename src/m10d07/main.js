import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { polynomialWith } from "../../shared/math/tasks/polynomial.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { plane } from "../../shared/math/models/plane.js";
import { gravel } from "../../shared/math/material/gravel.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { curve } from "../../shared/math/view/plot.js";
import { dot,line,label,box } from "../../shared/math/view/draw.js";
import { notation,pow,parens } from "../../shared/math/view/notation.js";

const f=schoolPolynomial("(x + 1)^2(x - 3)^3");
const g=plane([-2,4.2],[-45,42],[0,0,760,400]),creek=gravel(g,f);
const zeros=[[-1,2],[3,3]];
exercise({decoration:false,lead:"Wir entwerfen ein Profil für den Rand einer Flussaue. x ist die waagerechte Koordinate in m, y der Höhenunterschied zur Wasserlinie in cm. Wir verwenden ein Polynom kleinsten Grades mit Leitkoeffizient 1.",
 steps:[
 {tag:"Bedingungen",title:"Wie niedrig darf der Grad sein?",question:"Bei x = −1 soll der Graph die Wasserlinie berühren, ohne die Seite zu wechseln. Bei x = 3 soll die Nullstelle genau dreifach sein. Bestimme die kleinste zulässige Vielfachheit links und den kleinsten Gesamtgrad. Begründe die Untergrenze.",
   paper:"linen",alt:"Links eine Berührung bei minus eins, rechts ein Durchgang mit dreifacher Nullstelle bei drei. Die Form zwischen den beiden Stellen ist offen.",
   paint({ctx,p}){
     const y=187;
     line(ctx,[[52,y],[707,y]],p.other,3.8,[9,8]);
     for(const [i,x] of [180,580].entries()){
       const n=i?3:2;
       const path=Array.from({length:101},(_,j)=>{
         const u=(j-50)/50;
         return [x+96*u,y+(i?-1:1)*84*u**n];
       });
       line(ctx,path,p.mark,5);
       dot(ctx,x,y,8,p.glow,p.ink,3);
       label(ctx,i?"dreifach":"Berührung",x,52,{color:p.ink,size:33,face:"Fraunces"});
       label(ctx,i?"x = 3":"x = −1",x,330,{color:p.ink,size:34});
     }
     label(ctx,"?",380,251,{size:50,color:p.other});
   },
   fields:[number("left","Kleinste Vielfachheit bei −1",2,{wrong:"Ohne Wechsel brauchst du eine positive gerade Vielfachheit."}),
    number("deg","Kleinster Grad",5,{wrong:"Die Faktoren zu verschiedenen Nullstellen sind voneinander verschieden. Addiere ihre Vielfachheiten."}),
    choice("bound","Grund",{same:"Die höchste der beiden Vielfachheiten genügt, weil man die Faktoren wiederverwenden kann.",product:"Für jede Stelle sind eigene Linearfaktoren nötig. Im Produkt addieren sich die Grade.",two:"Zwei Stellen benötigen immer nur eine Parabel."},"product",
     {wrong:"Ein einzelner Linearfaktor kann nicht bei −1 und bei 3 zugleich verschwinden."})],
   hint:"Der Faktor zur linken Stelle muss mindestens zweimal vorkommen. Zur rechten gehören drei weitere lineare Faktoren.",
   solution:"Eine Berührung ohne Vorzeichenwechsel verlangt eine gerade positive Vielfachheit, mindestens 2. Die zweite Stelle verlangt genau 3. Zusammen erzwingen die verschiedenen Faktoren mindestens Grad 5."},
 {tag:"Entwurf",title:"Gib dein Polynom an",question:"Kombiniere die beiden Bedingungen mit dem Leitkoeffizienten 1. Du kannst dein Polynom als Produkt oder ausmultipliziert eingeben. Verwende ^ für hoch. Berechne auch die Höhe an der Messstation x = 0.",
  paper:"tide",alt:"Die Marken liegen auf der Wasserlinie. Nach der Lösung erscheint das vollständige Profil mit dem Messpunkt bei null.",
  paint({ctx,p,model}){
    const q=plane([-2,4.2],[-40,40],[83,59,607,249]);
    coordinateWindow(ctx,p,q,{dy:20,size:23});
    if(model.done){
      curve(ctx,q,f.value,p.mark,{width:5});
      dot(ctx,...q.point(0,-27),6,p.other);
    }
    for(const x of [-1,3])dot(ctx,...q.point(x,0),8,p.glow,p.ink,3);
    label(ctx,"x in m   ·   y in cm",380,369,{color:p.ink,size:27});
  },
  fields:[polynomialWith("rule","f(x)",{zeros,lead:1,degree:5}),
    number("sample","f(0)",String(f.exact(0)),{unit:"cm",wrong:"Bei x = 0 hat der erste Linearfaktor den Wert 1, der zweite den Wert −3. Behalte das Vorzeichen beim Potenzieren."})],
  hint:"Ein Faktor für die Nullstelle −1 lautet x + 1. Wiederhole ihn zweimal. Multipliziere mit der dritten Potenz des Faktors zur Stelle 3.",
  solution:"f(x) = (x + 1)²(x − 3)³. Der führende Term ist x⁵. Es gilt f(0) = 1² · (−3)³ = −27. Die Messstation liegt in diesem Modell 27 cm unter der Wasserlinie."},
 {tag:"Probe",title:"Stimmen die Seiten der Wasserlinie?",question:"Berechne f(−1,5), f(2) und f(4). Vergleiche mit der vorigen Messstation bei x = 0. Warum ist der Entwurf unter den vorgegebenen Bedingungen der einzige?",
  paper:"night",alt:"Das Profil berührt die Wasserlinie von unten und steigt erst nach dem zweiten Kontakt darüber.",
  paint({ctx,p}){
    creek(ctx);
    for(const x of [-1,3]){
      dot(ctx,...g.point(x,0),8,p.mark,p.ink,2.4);
      box(ctx,g.x(x)-69,54,138,53,"#0c2829e3",9);
      label(ctx,x===3?"x = 3":"x = −1",g.x(x),82,{size:29,color:p.ink});
    }
  },
  fields:[number("l","f(−1,5)",String(f.exact(-1.5)),{unit:"cm",wrong:"Das Quadrat von −0,5 ist 1/4. Multipliziere mit (−4,5)³."}),
    number("m","f(2)",-9,{unit:"cm",wrong:"Das Quadrat ist 9. Die dritte Potenz von −1 ist −1."}),
    number("r","f(4)",25,{unit:"cm",wrong:"Bei x = 4 ist der zweite Faktor eins."}),
    choice("unique","Eindeutigkeit",{any:"Schon die Lage der Nullstellen legt jedes Polynom fest.",monic:"Alle fünf nötigen Faktoren sind festgelegt. Bei Grad 5 bleibt nur ein konstanter Vorfaktor. Die Normierung legt ihn auf 1 fest.",many:"Ich darf jeden beliebigen positiven Faktor vor das Produkt setzen."},"monic",{wrong:"Eine Streckung würde die Nullstellen erhalten. Welche Bedingung verhindert sie?"})],
  hint:"Die Werte vor und nach −1 sollen beide negativ sein. Vergleiche dann das Vorzeichen bei 2 mit dem bei 4. Prüfe, ob ein weiterer Faktor noch Platz im Grad hat.",
  solution:"f(−1,5) = −22,78125, f(0) = −27 und f(2) = −9. Die linke Nullstelle ist eine Berührung von unten. f(4) = 25 zeigt die andere Seite nach dem Durchgang bei 3. Bei Grad 5 enthält das Produkt bereits alle fünf Linearfaktoren. Der Leitkoeffizient bestimmt den verbleibenden konstanten Faktor."},
 {tag:"Neue Messung",title:"Eine Bedingung wird ersetzt",question:"Nun ersetzen wir die Normierung durch den Messwert g(0) = −54 cm. Kontakte und Minimalgrad bleiben. Gib die neue Funktion an. Wie hoch liegt der Rand bei x = 4?",
  paper:"linen",alt:"Ein unbekannter Faktor k steht vor dem Produkt aus x plus eins zum Quadrat und x minus drei hoch drei.",
  paint({ctx,p,model}){
    notation(ctx,p,["g(x)","=",model.done?"2":"k","·",pow(parens("x + 1"),2),pow(parens("x − 3"),3)],380,127,{size:44,width:671});
    notation(ctx,p,["g(0)","=","−54"],380,281,{size:49,ink:p.mark});
  },
  fields:[polynomialWith("changed","g(x)",{zeros,degree:5,values:[[0,-54]],name:"g"}),
    number("height","g(4)",50,{unit:"cm",wrong:"Multipliziere f(4) mit dem Quotienten aus neuer und alter Höhe bei null."})],
  hint:"Schreibe g(x) = k · f(x) und löse −27k = −54.",
  solution:"g(x) = 2(x + 1)²(x − 3)³. Die Verdopplung ändert die Vielfachheiten nicht. Der Leitkoeffizient beträgt jetzt 2 und der neue Wert bei 4 beträgt 50 cm. Das Modell beschreibt den gewählten Ausschnitt, keine beliebig weite Fortsetzung des Geländes."}
 ]});
