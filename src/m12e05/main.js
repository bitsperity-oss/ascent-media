import { exercise } from "../../shared/math/tasks/exercise.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { plane } from "../../shared/math/models/plane.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { accumulation } from "../../shared/math/models/primitive.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { integralLine,integral,evaluateAt } from "../../shared/math/view/integral.js";
import { dot,line,label,group } from "../../shared/math/view/draw.js";
import { pow,notation,sub } from "../../shared/math/view/notation.js";

const g=plane([-3,3],[-4,6],[82,43,588,261]);
const f=schoolPolynomial("2x");
function profiles(ctx,p,k){
  coordinateWindow(ctx,p,g,{yTitle:"y",dy:2});
  curve(ctx,g,x=>x*x+k,p.mark,{width:5});
  if(k<=0)for(const x of new Set([-Math.sqrt(-k),Math.sqrt(-k)]))
    dot(ctx,...g.point(x,0),8,p.glow,p.ink,2.4);
}
exercise({decoration:false,lead:"Leas Vermutung für f(t) = 2t auf ℝ lautet „G(x) = x² + 1 hat die richtige Ableitung. Also gibt es einen festen reellen Start a, von dem aus das Integral bis x für jedes x genau G(x) liefert.“",
  steps:[{tag:"Urteil",title:"Reicht die Ableitung?",
    question:"Prüfe beide Teile der Vermutung. Welchen Wert hätte das Integral bei x = a? Entscheide, ob die Kurve diesen Wert überhaupt erreichen kann.",
    ...sealed({alt:"Für festes a soll das Integral von 2t mit den Grenzen a und x gleich x² + 1 sein.",
      explain:"Die Parabel hat ihr Minimum bei (0 | 1). Die gesamte Kurve liegt oberhalb der Achse.",
      paper:"linen",paint({ctx,p,m,model}){
        if(!model.open){
          notation(ctx,p,["G(x) =",pow("x",2),"+ 1"],380,100);
          integralLine(ctx,p,[integral("a","x","2t","t",p.other),"= G(x) ?"],380,264);
        }else{
          profiles(ctx,p,1);
          group(ctx,{opacity:m.range(0,1.8)},()=>{
            line(ctx,[g.point(0,0),g.point(0,1)],p.ink,5);
            dot(ctx,...g.point(0,1),8,p.glow,p.ink,3);
            label(ctx,"Minimum 1",380,366,{size:31,color:p.mark});
          });
        }
      }}),
    fields:[number("zero","Integral bei x = a",0,{wrong:"Bei gleichen Grenzen bleibt kein Streifen übrig."}),
      choice("verdict","Leas Schluss",{yes:"Die Ableitung stimmt. Daher gibt es auf jeden Fall eine passende Untergrenze.",derivative:"Schon die Ableitung stimmt nicht, weil beim Ableiten die 1 stehen bleibt.",low:"Die Ableitung stimmt. Aber G(x) ≥ 1 verhindert den nötigen Startwert."},"low",
        {wrong:"Vergleiche G(a) = a² + 1 mit dem Integral von a bis a. Wie klein kann ein reelles Quadrat sein?"})],
    hint:"Man kann die Vermutung an einem einzigen, besonders gewählten x prüfen. Probiere den Start selbst.",
    solution:"G′(x) = 2x ist richtig. Die Integralfunktion hätte aber bei a den Wert null. G(a) = a² + 1 ist für jedes reelle a mindestens 1. Es fehlt eine Nullstelle."},
  {tag:"Bedingung",title:"Rechne mit einem offenen Start",
    question:"Setze beide Grenzen in die Stammfunktion t² ein. Gib die Integralfunktion als Term in x und a an. Welchen Wert müsste a² haben, um G zu erhalten?",
    paper:"tide",alt:"Die Klammer t² ist an x und a auszuwerten.",
    paint({ctx,p}){
      integralLine(ctx,p,[[sub("A","a"),"(x) ="],integral("a","x","2t","t"),"=",evaluateAt("a","x",pow("t",2),p.mark)],380,142);
      notation(ctx,p,[sub("A","a"),"(x) =",pow("x",2),"+ 1 ?"],380,303,{size:41});
    },
    fields:[expression("A","Integral von a bis x","x²-a²",{symbols:["x","a"],wrong:"Ziehe den Wert an der unteren Grenze ab. Die Klammer ist die Differenz zweier Quadrate."}),
      number("a","Erforderlicher Wert von a²",-1,{wrong:"Der konstante Term ist −a². Setze ihn gleich +1 und löse nach a² auf."})],
    hint:"Für die gesuchte Identität müssen die konstanten Teile gleich sein. Vergleiche bei x = 0.",
    solution:"Das Integral ist x² − a². Aus −a² = 1 folgt a² = −1, unmöglich über ℝ. Eine zusätzliche Anfangsmenge wäre erlaubt, wenn man ausdrücklich 1 + ∫₀ˣ 2t dt schreibt."},
  {tag:"Umkehrung",title:"Zwei Starts für dieselbe Parabel",
    question:"Gib alle reellen Starts für x² − 4 an. Trenne mehrere Werte mit einem Semikolon. Welche Regel gilt für x² + C?",
    widget:reveal({paper:"meadow",duration:3.3,alt:"Suche alle Starts für die Parabel x² − 4.",
      explain:"Beim Verschieben des Starts von −2 über 0 bis 2 kehrt die Parabel am Ende in die Ausgangslage zurück.",
      paint({ctx,p,model,m}){
        if(!model.show){notation(ctx,p,["G(x) =",pow("x",2),"− 4"],380,193);return;}
        const a=Number((-2+4*m.range(.2,3)).toFixed(3)),k=accumulation(f,a).shift.number();
        profiles(ctx,p,k);
        dot(ctx,...g.point(a,0),11,p.glow,p.mark,4);
        label(ctx,"Start a = "+decimal(a,2)+"     ·     C ≈ "+decimal(k,2),380,364,{size:28,color:p.ink});
      }}),
    fields:[solutionSet("starts","Alle Starts",[-2,2],{domain:"R",wrong:"Löse a² = 4 über den reellen Zahlen. Beide Vorzeichen sind beim Quadrieren möglich."}),
      choice("when","Anzahl der Starts",{flip:"Zwei für C > 0, einer für C = 0, sonst keiner.",single:"Für jedes C gibt es genau einen Start.",right:"Zwei für C < 0, einer für C = 0, sonst keiner."},"right",
        {wrong:"Löse a² = −C. Das Vorzeichen auf der rechten Seite entscheidet über die Anzahl der Lösungen."})],
    hint:"Jede Nullstelle genügt hier auch als Start, denn die Auswertung liefert genau x² − a².",
    solution:"a = −2 und a = 2 liefern beide x² − 4. Von −2 bis 2 heben sich die Beiträge von 2t auf. Allgemein gilt a² = −C. Für C < 0 sind beide Wurzeln mit entgegengesetztem Vorzeichen möglich. Für C = 0 nur null. Für C > 0 gibt es keine reelle Lösung."}
  ]});
