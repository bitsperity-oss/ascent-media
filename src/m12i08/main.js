import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { axialReflection } from "../../shared/math/models/axial-reflection.js";
import { spacePlane } from "../../shared/math/models/space-plane.js";
import { basis } from "../../shared/math/models/space-frame.js";
import { orientedView } from "../../shared/math/models/oriented-view.js";
import { planeFoot } from "../../shared/math/view/plane-foot.js";
import { label } from "../../shared/math/view/draw.js";

function mirror(P,axis,h,paper){
  const E=spacePlane([...basis[axis],h]),T=planeFoot(E,P,{along:basis[0]});
  const image=axialReflection(axis,h).point(P),x="xyz"[axis];
  return {widget:reveal({paper,alt:"Der Blick folgt der Normalenrichtung im Bild von unten nach oben. Gegeben sind P und der Spiegel.",
    explain:"Vom Punkt P zum Spiegel und gleich weit darüber hinaus. Die beiden gleichen Strecken auf dem Lot tragen denselben Querstrich.",
    paint({ctx,p,m,model}){
      const k=model.show?m.range(0,2.4):0;
      const c=orientedView(T.F,T,{pitch:.43-.22*k,yaw:.41+.6*k,unit:155/Math.abs(T.d),center:[380,202]});
      T.paint(ctx,p,c,{drop:model.show?m.range(0,1.1):0,mirror:model.show?m.range(1.1,2.6):0,
        s:[-5,5],t:[-3,3],offsets:[[26,0],[-31,-8],[27,0]]});
      label(ctx,x+" = "+String(h).replace("-","−"),131,52,{color:p.ink,size:30});
    }}),
    fields:[choice("fixed","Welche Koordinaten bleiben gleich?",{yz:"y und z",xz:"x und z",xy:"x und y"},["yz","xz","xy"][axis],
        {wrong:"Nur in Richtung der Flächennormalen ändert sich die Lage."}),
      tripleField("foot","Lotfuß F",T.solution.foot,{wrong:"Der Fußpunkt liegt auf der Ebene. Setze dort nur die "+x+"-Koordinate auf den Ebenenwert."}),
      number("d","Abstand von P zur Ebene",Math.abs(T.d),{wrong:"Gesucht ist die Länge einer Hälfte der Strecke PP′. Sie ist immer nichtnegativ."}),
      tripleField("image","Bildpunkt P′",image,{wrong:"Bilde zur Probe den Mittelpunkt aus P und deinem Bild. Ergibt sich der Lotfuß?"})]};
}

shortTest({lead:"P(1 | 2 | 5) wird an der Ebene z = 1 gespiegelt.",
  steps:[{title:"Eine Einheit über der Grundfläche",question:"Gib die unveränderten Koordinaten an. Berechne den Lotfuß, den Abstand zur Ebene und das Spiegelbild.",
    ...mirror([1,2,5],2,1,"tide"),
    hint:"Gehe von z = 5 bis zur Höhe 1. Gehe von dort dieselbe Strecke in derselben Richtung weiter.",
    solution:"x und y bleiben gleich. F(1 | 2 | 1) liegt vier Einheiten unter P. Weitere vier nach unten ergeben z′ = 1 − 4 = −3. P′(1 | 2 | −3) hat deshalb mit P die mittlere Höhe (5 − 3)/2 = 1."}]},
  {title:"Der Spiegel steht seitlich",question:"Spiegle P(−1 | −5 | 4) an y = −2. Die Skizze ist gedreht. Gib erneut die unveränderten Koordinaten, Lotfuß, Abstand und Bildpunkt an.",
    ...mirror([-1,-5,4],1,-2,"clay"),
    hint:"In welcher Koordinate steht jetzt der Ebenenwert? Vergleiche −5 mit −2 und beachte die Richtung.",
    solution:"x und z bleiben fest. Zum Fuß F(−1 | −2 | 4) geht es drei Einheiten in positiver y-Richtung. Der Abstand ist 3. Noch einmal drei ergeben y′ = 1 und P′(−1 | 1 | 4). Die Probe (−5 + 1)/2 = −2 trifft die Ebene."});
