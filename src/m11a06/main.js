import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { notation,frac,sub,pow,parens } from "../../shared/math/view/notation.js";
import { limitPlot } from "../../shared/math/view/limits.js";
import { plane } from "../../shared/math/models/plane.js";
import { band,inverseTail } from "../../shared/math/models/limits.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";

const N=Number(inverseTail(1,.01));
function picture(second){
  return {paper:second?"meadow":"linen",
    alt:second?"bₙ ist (−1) hoch n mal 5 durch (2n + 1).":"aₙ ist 1 durch n. Vergleiche den Betrag mit 0,01.",
    paint({ctx,p,model}){
      if(!model.done){
        notation(ctx,p,second?[sub("b","n"),"=",pow(parens("−1"),"n"),"·",frac(5,"2n + 1")]:
          [sub("a","n"),"=",frac(1,"n")],380,125,{size:56});
        notation(ctx,p,["|",sub(second?"b":"a","n"),"| <",second?"0,2":"0,01"],380,288,{size:42,ink:p.other});return;
      }
      const g=plane(second?[7,19]:[94,106],second?[-.4,.4]:[.0092,.0108],[110,56,584,246]);
      limitPlot(ctx,p,g,{value:n=>second?new Q((-1)**n*5,2*n+1):new Q(1,n),
        axes:{dy:second?.2:.0004,xTitle:"n",yTitle:second?"bₙ":"aₙ"},
        entry:second?13:N,band:band(0,second?.2:.01),focus:second?12:100,
        title:second?"Bei n = 12 genau auf dem Rand":"Lupe am oberen Rand bei 0,01"});
    }};
}
shortTest({decoration:false,lead:"Alle Indizes sind positive ganze Zahlen. Ein Wert am Rand ist für „näher als“ noch zu weit entfernt.",
 steps:[{title:"Ab wann ist der ganze Rest sicher?",question:"Ab welchem kleinsten Index N bleibt 1/n näher als 0,01 an null? Gib auch eine sichere Wahl für jede Toleranz ε > 0 an.",
  ...picture(false),
  fields:[
    number("n","Erster Index N",N,{wrong:text=>text==="100"?"Bei 100 ist die Abweichung genau 0,01. Geh einen Schritt weiter.":"Prüfe den Abstand beim gewählten Index und bei seinem Vorgänger."}),
    choice("rule","Was garantiert die strenge Schranke für jedes ε?",{
      weak:"Wähle irgendein N ≥ 1/ε.",strict:"Wähle irgendein N > 1/ε.",small:"Wähle irgendein N > ε."},"strict",
      {wrong:"Teste die Regel auch dann, wenn der Kehrwert von ε ganzzahlig ist."}),
    choice("tail","Wie sicherst du alle späteren Werte?",{
      single:"Schon der Treffer bei N reicht bei jeder Folge.",
      comparison:"Für n ≥ N gilt 1/n ≤ 1/N < ε.",
      reverse:"Für n ≥ N gilt 1/n ≥ 1/N, also ist der Rest sicher."},"comparison",
      {wrong:"Bei positiven Zahlen kehrt die Kehrwertbildung die Ordnung um."})],
  hint:"Ein einzelner naher Wert genügt nicht. Multipliziere 1/n < ε mit n und frage, was für alle späteren Indizes gilt.",
  solution:"n muss größer als 100 sein. N = 101 ist der erste mögliche Start. Für jedes ε > 0 gibt es eine natürliche Zahl N > 1/ε. Dann gilt für jedes n ≥ N die Kette 0 < 1/n ≤ 1/N < ε."}]},
 {title:"Eine Folge mit wechselnder Seite",question:"Für n ≥ 1 sei bₙ = (−1)ⁿ · 5/(2n + 1). Ab welchem kleinsten N liegen alle Werte im offenen Intervall von −0,2 bis 0,2?",
  ...picture(true),
  fields:[number("first","Erster sicherer Index",13,{wrong:"Multipliziere mit dem positiven Nenner. Wann ist 2n + 1 strikt größer als 25?"}),
    number("before","Betrag beim direkten Vorgänger","1/5",{wrong:"Setze N − 1 statt N ein. Ein Betrag ist nie negativ."}),
    choice("why","Was sichert den Rest?",{positive:"Alle Glieder ab N sind positiv.",turn:"Ein Vorzeichenwechsel verhindert jede bleibende Nähe.",shrink:"Der Betrag 5/(2n + 1) fällt streng, auch wenn die Seite wechselt."},"shrink",
      {wrong:"Die Entfernung zur Mitte hängt nur vom Betrag ab."})],
  hint:"Der Betrag von (−1)ⁿ ist 1. Prüfe darum nur, wann der Bruch ohne Vorzeichen kleiner als ein Fünftel wird.",
  solution:"5/(2n + 1) < 1/5 ist gleichbedeutend mit 25 < 2n + 1. Bei n = 12 ist der Betrag noch 1/5. Ab n = 13 ist er höchstens 5/27 und fällt weiter."});
