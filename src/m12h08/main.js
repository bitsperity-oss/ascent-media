import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { spacePlane,meetLine } from "../../shared/math/models/space-plane.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { float3 } from "../../shared/math/models/triple.js";
import { lineWindow } from "../../shared/math/models/line-window.js";
import { glassPlanes } from "../../shared/math/view/plane-window.js";
import { planeLine } from "../../shared/math/view/plane-line.js";
import { spot3 } from "../../shared/math/view/space.js";
import { notation } from "../../shared/math/view/notation.js";

const directions={contained:"Die Gerade liegt in der Ebene.",normal:"Sie trifft die Ebene senkrecht.",oblique:"Sie trifft die Ebene schräg."};
function problem(row,A,u,box,yaw,formula,perpendicular,paper){
  const E=spacePlane(row),g=spaceLine(A,u),R=meetLine(E,g);
  const w=lineWindow(g,box);
  return {widget:reveal({paper,alt:"Gerade und Ebene. Die Lotrichtung lässt sich am Normalenvektor prüfen.",
    explain:"Setze alle drei Koordinaten ein und löse die eingeblendete Gleichung in t. Der gemeinsame Punkt ist markiert.",
    paint({ctx,p,m,model}){
      const k=model.show?m.range(0,2):0;
      const c=spaceFrame({box,yaw:yaw+.62*k,pitch:.42,view:[55,19,650,292]});
      const [sheet]=glassPlanes(ctx,c,[{row,ink:p.other}],{shine:true});
      planeLine(ctx,c,w,sheet,{ink:p.mark,halo:p.paper});
      if(k===1)spot3(ctx,p,c,float3(R.point),{ink:p.ink,name:"S",offset:[23,-17]});
      notation(ctx,p,model.show?formula:"X = A + t u",380,356,{size:31});
    }}),
    fields:[number("t","Schnittparameter t",String(R.t),{wrong:"Setze x, y und z aus der Geraden in die Ebene ein. Fasse zuerst alle Beiträge mit t zusammen."}),
      tripleField("point","Schnittpunkt S",R.point,{wrong:"Setze dasselbe t in alle drei Koordinaten der Geraden ein."}),
      choice("direction","Wie trifft die Gerade auf die Ebene?",directions,perpendicular?"normal":"oblique",
        {wrong:"Für den senkrechten Durchstoß muss die Richtung ein Vielfaches der Normalen sein. Ein Skalarprodukt ungleich null reicht dafür allein nicht."})]};
}
shortTest({lead:"Ebene E mit x + y + z = 6 und Gerade g(t) = (t | t | t) für t ∈ ℝ.",
  steps:[{title:"Gleiche Schritte auf drei Achsen",question:"Berechne den Durchstoßpunkt und prüfe die Richtung der Geraden an der Normalen von E.",
    ...problem([1,1,1,6],[0,0,0],[1,1,1],[[0,5],[0,5],[0,5]],.23,"t + t + t = 6",true,"meadow"),
    hint:"Jede Koordinate des Punkts ist t. Die Koeffizienten von x, y, z geben dir eine Normale.",
    solution:"3t = 6, also t = 2 und S(2 | 2 | 2). Die Geradenrichtung (1 | 1 | 1) ist zugleich eine Normale der Ebene. Der Durchstoß ist senkrecht."}]},
  {title:"Eine versetzte Gerade",question:"E hat die Gleichung 2x − y + z = 1. Für h(t) = (2 + t | 1 | 1 + 2t) ist jedes reelle t erlaubt. Ermittle den gemeinsamen Punkt und die Lage.",
    ...problem([2,-1,1,1],[2,1,1],[1,0,2],[[-1,4],[-1,3],[-3,3]],1.78,"2(2 + t) − 1 + 1 + 2t = 1",false,"tide"),
    hint:"Sortiere nach Konstanten und Termen in t. Der Schnitt darf auf der rückwärtigen Verlängerung liegen.",
    solution:"4 + 4t = 1 liefert t = −3/4 und S(5/4 | 1 | −1/2). Die Probe ergibt 5/2 − 1 − 1/2 = 1. Die Richtung (1 | 0 | 2) ist kein Vielfaches der Normalen (2 | −1 | 1). Die Gerade trifft die Ebene schräg."});
