import { sequence } from "../../shared/math/stage/sequence.js";
import { exchange } from "../../shared/math/models/exchange.js";
import { multiplication } from "../../shared/math/models/rational-matrix.js";
import { lightPassage } from "../../shared/math/models/light-passage.js";
import { meadowPair } from "../../shared/math/scenes/meadow-pair.js";
import { transitionBoard } from "../../shared/math/view/transition.js";
import { arrayOf,productDetail } from "../../shared/math/view/matrix-product.js";
import { col,arrayMath } from "../../shared/math/view/array-math.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { sub,notation } from "../../shared/math/view/notation.js";
import { group,label,line } from "../../shared/math/view/draw.js";

const meadow=meadowPair(),law=exchange(.2,.1),still=exchange(0,0),M=law.M;
function evening(v,{delay=8,span=9,title}={}){
  const before=lightPassage(still.step(v)),run=lightPassage(law.step(v));
  return ({ctx,p,m})=>{
    const u=m.range(delay,delay+span);
    meadow(ctx,p,u?run:before,{progress:u||1,t:m.t,motion:!m.reduced,
      title:u===0?title??"Am Anfang":u<1?"Unterwegs":"Danach",display:["20 %","10 %"]});
  };
}
const original=[240,60],calc=multiplication(M,original.map(v=>[v]));
function column({ctx,p,m},j){
  const show=(a,b)=>a===j&&b===j?m.range(2,5):b===j?m.range(8,11):b<j?1:0;
  transitionBoard(ctx,p,M,{source:j,visible:show,y:172});
  group(ctx,{opacity:m.range(15,17)},()=>{
    const known=j?["0,1","0,9"]:["0,8","0,2"];
    arrayMath(ctx,p,[j?"aus B":"aus A",col(known,{ink:p.mark}),"   ",known.join(" + ")+" = 1"],380,330,{size:35,height:109});
  });
}
function read({ctx,p,m}){
  const source=m.t<8?0:m.t<16?1:-1,destination=m.t<16?-1:m.t<25?0:1;
  transitionBoard(ctx,p,M,{source,destination,totals:true,y:170});
  label(ctx,source!==-1?"Spalte    ·    Herkunft":"Zeile    ·    Ziel",380,363,{size:29,color:p.ink});
}
function columnVector({ctx,p,m}){
  transitionBoard(ctx,p,M,{width:126,x:248,y:174,row:78});
  group(ctx,{opacity:m.range(2,5)},()=>{
    line(ctx,[[416,66],[416,297]],p.grid,2);
    arrayMath(ctx,p,["v =",col(original,{ink:p.mark})],575,179,{size:49,width:244});
    label(ctx,"vor dem Wechsel",570,282,{color:p.ink,size:25});
  });
  group(ctx,{opacity:m.range(10,12)},()=>notation(ctx,p,["Neuer Bestand","=", "M · v"],380,353,{size:36}));
}
function detail(f,i){
  const {ctx,p,m}=f;
  productDetail(ctx,p,calc,{i,count:m.t<8?1:2,show:m.range(14,16),caption:"Ziel "+(i?"B":"A")+"   ·   Zeile "+(i+1)+" mal Bestandsvektor"});
}
const a=sub("A",1),b=sub("B",1);
function keep({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[a,"= 0,8 A + 0,1 B"]],
    [8,[b,"= 0,2 A + 0,9 B"]],
    [16,[a,"+",b,"= (0,8 + 0,2) A + (0,1 + 0,9) B"]],
    [25,[a,"+",b,"= A + B"]]
  ],{size:39});
}
function check({ctx,p,m}){
  arrayMath(ctx,p,[arrayOf(M),"·",col(original),"=",arrayOf(calc.result,{ink:p.other})],380,124,{size:47,height:197});
  group(ctx,{opacity:m.range(3,5)},()=>{
    notation(ctx,p,["240 + 60 = 198 + 102"],380,265,{size:39,ink:p.mark});
    label(ctx,"300 Lichteinheiten",380,344,{color:p.ink,size:28});
  });
}
sequence([
  {paint:evening(original,{delay:10}),paper:"night",lines:[
    [0,"Am Waldsaum liegen zwei Wiesen. In A sind 240 Lichteinheiten, in B sind 60. Die Lichtpunkte zeigen Bewegungen. Die Zahlen messen die Mengen."],
    [9,"Pro Nacht wechseln zwanzig Prozent von A nach B und zehn Prozent von B nach A. Beide Gruppen starten zur selben Zeit."],
    [18,"Wie lässt sich die Regel aufschreiben, bevor wir wissen, wie viel Licht auf jeder Wiese liegt? Machen wir zwei getrennte Versuche."]
  ]},
  {paint:evening([100,0],{title:"Nur A"}),paper:"night",lines:[
    [27,"Erster Versuch. Hundert Einheiten starten in A. B ist leer. Die zehn Prozent Rückweg beziehen sich auf null."],
    [35,"Zwanzig gehen nach B. Achtzig bleiben in A. In dieser Nacht kehrt keine der zwanzig neu angekommenen Einheiten gleich wieder um."],
    [44,"Teile die beiden Zielmengen durch den Anfangsbestand hundert. Die Anteile lauten 0,8 in A und 0,2 in B."]
  ]},
  {paint:f=>column(f,0),paper:"linen",lines:[
    [53,"Wir schreiben die Anteile untereinander. Die erste Spalte gehört zu allem, was in A startet. Oben steht das Ziel A. Hier sind es 0,8."],
    [61,"Das Ziel B steht in der zweiten Zeile. Dort landet der Anteil 0,2 aus derselben Ausgangswiese."],
    [69,"Beide Ziele zusammen nehmen den ganzen Startbestand auf. Die erste Spalte hat daher die Summe eins."]
  ]},
  {paint:evening([0,100],{title:"Nur B"}),paper:"night",lines:[
    [77,"Zweiter Versuch. Diesmal liegen alle hundert Einheiten in B. Wir lassen die Regel unverändert."],
    [85,"Zehn gehen nach A. Neunzig bleiben in B. Auch hier teilen wir durch den gesamten Startbestand dieser einen Wiese."]
  ]},
  {paint:f=>column(f,1),paper:"tide",lines:[
    [96,"Alles aus B folgt in der zweiten Spalte. Unten rechts steht der Anteil, der in B bleibt."],
    [104,"Wo kommt die 0,1 hin? In die Spalte der Herkunft B und in die Zeile des Ziels A. Das ist oben rechts."],
    [112,"Auch die zweite Spalte summiert sich zu eins. Unsere vier Zahlen bilden zusammen die Übergangsmatrix M."]
  ]},
  {paint:read,paper:"meadow",lines:[
    [121,"Lies senkrecht. Alles in Spalte eins bezieht sich auf den alten Bestand A. Die beiden Einträge sagen, wohin er sich aufteilt."],
    [129,"Spalte zwei benutzt entsprechend nur den alten Bestand B. Eine Übergangsmatrix in dieser Schreibweise hat nichtnegative Einträge und Spaltensummen eins."],
    [137,"Lies nun waagerecht. Die erste Zeile sammelt für das Ziel A. Hier ist 0,8 plus 0,1 gleich 0,9. Die Anteile beziehen sich auf verschiedene Mengen."],
    [146,"Die zweite Zeile sammelt für B. Ihre Summe wäre 1,1. Es fehlt kein Licht und es entsteht auch keines. Die Erhaltung prüfst du hier an den Spalten."]
  ]},
  {paint:columnVector,paper:"linen",lines:[
    [155,"Kehren wir zum ersten Abend zurück. Wir ordnen die Mengen untereinander an. Erst A, dann B. Dieser Spaltenvektor heißt v."],
    [165,"Links steht M, rechts der Bestandsvektor. Jede Zeile von M wird mit der einen Spalte des Vektors verrechnet.","v₁ = M · v"]
  ]},
  {paint:f=>detail(f,0),paper:"tide",lines:[
    [175,"Ziel A. Achtzig Prozent von 240 bleiben. Das sind 192. Das erste Produkt erfasst nur den Anteil aus A."],
    [183,"Dazu kommen zehn Prozent der sechzig aus B. Das zweite Produkt liefert sechs weitere Einheiten."],
    [190,"Die Summe 198 ist der neue Bestand von A. Die beiden Produkte liegen jetzt in derselben Einheit vor."]
  ]},
  {paint:f=>detail(f,1),paper:"linen",lines:[
    [198,"Ziel B. Beginne wieder mit dem ursprünglichen Vektor. Nehmen wir zwanzig Prozent der alten 240, erhalten wir 48."],
    [206,"Zusätzlich bleiben neunzig Prozent der alten sechzig in B. Das sind 54."],
    [213,"Also hat B nach der Nacht 102 Einheiten. Wer vorher A schon durch 198 ersetzt, vermischt zwei Zeitpunkte."]
  ]},
  {paint:check,paper:"night",lines:[
    [221,"Prüfen wir den Gesamtbestand. Die beiden Anfangsmengen ergeben dreihundert. Die neuen Mengen ebenfalls."],
    [229,"Ein Beispiel kann Zufall sein. Was geschieht mit zwei beliebigen nichtnegativen Beständen A und B?"]
  ]},
  {paint:keep,paper:"meadow",lines:[
    [237,"Schreibe die erste Zeile als Rechenregel für A eins. Jeder alte Bestand hat einen eigenen Faktor."],
    [245,"Das Gleiche für B eins. Beide Regeln verwenden dieselben alten Werte."],
    [253,"Addiere die Zielbestände. Sammle alle Terme mit A und alle mit B. In den Klammern stehen genau die Spaltensummen."],
    [262,"Damit bleibt A plus B erhalten. Bei einer dritten Wiese bräuchte jede Herkunft eine dritte Zielzeile und jede neue Herkunft ihre eigene Spalte."]
  ]},
  {paint:evening(original,{delay:3,span:9}),paper:"night",lines:[
    [272,"Die Leiste unterscheidet die Bestände am Anfang und am Ende. Die Wege dazwischen zeigen nur den Übergang. Der Rechenschritt ist eine ganze Nacht."],
    [282,"Bei teilbaren Mengen können die Anteile exakt gelten. Bei einzelnen Tieren mit Wechselwahrscheinlichkeiten sind das erwartete Anzahlen. Ein wirklicher Abend kann anders verlaufen."]
  ]}
],{cover:14});
