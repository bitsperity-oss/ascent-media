import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { board } from "../../shared/math/tasks/board.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { projections } from "../../shared/math/models/pythagoras.js";
import { footDiagram } from "../../shared/math/view/pythagoras.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { label } from "../../shared/math/view/draw.js";
import { sketch,samePoint } from "../../shared/math/models/sketch.js";

const s=projections(4,6);
const base=Object.fromEntries(["A","B","C"].map(name=>[name,[130+s[name][0]*50,300+s[name][1]*50]]));
const {A,B,C}=base;
const draw=board({base,operations:["foot","median","angle"],paper:"linen",
  alt:"C ist der rechte Winkel, B liegt links und A rechts. Die Hypotenuse AB hat die Länge c. BC hat Länge a, AC Länge b.",
  offsets:{A:[30,0],B:[-30,0],C:[0,-28],D:[0,28]},
  overlay({ctx,p,data}){
    rightMark(ctx,p,B,C,A);
    label(ctx,"a",205,155,{color:p.other,size:29});
    label(ctx,"b",506,155,{color:p.mark,size:29});
    label(ctx,"c",380,352,{color:p.ink,size:30});
    if(data.items.some(f=>f.op==="foot"&&f.x==="C"&&f.y==="AB")){
      label(ctx,"p",230,328,{color:p.other,size:26});
      label(ctx,"q",480,328,{color:p.mark,size:26});
    }
  }});
const symbols=["a","b","c","p","q"];
const term=(id,label,prefix,answer,wrong)=>expression(id,label,answer,{symbols,nonzero:symbols,prefix,wrong});
exercise({decoration:false,lead:"Im Dreieck ABC liegt der rechte Winkel bei C. BC hat Länge a, AC Länge b und die Hypotenuse AB Länge c. Wir wollen den Satz von Pythagoras allein mit Ähnlichkeit beweisen.",
 steps:[
 {tag:"Lot",title:"Teile das Dreieck",question:"Konstruiere die Höhe von C auf AB. Nenne den Fußpunkt D. Die Projektion von a auf AB heißt p, die von b heißt q. Ordne zu.",
  widget:draw,validate({steps=[]}){
    const construction=sketch(base,steps);
    if(!construction.items.some(f=>f.op==="foot"&&samePoint(f.a,C)&&samePoint(f.b,[330,300])))
      return "Eine Seitenhalbierende halbiert die Gegenseite, eine Winkelhalbierende den Winkel. Hier brauchen wir die Senkrechte aus C auf AB.";
  },
  fields:[choice("projection","Zuordnung",{left:"p = BD und q = DA",right:"p = DA und q = BD",height:"p = CD und q = DA"},"left",
    {wrong:"B liegt bereits auf der Hypotenuse. Unter der senkrechten Projektion von BC bleiben B und der Fußpunkt von C."})],
  hint:"Wähle Lot, dann C und AB. Für die Projektion jeder Kathete wandert nur C zum Fußpunkt.",
  solution:"CD steht senkrecht auf AB. Zur Seite a = BC gehört BD = p, zur Seite b = AC gehört AD = q. Gemeinsam füllen sie die Hypotenuse, p + q = c."},
 {tag:"Verhältnisse",title:"Welcher Seite entspricht welche?",
  question:"Vergleiche das linke Dreieck BDC mit dem ganzen Dreieck BCA. Beide haben den Winkel bei B und einen rechten Winkel. Bilde am Winkel B das Verhältnis der anliegenden Kathete zur Hypotenuse. Gehe rechts am Winkel A ebenso vor.",
  paint:({ctx,p})=>footDiagram(ctx,p,s,{arcs:1,showC:true,names:{H:"D"}}),paper:"tide",
  alt:"Im linken Teildreieck mit rechtem Winkel bei D ist a die Hypotenuse und p die Kathete an B. Rechts ist b die Hypotenuse und q die Kathete an A.",
  fields:[term("left","Linke Seite des Bildes","p/a =","a/c","Im großen Dreieck liegt a am Winkel B. Welche Seite ist dort die Hypotenuse?"),
    term("right","Rechte Seite des Bildes","q/b =","b/c","Am Winkel A liegt b im großen und q im kleinen Dreieck."),
    term("aa","Nach Multiplikation mit ac","a² =","c*p","Multipliziere p/a = a/c auf beiden Seiten mit a · c."),
    term("bb","Nach Multiplikation mit bc","b² =","c*q","Zur Kathete b gehört die Projektion q.")],
  hint:"Die Ankathete ist die Kathete, die am betrachteten spitzen Winkel liegt. Durch die Ähnlichkeit bleibt das Verhältnis zur Hypotenuse gleich. Nutze a, b, c, p und q.",
  solution:"Links gilt p/a = a/c, also cp = a². Rechts gilt q/b = b/c, also cq = b². Diese beiden Beziehungen heißen Kathetensatz."},
 proof({tag:"Beweis",title:"Zwei Projektionen, eine Hypotenuse",question:"Begründe den Satz allein mit Ähnlichkeit und dem Lot. Die Aussagen über das linke und rechte Teildreieck dürfen die Reihenfolge wechseln.",
  cards:{
    right:{text:"Am Winkel A folgt rechts q/b = b/c, also b² = cq.",needs:["similar"]},
    half:{text:"Jede Höhe halbiert die Hypotenuse. Daher ist p = q.",error:"Ein Lot muss die Seite nicht halbieren. Die Projektionen können verschieden lang sein."},
    split:{text:"Das Lot CD zerlegt AB in BD = p und DA = q. Also ist p + q = c."},
    result:{text:"Wegen p + q = c ergibt sich a² + b² = c · c = c².",needs:["sum","split"]},
    similar:{text:"Jedes Teildreieck hat mit dem großen einen spitzen Winkel gemeinsam. Alle sind rechtwinklig und deshalb nach WW ähnlich.",needs:["split"]},
    sum:{text:"Addition und Ausklammern ergeben a² + b² = cp + cq = c(p + q).",needs:["left","right"]},
    left:{text:"Am Winkel B folgt links p/a = a/c, also a² = cp.",needs:["similar"]}
  },hint:"Der Fußpunkt bestimmt zwei Projektionen. Beweise die Ähnlichkeit, dann die beiden Produkte und ersetze erst am Schluss ihre gemeinsame Klammer.",
  solution:"Das Lot erzeugt zwei zum Ausgangsdreieck ähnliche Dreiecke, jeweils mit rechtem und gemeinsamem spitzem Winkel. Also p/a = a/c und q/b = b/c. Damit ist a² + b² = cp + cq = c(p + q) = c².",
  criteria:["Ich benenne die beiden Winkel für jede Ähnlichkeit.","Beide Projektionen gehören zur richtigen Kathete.","Ich addiere die beiden Produktgleichungen und benutze p + q = c, ohne den zu beweisenden Satz vorauszusetzen."]})],
 ending:"Der erste Beweis verglich Restflächen. Dieser zweite Weg erklärt zusätzlich, wie sich das Quadrat der Hypotenuse zwischen den beiden Katheten aufteilt."});
