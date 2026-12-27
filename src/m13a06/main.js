import { shortTest } from "../../shared/math/tasks/short-test.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { curve,shade } from "../../shared/math/view/plot.js";
import { dot,line,label } from "../../shared/math/view/draw.js";

const g=plane([-1,3],[-2,3],[92,54,553,269]);
function compare({ctx,p,m,model}){
  coordinateWindow(ctx,p,g,{dx:1,dy:1});
  curve(ctx,g,Math.log1p,p.other,{start:-.94,width:5});
  dot(ctx,...g.point(0,0),7,p.glow,p.ink,2.4);
  label(ctx,"g(x) = ln(1 + x)",405,365,{size:31,color:p.other,face:"Fraunces"});
  if(!model.show)return;
  const x=m.range(0,2);
  if(!x)return;
  shade(ctx,g,y=>y,-.84*x,3*x,p.mark+"41",Math.log1p);
  line(ctx,[g.point(-x,-x),g.point(3*x,3*x)],p.mark,4,[10,6]);
  label(ctx,"L",g.x(2),g.y(2)-32,{color:p.mark,size:27});
}
shortTest({lead:"Gegeben sind f(x) = eˣ und ihre Tangente L(x) = 1 + x bei null.",decoration:false,
  steps:[proof({title:"Wann ist die Gerade zu hoch?",tag:"Beweis",
    question:"An welchen reellen Stellen überschätzt die Tangente den Funktionswert? Begründe die Antwort auf ganz ℝ. Ordne die tragfähigen Aussagen oder formuliere deinen eigenen Beweis.",
    cards:{
      finish:{text:"Also bleibt eˣ mindestens so groß wie 1 + x. Die Tangente überschätzt nirgends. Gleichheit gilt genau bei null.",needs:["min"]},
      sample:{text:"Bei −1 und +1 liegt die Gerade unter der Kurve. Damit liegt sie außerhalb des Berührpunkts überall darunter.",error:"Zwei Stichproben erlauben keine Aussage über alle reellen Stellen. Wie verhält sich die Differenz in den offenen Intervallen?"},
      slope:{text:"R′(x) = eˣ − 1 ist für x < 0 negativ, bei 0 null und für x > 0 positiv.",needs:["define"]},
      define:{text:"Setze R(x) = eˣ − (1 + x). Dann ist R(0) = 0."},
      min:{text:"R fällt streng bis null und steigt danach streng. Sein einziges globales Minimum ist daher der Wert null.",needs:["slope"]},
      wrong:{text:"Da die Steigungen bei null übereinstimmen, muss die Tangente auf beiden Seiten unter dem Graphen bleiben.",error:"Auch bei −x² stimmen am Ursprung beide Steigungen überein. Wo liegt dessen Tangente?"}},
    hint:"Vergleiche Funktion und Gerade über ihre Differenz. Was bedeuten ihr Vorzeichen und das ihrer Ableitung jeweils?",
    criteria:["Ich habe die Differenz mit eindeutiger Reihenfolge gebildet.","Ich begründe die Lage der Kurven für alle x, etwa durch beide Vorzeichen der Ableitung.","Ich nenne alle Gleichheitsstellen und beantworte die Frage nach Überschätzung."],
    solution:"Für R(x) = eˣ − 1 − x ist R′(x) = eˣ − 1. Wegen des strengen Anstiegs von eˣ ist R′ links von null negativ und rechts positiv. Also hat R sein einziges globales Minimum bei null mit R(0) = 0. Die Tangente überschätzt nirgends und unterschätzt überall außer bei null."})]},
  {title:"Der Logarithmus im Gegenlicht",question:"Nun ist g(x) = ln(1 + x) für x > −1 gegeben. Bestimme seine Tangente L bei 0 und untersuche D = L − g. Ergänze den Zähler Z in D′(x) = Z(x)/(1 + x). An welchen Stellen überschätzt L? Begründe es für den ganzen Definitionsbereich.",
    widget:reveal({paint:compare,paper:"tide",duration:2.1,alt:"Der Graph von ln(1 + x) geht durch den Ursprung und ist nur rechts von minus eins definiert.",
      explain:"Die Tangente verläuft durch den Ursprung und liegt auf beiden Seiten oberhalb des Logarithmus."}),
    fields:[term("line","Tangente L(x)","x","x",{wrong:"g(0) = 0 und g′(x) = 1/(1+x)."}),
      term("z","Zähler Z(x)","x","x",{wrong:"Bilde zuerst 1 − 1/(1+x) und fasse zusammen."}),
      number("low","Kleinster Wert von D",0,{wrong:"Untersuche D an der Berührstelle und das Vorzeichen von D′ links und rechts davon."}),
      choice("why","Nachweis",{minus:"Weil x negativ sein kann, muss auch D dort negativ sein.",min:"Der Nenner ist positiv. D fällt bis 0 und steigt danach. Die Tangente ist bei jeder erlaubten Eingabe außer 0 zu hoch.",none:"Wie bei der Exponentialfunktion ist die Tangente nie zu hoch."},"min",
        {wrong:"Hier steht die Gerade in der Differenz an erster Stelle. Was bedeutet D > 0?"})],
    hint:"Die Steigung im Ursprung ist eins. Bei D steht diesmal der Tangententerm vorn. Bestimme das Vorzeichen der Ableitung für −1 < x < 0 und für x > 0.",
    solution:"L(x) = x. D′(x) = 1 − 1/(1+x) = x/(1+x). Wegen x > −1 ist der Nenner positiv. D fällt auf (−1, 0) und steigt auf (0, ∞). Das Minimum ist D(0) = 0. Daher überschätzt die Tangente ln(1+x) an jeder erlaubten Stelle außer null."});
