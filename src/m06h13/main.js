import {exercise} from "../../shared/math/tasks/exercise.js";
import {choice,number} from "../../shared/math/tasks/answer.js";
import {pointer} from "../../shared/math/tasks/pointer.js";
import {pins} from "../../shared/math/tasks/pins.js";
import {workedPicture} from "../../shared/math/tasks/worked-picture.js";
import {illustration} from "../../shared/math/stage/illustration.js";
import {stillDrawing} from "../../shared/math/models/solution-clip.js";
import {lindenPlan} from "./plan.js";
import {arms,seats,marks,trees,closeTo,checkCrease,checkFork,checkRadius,checkSeats} from "./geometry.js";

const {places,circles,crease,detour,fork,garden}=lindenPlan();
const tilt=(id,title,value,wrong)=>number(id,title,value,{unit:"°",wrong});
const points=(table,names,size)=>Object.entries(table).map(([id,point],i)=>({id,point,name:names[i],size}));
const field="Die Stämme A und B stehen acht Meter auseinander. M liegt mitten dazwischen. Die Schnüre zeigen die geraden Strecken zum zuletzt markierten Platz.";
const compass="Die Mittelpunkte A und B liegen 8 cm auseinander. Die beiden Kreise haben denselben Radius.";
const fold="Zwei Kreise um A und B mit Radius 5 cm. P und Q sind die beiden Schnittpunkte. Die Mittelpunkte A und B liegen 8 cm auseinander.";
const path="Zwei Wege gehen im Winkel von 70 Grad von S aus. Auf jedem Weg liegen eine nahe und eine ferne Marke.";
const corner="Die Wege laufen von S nach rechts und nach oben. T liegt zwei Meter rechts und zwei Meter oberhalb von S. A liegt vier Meter rechts von S, B sechs Meter oberhalb.";
function ropes(pins){
  if(!pins.length)return "Tippe einen Platz an, um beide Schnüre zu spannen.";
  const last=pins.at(-1),d=trees.map(tree=>closeTo(seats[last],tree));
  const lengths=d.map(u=>(Math.abs(u-Math.round(u))>1e-8?"ca. ":"")+Number(u.toFixed(1)).toLocaleString("de-DE")+" m");
  return "Markiert · "+pins.join(", ")+"   ·   "+last+" bis A "+lengths[0]+", bis B "+lengths[1];
}
function pair(caption,list,draw,names,size,explain,duration){
  const describe=ids=>ids.length===2?"Verbunden · "+ids.join(" und "):ids.length?"Erste Marke · "+ids[0]:"Tippe zwei Punkte im Bild an.";
  return workedPicture(pins({spots:points(list,names,size),paint:draw,alt:caption,limit:2,describe}),
    {alt:caption,paint:draw,duration,explain});
}
exercise({decoration:false,steps:[
  {title:"Nur in der Mitte?",tag:"Platz",
    question:"Die Stämme A und B sind acht Meter voneinander entfernt. Tippe alle Plätze an, von denen zwei gleich lange Schnüre bis zu den Stämmen reichen. Tippe erneut, um einen Platz zu streichen.",
    widget:workedPicture(pins({paint:places,alt:field,describe:ropes,
      spots:points(seats,["oben zwischen den Bäumen","Mitte zwischen A und B","unten zwischen den Bäumen","oben links","unten rechts"],108)}),
      {paint:places,alt:field,duration:4.7,explain:"U, M und V liegen auf derselben Geraden. Auf ihr ändern sich beide Längen gemeinsam."}),
    fields:[],validate:checkSeats,
    hint:"M ist der kürzeste Weg zu beiden. Stell dir vor, du hast längere Schnüre. Prüfe je einen Platz oberhalb und unterhalb von M.",
    solution:"M ist von beiden Stämmen 4 m entfernt. Bei U und V sind es jeweils 5 m. Die drei Plätze liegen auf einer Geraden. Gibt es einen Weg, sie zu zeichnen, ohne vorher die Mitte zu kennen?"},
  {title:"Eine Öffnung für zwei Kreise",tag:"Zirkel",
    question:"Auf dem Plan liegen A und B jetzt 8 cm auseinander. Stell den Zirkel auf die kleinste ganze Zentimeterzahl, bei der du zwei Schnittpunkte bekommst. Prüfe zum Vergleich auch 4 cm.",
    widget:workedPicture(pointer({min:2,max:6,start:3,pick:false,paint:circles,alt:compass,label:"Zirkelöffnung in Zentimetern",
      describe:r=>"Zirkelöffnung · "+r+" cm"}),
      {paint:circles,alt:compass,duration:4.95,explain:"Zwei Kreise mit je fünf Zentimetern Radius treffen sich oben und unten."}),
    fields:[number("touch","Wie viele gemeinsame Punkte gibt es bei genau 4 cm?",1,{keypad:"numeric",wrong:"Zwei Radien von 4 cm ergeben genau die Strecke von A nach B. Schau auf ihren gemeinsamen Endpunkt."})],
    validate:checkRadius,
    hint:"Ein Schnittpunkt liegt auf beiden Kreislinien. Bei 4 cm reichen die Radien gerade bis zur Mitte. Vergrößere beide gemeinsam.",
    solution:"Bei 4 cm berühren sich die Kreise in einem Punkt. Mit 5 cm schneiden sie sich zweimal. Auch 4,5 cm würde gehen, wenn die Öffnung keine ganze Zentimeterzahl sein müsste. Jeder Schnittpunkt ist von A und B gleich weit entfernt."},
  {title:"Wohin kommt die Falte?",tag:"Falte",
    question:"Tippe zwei Punkte für die Faltkante an. Beim Falten soll A genau auf B fallen. Ein dritter Punkt ersetzt den ersten. Wie teilt die Falte die 8 cm lange Strecke AB?",
    widget:pair(fold,marks,crease,["linker Mittelpunkt","rechter Mittelpunkt","oberer Schnittpunkt","unterer Schnittpunkt"],102,
      "Beim Falten an PQ trifft A auf B. Die Kante steht im rechten Winkel auf AB und halbiert die acht Zentimeter.",5.1),
    fields:[number("part","Von A bis zur Faltkante",4,{unit:"cm",wrong:"Beim Falten decken sich die beiden Stücke der Strecke AB. Zusammen sind sie 8 cm lang."}),
      tilt("corner","Winkel zwischen Falte und AB",90,"Die beiden Winkel an der Falte decken sich nach dem Umklappen. Zusammen sind sie 180°.")],
    validate:checkCrease,
    hint:"P und Q haben beide dieselbe Entfernung zu A wie zu B. Wo bleiben die Punkte auf einer Faltkante?",
    solution:"P und Q liegen auf beiden Kreisen. Falten an PQ bringt die beiden gleich langen Verbindungen zu A und B zur Deckung. Die Kante halbiert AB und steht senkrecht darauf. Sie heißt Mittelsenkrechte. Jeder Punkt der Falte bleibt fest und hat deshalb gleiche Abstände zu A und B."},
  {title:"Warum nur auf der Falte?",tag:"Umweg",
    question:"Zurück auf der Lichtung. X liegt auf der Seite von A. Die Schnur von X nach B kreuzt die Falte in Z. Halte die Schnur dort fest und klappe nur das Stück ZB um. Welche Strecke ersetzt ZB?",
    widget:workedPicture(ctx=>illustration(stillDrawing({alt:"X und A liegen links von der Faltkante, B liegt rechts. Z liegt auf der Kante und auf der geraden Strecke XB.",paint:detour}),ctx),{
      paint:detour,duration:5.7,alt:"Die gerade Strecke XB schneidet die Mittelsenkrechte in Z.",
      explain:"Die Schnur reicht über Z genau bis A. Die Strecke direkt von X nach A ist kürzer als der Weg über Z."}),
    fields:[choice("rope","Genauso lang wie ZB",{a:"ZA",x:"ZX",b:"AB"},"a",{wrong:"Z bleibt beim Umklappen auf der Falte stehen. Auf welchem Baum landet B?"}),
      choice("shorter","Welcher Weg von X ist kürzer?",{b:"Gerade nach B",a:"Gerade nach A",both:"Beide sind gleich lang."},"a",
        {wrong:"Vergleiche den geraden Weg nach A mit der geknickten Schnur über Z."})],
    hint:"Z liegt auf der Mittelsenkrechten. Die Strecken von Z zu den beiden Bäumen sind gleich lang.",
    solution:"XB ist genauso lang wie der Weg von X über Z nach A. Zu A geht es aber kürzer, nämlich geradeaus. Liegt X auf der Linie AB, führt der Umweg ein Stück zurück. Derselbe Vergleich gelingt bei jedem Platz neben der Falte. Auf der anderen Seite ist B näher. Damit haben wir alle gleich weit entfernten Plätze gefunden."},
  {title:"Ein Zirkel an der Weggabelung",tag:"Winkel",
    question:"Die Spitze des Zirkels steht in S. Verbinde zwei Marken, die er bei einer einzigen Öffnung auf den beiden Wegen treffen kann. Zwei Paare sind möglich. Du brauchst nur eines. Die neue Falte soll die Wege aufeinanderlegen.",
    widget:pair(path,arms,fork,["nah an S oben","fern von S oben","nah an S unten","fern von S unten"],98,
      "Der Kreisbogen um S markiert gleich lange Strecken auf beiden Schenkeln. Die Mittelsenkrechte ihrer Verbindung geht durch S und teilt den Winkel in zweimal 35 Grad.",5.86),
    fields:[tilt("half","Winkel zwischen der Falte und einem Weg",35,"Die beiden Teilwinkel sollen sich beim Falten decken. Zusammen füllen sie 70°.")],
    validate:checkFork,
    hint:"Die Entfernung zur Spitze bleibt beim Zeichnen des Kreisbogens gleich. Nimm auf beiden Wegen die nähere oder auf beiden die fernere Marke.",
    solution:"C und E passen zusammen, ebenso D und F. Schlage mit demselben Radius um beide Marken einen Bogen. Verbinde den zweiten Schnittpunkt mit S. Beide Punkte sind von den Marken gleich weit entfernt. Beim Falten an dieser Mittelsenkrechten tauschen die Marken die Plätze. Die Wege decken sich. Die Winkelhalbierende teilt 70° in zweimal 35°."},
  {title:"Was soll gleich weit sein?",tag:"Probe",
    question:"Zwei gerade Wege bilden bei S einen rechten Winkel. Vom Treffpunkt T ist das Lot zu jedem Weg 2 m lang. An den Wegen stehen Schilder. A ist 4 m von S entfernt, B ist 6 m von S entfernt.",
    widget:workedPicture(ctx=>illustration(stillDrawing({alt:corner,paint:garden}),ctx),{
      paint:garden,alt:corner,duration:4.6,explain:"Die Falte durch S und T legt die Wege aufeinander. Das Bild von A liegt zwei Meter vor B."}),
    fields:[choice("equal","Was gilt für T?",{both:"T liegt gleich weit von beiden Wegen und beiden Schildern entfernt.",roads:"T liegt gleich weit von beiden Wegen, aber näher an A als an B.",posts:"T liegt näher am oberen Weg und gleich weit von beiden Schildern entfernt."},"roads",
      {wrong:"Klappe den rechten Weg auf den oberen. S und T bleiben auf der Faltkante. Auf welcher Seite von B landet A?"}),
      number("gap","Wie weit liegt das Bild von A nach dem Falten von B entfernt?",2,{unit:"m",wrong:"Die 4 m von S bis A bleiben erhalten. Vergleiche sie mit den 6 m von S bis B."})],
    hint:"Beim Falten an ST wird die Strecke von S bis A eine Strecke auf dem oberen Weg. Sie startet weiter bei S.",
    solution:"Die Lote von T auf die Wege sind gleich lang. A landet aber nur 4 m über S, während B dort 6 m entfernt ist. Von T aus liegen beide auf derselben Seite des Lotfußes. Zum Bild von A sind es von diesem Fuß noch 2 m, zu B noch 4 m. Darum ist T näher an A."}
],ending:"Zeichne zwei eigene Punkte auf Papier. Falte sie aufeinander und finde die Kante dann noch einmal nur mit Zirkel und Lineal."});
