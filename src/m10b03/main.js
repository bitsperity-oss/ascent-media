import { exercise } from "../../shared/math/tasks/exercise.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { notation,pow,sub,frac,parens } from "../../shared/math/view/notation.js";
import { arrow } from "../../shared/math/view/draw.js";

const log=(base,x)=>[sub("log",base),parens(x)];
const laws=proof({tag:"Beweis",title:"Drei Gesetze aus einer Idee",question:"Beweise die Regeln für Produkt, Quotient und Potenz. Du darfst die Potenzgesetze für positive Basen verwenden. Ordne gültige Aussagen oder schreibe selbst. Die drei Rechnungen dürfen ihre Reihenfolge tauschen.",
 cards:{
   sum:{text:"Für Summen gilt ebenfalls u + v = q^(a + b).",error:"Das Potenzgesetz für die Addition der Exponenten setzt eine Multiplikation der Potenzen voraus."},
   prod:{text:"Für das Produkt gilt uv = qᵃ · qᵇ = q^(a + b). Sein Logarithmus ist also a + b.",needs:["sub"]},
   repeat:{text:"Da u und v positiv sind, müssen auch a und b positiv sein.",error:"Ein positiver Wert kann auch bei einem negativen Exponenten entstehen. 2⁻¹ ergibt ein Halb."},
   start:{text:"Sei q positiv und ungleich 1. Für u, v > 0 setzen wir a = log_q(u) und b = log_q(v). Sei r eine beliebige reelle Zahl."},
   raise:{text:"Für die Potenz gilt uʳ = (qᵃ)ʳ = q^(ar). Also ist ihr Logarithmus r · a.",needs:["sub"]},
   sub:{text:"Damit sind u = qᵃ und v = qᵇ. Zu jeder positiven Zahl gehört genau ein Exponent zur Basis q.",needs:["start"]},
   result:{text:"Alle drei Argumente sind positiv. Ersetzen wir a und b durch ihre Logarithmen, erhalten wir die drei behaupteten Gesetze.",needs:["prod","div","raise"]},
   div:{text:"Für den Quotienten gilt u/v = qᵃ/qᵇ = q^(a − b). Also ist sein Logarithmus a − b.",needs:["sub"]}
 },
 hint:"Schreibe u und v als Potenzen zur selben Basis. Die Eindeutigkeit des Exponenten macht aus jeder Potenzgleichung eine Logarithmusgleichung.",
 solution:"Seien a und b die Logarithmen von u und v zur Basis q. Dann sind u = qᵃ und v = qᵇ. Produkt, Quotient und r-te Potenz von u ergeben die Potenzen von q mit Exponenten a + b, a − b bzw. r · a. Wegen der Eindeutigkeit sind das genau die gesuchten Logarithmen. Einsetzen von a und b liefert die Regeln.",
 criteria:["Ich nenne q > 0, q ≠ 1, u > 0, v > 0 und erlaube reelle r.","Ich schreibe beide Zahlen mit derselben Basis und verwende die drei richtigen Potenzgesetze.","Ich begründe, warum ich die Exponenten als Logarithmen ablesen darf, und ersetze a und b."]});
