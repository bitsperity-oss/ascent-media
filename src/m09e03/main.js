import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { notation,pow,tint,parens,root,frac } from "../../shared/math/view/notation.js";
import { completed,solutionFormula } from "../../shared/math/view/quadratic-formula.js";
import { discriminant } from "../../shared/math/models/discriminant.js";
import { label,line } from "../../shared/math/view/draw.js";

const derivation=proof({title:"Aus jeder quadratischen Gleichung ein Quadrat",tag:"Beweis",
  question:"Seien a, b, c reell und a ≠ 0. Starte mit ax² + bx + c = 0. Begründe alle Schritte bis zur Lösungsformel und unterscheide die Fälle für D. Wähle die passenden Karten in schlüssiger Reihenfolge oder schreibe selbst.",
  cards:{
    form:{text:"Die linke Seite ist (2ax + b)². Die rechte nennen wir D = b² − 4ac.",needs:["add"]},
    bad:{text:"Aus (2ax + b)² = D folgt zwingend 2ax + b = √D.",error:"Die Quadratwurzel bezeichnet die nichtnegative Wurzel. Auch ein negativer Ausdruck kann beim Quadrieren D ergeben."},
    positive:{text:"Für D ≥ 0 gilt gleichwertig 2ax + b = √D oder 2ax + b = −√D.",needs:["form"]},
    scale:{text:"Mit 4a ≠ 0 multiplizieren und 4ac abziehen ergibt 4a²x² + 4abx = −4ac."},
    count:{text:"D = 0 ergibt einen Wert. Für D > 0 entstehen zwei verschiedene reelle Lösungen.",needs:["isolate"]},
    negative:{text:"D < 0 ist unmöglich für ein reelles Quadrat. In diesem Fall gibt es keine reelle Lösung.",needs:["form"]},
    isolate:{text:"Wir ziehen b ab und teilen durch 2a ≠ 0. Damit ist x = (−b ± √D)/(2a).",needs:["positive"]},
    add:{text:"Auf beiden Seiten b² addieren ergibt 4a²x² + 4abx + b² = b² − 4ac.",needs:["scale"]},
    zero:{text:"Wenn a = 0 ist, teilen wir die ganze Gleichung zuerst durch a.",error:"Die Division durch null ist nicht definiert. Bei a = 0 bleibt höchstens eine lineare Gleichung."}},
  criteria:["Ich bilde mit dem Faktor 4a und dem Summanden b² ein vollständiges Quadrat. Alle Umformungen sind umkehrbar.",
    "Ich begründe die Fälle D < 0, D = 0 und D > 0 und erkläre die beiden Vorzeichen.",
    "Ich ziehe b ab und teile den ganzen Zähler durch 2a. Ich nutze dabei a ≠ 0."],
  hint:"Was ergibt (2ax + b)² ausmultipliziert? Der mittlere Summand muss 4abx sein. Behandle danach das Vorzeichen von D.",
  solution:"Multipliziere mit 4a ≠ 0, ziehe 4ac ab und addiere b². Es entsteht (2ax + b)² = b² − 4ac = D. Für D < 0 gibt es keine reelle Lösung. Sonst gilt 2ax + b = ±√D, also x = (−b ± √D)/(2a). Die Zweige fallen nur für D = 0 zusammen. Jeder Schritt lässt sich umkehren."});
