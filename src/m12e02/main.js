import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,term } from "../../shared/math/tasks/answer.js";
import { point } from "../../shared/math/tasks/coordinates.js";
import { polynomialSketch } from "../../shared/math/tasks/polynomial-sketch.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { accumulation } from "../../shared/math/models/primitive.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { slopeLine } from "../../shared/math/view/rates.js";
import { signedRegion } from "../../shared/math/view/accumulation.js";
import { dot,line,label } from "../../shared/math/view/draw.js";

const {F,f}=accumulation(schoolPolynomial("2-x"));
const g=plane([0,4],[-2,3],[86,42,567,302]),axes={dx:1,dy:1,size:22};
const build=polynomialSketch({grid:g,axes,parts:2,paper:"meadow",
  nodes:[{key:"a",x:0,start:2,target:0,wrong:"Am Ausgangspunkt ist noch keine Fläche gesammelt."},
    {key:"b",x:1,start:1,target:"3/2",wrong:"Das Trapez von 0 bis 1 hat die parallelen Höhen 2 und 1. Multipliziere ihre mittlere Höhe mit der Breite."},
    {key:"c",x:4,start:2,target:0,wrong:"Die Dreiecke über und unter der Achse haben gleich große Flächen. Wie zählen ihre Vorzeichen?"}],
  alt:"Die blaue Gerade fällt von (0 | 2) nach (4 | −2). Drei goldene Griffe legen die rote Kurve fest.",
  background({ctx,p}){
    signedRegion(ctx,p,g,f.value,0,4,{zeros:[2]});
    curve(ctx,g,f.value,p.other,{width:3.3,dash:[8,5]});
  }});
const peak=handles({paper:"linen",alt:"Schiebe die Marke auf der Flächenkurve zur höchsten Stelle.",axes:"x",
  controls:[{key:"k",label:"Stelle x",min:0,max:16,start:4,format:k=>decimal(k/4)}],
  describe:({k})=>"Die Höhe ist "+decimal(F.value(k/4))+". Die Steigung ist "+decimal(f.value(k/4))+".",
  points:({k})=>[{at:g.point(k/4,F.value(k/4)),pick:u=>({k:4*g.model(u,0)[0]})}],
  paint({ctx,p,model}){
    const t=model.positions.k/4;
    coordinateWindow(ctx,p,g,axes);curve(ctx,g,F.value,p.mark,{width:4.7});
    slopeLine(ctx,p,g,[t,F.value(t)],f.value(t),{ink:p.other,progress:.6});
    dot(ctx,...g.point(t,F.value(t)),12,p.glow,p.ink,3);
    label(ctx,"Steigung "+decimal(f.value(t)),380,291,{size:26,color:p.ink});
  }});
const back=polynomialSketch({grid:g,axes,parts:2,paper:"tide",
  nodes:[{key:"a",x:1,start:-1,target:1,wrong:"Die erste Tangente steigt um 1, wenn du eine Einheit nach rechts gehst."},
    {key:"b",x:3,start:2,target:-1,wrong:"Die zweite Tangente fällt. Achte auf das Vorzeichen der Steigung."}],
  alt:"Ausschnitt von F mit Tangenten bei 1 und 3. Zeichne die Steigungen als Höhen einer Geraden.",
  background({ctx,p}){
    curve(ctx,g,F.value,p.ink,{width:4});
    for(const t of [1,3]){
      const a=F.value(t),r=f.value(t);
      slopeLine(ctx,p,g,[t,a],r,{ink:p.other,width:3,dash:[7,6]});
      const v=t===1?0:4;
      line(ctx,[g.point(t,a),g.point(v,a),g.point(v,a+r*(v-t))],p.other,2.4);
      dot(ctx,...g.point(t,a),6,p.other,p.paper,2.5);
    }
  }});
exercise({decoration:false,lead:"f(t) = 2 − t auf [0, 4]. F(x) ist die orientierte Fläche von 0 bis x unter f. Zieh die goldenen Punkte senkrecht oder nutze die Regler. Jede rote Kurve geht genau durch deine Stützpunkte.",
  steps:[{tag:"Zeichnen",title:"Aus der Geraden entsteht F",
    question:"Baue die Parabel für F. Stelle ihre Höhen bei 0, 1 und 4 in halben Einheiten ein. Nutze das Trapez und die beiden Dreiecke an der gestrichelten Geraden. Gib zusätzlich F(x) als Term an.",
    widget:build.widget,validate:build.validate,fields:[term("formula","F(x)","x","2x-x²/2",{wrong:"Beim Ableiten soll 2 − x herauskommen. Prüfe F(0) = 0. Für welchen Term ist die Ableitung −x?"})],
    hint:"Die mittlere Höhe der Geraden auf [0, x] ist (2 + 2 − x)/2. Multipliziere mit der Breite x. Unter der Achse zählen die Beiträge negativ.",
    solution:"F(x) = x(2 − x/2) = 2x − x²/2. F(0) = 0. Bis 1 entsteht ein Trapez mit Fläche 3/2. Von 0 bis 2 sind es +2, von 2 bis 4 dann −2. Daher F(4) = 0. Drei verschiedene Stellen legen diese quadratische Funktion fest."},
  {tag:"Markieren",title:"Der höchste Punkt",
    question:"Setze die Tangente an die höchste Stelle und trage den Punkt ein. Weshalb liegt dort das Maximum?",
    widget:peak,validate:({k=4})=>k===8?null:"Die Tangente "+(k<8?"steigt noch. Gehe nach rechts.":"fällt schon. Gehe nach links."),
    fields:[point("s","Hochpunkt",[2,2]),choice("why","Wechsel",{top:"f hat dort selbst sein größtes Ergebnis.",sign:"F′ = f wechselt von positiv zu negativ.",same:"Die Randwerte von F sind gleich. Das allein erzwingt einen Hochpunkt."},"sign",
      {wrong:"Vergleiche das Vorzeichen von f bei 1 und bei 3. Welche Größe steigt oder fällt dadurch?"})],
    hint:"Nach dem Hauptsatz ist die Steigung von F die Höhe von f. Die Gerade trifft die Achse bei 2.",
    solution:"F′ = f ist vor 2 positiv und danach negativ. F(2) = 2 übertrifft beide Randwerte null. Der Hochpunkt ist (2 | 2). Die gesammelte Fläche wächst am schnellsten zu Beginn."},
  {tag:"Zurück",title:"Aus Tangenten wird eine Gerade",
    question:"Die dunkle Parabel ist F. Lies die Steigungen der beiden gestrichelten Tangenten bei 1 und 3 aus den Hilfsdreiecken ab. Zeichne daraus F′ als rote Gerade. Was geschieht mit dieser Geraden, wenn wir ganz F um 3 anheben?",
    widget:back.widget,validate:back.validate,
    fields:[choice("shift","Nach dem Anheben",{up:"Auch die Gerade rückt um 3 nach oben.",flat:"Die Gerade wird waagerecht.",fixed:"Die Gerade bleibt gleich, denn die Steigungen ändern sich nicht."},"fixed",
      {wrong:"Beim Ausrechnen eines Höhenunterschieds kommt die 3 an beiden betrachteten Stellen hinzu."})],
    hint:"Die linke Tangente steigt mit Steigung 1, die rechte fällt mit Steigung −1. Trage die Steigungen als Höhen über den Stellen 1 und 3 ein.",
    solution:"Die Gerade geht durch (1 | 1) und (3 | −1). Daraus folgt F′(x) = 2 − x. Die Ableitung von F + 3 ist ebenfalls f, obwohl F + 3 bei null mit einem anderen Wert beginnt."}]});
