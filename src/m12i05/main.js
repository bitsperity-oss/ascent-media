import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { spacePoints } from "../../shared/math/tasks/space-points.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { anglePair } from "../../shared/math/tasks/angle-pair.js";
import { spaceFrame,origin,scale3 } from "../../shared/math/models/space-frame.js";
import { spacePlane,meetLine } from "../../shared/math/models/space-plane.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { deg } from "../../shared/math/models/geometry.js";
import { float3 } from "../../shared/math/models/triple.js";
import { inclination } from "../../shared/math/view/inclination.js";
import { glassPlanes } from "../../shared/math/view/plane-window.js";
import { vector3 } from "../../shared/math/view/space.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { notation,frac } from "../../shared/math/view/notation.js";

const E=spacePlane([1,0,1,3]),u=[1,1,0],g=spaceLine(origin,u),S=meetLine(E,g).point;
const c=spaceFrame({oblique:true,box:[[0,5],[0,5],[0,4]],view:[72,45,590,299]});
const section=inclination(g,E,S),angles=anglePair(g,E,S);
const diagram=spacePoints({frame:c,paper:"meadow",axes:{originName:"O",offset:[-11,-18]},
  alt:"Schrägbild mit verkürzter x-Achse nach links unten. Die y-Achse läuft nach rechts. Beide gesuchten Punkte haben z = 0.",
  targets:[{id:"U",name:"U",fixed:0,offset:[12,26]},{id:"S",name:"S",fixed:0,offset:[20,20]}],
  before({ctx,p},[A]){
    glassPlanes(ctx,c,[{row:[1,0,1,3],ink:p.other}],{shine:true});
    if(A?.some(x=>x)){
      const length=Math.min(...A.map((x,i)=>x?c.box[i][1]/x:Infinity));
      vector3(ctx,p,c,origin,scale3(A,length),{ink:p.mark,width:5,head:16});
    }
  }});
exercise({decoration:false,lead:"Ein Lichtstrahl startet in O(0 | 0 | 0) mit der Richtung u = (1 | 1 | 0). Er trifft die Ebene E mit x + z = 3. Der Strahl läuft nur vorwärts, also mit t ≥ 0.",
  steps:[
    {tag:"Strahl",title:"Zeichne den Weg ab O",question:"Markiere U nach einem Schritt und den Treffpunkt S. Wähle jeweils den Buchstaben und tippe im Raster oder gib die Koordinaten direkt ein. Welcher Parameter gehört zu S?",
      widget:diagram,fields:[tripleField("U","U bei t = 1",u,{wrong:"Addiere genau einmal die Richtung zum Ursprung."}),
        tripleField("S","Treffpunkt S",S,{wrong:"Weil z null bleibt, muss am Treffpunkt x = 3 sein. Was folgt daraus für y?"}),
        number("t","Schnittparameter",3,{wrong:"Setze x = t und z = 0 in die Ebene ein."})],
      hint:"Die Bahn ist (t | t | 0). Je ein Schritt auf x und y ergibt hier einen schräg nach rechts unten zeigenden Pfeil.",
      solution:"U(1 | 1 | 0) liegt auf dem Strahl. x + z = t + 0 = 3 liefert t = 3 und S(3 | 3 | 0). Der positive Wert zeigt, dass der Lichtstrahl die Ebene vorwärts erreicht."},
    {tag:"Winkel",title:"Miss zuerst gegen die Normale",question:"Wähle n = (1 | 0 | 1). Bestimme die Länge von u und den Kosinus des kleineren Winkels β zwischen u und n. Gib dann β und den Schnittwinkel α in Grad an.",
      paper:"linen",alt:"Spalten u und n. Der Kosinus von β ist der Betrag des Skalarprodukts geteilt durch beide Längen.",
      paint({ctx,p,model}){
        if(!model.done){
          arrayMath(ctx,p,["u =",col(u,{ink:p.mark}),"n =",col(float3(E.n),{ink:p.other})],380,114,{height:171});
          notation(ctx,p,["cos β =",frac("|u · n|","|u| |n|")],380,293,{size:41});
        }else section.paint(ctx,p,section.view(),{drop:1,text:["30°","60°"],radii:[1.86,1.26]});
      },
      fields:[radical("len","|u|",1,2,{wrong:"Addiere die beiden Einsen nach dem Quadrieren. Ziehe dann die Wurzel."}),
        number("cos","cos β","1/2",{wrong:"Das Skalarprodukt beträgt eins. Beide Längen sind gleich. Ihr Produkt ist das Quadrat einer Länge."}),
        measured("beta","β zur Normalen",deg(section.q.complement),{unit:"°",tolerance:.01,wrong:"Welcher spitze Winkel hat den Kosinus ein halb?"}),
        measured("alpha","α zur Ebene",deg(section.q.angle),{unit:"°",tolerance:.01,wrong:"α ergänzt β zu einem rechten Winkel."})],
      hint:"Vergleiche mit dem halbierten gleichseitigen Dreieck. Achte darauf, ob der Kosinus oder der Sinus des gesuchten Winkels vorliegt.",
      solution:"Beide Längen betragen √2. Damit ist cos β = 1/(√2 · √2) = 1/2, also β = 60°. Der Schnittwinkel zur Ebene ist α = 90° − 60° = 30°."},
    {tag:"Zeichnung",title:"Markiere beide Bögen",question:"Blick in den senkrechten Schnitt. Die Ebene erscheint als waagerechte Linie. Ziehe beide Griffe bis auf den Strahl oder nutze die Regler. Was bleibt gleich, wenn E parallel nach x + z = 5 verschoben wird?",
      widget:angles.widget,validate:angles.validate,
      fields:[choice("shift","Verschobene Ebene",{all:"Treffpunkt und Winkel bleiben gleich.",angles:"Beide Winkel bleiben gleich. Der Treffpunkt wandert weiter entlang des Strahls.",normal:"Nur β bleibt gleich. α wird kleiner."},"angles",
        {wrong:"Die Normalenrichtung bleibt unverändert. Berechne zur Kontrolle den neuen Schnittparameter mit t + 0 = 5."})],
      hint:"Markiere α von der Ebene nach oben und β von der Normalen nach rechts. Prüfe, dass die beiden Bögen den gesamten rechten Winkel füllen.",
      solution:"α umfasst 30° ab der Ebene, β umfasst 60° ab der Normalen. Bei x + z = 5 bleibt die Richtung von n gleich. Der Treffpunkt wandert nach (5 | 5 | 0), aber die Winkel bleiben 30° und 60°."}
  ]});
