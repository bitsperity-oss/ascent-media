import {sequence} from "../../shared/math/stage/sequence.js";
import {rock,initial,dip,compare,raised,twin,again} from "./stream.js";

sequence([
  {paint:rock,paper:"night",lines:[
    [0,"Diesen Kiesel hat ein Bach rund geschliffen. Wie viel Platz nimmt er ein? Auf keine seiner Seiten passt ein Lineal so richtig."],
    [8,"Der Stein passt in diese Schachtel. Sie fasst 150 Kubikzentimeter. In den Ecken bleibt aber Luft. Was schmiegt sich an den Stein?","6 cm · 5 cm · 5 cm = 150 cm³"]
  ]},
  {paint:initial,paper:"night",lines:[
    [18,"Wasser erreicht die kleinen Mulden. Wir nehmen einen glatten Stein, der kein Wasser aufsaugt. Ein dünner Faden hält ihn über dem Wasser."],
    [27,"Die Skala zeigt Milliliter. Von 150 bis 200 zählen wir zehn gleich große Abschnitte. Jeder steht also für fünf Milliliter.","50 ml : 10 = 5 ml"],
    [37,"Lies auf Augenhöhe an der flachen Stelle in der Mitte ab. Sechs Schritte über 150 stehen wir bei 180 Millilitern.","150 ml + 6 · 5 ml = 180 ml"]
  ]},
  {paint:dip,paper:"night",lines:[
    [47,"Wir lassen den Stein langsam sinken. Wo schon Stein ist, kann kein Wasser sein. Deshalb steigt der Spiegel, obwohl wir nichts nachgießen."],
    [57,"Solange oben noch ein Stück herausragt, messen wir nur den Teil unter Wasser. Am Stein dürfen keine Luftblasen hängen."],
    [66,"Jetzt ist der Stein ganz unter Wasser. Lass ihn noch ein Stück tiefer sinken. Was macht der Wasserspiegel?"],
    [75,"Er bleibt an derselben Stelle. Der ganze Stein war schon eingetaucht. Tiefer unten nimmt er genauso viel Platz ein."],
    [84,"Fünf Teilstriche über 200. Die Skala steht bei 225 Millilitern. Das ist der Platz für Stein und Wasser zusammen. Den dünnen Faden vernachlässigen wir.","200 ml + 5 · 5 ml = 225 ml"]
  ]},
  {paint:compare,paper:"night",lines:[
    [95,"Kein Tropfen ist verloren gegangen. Von den 225 Millilitern gehören also weiterhin 180 zum Wasser. Der Rest gehört zum Stein.","225 ml − 180 ml = 45 ml"],
    [104,"Ein Milliliter ist so viel Platz wie ein Kubikzentimeter. Der Kiesel nimmt in unserem Modell genau 45 Kubikzentimeter ein.","45 ml = 45 cm³"]
  ]},
  {paint:raised,paper:"night",lines:[
    [113,"Das verdrängte Wasser passt genau in die Schicht zwischen den Wasserständen. Sie ist sechs Zentimeter breit und fünf Zentimeter tief."],
    [123,"Die Schicht ist anderthalb Zentimeter hoch. Rechne wie bei der Schachtel die Grundfläche mal die Höhe. Wieder 45 Kubikzentimeter.","30 cm² · 1,5 cm = 45 cm³"]
  ]},
  {paint:twin,paper:"night",lines:[
    [133,"Mit derselben Wassermenge wiederholen wir den Versuch in einem breiteren Gefäß. Hier verteilen sich die 45 Kubikzentimeter auf eine größere Fläche."],
    [143,"Der Spiegel steigt im breiten Gefäß nur um einen Zentimeter. Beide Skalen zeigen trotzdem denselben Zuwachs in Millilitern.","45 cm² · 1 cm = 45 cm³"]
  ]},
  {paint:again,paper:"night",lines:[
    [153,"Ein letzter Versuch beginnt bei 160 Millilitern. Merke dir deine Vorhersage. Wo wird der Spiegel stehen, wenn der Stein ganz unter Wasser ist?"],
    [163,"Auch diesmal kommen auf der Skala 45 Milliliter dazu. Bei einem echten Versuch zeigen die Abstände der Striche, wie genau du ablesen kannst.","160 ml + 45 ml = 205 ml"]
  ]}
],{cover:5.82});
