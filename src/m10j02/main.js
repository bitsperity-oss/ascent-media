import { sequence } from "../../shared/math/stage/sequence.js";
import { truthLine } from "../../shared/math/view/quantifiers.js";
import { label,arrow,group } from "../../shared/math/view/draw.js";

function inspect({ctx,p,m,data}){
  const [heading,footer,focus,op,omitZero]=data;
  const predicate=[x=>x*x>0,x=>x*x<=0,x=>x*x<0,x=>x*x>=0,x=>x*x===4,x=>x*x!==4][op??0];
  truthLine(ctx,p,{heading,footer,focus,predicate,value:x=>x*x,domain:x=>!omitZero||x!==0,
    phase:x=>m.stagger(x+3,.76,1,1.15)});
}
function flip({ctx,p,index,beat}){
  const first=index<2;
  const concrete=index===1||index===3;
  const upper=first?(concrete?"¬ (∀ x ∈ G    x² > 0)":"¬ (∀ x ∈ G    A(x))"):
    (concrete?"¬ (∃ x ∈ G    x² = 4)":"¬ (∃ x ∈ G    A(x))");
  const lower=first?(concrete?"∃ x ∈ G    x² ≤ 0":"∃ x ∈ G    ¬A(x)"):
    (concrete?"∀ x ∈ G    x² ≠ 4":"∀ x ∈ G    ¬A(x)");
  label(ctx,upper,380,86,{size:46,color:p.ink});
  arrow(ctx,[380,141],[380,141+85*beat.range(0,2.4)],p.other,4,14);
  group(ctx,{opacity:beat.range(1.7,3.8)},()=>label(ctx,lower,380,294,{size:48,color:p.mark}));
}
sequence([
 {paper:"meadow",paint:inspect,lines:[
   [0,"Sieben ganze Zahlen von minus drei bis drei bilden unseren Grundbereich G. Über jeder Zahl erscheint ihr Quadrat.","",["x und darüber x²","G = {−3, −2, −1, 0, 1, 2, 3}"]],
   [10,"Wir prüfen die Bedingung A. Ist das Quadrat echt positiv? Ein Haken bedeutet ja, ein Kreuz bedeutet nein.","A(x) bedeutet x² > 0",["Für welche x gilt A(x)?","6 Treffer von 7"]],
   [20,"Das Zeichen ∀ liest du als „für alle“. Damit die Aussage wahr ist, muss jeder einzelne Punkt die Bedingung erfüllen.","∀ x ∈ G   A(x)",["Alle Quadrate sind positiv?","Ein Kreuz genügt zur Widerlegung",0]],
   [30,"Die Null ist ein Gegenbeispiel. Ihr Quadrat ist gleich null. Sechs Treffer können das eine Kreuz nicht ausgleichen.","0² = 0",["∀ x ∈ G   x² > 0","falsch",0]],
   [40,"Nimm die Null versuchsweise aus dem Grundbereich heraus. Jetzt ist die Aussage für alle übrigen Zahlen wahr.","Der Grundbereich entscheidet mit.",["Alle x aus G außer 0","wahr im verkleinerten Bereich",null,0,true]],
   [50,"Zurück zu allen sieben Zahlen. Das Zeichen ∃ heißt „es gibt mindestens ein“. Für diese Aussage genügt ein einziger Treffer.","∃ x ∈ G   A(x)",["Mindestens ein positives Quadrat?","Ja, zum Beispiel bei x = 1",1]],
   [60,"Es gibt eine Zahl mit Quadrat vier. Sogar zwei verschiedene Zahlen erfüllen das. Das Wort „ein“ bedeutet hier mindestens eine.","(−2)² = 2² = 4",["∃ x ∈ G   x² = 4","Zwei mögliche Zeugen",null,4]],
   [70,"Wie verneinst du „alle Quadrate sind positiv“? Ein Gegenbeispiel genügt. Gesucht ist ein Quadrat, das kleiner oder gleich null ist.","„Nicht alle“ heißt „mindestens eines nicht“.",["∃ x ∈ G   x² ≤ 0","Die Null ist ein Zeuge.",0,1]],
   [81,"Würdest du nur nach negativen Quadraten suchen, ginge genau der Gleichheitsfall verloren. Hier hat kein Punkt ein negatives Quadrat.","Die Verneinung von > ist ≤.",["∃ x ∈ G   x² < 0","falsch",null,2]],
   [92,"Kein Quadrat ist negativ. Das kannst du auch positiv formulieren. Alle Quadrate sind größer oder gleich null.","∀ x ∈ G   x² ≥ 0",["Kein x mit negativem Quadrat","Alle sieben erhalten einen Haken.",null,3]]
 ]},
 {paper:"tide",paint:flip,lines:[
   [103,"Das Zeichen ¬ bedeutet „es ist nicht der Fall“. Ziehen wir die Verneinung hinter den Allquantor, wird aus „alle“ ein „es gibt“.","Der Grundbereich bleibt gleich."],
   [114,"Die ganze Aussage wird verneint. Wir wechseln den Quantor und verneinen die Bedingung dahinter.","Nicht jedes Quadrat ist positiv."],
   [124,"Und wie verneinst du eine Existenzaussage? Dann darf es keinen einzigen Treffer geben. Für jedes x muss die Bedingung falsch sein.","Kein x erfüllt A."],
   [135,"Hier behauptet die untere Zeile, jedes Quadrat sei von vier verschieden. Beide Zeilen sagen dasselbe und sind in G falsch.","Beide Formen sind logisch gleichwertig."]
 ]},
 {paper:"linen",paint:inspect,lines:[
   [146,"Prüfen wir das. Die neue Bedingung lautet jetzt x² ungleich vier. Minus zwei und zwei widerlegen die Allaussage.","",["∀ x ∈ G   x² ≠ 4","Zwei Gegenbeispiele",null,5]],
   [157,"Für eine Existenzaussage reicht ein geprüfter Zeuge. Zum Widerlegen einer Allaussage reicht ebenfalls ein einziger passender Wert.","",["∃ x ∈ G   x² = 4","Ein Zeuge reicht.",-2,4]],
   [168,"Bei diesen sieben Zahlen kannst du wirklich alle Fälle prüfen. Auf einer unendlichen Zahlengeraden liefert der sichtbare Ausschnitt nur Beispiele.","",["∀ x ∈ G   x² ≥ 0","Endlicher Bereich vollständig geprüft",null,3]],
   [179,"Für alle ganzen Zahlen hilft ein allgemeiner Grund. Gleiche Vorzeichen ergeben ein positives Produkt. Bei null ist das Produkt null.","x² = x · x ≥ 0",["Hier nur ein Ausschnitt aus ℤ","Der Grund gilt auch außerhalb.",null,3]],
   [190,"Die nächste Vermutung handelt von unendlich vielen natürlichen Zahlen. Welche Entdeckung würde genügen, um sie zu widerlegen?","",["∀ x ∈ G   A(x)","Suche ein x, für das A(x) falsch ist.",0,0]]
 ]}
],{cover:31});
