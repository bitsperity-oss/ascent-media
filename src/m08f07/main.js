import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { sheet } from "../../shared/math/tasks/sheet.js";
import { positiveRule } from "../../shared/math/models/positive-rule.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { heron,power,certified,fixed } from "../../shared/math/models/roots.js";
import { mosaic } from "../../shared/math/view/root-tiles.js";
import { bracket } from "../../shared/math/view/bracket.js";
import { label } from "../../shared/math/view/draw.js";
const first=heron(7,3,1)[0],bound=Q.decimal("2,65");
function at(v){
  try{return polynomial(v??"")[0];}catch{return undefined;}
}
function edge(key,left){
  const name=left?"Untere":"Obere";
  return [
    number(key,name+" Grenze",null,{check:text=>{
      const v=polynomial(text)[0];
      if(v.n<0n)return "Wir betrachten nur nichtnegative Längen.";
      if(left?power(v).sub(7).n>=0n:power(v).sub(7).n<=0n)return "Vergleiche das Quadrat mit 7. Liegt die Grenze auf der richtigen Seite?";
      return fixed(v,3)==="2,646"||"Diese Grenze reicht zum Runden noch nicht. Rücke näher an die Wurzel heran.";
    }}),
    number(key+"2",left?"Quadrat der unteren Grenze":"Quadrat der oberen Grenze",null,{check:(text,v)=>{
      const x=at(v[key]);
      if(!x)return "Trage zuerst die Grenze ein.";
      return power(x).equals(polynomial(text)[0])||"Quadriere genau deine Grenze ohne Rundung. Du darfst auch einen Term mit ^2 eingeben.";
    }})
  ];
}
exercise({decoration:false,lead:"Wir suchen √7. Im Heron-Verfahren mitteln wir bei jedem Schritt zwei positive Längen mit Produkt sieben. Gerundet wird erst am Ende.",
  steps:[
    {tag:"Von Hand",title:"Ein Schritt ab drei",
      question:"Berechne die zweite Länge und das arithmetische Mittel. Gib beide Werte exakt an, zum Beispiel als Bruch.",
      paper:"meadow",alt:"Rechteck der Fläche sieben. Die waagerechte Seite misst drei, die senkrechte ist gesucht.",
      paint({ctx,p}){
        mosaic(ctx,p,{x:112,y:306,unit:97,w:3,h:7/3,caption:"A = 7",mode:"jade"});
        label(ctx,"3",257,353,{color:p.ink,size:32});
        label(ctx,"?",70,193,{color:p.mark,size:36});
        label(ctx,"x · y = 7",574,145,{color:p.ink,size:33});
        label(ctx,"(x + y) / 2",574,255,{color:p.other,size:34});
      },
      fields:[number("mate","Zweite Seite",first.other,{wrong:"Teile 7 durch 3. Lass den Bruch stehen."}),
        number("next","Nächste Näherung",first.next,{wrong:"Addiere 3 und 7/3. Halbiere die ganze Summe."})],
      hint:"Die neue Schätzung liegt zwischen 7/3 und 3. Setze Klammern um die Summe.",
      solution:"Die zweite Seite ist 7/3. Das Mittel (3 + 7/3)/2 ergibt 8/3. Mit diesem Wert geht es weiter."},
    {tag:"Tabellenblatt",title:"Wiederhole die Regel",
      question:"B2 enthält die 3. Schreibe in B3 eine Formel, die aus B2 die nächste Näherung macht. Kopiere sie nach unten. Markiere den ersten Wert unter 2,65. Nur die Anzeige rundet auf acht Stellen.",
      ...sheet({initial:3,n:4,parse:positiveRule,display:x=>fixed(x,8),period:"Schritt",quantity:"Näherung",
        mark:"Erste Näherung unter 2,65 markieren",expected:"(x+7/x)/2",
        marked:(i,rows)=>i===rows.findIndex(r=>r.value.sub(bound).n<0n),
        wrong:({rows})=>rows[1].value.equals(first.next)?"Der erste Wert stimmt. Berechne auch die zweite Seite in jedem Schritt mit dem aktuellen Zellbezug.":"Bilde zuerst die Summe aus B2 und der zweiten Seite 7/B2. Halbiere die ganze Summe.",
        wrongRow:i=>i===1?"2,666… liegt über der Grenze.":"Prüfe, ob die vorige Näherung schon kleiner als 2,65 war."}),
      fields:[choice("enough","Zwei Anzeigen stimmen auf acht Stellen überein. Beweist das allein die Rundung?",{
        yes:"Ja, jede wiederholte Anzeige ist exakt.",no:"Nein. Die Anzeige kann Unterschiede verdecken. Ich brauche Schranken."},"no",
        {wrong:"Bei gerundeten Anzeigen können verschiedene Brüche gleich aussehen."})],
      hint:"Verwende B2 für beide Vorkommen der veränderlichen Seite. Die Zeichen / und * stehen für Teilen und Multiplizieren.",
      solution:"=(B2+7/B2)/2 berechnet den Mittelwert. B3 enthält 8/3, B4 enthält 127/48 ≈ 2,64583333. Das ist der erste Wert unter 2,65. Die letzten zwei Anzeigen reichen allein noch nicht als Beweis."},
    {tag:"Beleg",title:"Sichere die dritte Nachkommastelle",
      question:"Wähle zwei positive Dezimalzahlen, zwischen denen √7 liegt und die auf dieselben drei Nachkommastellen runden. Prüfe jede Grenze mit ihrem exakten Quadrat. Du kannst einen Ausdruck wie 2,6^2 eingeben.",
      paper:"tide",alt:"Zwei Schranken sollen die Wurzel einschließen. Beide müssen bei drei Nachkommastellen dieselbe Rundung ergeben.",
      paint({ctx,p,model}){
        const {lo,hi}=model.values,a=at(lo),b=at(hi);
        const good=a&&b&&a.number()>=2.644&&b.number()<=2.647&&a.number()<b.number();
        label(ctx,"Unteres Quadrat   <   7   <   oberes Quadrat",380,56,{size:31,color:p.ink,max:679});
        if(good)bracket(ctx,p,{start:2.644,end:2.647,y:191,lo:a.number(),hi:b.number(),low:fixed(a,6),high:fixed(b,6)});
        else label(ctx,"…   <   √7   <   …",380,181,{color:p.ink,size:42});
        const result=model.done&&good?certified(7,a,b):null;
        label(ctx,result?"√7 ≈ "+result:"Heron ab 3    →    2,64575131…",380,327,{size:33,color:p.mark});
      },
      fields:[...edge("lo",true),...edge("hi",false),
        number("answer","√7 auf drei Nachkommastellen","2,646",{wrong:"Prüfe die vierte Nachkommastelle deiner beiden Grenzen."})],
      hint:"Probiere als Grenzen zwei benachbarte Zehntausendstel um die Anzeige 2,64575131. Liegt das eine Quadrat unter und das andere über 7?",
      solution:"Zum Beispiel ist 2,6457² = 6,99972849 < 7 und 2,6458² = 7,00025764 > 7. Wegen der positiven Zahlen gilt 2,6457 < √7 < 2,6458. Beide Grenzen runden auf 2,646."}],
  ending:"Das Tabellenblatt liefert eine Vermutung. Das Quadrieren beider Grenzen macht die Rundung verlässlich."});
