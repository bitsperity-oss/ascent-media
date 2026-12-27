import { exercise } from "../../shared/math/tasks/exercise.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { exchange } from "../../shared/math/models/exchange.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { line,dot,label,group } from "../../shared/math/view/draw.js";
import { notation,pow,sub } from "../../shared/math/view/notation.js";
import { col,arrayMath } from "../../shared/math/view/array-math.js";
import { arrayOf } from "../../shared/math/view/matrix-product.js";

const law=exchange(.2,.1),swap=exchange(1,1);
const distances=Array.from({length:7},(_,i)=>law.after([300,0],12+i)[0].sub(100).number());
const band=plane([11.5,18.5],[0,3.1],[82,61,594,254]),orbit=plane([-.4,8.4],[0,320],[83,62,588,252]);
const threshold=reveal({duration:3.3,paper:"meadow",
  alt:"Abstand nach n Nächten gleich 200 mal 0,7 hoch n. Gesucht ist der erste Abstand unter eins.",
  explain:"14 Nächte reichen nicht. Ab der fünfzehnten liegen die Abstände unter eins.",
  paint({ctx,p,m,model}){
    if(!model.show){
      notation(ctx,p,[sub("d",0),"= |300 − 100| = 200"],380,88,{size:41});
      notation(ctx,p,[sub("d","n"),"= 200 ·",pow("0,7","n")],380,205,{size:48,ink:p.other});
      notation(ctx,p,[sub("d","n−1"),"≥ 1    und    ",sub("d","n"),"< 1"],380,324,{size:36,ink:p.mark});
      return;
    }
    const g=band;
    chart(ctx,p,g,{dy:.5,xTitle:"Nacht n",yTitle:"Abstand zu 100",size:21});
    line(ctx,[g.point(11.5,1),g.point(18.5,1)],p.ink,3.2,[8,6]);
    distances.forEach((v,i)=>group(ctx,{opacity:m.stagger(i,.38,.1,.54)},()=>{
      const ink=v<1?p.other:p.mark;
      line(ctx,[g.point(12+i,0),g.point(12+i,v)],ink,4.2);
      dot(ctx,...g.point(12+i,v),7,ink,p.ink,1.9);
    }));
  }});
const alternation=reveal({duration:3.7,paper:"tide",
  alt:"Die Matrix P hat Nullen auf der Diagonalen und Einsen daneben. Anfangsverteilung 300 in A, null in B.",
  explain:"Die Folge der Bestände in A springt zwischen 300 und 0. Der Fixwert 150 liegt in der Mitte.",
  paint({ctx,p,m,model}){
    if(!model.show){
      arrayMath(ctx,p,["P =",arrayOf(swap.M)],380,99,{size:49,height:143});
      arrayMath(ctx,p,["P ·",col([300,0]),"=",col(["?","?"])],380,289,{size:45,height:141});return;
    }
    const g=orbit;
    chart(ctx,p,g,{dy:75,xTitle:"Nacht n",yTitle:"A",size:22});
    line(ctx,[g.point(-.4,150),g.point(8.4,150)],p.ink,2.7,[9,8]);
    label(ctx,"Fixwert",g.x(4.5),g.y(150)-19,{size:23,color:p.ink});
    for(let i=0;i<=8;i++){
      const v=swap.after([300,0],i)[0].number();
      group(ctx,{opacity:m.stagger(i,.37,0,.33)},()=>dot(ctx,...g.point(i,v),8,v?p.mark:p.other,p.ink,2));
    }
  }});
