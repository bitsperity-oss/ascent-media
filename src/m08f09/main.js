import { shortTest } from "../../shared/math/tasks/short-test.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { mosaic } from "../../shared/math/view/root-tiles.js";
import { fraction } from "../../shared/math/view/algebra.js";
import { label } from "../../shared/math/view/draw.js";

shortTest({decoration:false,lead:"Die vier halben Platten aus dem Moos ergeben ein Quadrat mit 2 cm² Fläche. Seine Seite misst √2 cm. Kann diese Maßzahl ein Bruch sein?",
  steps:[
    {tag:"Annahme",title:"Was dürfen wir voraussetzen?",
      question:"Nimm für den Beweis an, √2 sei eine rationale Zahl. Welche Bruchdarstellung darfst du dann wählen? Welche Gleichung entsteht nach dem Quadrieren und Beseitigen des Nenners?",
      paper:"linen",alt:"Ein Quadrat mit 2 cm² Fläche. Gesucht wäre eine Darstellung √2 = p/q mit positiven ganzen Zahlen p und q.",
      paint({ctx,p}){
        mosaic(ctx,p,{x:61,y:318,w:1,unit:248,mode:"pearl",caption:"2 cm²",size:43});
        label(ctx,"√2 cm",185,359,{size:35,color:p.ink});
        label(ctx,"√2  =",470,183,{size:43,color:p.ink});
        fraction(ctx,"p","q",594,183,p,43);
        label(ctx,"Annahme",533,70,{color:p.mark,size:28});
      },
      fields:[
        choice("form","Darstellung von p/q",{odd:"p und q sind beide ungerade.",reduced:"p und q sind positive ganze Zahlen ohne gemeinsamen Teiler größer als 1.",even:"p und q sind beide gerade und vollständig gekürzt."},"reduced",
          {wrong:"Ein positiver Bruch lässt sich vollständig kürzen. Zum Beispiel ist 2/3 gekürzt, obwohl 2 gerade ist."}),
        choice("square","Folge der Annahme",{a:"p = 2q",b:"p² = 2q²",c:"p² = 2q"},"b",{wrong:"Beim Quadrieren des Bruchs werden Zähler und Nenner quadriert."})],
      hint:"Die Länge ist positiv. Wenn ein Bruch existiert, kannst du gemeinsame Faktoren so lange entfernen, bis p und q teilerfremd sind.",
      solution:"Wir dürfen positive ganze Zahlen p und q ohne gemeinsamen Teiler größer als 1 wählen. Aus √2 = p/q folgt 2 = p²/q². Weil q ≠ 0, folgt p² = 2q²."},
    proof({tag:"Widerspruch",title:"Beide durch zwei teilbar?",
      question:"Beginne mit p² = 2q² für den vollständig gekürzten Bruch. Führe die Annahme zum Widerspruch. Erkläre im eigenen Text auch, warum du von einem Quadrat auf die Grundzahl schließen darfst.",
      cards:{
        substitute:{text:"Einsetzen von p = 2k ergibt 4k² = 2q² und damit q² = 2k².",needs:["p"]},
        conclusion:{text:"Der gemeinsame Teiler 2 widerspricht der vollständigen Kürzung. Die Annahme war falsch, also ist √2 irrational.",needs:["q"]},
        decimal:{text:"Mein Rechner zeigt viele Nachkommastellen. Damit ist bewiesen, dass √2 kein Bruch ist.",error:"Auch 1/3 hat unendlich viele Nachkommastellen. Eine endliche Anzeige entscheidet diese Frage nicht."},
        q:{text:"Nun ist q² gerade. Auch q muss gerade sein, denn ein ungerades q hätte ein ungerades Quadrat.",needs:["substitute"]},
        p:{text:"p² ist gerade. Das Quadrat einer ungeraden ganzen Zahl wäre ungerade. Also ist p = 2k für ein ganzes k."}
      },
      hint:"Ist das Quadrat einer ungeraden Zahl gerade oder ungerade? Wende dieselbe Folgerung auf p und danach noch einmal auf q an.",
      solution:"p² = 2q² ist gerade. Da ungerade Zahlen ungerade Quadrate haben, muss p gerade sein. Für p = 2k folgt 4k² = 2q², also q² = 2k². Folglich ist auch q gerade. Beide wären durch 2 teilbar. Das widerspricht der Wahl eines vollständig gekürzten Bruchs. Darum kann kein Bruch √2 darstellen.",
      criteria:["Ich verwende einen vollständig gekürzten Bruch und begründe die Gleichung p² = 2q².","Ich nutze die Aussage über ungerade Quadrate für p und für q.","Ich leite nach p = 2k die Gleichung q² = 2k² her.","Ich benenne den Widerspruch zur Teilerfremdheit und verwerfe die Bruchannahme."]})],
  ending:"Das Quadrat existiert und die Länge ist messbar. Die Zahl √2 gehört zu den reellen Zahlen, liegt aber außerhalb der rationalen Zahlen."}, {title:"Ein größeres Quadrat",
  question:"Ein anderes Quadrat hat eine Fläche von 18 cm². Seine Seitenlänge in Zentimetern ist √18. Zeige mit der Irrationalität von √2, warum auch diese Zahl kein Bruch ist.",
  fields:[choice("rewrite","Welche Zerlegung passt?",{third:"√18 = 3√2",plus:"√18 = 9 + √2",nine:"√18 = 9√2"},"third",{wrong:"Quadriere den vorgeschlagenen Ausdruck. Nur ein Vorschlag liefert 18."}),
    choice("proof","Wo liegt der Widerspruch bei einem Bruch für √18?",{size:"Ein Bruch kann nie größer als vier sein.",division:"Dann wäre auch √18 geteilt durch 3 ein Bruch. Das ist aber √2.",decimal:"Die angezeigte Dezimalzahl ist zu lang."},"division",{wrong:"Ein Bruch geteilt durch eine von null verschiedene ganze Zahl bleibt ein Bruch. Was erhältst du nach der Division durch drei?"})],
  hint:"Schreibe 18 als 9 · 2 und ziehe die Wurzel aus dem Quadratfaktor.",
  solution:"Weil (3√2)² = 18 und 3√2 positiv ist, gilt √18 = 3√2. Wäre √18 = p/q, so wäre √2 = p/(3q) rational. Das widerspricht dem Beweis."});
