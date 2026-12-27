import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { pow,frac,root,parens,notation,tint } from "../../shared/math/view/notation.js";
import { label,line,box,arrow } from "../../shared/math/view/draw.js";

const general=proof({tag:"Beweis",title:"Wozu zwingt uns das Potenzgesetz?",
  question:"Für a > 0, ganzes m und natürliches n ≥ 1 suchen wir positive Potenzwerte. Leite zuerst den Fall 1/n her und dann den Fall m/n. Du darfst benutzen, dass jede positive Zahl genau eine positive n-te Wurzel besitzt.",
  cards:{
    end:{text:"Also ist a^(m/n) die positive n-te Wurzel aus aᵐ.",needs:["many","unique"]},
    one:{text:"Für r = 1/n folgt (a^(1/n))ⁿ = a¹ = a.",needs:["law"]},
    add:{text:"Für den äußeren Exponenten n addieren wir 1/n und n.",error:"Die Basis der äußeren Potenz ist ein ganzer Potenzausdruck. Hier wird der innere Exponent mit n multipliziert."},
    law:{text:"Wir fordern (aʳ)ⁿ = a^(r·n) auch für rationale r."},
    unique:{text:"Wir kennen die Existenz einer positiven n-ten Wurzel. Sie ist eindeutig, denn bei 0 < u < v gilt uⁿ < vⁿ."},
    root:{text:"Deshalb muss a^(1/n) die positive n-te Wurzel aus a sein.",needs:["one","unique"]},
    many:{text:"Ersetzen wir 1/n durch m/n, erhalten wir (a^(m/n))ⁿ = aᵐ > 0.",needs:["root"]}},
  hint:"Was passiert mit dem Nenner n, wenn du den Exponenten mit n multiplizierst? Beachte, dass wir die positiven Wurzeln wählen.",
  criteria:["Ich benenne die Regel, die erhalten bleiben soll.","Ich leite die Wurzel für 1/n sowie die Wurzel von aᵐ für m/n her.","Ich nutze Positivität und Eindeutigkeit. Auch für negatives m ist aᵐ positiv."],
  solution:"Das Gesetz (aʳ)ⁿ = a^(rn) soll bleiben. Mit r = 1/n ergibt die n-te Potenz den Wert a. Mit r = m/n ergibt sie aᵐ. Diese Werte sind positiv. Jeweils nur die positive n-te Wurzel kann die gesuchte positive Zahl sein. Die Existenz der Wurzel setzen wir hier voraus."});

exercise({decoration:false,lead:"Wir suchen eine Regel für gebrochene Exponenten, bei der die Potenzgesetze erhalten bleiben. Die Basis sei immer positiv.",
 steps:[
 {tag:"Drittel",title:"In drei Sprüngen von 1 zu 8",question:"Teile den Weg von Exponent 0 zu 1 in drei gleich große Schritte. Mit welchem positiven Faktor multiplizierst du den Wert bei jedem Schritt? Was steht nach zwei Schritten da?",
  paper:"meadow",alt:"Die Exponenten über den vier Feldern sind 0, ein Drittel, zwei Drittel und 1. Das erste Feld enthält 1 und das letzte 8.",
  paint({ctx,p,model}){
    for(let i=0;i<4;i++){
      const x=92+192*i;
      if(i)arrow(ctx,[x-130,216],[x-67,216],p.other,4,13);
      box(ctx,x-56,160,112,112,p.soft,12);
      label(ctx,i===0||i===3||model.done?2**i:"?",x,216,{size:48,color:p.ink,face:"Fraunces"});
      notation(ctx,p,pow(8,i===0?0:i===3?1:frac(i,3)),x,84,{size:46,ink:p.mark});
    }
    notation(ctx,p,["x","·","x","·","x","=",8],380,333);
  },
  fields:[number("jump","Schrittweite im Exponenten","1/3",{wrong:"Drei gleiche Schritte ergeben einen ganzen Schritt."}),
    number("x","Faktor x pro Schritt",2,{wrong:"Multipliziere dreimal mit derselben positiven Zahl. Welche dritte Potenz ergibt acht?"}),
    number("y","Wert von 8^(2/3)",4,{wrong:"Starte bei eins und nimm den Faktor zweimal."})],
  hint:"Die Exponenten addieren sich. Die Potenzwerte werden multipliziert. x³ = 8.",
  solution:"Ein Sprung um 1/3 multipliziert mit 2, denn 2³ = 8. Nach zwei Schritten steht 8^(2/3) = 2 · 2 = 4."},
 illustrated(general,{height:208,paper:"linen",alt:"Die n-te Potenz von a hoch eins durch n soll a ergeben. Gesucht ist die positive n-te Wurzel.",
   paint({ctx,p}){
     notation(ctx,p,[pow(parens(pow("a",tint(frac(1,"n"),p.mark))),"n"),"=","a"],187,103,{size:63,width:305,height:176});
     line(ctx,[[370,32],[370,176]],p.grid,2);
     notation(ctx,p,[root("a","n"),"=",pow("a",tint(frac(1,"n"),p.mark))],562,103,{size:58,width:321,height:176});
   }}),
 {tag:"Eindeutigkeit",title:"Zwei Namen für denselben Schritt",question:"Der Bruch 2/3 lässt sich zu 4/6 erweitern. Erhebe x = a^(2/3) und y = a^(4/6) jeweils zur selben Potenz. Verwende als Exponenten das kleinste gemeinsame Vielfache der beiden angegebenen Nenner 3 und 6.",
  paper:"tide",alt:"x steht für a hoch zwei Drittel, y für a hoch vier Sechstel. Beide Zahlen sind positiv.",
  paint({ctx,p,model}){
    for(const [x,s,k] of [[196,"x",1],[564,"y",2]]){
      notation(ctx,p,[s,"=",pow("a",frac(2*k,3*k))],x,108,{size:60});
      notation(ctx,p,[pow(s,model.done?6:"?"),"=",pow("a",model.done?4:"?")],x,284,{size:56,ink:p.other});
    }
  },
  fields:[number("power","Gemeinsamer Exponent",6,{wrong:"Welche kleinste positive ganze Zahl ist durch drei und sechs teilbar?"}),
    number("result","Exponent von a nach dem Potenzieren",4,{wrong:"Multipliziere beide Ausgangsexponenten mit dem gemeinsamen Exponenten."}),
    choice("equal","Warum folgt x = y?",{both:"Weil x und y positiv sind und die sechste Potenz auf positiven Zahlen streng wächst.",even:"Weil zwei reelle Zahlen mit gleicher sechster Potenz immer gleich sind.",look:"Weil beide Zähler gerade sind."},"both",{wrong:"Betrachte 2 und −2. Ihre sechsten Potenzen stimmen überein. Welche Bedingung schließt genau dieses Problem aus?"})],
  hint:"Nimm das kleinste gemeinsame Vielfache der Nenner. Bei einem geraden Exponenten ist die Positivität besonders wichtig.",
  solution:"Das kgV von 3 und 6 ist 6. Es gilt x⁶ = a⁴ und y⁶ = a⁴. Beide Zahlen sind positiv, also gleich der positiven sechsten Wurzel aus a⁴. Nach dem Kürzen hätte auch die dritte Potenz genügt. Die Methode mit gemeinsamen Nennern funktioniert allgemein."}],
 ending:"Auch negative Zähler sind erlaubt. Zum Beispiel folgt a^(−1/2) = 1/√a. Die Basis a > 0 hält Wurzeln und Kehrwerte wohldefiniert."});