const ex=discriminant(-2,6,-4);
exercise({decoration:false,lead:"Wir lösen ax² + bx + c = 0 über den reellen Zahlen. Die Idee ist, alle x in einem einzigen Quadrat zu sammeln.",
 steps:[{tag:"Vorarbeit",title:"Wozu mit 4a multiplizieren?",question:"Für 2x² + 3x − 2 = 0 ist 4a = 8. Multipliziere die ganze Gleichung damit und bringe die Zahl ohne x auf die rechte Seite. Ergänze dann links und rechts dieselbe Zahl, damit links (4x + 3)² entsteht.",
  paper:"meadow",alt:"Links stehen 16x² und 24x. Darunter wartet die Klammer (4x + 3)².",
  paint({ctx,p,model}){
    notation(ctx,p,["2x² + 3x − 2","=",0],380,64);
    notation(ctx,p,["16x² + 24x",tint(model.done?"+ 9":"+ □",p.mark),"=",model.done?"16 + 9":"?"],380,176,{size:43});
    line(ctx,[[67,241],[693,241]],p.grid,2);
    notation(ctx,p,[pow(parens("4x + 3"),2),"=",model.done?"25":"?"],380,318,{size:51});
  },
  fields:[number("right","Rechte Seite vor der Ergänzung",16,{wrong:"Multipliziere auch −2 mit 8 und addiere danach 16 auf beiden Seiten."}),
    number("add","Ergänzungszahl",9,{wrong:"Der mittlere Summand ist 2 · 4x · 3. Im Quadrat fehlt noch 3²."}),
    number("D","Rechte Seite nach der Ergänzung",25,{wrong:"Zur bisherigen rechten Seite kommt dieselbe Ergänzung wie links."})],
  hint:"Die binomische Formel liefert (4x + 3)² = 16x² + 24x + 9.",
  solution:"8 · (2x² + 3x − 2) = 0 führt auf 16x² + 24x = 16. Addiere 9. Aus (4x + 3)² = 25 folgen 4x + 3 = ±5 und damit x = 1/2 oder x = −2."},
 illustrated(derivation,{paper:"linen",height:218,alt:"Das Ziel ist die Identität (2ax + b)² = b² − 4ac für Lösungen der Ausgangsgleichung.",
    paint({ctx,p,model}){
      label(ctx,"Ziel der Umformung",380,39,{size:28,color:p.other});
      notation(ctx,p,completed(p),380,133,{size:56});
      if(model.done)line(ctx,[[456,186],[676,186]],p.mark,3);
    }}),
 {tag:"Vorzeichen",title:"Ist der Pluszweig immer größer?",question:"Wende die Formel auf −2x² + 6x − 4 = 0 an. Nenne die Werte in der Reihenfolge der Rechenzeichen im Zähler.",
  paper:"tide",alt:"Im Nenner steht bei beiden Zweigen 2a. Hier ist a = −2.",
  paint({ctx,p,model}){
    solutionFormula(ctx,p,380,100,{size:51,height:155});
    for(const [x,s,i] of [[195,"+",0],[565,"−",1]])notation(ctx,p,
      [frac(["−6",tint(s,p.other),root(model.done?4:"D")],"−4"),"=",model.done?i+1:"?"],x,290,{size:44,width:334});
  },
  fields:[number("disc","Diskriminante D",ex.D,{wrong:"b² − 4ac = 6² − 4 · (−2) · (−4). Achte auf die beiden negativen Faktoren."}),
    number("plus","x mit +√D",1,{wrong:"Berechne zuerst −6 + √D und teile das Ganze durch −4."}),
    number("minus","x mit −√D",2,{wrong:"Berechne zuerst −6 − √D und teile das Ganze durch −4."}),
    choice("why","Warum diese Reihenfolge?",{root:"Die Quadratwurzel √D ist hier negativ.",den:"Der negative Nenner kehrt die Ordnung der Zähler beim Teilen um.",same:"Die beiden Vorzeichen ändern den Wert nie."},"den",{wrong:"Vergleiche −4 und −8, dann teile beide Zahlen durch −4."})],
  hint:"Die Wurzel √4 ist 2. Die beiden Zähler sind −4 und −8.",
  solution:"D = 36 − 32 = 4. Der Pluszweig ergibt −4/(−4) = 1, der Minuszweig −8/(−4) = 2. Bei a < 0 und D > 0 liefert der Pluszweig den kleineren Wert. Zur Probe ist −2(x − 1)(x − 2) die ursprüngliche linke Seite."}],
 ending:"Die Formel fasst zwei lineare Gleichungen zusammen. Schon das Vorzeichen der Diskriminante sagt, wie viele verschiedene reelle Lösungen es gibt."});
