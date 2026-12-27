import { shortTest } from "../../shared/math/tasks/short-test.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { number } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { triangleFrame } from "../../shared/math/models/barycentric.js";
import { float3 } from "../../shared/math/models/triple.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { birchTriangle,thread,tack } from "../../shared/math/scenes/birch-triangle.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { group } from "../../shared/math/view/draw.js";

const T=triangleFrame([-1,0,2],[4,0,0],[3,9,1]),wood=birchTriangle(271);
const view=spaceFrame({box:[[-1,4],[0,9],[0,2]],center:[380,175],yaw:.95,pitch:.7});
const project=q=>view.project(float3(q)),vertices=T.vertices.map(project),D=project(T.midpoints[0]),S=project(T.centroid);
const trial=reveal({duration:3.3,paper:"linen",alt:"A bei (−1 | 0 | 2), B bei (4 | 0 | 0), S bei (2 | 3 | 1). C fehlt.",
  explain:"Von D über S nach A liegen ein Drittel des Fadens vor S und zwei Drittel dahinter.",
  paint({ctx,p,m,model}){
    if(!model.show){
      arrayMath(ctx,p,["A",col([-1,0,2]),"     B",col([4,0,0]),"    S",col([2,3,1],{ink:p.mark})],380,125,{size:41,height:181});
      arrayMath(ctx,p,["C",col(["?","?","?"]), "    D",col(["?","?","?"])],380,305,{size:38,height:154});
      return;
    }
    wood(ctx,p,vertices,{fade:.24});
    for(const [i,q] of vertices.entries())tack(ctx,...q,{name:"ABC"[i],color:p.ink,offset:[[-22,-7],[12,24],[23,-12]][i]});
    tack(ctx,...D,{name:"D",offset:[23,13],color:p.ink});
    thread(ctx,D,S,p.mark,{progress:m.range(.1,1.1),width:5.1});
    thread(ctx,S,vertices[0],p.other,{progress:m.range(1.1,3.1),width:5.1});
    group(ctx,{opacity:m.range(.9,1.2)},()=>tack(ctx,...S,{name:"S",offset:[10,-24],color:p.ink}));
  }});
shortTest({decoration:false,lead:"ABC ist ein nicht entartetes Dreieck. Eine Seitenhalbierende verbindet eine Ecke mit der Mitte der gegenüberliegenden Seite. Kleinbuchstaben bezeichnen Ortsvektoren.",
  steps:[proof({title:"Drei Wege zum selben Punkt",tag:"Beweis",
    question:"Zeige, dass sich alle drei Seitenhalbierenden in genau einem Punkt S treffen und dass S jede von der Ecke aus im Verhältnis 2 zu 1 teilt. Ordne die tragfähigen Karten oder begründe es selbst.",
    cards:{
      collect:{text:"Einsetzen ergibt s = a + (b + c − 2a)/3 = (a + b + c)/3.",needs:["place"]},
      midpoint:{text:"Die Mitte D von BC hat den Ortsvektor d = (b + c)/2."},
      mix:{text:"Ein Anteil von 2/3 ergibt den Punkt s = (2a + d)/3.",error:"Welches Gewicht hat das Ziel? Bei Weganteil null muss a herauskommen, bei eins d. Dein Ausdruck lässt nur ein Drittel des Weges hinter sich."},
      unique:{text:"Die Halbierenden durch A und B sind verschiedene Geraden. Sonst lägen auch D und damit C auf AB. Deshalb kann es nur diesen einen gemeinsamen Punkt geben.",needs:["same"]},
      place:{text:"Gehe von A zwei Drittel auf D zu. Es gilt s = a + (2/3)(d − a). Bis D bleibt ein Drittel, das Verhältnis ist also 2 zu 1.",needs:["midpoint"]},
      same:{text:"Bei zyklischem Vertauschen der Ecken bleibt die Summe gleich. Daher führen auch die entsprechenden Wege von B und C zum selben Punkt.",needs:["collect"]},
      guessed:{text:"Zwei Halbierende treffen sich. Damit ist der Schnitt mit der dritten automatisch gesichert.",error:"Ein Schnitt zweier Geraden sagt noch nichts über die dritte aus. Welche Formel bleibt bei Vertauschung der Ecken gleich?"}},
    hint:"Schreibe zuerst nur den Weg von A aus. Die Zielrichtung ist d − a. Vereinfache und betrachte dann die Rollen der drei Ecken.",
    criteria:["Ich konstruiere den Punkt im Verhältnis 2 zu 1 und erhalte die Gewichtung 1/3 für jede Ecke.",
      "Ich erkläre anhand der symmetrischen Formel, warum auch die Wege von B und C dort enden.",
      "Ich nutze das nicht entartete Dreieck für die Eindeutigkeit des Schnittpunkts."],
    solution:"Für d = (b + c)/2 gilt a + (2/3)(d − a) = (a + b + c)/3. Dieselbe Rechnung mit B oder C als Start ergibt denselben Vektor. Der Weg ist jedes Mal zu zwei Dritteln durchlaufen, ein Drittel fehlt. Die Halbierenden durch A und B können nur in einem entarteten Dreieck zusammenfallen. Daher ist der Schnittpunkt eindeutig."})]},
  {title:"Eine Ecke fehlt",widget:trial,
    question:"Ein räumliches Dreieck hat A = (−1 | 0 | 2), B = (4 | 0 | 0) und Schwerpunkt S = (2 | 3 | 1). Rekonstruiere C und die Mitte D von BC. Welcher Anteil der Strecke DA liegt zwischen D und S? Beginne diesmal in der Seitenmitte.",
    fields:[tripleField("c","Fehlende Ecke C",T.vertices[2],{wrong:"Aus 3s = a + b + c erhältst du c durch zwei Subtraktionen."}),
      tripleField("d","Mitte D",T.midpoints[0],{wrong:"Mittele B und C getrennt in allen drei Koordinaten."}),
      number("u","Anteil DS an DA","1/3",{wrong:"In Richtung von der Ecke zur Mitte ist S nach zwei Dritteln erreicht. Jetzt läufst du in der Gegenrichtung."})],
    hint:"Die Summe der drei Eckvektoren ist das Dreifache des Schwerpunktvektors. Für den letzten Teil zeichne einen Pfeil von D nach A.",
    solution:"c = 3s − a − b ergibt C = (3 | 9 | 1). Damit ist D = (7/2 | 9/2 | 1/2). Von D aus gilt s = d + (a − d)/3. Bis S ist es ein Drittel, von S nach A sind es zwei Drittel."});
