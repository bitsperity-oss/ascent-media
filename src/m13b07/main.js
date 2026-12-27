import { exercise } from "../../shared/math/tasks/exercise.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { pow,frac,notation } from "../../shared/math/view/notation.js";
import { integralLine,integral } from "../../shared/math/view/integral.js";

exercise({decoration:false,lead:"Für x ≥ 1 habe ein Rotationskörper den Radius r(x) = x⁻ᵃ. Der Exponent a ist eine beliebige reelle Zahl. Die Drehachse ist die x-Achse.",
  steps:[proof({title:"Die Grenze für den Exponenten",tag:"Beweis",
    question:"Beweise, dass das Volumen genau für a > 1/2 endlich ist. Nenne dann seinen Wert. Ordne die tragfähigen Karten oder schreibe selbst. Berücksichtige die Stelle, an der die Potenzregel für die Stammfunktion aussetzt.",
    cards:{
      grow:{text:"Für b > 0 wächst Rᵇ ohne Schranke. Da π/b positiv ist, divergiert V(R) gegen plus unendlich.",needs:["power"]},
      log:{text:"Für b = 0 ist 2a = 1. Dann gilt V(R) = π ln R, also gibt es auch hier keinen endlichen Grenzwert.",needs:["body"]},
      all:{text:"Für jedes a > 0 fällt der Radius gegen null. Damit ist das Volumen immer endlich.",error:"Ein kleiner Radius allein genügt nicht. Bei a = 1/2 wird die Querschnittsfläche π/x. Prüfe deren Integral."},
      shrink:{text:"Für b < 0 geht Rᵇ gegen null. Es folgt lim V(R) = −π/b = π/(2a − 1).",needs:["power"]},
      body:{text:"A(x) = πx⁻²ᵃ. Integriere A zunächst von 1 bis zu einem endlichen R > 1 und setze b = 1 − 2a."},
      hole:{text:"Für b = 0 gilt R⁰ − 1 = 0. Der Grenzwert des Volumens ist null.",error:"Prüfe den Nenner. Die Potenzformel gilt nur für b ≠ 0. Was ist eine Stammfunktion von 1/x?"},
      done:{text:"Die drei Fälle sind vollständig. Nur b < 0, gleichbedeutend mit a > 1/2, liefert endliches Volumen.",needs:["grow","shrink","log"],early:"Beide Vorzeichen und der Sonderfall b = 0 müssen vor dem Schluss stehen."},
      power:{text:"Für b ≠ 0 gilt V(R) = π(Rᵇ − 1)/b. Denn die Ableitung von xᵇ/b ist x⁻²ᵃ.",needs:["body"]}},
    criteria:["Ich leite die Kreisfläche aus dem Radius ab und verwende zuerst eine endliche obere Grenze.",
      "Ich prüfe beide Vorzeichen von 1 − 2a, berechne den endlichen Grenzwert und begründe die Divergenz auf der anderen Seite.",
      "Am ausgeschlossenen Exponenten verwende ich den Logarithmus und begründe damit auch die Notwendigkeit der strengen Ungleichung."],
    hint:"Setze b = 1 − 2a. Welche Stammfunktion hat x hoch (b − 1) für b ≠ 0? Und welche für b = 0?",
    solution:"Der Querschnitt ist πx⁻²ᵃ. Für b = 1 − 2a ≠ 0 ergibt die Integration von 1 bis R den Ausdruck π(Rᵇ − 1)/b. Bei b > 0 wächst er unbeschränkt. Bei b < 0 gilt Rᵇ → 0, also V = −π/b = π/(2a − 1). Bei b = 0 wächst π ln R unbeschränkt. Somit ist V genau für a > 1/2 endlich."}),
    {tag:"Grenznähe",title:"Bis zur Hälfte",
      question:"Nimm a = 0,501 exakt. Berechne das gesamte Volumen. Wie groß muss n sein, damit bis R = 2ⁿ genau die Hälfte enthalten ist? Entscheide auch, ob die ebene Fläche unter r endlich bleibt.",
      paper:"linen",alt:"a = 501/1000, obere Grenze R = 2 hoch n. Der Rest nach R ist das Integral des Querschnitts ab R.",
      paint({ctx,p}){
        notation(ctx,p,["a =",frac(501,1000),"    R =",pow(2,"n")],380,64,{size:41,ink:p.mark});
        integralLine(ctx,p,["Rest =",integral("R","∞",["π",pow("x","−2a")])],380,208,{size:42});
        notation(ctx,p,["Rest =",frac("V",2)],380,338,{size:40,ink:p.other});
      },
      fields:[
        piTerm("v","Gesamtvolumen","500π",{wrong:"Berechne 2a − 1 exakt. Es ist positiv, aber sehr klein."}),
        number("n","Exponent n",500,{wrong:"Der relative Rest ist R hoch (1 − 2a). Setze 2ⁿ ein und vergleiche mit 2⁻¹."}),
        choice("flat","Ebene Fläche ab 1",{same:"Die Fläche ist endlich, weil das Volumen endlich ist.",
          no:"Die Fläche divergiert. Bei der Integration von r hat die Potenz von R den positiven Exponenten 1 − a.",
          log:"Die Fläche divergiert logarithmisch, weil a größer als 1/2 ist."},"no",
          {wrong:"Für die ebene Fläche integrierst du r ohne Quadrat. Wann ergibt sich dabei ein Logarithmus?"})],
      hint:"Ziehe V(R) von V ab und teile durch V. Die Konstante π/(2a − 1) fällt weg. Nutze (2ⁿ)ᵇ = 2ⁿᵇ.",
      solution:"2a − 1 = 0,002 = 1/500. Also V = 500π. Der relative Rest ist R hoch (−1/500). Bei R = 2ⁿ wird daraus 2 hoch (−n/500). Für die Hälfte muss n = 500 sein. Die ebene Fläche wächst dagegen gemäß (R^0,499 − 1)/0,499 und bleibt unbeschränkt."}
  ]});
