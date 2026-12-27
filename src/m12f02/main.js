import { sequence } from "../../shared/math/stage/sequence.js";
import { calculusCard } from "../../shared/math/view/calculus-card.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,pow,frac,parens,sub } from "../../shared/math/view/notation.js";
import { line,group,label,arrow } from "../../shared/math/view/draw.js";
import { specimen } from "../../shared/math/material/specimen.js";
import { track,linear } from "../../shared/math/core/motion.js";

const rows=(items,size=39)=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size});
function card(range,dx,rate,amount,path,{wait=4,exclude=[]}={}){
  const describe=([name,f,range])=>({name,f,range});
  const board=calculusCard({range,dx,rate:describe(rate),amount:describe(amount),exclude});
  return ({ctx,p,m})=>board(ctx,p,m.at(path),{show:wait?m.range(wait,wait+2):1});
}
const walk=(a,b,t)=>track([0,a],[t,b,linear]);
const sq=pow("x",2),cube=pow("x",3),power=pow("x","n"),newPower=pow("x","n + 1");
const log="ln |x|",e=pow("e","x"),recip=frac(1,"x"),sin="sin x",cos="cos x";
const trigLine=[-1.4,1.4],period=[-3.5,3.5];
function contents({ctx,p,m}){
  const terms=[[power,frac(newPower,"n + 1"),"n ≠ −1"],[recip,log,"x ≠ 0"],[sin,"−cos x","Bogenmaß"],[cos,sin,"Bogenmaß"],[e,e,"alle x"]];
  for(const [i,[term,answer,where]] of terms.entries()){
    const y=44+78*i;
    if(i)line(ctx,[[42,y-39],[711,y-39]],p.grid,1.5);
    specimen(ctx,59,y,20,{red:!!(i%2),teeth:!!(i%3)});
    notation(ctx,p,term,164,y,{size:31,width:122,height:69,ink:p.other});
    arrow(ctx,[241,y],[301,y],p.ink,2.4,13);
    const k=m.range(i*1.6+1,i*1.6+2.6);
    group(ctx,{opacity:k},()=>{
      notation(ctx,p,answer,418,y,{size:32,width:184,height:69,ink:p.mark});
      label(ctx,where,631,y,{size:23,color:p.ink});
    });
  }
}
sequence([
  {paint:card([-2,2],1,[sq,x=>x*x,[0,4]],[frac(cube,3),x=>x**3/3,[-3,3]],walk(-1.95,1.95,24)),paper:"meadow",lines:[
    [0,"Jeder Eintrag in diesem Atlas hat zwei Seiten. Links liest du eine Höhe ab. Rechts suchen wir einen Graphen, der dort genau diese Steigung hat."],
    [8,"Die linke Höhe ist x Quadrat. Ableiten senkt eine positive ganzzahlige Potenz um eins. Wir versuchen es deshalb rechts mit der dritten Potenz."],
    [16,"Die Ableitung von x hoch drei ist dreimal x Quadrat. Teile vorher durch drei. Bei null ist die Tangente waagerecht. Auf beiden Seiten steigt die Kurve."]
  ]},
  {paint:rows([[0,[parens(cube),"′ = 3",sq]],[7,[parens(frac(cube,3)),"′ =",frac(3,3),sq,"=",sq]],
    [14,[parens(frac(newPower,"n + 1")),"′ =",frac("n + 1","n + 1"),power,"=",power]],[23,"n ≠ −1"]],37),paper:"linen",lines:[
    [25,"Warum funktioniert dieser Ausgleich? Der ursprüngliche Exponent erscheint beim Ableiten als Faktor vor der neuen Potenz."],
    [32,"Der Teiler drei bleibt stehen. Er kürzt sich mit dem entstehenden Faktor drei."],
    [39,"Allgemein für ganzzahlige Exponenten n. Erhöhe um eins und teile durch denselben neuen Exponenten. Prüfe durch Ableiten."],
    [48,"Für n gleich minus eins stünde null im Nenner. Diese Regel hat also eine echte Lücke. Negative Potenzen schließen zudem x gleich null aus."]
  ]},
  {paint:card([-3,3],1,[pow("x","−2"),x=>1/(x*x),[0,5]],[["−",recip],x=>-1/x,[-3,3]],
    track([0,-2.8],[9,-.51],[10,.51,"cut"],[23,2.8]),{exclude:[0]}),paper:"tide",lines:[
    [57,"Teste zuerst minus zwei. Die neue Hochzahl ist minus eins. Die Division durch minus eins stellt ein Minus vor den Kehrwert."],
    [65,"Beachte die Lücke. Die linke Kurve ist auf beiden Seiten positiv. Rechts steigt daher jeder der beiden getrennten Äste."],
    [73,"Tatsächlich ist die Ableitung von minus eins durch x gleich plus eins durch x Quadrat. Wähle das Intervall stets auf einer Seite der Null."]
  ]},
  {paint:rows([[0,[power,"=",pow("x","−1"),"=",recip],"n = −1"],
    [7,["(ln x)′ =",recip],"x > 0"],[14,["(ln(−x))′ =",frac("−1","−x"),"=",recip],"x < 0"],
    [22,["(ln |x|)′ =",recip],"x ≠ 0"]],38),paper:"linen",lines:[
    [81,"Jetzt der ausgeschlossene Exponent. Die gesuchte Ableitung ist der Kehrwert von x. Suche in den Ableitungen, die wir schon kennen."],
    [88,"Auf der positiven Seite liefert der natürliche Logarithmus genau diesen Kehrwert."],
    [95,"Ist x negativ, ist minus x positiv. Leite den Logarithmus von minus x ab. Die innere Ableitung ist minus eins. Die beiden Minuszeichen kürzen sich."],
    [103,"Beide Formeln lassen sich als Logarithmus des Betrags schreiben. Die Betragsstriche stehen im Argument, also innerhalb des Logarithmus."]
  ]},
  {paint:card([-3,3],1,[recip,x=>1/x,[-3,3]],[log,x=>Math.log(Math.abs(x)),[-2,2]],
    track([0,-2.9],[11,-.39],[12,.39,"cut"],[24,2.9]),{wait:0,exclude:[0]}),paper:"meadow",lines:[
    [111,"Verfolge links den Kehrwert auf der negativen Seite. Er ist negativ. Der Logarithmus des Betrags fällt dort immer steiler zur Lücke hin."],
    [119,"Die Marke springt auf die andere Seite. Für positive x steigt der Logarithmus. Kein Teil der Zeichnung verbindet die Äste durch die Null."],
    [127,"Auf den beiden Intervallen sind unabhängige Konstanten möglich. Für ein gewöhnliches Integral durch die Polstelle dürfen wir diese Formel nicht einfach an den beiden äußeren Grenzen auswerten."]
  ]},
  {paint:rows([[0,["F(x) = ln |x| +",sub("C","−")],"x < 0"],[6,["F(x) = ln |x| +",sub("C","+")],"x > 0"],
    [13,["ln |−1| = 0 = ln |1|"],"nur Randwerte"]],38),paper:"clay",lines:[
    [137,"Die Höhe des linken Astes kann frei gewählt werden. Der Kehrwert bleibt seine Ableitung."],
    [143,"Dasselbe gilt rechts. Diese Freiheit erklärt, warum eine Differenz zwischen beiden Ästen keine Flächenbilanz über die Lücke bestimmt."],
    [150,"Bei minus eins und eins steht zwar derselbe Logarithmuswert. Zum Anwenden des Hauptsatzes fehlt die Stetigkeit auf dem ganzen Stück."]
  ]},
  {paint:card(period,1,[sin,Math.sin,trigLine],["−cos x",x=>-Math.cos(x),trigLine],walk(-3.14,3.14,23)),paper:"tide",lines:[
    [159,"Eine neue Seite. Winkel stehen im Bogenmaß. Links ist der Sinus. Welche Welle hat genau dort ihre tiefste Stelle, wo der Sinus von negativ zu positiv wechselt?"],
    [167,"Bei null liegt rechts ein Tal. Die Ableitung von Kosinus ist minus Sinus. Das zusätzliche Minus vor dem Kosinus gibt die richtige Steigung."],
    [175,"Bei π halbe erreicht der Sinus eins. Dort steigt der negative Kosinus mit Steigung eins durch die Nulllinie."]
  ]},
  {paint:card(period,1,[cos,Math.cos,trigLine],[sin,Math.sin,trigLine],walk(-3.14,3.14,16)),paper:"meadow",lines:[
    [183,"Beim Kosinus genügt der Sinus als Stammfunktion. Hier ist kein Minus nötig."],
    [191,"Bei x gleich null steigt der Sinus mit Steigung eins. An seinem Hochpunkt ist die Steigung null. Genau dort verschwindet der Kosinus."]
  ]},
  {paint:card([-2,2],1,[e,Math.exp,[0,8]],[e,Math.exp,[0,8]],walk(-2,2,16)),paper:"night",lines:[
    [199,"Eine besondere Seite gehört der natürlichen Exponentialfunktion. Die beiden Kurven haben dieselbe Form und dieselben Werte."],
    [207,"Ihre Ableitung ist die Funktion selbst. Die Wahl der Konstanten ist weiter frei. Hier haben wir auf eine Verschiebung verzichtet."]
  ]},
  {paint:rows([[0,["f(x) = 4",cube,"− 2 cos x +",e]],
    [7,["F(x) =",frac([4,pow("x",4)],4),"− 2 sin x +",e]],
    [15,["F′(x) = 4",cube,"− 2 cos x +",e]],
    [23,["G(x) = F(x) + C"]]],35),paper:"linen",lines:[
    [215,"Kombiniere jetzt drei Einträge. Gesucht ist eine Stammfunktion von vier x hoch drei minus zweimal Kosinus x plus e hoch x."],
    [222,"Jeden Summanden einzeln zurückverfolgen. Die festen Faktoren bleiben. Beim ersten kürzt sich die Vier mit dem neuen Teiler."],
    [230,"Die Probe läuft in Leserichtung der Ableitung. x hoch vier liefert vier x hoch drei. Minus zweimal Sinus liefert minus zweimal Kosinus. Die Exponentialfunktion bleibt."],
    [238,"Eine einzige Konstante am Ende reicht auf einem Intervall aus. Drei einzeln gewählte Konstanten würden sich zu einer einzigen Zahl addieren."]
  ]},
  {paint:rows([[0,["f(x) =",frac(3,"x"),"− 2 sin x"]],
    [7,["F(x) = 3 ln |x| + 2 cos x + C"]],[15,["F′(x) =",frac(3,"x"),"− 2 sin x"]]],39),paper:"tide",lines:[
    [246,"Letzte Probe auf einem Intervall ohne null. Welcher Term hat die Ableitung drei durch x minus zweimal Sinus x?"],
    [253,"Dreimal der Logarithmus des Betrags und plus zweimal Kosinus. Das Plus ist wichtig."],
    [261,"Zur Kontrolle entsteht beim Ableiten des Kosinus selbst ein Minus. Die Ableitung des Logarithmus des Betrags gilt auf beiden Seiten der Null."]
  ]},
  {paint:contents,paper:"meadow",lines:[
    [269,"Überdecke gedanklich die rechte Spalte. Sage für jede linke Funktion eine Stammfunktion voraus. Die erste Zeile gilt hier für ganzzahlige Exponenten im jeweiligen Definitionsbereich."],
    [278,"Lies jetzt von rechts nach links. So prüfst du jeden Eintrag direkt durch Ableiten."],
    [286,"Jeder Eintrag steht für eine ganze Familie. Ein vorgegebener Funktionswert wählt auf dem zugehörigen Intervall ein bestimmtes Mitglied aus."]
  ]}
],{cover:170});
