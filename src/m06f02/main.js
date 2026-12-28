import { sequence } from "../../shared/math/stage/sequence.js";
import { turningStaff } from "../../shared/math/scenes/turning-staff.js";

const staff=turningStaff();
function pier({ctx,m,index}){
  const t=m.t;
  const level=2*m.range(10.2,15)-4*m.range(20.1,26.5)+.5*m.range(67.2,70.7);
  const caption=t<29?(level>0?"über der Null":level<0?"unter der Null":"Nullmarke"):[null,null,null,"−2 cm",
    "Kleinere Zahlen liegen weiter links.","−2 liegt links von −1.","jeder Schritt in zwei Hälften",
    "ein halber Schritt nach rechts","drei halbe Schritte links von null",
    "−1,5 cm = −3/2 cm","ganze Zahlen und Brüche","auch −2 ist eine rationale Zahl",
    "−2 < −1,5 < −1"][index];
  const which=t<39?undefined:t<56?"ganze Zentimeter":t<71?"halbe Zentimeter":
    t<95?"derselbe Punkt":"rationale Zahlen";
  staff(ctx,m.reduced?0:t,{turn:m.range(31,36),spread:m.range(39.1,43.2),
    fine:m.range(56.9,60),value:level,compare:t>=48&&t<66||t>=110?-1:undefined,caption,which});
}
sequence([{paint:pier,paper:"linen",lines:[
  [0,"Am Steg haben wir einen Strich als Null festgelegt. Er liegt genau an der Wasseroberfläche. Null bedeutet hier keineswegs, dass der See leer ist."],
  [10,"Steigt das Wasser um zwei Zentimeter, steht der Pegel bei plus zwei. Die Zahlen über der Marke sind positiv.","+2 cm"],
  [19,"Fällt der Pegel um vier Zentimeter, steht das Wasser zwei Zentimeter unter der Null. Wir schreiben minus zwei.","2 cm − 4 cm = −2 cm"],
  [29,"Markiere diesen Stand auf einer Kopie des Messstabs. Drehe die Kopie so, dass die Spitze nach rechts zeigt. Was wird aus unten?"],
  [38,"Unten ist jetzt links. Die Null bleibt der Ursprung. Gleich große Schritte auf dem Stab sind auch auf der Zahlengeraden gleich groß."],
  [47,"Minus zwei liegt weiter links als minus eins. Es ist die kleinere Zahl. Beide und auch die Null sind ganze Zahlen.","−2 < −1 < 0"],
  [56,"Ein Wasserstand kann auch zwischen zwei Strichen liegen. Teile jeden Zentimeter in zwei gleich lange Strecken."],
  [65,"Gehe von minus zwei einen halben Schritt nach rechts. Genau in der Mitte zwischen minus zwei und minus eins liegt minus eins Komma fünf."],
  [75,"Beginne stattdessen bei null. Drei halbe Schritte nach links bringen dich an dieselbe Stelle."],
  [84,"Minus drei Halbe und minus eins Komma fünf beschreiben denselben Stand. Das Minuszeichen gehört zum ganzen Bruch.","−3/2 = −1,5"],
  [94,"Eine Zahl heißt rational, wenn du sie als Bruch aus zwei ganzen Zahlen schreiben kannst. Im Nenner darf keine Null stehen."],
  [103,"Auch jede ganze Zahl lässt sich so schreiben. Zum Beispiel minus zwei mit dem Nenner eins.","−2 = −2/1"],
  [111,"Der rote Punkt liegt zwischen zwei negativen ganzen Zahlen. Am Steg heißt das anderthalb Zentimeter unter der Nullmarke.","−2 < −1,5 < −1"]
]}],{cover:44});
