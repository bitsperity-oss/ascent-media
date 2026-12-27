import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { exactRoot } from "../../shared/math/tasks/surd.js";
import { exponential } from "../../shared/math/models/exp.js";
import { notation,tint,pow,frac,root,parens } from "../../shared/math/view/notation.js";
import { line,label } from "../../shared/math/view/draw.js";

const time=exponential(4,1.3).inverse(10);
const fields=(which,answer)=>[
  choice("method","Wie isolierst du die gesuchte Zahl am direktesten?",{
    factor:"Durch den gesamten Potenzwert teilen.",
    power:"Die Potenz isolieren und ihren Exponenten mit einem Logarithmus bestimmen.",
    base:"Das Quadrat isolieren und die positive Wurzel ziehen."
  },which,{wrong:"Lies genau, wo die Unbekannte steht. Ist sie ein Vorfaktor, die Basis oder der Exponent?"}),answer];
function drawing(which,alt,step){
  return {alt,paper:["linen","meadow","tide"][which],paint({ctx,p,model}){
    const t=tint("t",p.mark),a=tint("a",p.mark),q=tint("q",p.mark);
    notation(ctx,p,[a,"·",pow(q,t),"=","A",parens(t)],380,53,{size:35});
    line(ctx,[[67,108],[693,108]],p.grid,2);
    const equation=[[4,"·",pow("1,3",t),"=",10],[a,"·",pow(2,3),"=",56],[80,"·",pow(q,2),"=",45]][which];
    notation(ctx,p,equation,380,190,{size:58,width:680});
    if(model.done)notation(ctx,p,step,380,315,{size:40,height:116,ink:p.other,width:653});
    else label(ctx,["Zeit in Tagen","Startfläche in m²","Tagesfaktor q > 0"][which],380,318,{size:31,color:p.other,face:"Fraunces"});
  }};
}
exercise({decoration:false,lead:"Eine Pflanzendecke auf dem Wasser. Drei unabhängige Versuche. A(t) ist die Fläche in m² nach t Tagen. In jedem Versuch bleibt der tägliche Faktor gleich.",
 steps:[
 {tag:"Zeit",title:"Wann sind zehn Quadratmeter bedeckt?",question:"Am Anfang sind es 4 m². Die Fläche wächst im Modell um 30 % pro Tag. Rechne auch mit Tagesbruchteilen. Gib t auf Hundertstel genau oder als Rechenausdruck mit ln(…) oder log_1,3(…) an.",
  ...drawing(0,"Vier mal 1,3 hoch t ist zehn.",["t","=",frac("ln(2,5)","ln(1,3)"),"≈","3,49"]),
  fields:fields("power",measured("t","Zeit t",time,{unit:"Tage",tolerance:.005,wrong:"Isoliere 1,3ᵗ. Der Logarithmus des Zielquotienten gehört in den Zähler, der des Faktors in den Nenner."})),
  hint:"Teile durch 4. Jetzt suchst du einen Exponenten zur Basis 1,3. Verwende den Basiswechsel.",
  solution:"1,3ᵗ = 10/4. Also ist t = ln(2,5)/ln(1,3) ≈ 3,49 Tage. Die Probe 4 · 1,3^3,49 ≈ 9,994 m² liegt knapp unter dem Ziel, weil t gerundet ist."},
 {tag:"Start",title:"Wo begann die zweite Messreihe?",question:"Die Fläche verdoppelt sich jeden Tag. Am dritten Tag sind 56 m² bedeckt. Bestimme die Fläche von Tag null exakt.",
  ...drawing(1,"a mal zwei hoch drei ist 56.",["a","=",frac(56,8),"=",7]),
  fields:fields("factor",number("a","Startfläche a",7,{unit:"m²",wrong:"Pro Schritt zurück halbiert sich der Wert. Gehe von Tag drei bis Tag null."})),
  hint:"Wie viele Ausgangsflächen ergeben zusammen 56 m²? Bestimme zuerst 2³.",
  solution:"a · 2³ = 56 ist eine lineare Gleichung für a. Teile 56 durch 8. Der Startwert beträgt 7 m². Die Probe über drei Tage ergibt 7 → 14 → 28 → 56."},
 {tag:"Faktor",title:"Ein täglicher Rückgang",question:"Von 80 m² bleiben nach zwei Tagen 45 m². Wie groß ist der positive Tagesfaktor genau? Gib auch die tägliche prozentuale Abnahme als positive Zahl an.",
  ...drawing(2,"80 mal q zum Quadrat ist 45. Die Basis q ist positiv.",["q","=",root(frac(45,80)),"=",frac(3,4)]),
  fields:[...fields("base",exactRoot("q","Faktor q","3/4",{wrong:"45/80 ist der Faktor für zwei Tage. Welche positive Zahl hat dieses Quadrat?"})),
   number("r","Tägliche Abnahme",25,{unit:"%",wrong:"Der Faktor gibt den verbleibenden Anteil an. Bestimme die Differenz zu 100 %."})],
  hint:"q² = 45/80 = 9/16. q ist positiv. Du kannst sqrt(45/80) eingeben.",
  solution:"q = √(45/80) = 3/4 = 0,75. Die negative Lösung der quadratischen Gleichung scheidet aus, da ein positiver Restfaktor gesucht ist. Pro Tag verschwinden 25 % des jeweiligen Bestands. Die Probe ergibt 80 → 60 → 45."}
 ]});