exercise({decoration:false,lead:"Wir schreiben log_q(u) für den Logarithmus von u zur Basis q. Zu jedem positiven u gehört genau ein reeller Exponent, falls q > 0 und q ≠ 1.",
 steps:[
 {tag:"Potenzen",title:"Drei Rechnungen ohne Rechner",question:"Setze u = 8 und v = 1/4. Gib beide als Zweierpotenzen an, indem du ihre Exponenten nennst. Bestimme dann die drei Logarithmen zur Basis zwei.",
  paper:"tide",alt:"u gleich 8, v gleich ein Viertel. Gesucht sind die Logarithmen von uv, u/v und u hoch minus zwei.",
  paint({ctx,p,model}){
    notation(ctx,p,["u = 8","      v =",frac(1,4)],380,51,{size:35});
    for(const [i,t] of [["u","·","v"],frac("u","v"),pow("u","−2")].entries()){
      const y=132+107*i;
      notation(ctx,p,log(2,t),200,y,{size:36,height:90});
      arrow(ctx,[342,y],[443,y],p.other,3,14);
      notation(ctx,p,model.done?["3 − 2 = 1","3 + 2 = 5","−2 · 3 = −6"][i]:"?",582,y,{size:32,ink:p.mark,width:264});
    }
  },
  fields:[number("u","Exponent zu 8",3,{wrong:"Multipliziere Zweien bis zur 8."}),number("v","Exponent zu 1/4",-2,{wrong:"Ein Kehrwert gehört zu einem negativen Exponenten."}),
   number("prod","log₂(uv)",1,{wrong:"8 · 1/4 = 2. Zu welchem Exponenten gehört 2?"}),
   number("quot","log₂(u/v)",5,{wrong:"Die Division durch 1/4 multipliziert mit 4. Prüfe, welche Zweierpotenz 32 ergibt."}),
   number("power","log₂(u⁻²)",-6,{wrong:"Schreibe (2³)⁻² als eine einzige Potenz."})],
  hint:"u = 2³ und v = 2⁻². Bei gleicher Basis kannst du direkt mit den Exponenten rechnen.",
  solution:"Die Exponenten sind 3 und −2. Das Produkt ist 2¹, der Quotient 2⁵. Die Potenz ist 2⁻⁶. Die Logarithmen lauten 1, 5 und −6."},
 illustrated(laws,{paper:"linen",alt:"Zu zeigen sind die Produktregel mit einer Summe, die Quotientenregel mit einer Differenz und die Potenzregel mit einem Faktor.",
   paint({ctx,p}){
     const u=log("q","u"),v=log("q","v");
     const lines=[[log("q","uv"),"=",u,"+",v],[log("q",frac("u","v")),"=",u,"−",v],
      [log("q",pow("u","r")),"=","r","·",u]];
     for(const [i,expr] of lines.entries())notation(ctx,p,expr,380,73+i*125,{size:43,width:687,height:105});
   }}),
 {tag:"Gegenrichtung",title:"Gilt das auch für eine fallende Kurve?",question:"Die Basis ist 1/2. Für u = 4 und v = 1/8 gilt a = −2, b = 3. Berechne die Logarithmen von u/v und von √u. Muss wegen der fallenden Kurve ein Vorzeichen geändert werden?",
  paper:"meadow",alt:"Logarithmen zur Basis ein Halb für den Quotienten und für die Quadratwurzel.",
  paint({ctx,p}){
    for(const [i,x] of [frac("u","v"),pow("u",frac(1,2))].entries()){
      notation(ctx,p,log(frac(1,2),x),380,105+186*i,{size:55,height:144});
    }
  },
  fields:[number("one","Logarithmus von u/v",-5,{wrong:"Berechne a − b. Prüfe durch (1/2)⁻⁵."}),
    number("two","Logarithmus von √u",-1,{wrong:"Der Wurzelexponent 1/2 multipliziert a."}),
    choice("flip","Was ändert die fallende Kurve?",{yes:"Wir vertauschen a und b beim Subtrahieren.",no:"Die Gesetze gelten unverändert. Wir haben Gleichheiten mit Potenzen begründet."},"no",{wrong:"Eine fallende Funktion kehrt die Ordnung ungleicher Werte um. Gleiche Werte bleiben gleich."})],
  hint:"Nimm für den Quotienten die erste Zahl minus die zweite. Für die Wurzel gilt r = 1/2.",
  solution:"a − b = −5 und a/2 = −1. Die Probe stimmt, denn (1/2)⁻⁵ = 32 = u/v und (1/2)⁻¹ = 2 = √u. Das Fallen kehrt bei Ungleichungen die Ordnung um, alle drei Gleichheiten bleiben gültig."}]});