exercise({decoration:false,lead:"Exakte Anteile. Jede Nacht wechseln 20 % von A nach B und 10 % von B nach A. Insgesamt bleiben es 300. Die Aufteilung (100 | 200) ist ein Fixvektor, bleibt also unverändert.",
  steps:[proof({title:"Vom einzelnen Schritt zu allen Nächten",tag:"Beweis",
    question:"Zeige für jeden Start mit Summe 300, wie sich die Abweichung vom Fixwert mit jeder Nacht verändert. Beweise die Formel nach n Schritten und folgere die Grenzwerte beider Bestände. Ordne die richtigen Karten oder schreibe selbst.",
    cards:{
      next:{text:"Damit gilt Aₖ₊₁ = 0,8Aₖ + 0,1(300 − Aₖ) = 0,7Aₖ + 30.",needs:["sum"]},
      fixed:{text:"Es gibt nur einen Fixvektor mit Summe 300. Daher müssen alle Startverteilungen auf ihn zulaufen.",error:"Ein Fixvektor beschreibt einen stillstehenden Start. Wie verhalten sich andere Starts, wenn in jeder Nacht beide Wiesen vollständig tauschen?"},
      dist:{text:"Subtrahiere 100. Mit Dₖ = Aₖ − 100 folgt Dₖ₊₁ = 0,7Aₖ − 70 = 0,7Dₖ.",needs:["next"]},
      geom:{text:"Für n = 0 ist Dₙ = 0,7ⁿD₀ richtig. Gilt die Formel bei n, ergibt der nächste Schritt Dₙ₊₁ = 0,7 · 0,7ⁿD₀ = 0,7ⁿ⁺¹D₀.",needs:["dist"]},
      sum:{text:"Jeder Weggang ist ein Zugang auf der anderen Seite. Also gilt in jeder Nacht k die Gleichung Bₖ = 300 − Aₖ."},
      stop:{text:"Nach genügend vielen Schritten ist 0,7ⁿ genau null. Ab dieser Nacht gilt Aₙ = 100.",error:"Eine positive Zahl bleibt bei jeder endlichen Zahl von Multiplikationen positiv. Trenne Nähe und Gleichheit."},
      abs:{text:"Daher beträgt der Abstand |Aₙ − 100| genau 0,7ⁿ · |A₀ − 100|.",needs:["geom"]},
      end:{text:"Da 0 < 0,7 < 1, geht der Abstand gegen null. Aₙ strebt gegen 100. Aus der Summe folgt Bₙ → 200.",needs:["abs","sum"]}},
    criteria:["Ich nutze die Erhaltung, um eine einzige Rekursion für A aufzustellen.",
      "Ich subtrahiere den Fixwert und begründe die Potenzformel einschließlich n = 0 und Induktionsschritt.",
      "Ich unterscheide die Abweichung mit Vorzeichen von ihrem Betrag und begründe beide Grenzwerte."],
    hint:"Schreibe B als 300 − A. Der Faktor gehört zur Abweichung von 100. Zeige den Schritt zuerst für eine Nacht, dann für einen beliebigen Index.",
    solution:"Einsetzen von Bₖ = 300 − Aₖ ergibt Aₖ₊₁ = 0,7Aₖ + 30. Nach Abzug von 100 bleibt 0,7(Aₖ − 100). Bei n = 0 ist der Faktor eins. Jeder weitere Schritt multipliziert ihn mit 0,7. Damit gilt Aₙ − 100 = 0,7ⁿ(A₀ − 100). Auch der Betrag schrumpft um diesen Faktor. Er strebt gegen null, also Aₙ gegen 100 und Bₙ gegen 200."}),
  {tag:"Schranke",title:"Zum ersten Mal näher als eins",
    question:"Am Anfang liegen alle 300 in A. Finde die erste Nacht n mit |Aₙ − 100| < 1. Gib die Abstände in dieser und der vorigen Nacht auf drei Nachkommastellen an. Entscheide die Ungleichung vor dem Runden.",
    widget:calculation(threshold,{example:"200 · 0,7^10"}),
    fields:[number("n","Erste Nacht n",15,{wrong:"Teste n und n − 1. Die Abstände werden streng kleiner."}),
      rounded("before","Abstand davor","1,356",{wrong:"Setze n − 1 als Exponenten ein."}),
      rounded("after","Abstand in Nacht n","0,950",{wrong:"Runde erst das Ergebnis des Produkts. Die vierte Nachkommastelle entscheidet."})],
    hint:"Löse 200 · 0,7ⁿ < 1 durch Probieren oder mit dem Logarithmus. Bei der Division durch ln(0,7) dreht sich das Ungleichheitszeichen um.",
    solution:"n > ln(1/200)/ln(0,7) ≈ 14,855. In Nacht 14 beträgt der Abstand etwa 1,356, in Nacht 15 etwa 0,950. Die Abnahme ist streng. Damit ist 15 die erste passende Nacht. Der Abstand wird bei diesem Start nie genau null."},
  {tag:"Gegenbeispiel",title:"Ein Fixpunkt ohne Annäherung",
    question:"Jetzt wechseln in beiden Richtungen 100 %. Die Summe bleibt 300. Bestimme den einzigen festen Bestand in A, den Faktor für die vorzeichenbehaftete Abweichung und den Bestand in A nach 101 Nächten für den Start (300 | 0).",
    widget:alternation,fields:[number("x","Fixwert in A",150,{wrong:"Beim Tausch kann A nur unverändert bleiben, wenn A und B gleich groß sind."}),
      number("q","Faktor für die Abweichung",-1,{wrong:"Ziehe den Fixwert von 300 − A ab. Auf welcher Seite liegt der neue Wert?"}),
      number("a","A nach 101 Nächten",0,{wrong:"Zwei Vertauschungen ergeben die Ausgangslage. Ist die Zahl der Schritte gerade?"}),
      choice("claim","Was folgt für den angegebenen Start?",{half:"Wegen des Fixpunkts gilt Aₙ → 150.",
        always:"Die Abweichung wechselt ihr Vorzeichen. Ihr Betrag bleibt 150. Die Folge besitzt keinen Grenzwert.",
        average:"Der Mittelwert zweier Nächte ist 150. Also konvergiert jede der beiden Teilfolgen gegen 150."},"always",
        {wrong:"Vergleiche die Teilfolgen mit geradem und ungeradem Index."})],
    hint:"Aₖ₊₁ = 300 − Aₖ. Ein fester Wert muss gleich seinem Tauschpartner sein. Berechne zwei Schritte, bevor du den Schluss ziehst.",
    solution:"A = 300 − A liefert 150. Es gilt Aₖ₊₁ − 150 = −(Aₖ − 150). Gerade Indizes liefern 300, ungerade null, also auch Nacht 101. Die beiden Teilfolgen haben verschiedene Grenzwerte. Ein eindeutiger Fixvektor mit vorgegebener Summe genügt für Konvergenz nicht."}
  ]});
