import { number,choice,multi,term } from "../../../shared/math/tasks/answer.js";
import { frac,pow,parens,root } from "../../../shared/math/view/notation.js";
import { working } from "../../../shared/math/scenes/working.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { glazedParts } from "../../../shared/math/scenes/glazed-parts.js";
import { readAxes } from "../../../shared/math/scenes/read-axes.js";
import { pairTable } from "../../../shared/math/scenes/pair-table.js";
import { rightRope } from "../../../shared/math/scenes/right-rope.js";
import { sectorSteps } from "../../../shared/math/scenes/sector-steps.js";
import { diameter } from "../../../shared/math/models/thales.js";
import { rightMark } from "../../../shared/math/view/angles.js";
import { compareTriangle,canvasTriangle } from "../../../shared/math/view/similarity.js";
import { dot,line,label,group } from "../../../shared/math/view/draw.js";
import { arc,segmentMarks } from "../../../shared/math/view/geometry.js";
import { vesselNet,stripLegend } from "../../../shared/math/view/nets.js";
import { prism,rectangle } from "../../../shared/math/models/nets.js";
import { choices,choiceTree } from "../../../shared/math/view/choices.js";
import { blocks } from "../../../shared/math/view/layers.js";

export const nine={
  "9A/8F":{
    source:"m08f02",goal:"Vom Quadrat zur Seitenlänge zurückgehen",
    task:"Ein quadratischer Holzrahmen umschließt genau 225 cm². Wie lang ist eine innere Seite? Der Rahmen hat rechtwinklige Ecken.",
    fields:[number("side","Innere Seitenlänge",15,{unit:"cm",wrong:"Teilen durch vier würde vom Umfang zur Seite führen. Hier ist die Fläche gegeben. Welche Zahl ergibt mit sich selbst multipliziert 225?"})],
    hint:"14² = 196 und 16² = 256. Probiere die ganze Zahl dazwischen.",
    solution:"15 · 15 = 225. Als Länge kommt nur die positive Lösung in Betracht. Daher beträgt die innere Seitenlänge √225 cm = 15 cm.",
    transfer:"In 9A erhältst du aus zwei Quadratflächen eine dritte. Erst die Quadratwurzel führt von dieser Fläche zurück zur gesuchten Seillänge.",
    picture:glazedParts([10,5],[10,5],{start:"225 cm²",finish:[root(225),"cm","=","15 cm"],seed:641,
      alt:"Ein Quadrat mit einer Fläche von zweihundertfünfundzwanzig Quadratzentimetern. Die beiden aneinanderstoßenden Seiten sind jeweils im selben Verhältnis unterteilt.",
      explain:"Die vier Flächenstücke haben zusammen zweihundertfünfundzwanzig Quadratzentimeter. Die Seite ist zehn plus fünf Zentimeter lang.",
      covered:true})
  },
  "9A/8H":{
    source:"m08h03",goal:"Den Faktor für Flächen begründen",
    task:"Ein Segel wird exakt maßstäblich nachgebaut. Jede Strecke am neuen Segel ist doppelt so lang wie am alten. Die alte Segelfläche beträgt 6 m². Wie groß ist die neue?",
    fields:[number("area","Neue Fläche",24,{unit:"m²",wrong:v=>v==="12"?"Die Höhe verdoppelt sich ebenso wie die Grundseite.":"Denke an die Flächenformel für ein Dreieck. Der Längenfaktor geht zweimal ein."})],
    hint:"Lege das Dreieck in das zugehörige Rechteck. Was geschieht mit Breite und Höhe?",
    solution:"Bei ½ · Grundseite · Höhe verdoppeln sich beide Längen. Die Fläche vervierfacht sich. 4 · 6 m² = 24 m².",
    transfer:"Ähnliche Dreiecke liefern in 9A gleiche Seitenverhältnisse. Wenn du solche Verhältnisgleichungen mit den Längen multiplizierst, entstehen Produkte von Längen und damit Flächen.",
    picture:unfold({paper:"linen",body:313,start:"Längenfaktor 2",finish:"Flächenfaktor 2² = 4",
      alt:"Zwei gleich geformte rechtwinklige Segel. Beim größeren sind beide Katheten doppelt so lang.",
      explain:"Vier kongruente kleine Dreiecke füllen zusammen das große Segel.",
      draw({ctx,p,progress}){
        const big=canvasTriangle(314,268,75),small=canvasTriangle(73,268,37.5);
        compareTriangle(ctx,p,small,{cloth:.84,show:[1,0,1],lengths:[4,5,3]});
        compareTriangle(ctx,p,big,{oceanBlue:true,show:[1,0,1],lengths:[8,10,6]});
        const mid=big.map(([x,y],i)=>[(x+big[(i+1)%3][0])/2,(y+big[(i+1)%3][1])/2]);
        group(ctx,{opacity:progress},()=>line(ctx,[...mid,mid[0]],p.ink,3.8,[9,5]));
      }})
  },
  "9B/9A":{
    source:"m09a02",goal:"Die Seite gegenüber dem rechten Winkel finden",
    task:"Ein Seil spannt sich geradlinig von einem Bodenanker zu einem Punkt 6 m über dem Boden. Der Pfosten steht senkrecht und ist am Boden 8 m vom Anker entfernt. Wie lang ist das gespannte Seil?",
    fields:[number("rope","Seillänge",10,{unit:"m",wrong:"Addiere die Quadrate der beiden Katheten. Ziehe dann die positive Quadratwurzel."})],
    hint:"Die waagerechte und die senkrechte Strecke bilden den rechten Winkel. Wie groß ist 8² + 6²?",
    solution:"Das Seil ist die Hypotenuse. Aus 8² + 6² = 64 + 36 = 100 folgt die Länge √100 m = 10 m.",
    transfer:"Das Verhältnis Höhe zu Seillänge beträgt hier 6/10. In 9B erklärst du, warum es bei derselben Neigung unverändert bleibt, wenn das Dreieck wächst.",
    picture:rightRope(8,6,{unit:"m",start:"8² + 6² = ?",finish:[root("64 + 36"),"m","=","10 m"],
      alt:"Waagerechte Strecke acht Meter, senkrechte Strecke sechs Meter. Das Seil überspannt beide.",
      explain:"Die diagonal gespannte Seite ist zehn Meter lang."})
  },
  "9C/8F":{
    source:"m08f04",goal:"Eine Wurzel in Faktoren zerlegen",
    task:"Die Fläche einer quadratischen Platte ist 72 cm². Welcher Ausdruck gibt ihre Seitenlänge in Zentimetern exakt an?",
    fields:[choice("radical","Exakte Länge",{a:"36√2",b:"6√2",c:"6 + √2"},"b",
      {wrong:"Quadriere den ganzen Ausdruck zur Probe. Welches Quadrat ist genau 72?"})],
    hint:"Zerlege 72 in 36 · 2 und nutze, dass 36 eine Quadratzahl ist.",
    solution:"√72 = √(36 · 2) = √36 · √2 = 6√2. Die Probe (6√2)² = 36 · 2 = 72 passt genau.",
    transfer:"Die Produktregel für nichtnegative Faktoren wird in 9C zur Brücke zwischen Wurzeln und Potenzen. Bei positiven Zahlen lässt sich die Quadratwurzel auch als Potenz mit Exponent 1/2 schreiben.",
    picture:working([[[root(72)],"Seite"],[[root("36 · 2")],"zerlegen"],[[6,root(2)],"vereinfachen"]],{
      alt:"Gesucht ist die positive Quadratwurzel aus 72.",
      explain:"Die Wurzel aus sechsunddreißig mal zwei vereinfacht sich zu sechsmal Wurzel zwei.",paper:"meadow"})
  },
  "9C/8E":{
    source:"m08e04",goal:"Beim Kürzen die verbotene Stelle behalten",
    task:"Jemand kürzt (7x)/(7x) zu 1. Für welche reellen Zahlen x ist diese Gleichheit richtig?",
    fields:[choice("domain","Zulässige Werte",{positive:"Nur für x > 0",all:"Für alle x",nonzero:"Für alle x außer 0"},"nonzero",
      {wrong:"Setze zum Test x = −1 und x = 0 ein. Wann würdest du durch null teilen?"})],
    hint:"Prüfe den Nenner des ursprünglichen Ausdrucks, bevor du kürzt.",
    solution:"Für x ≠ 0 sind Zähler und Nenner gleich und von null verschieden. Dann ist der Quotient 1. Bei x = 0 entstünde 0/0, das keinen Wert hat.",
    transfer:"Später begründest du a⁰ = 1 über den Quotienten gleicher Potenzen. Dieses Argument setzt a ≠ 0 voraus und trifft damit gerade keine Aussage über 0⁰.",
    picture:working([[[frac("7x","7x")],"Ausgangsterm"],["7x ≠ 0","Nenner"],[[frac("7x","7x"),"=",1],"für x ≠ 0"]],{
      alt:"Der Bruch mit Zähler sieben x und Nenner sieben x.",
      explain:"Nur bei einem von null verschiedenen Nenner darf der gleiche Faktor gekürzt werden.",paper:"dusk"})
  },
  "9D/8B":{
    source:"m08b02",goal:"Den gemischten Term rekonstruieren",
    task:"Ergänze die beiden ganzen Zahlen a und b in (x − 4)² = x² + ax + b. Die Gleichung soll für jedes x stimmen.",
    fields:[number("coefficient","Faktor a", -8,{wrong:"Multipliziere (x − 4)(x − 4) aus. Wie oft entsteht −4x?"}),
      number("constant","Konstante b",16,{wrong:"Achte auf das Vorzeichen von (−4) · (−4). Für x = 0 kannst du sofort prüfen."})],
    hint:"Die mittleren Produkte sind x · (−4) und (−4) · x.",
    solution:"Die gemischten Produkte ergeben −4x − 4x = −8x. Ganz hinten steht +16. Deshalb gilt (x − 4)² = x² − 8x + 16.",
    transfer:"Die erste Form zeigt, wo das Quadrat null wird. Die zweite zeigt die Koeffizienten. In 9D lernst du, zwischen diesen beiden Ansichten einer Parabel zu wechseln.",
    picture:working([[[pow(parens("x − 4"),2)],"Quadrat"],["(x − 4)(x − 4)","Produkt"],[[pow("x",2),"− 8x + 16"],"Summe"]],{
      alt:"Das Quadrat der Differenz aus x und vier.",
      explain:"Das Produkt der beiden gleichen Klammern ergibt x Quadrat minus acht x plus sechzehn.",paper:"clay"})
  },
  "9D/8C":{
    source:"m08c03",goal:"Ein Wertepaar mit einer Regel prüfen",
    task:"Welche der Punkte liegen auf dem Graphen von y = 2x − 3? Ein Punkt wird als (x | y) angegeben.",
    fields:[multi("points","Wähle alle passenden Punkte.",{a:"(−1 | −5)",b:"(0 | 3)",c:"(2 | 1)",d:"(3 | 2)"},["a","c"],
      {wrong:"Setze jeweils die erste Zahl für x ein. Vergleiche das Ergebnis mit der zweiten Zahl, einschließlich ihres Vorzeichens."})],
    hint:"Für x = −1 ergibt sich 2 · (−1) − 3. Prüfe danach alle anderen Punkte genauso.",
    solution:"Für x = −1, 0, 2 und 3 ergeben sich nacheinander −5, −3, 1 und 3. Nur (−1 | −5) und (2 | 1) passen.",
    transfer:"Eine Punktprobe funktioniert auch bei einer gekrümmten Linie. Sobald die Regel x² enthält, kann sich der Zuwachs allerdings von Schritt zu Schritt ändern.",
    picture:pairTable([["x","−1",0,2,3],["2x − 3","−5","−3",1,3]],{hidden:[[1,0],[1,1],[1,2],[1,3]],
      alt:"Vier x-Werte minus eins, null, zwei und drei sollen in die Funktionsregel eingesetzt werden.",
      explain:"Die vier zugeordneten Werte sind minus fünf, minus drei, eins und drei.",
      start:"y = 2x − 3",finish:"(−1 | −5)    und    (2 | 1)",paper:"tide"})
  },
  "9E/9D":{
    source:"m09d04",goal:"Den tiefsten Punkt aus der Form lesen",
    task:"Die Höhe eines Bogens über einer Bezugslinie wird durch h(x) = (x − 3)² + 2 beschrieben. Für welches x auf der reellen Zahlengeraden ist h am kleinsten? Wie groß ist dieses Minimum?",
    fields:[number("x","Stelle des Minimums",3,{wrong:"An welcher Stelle verschwindet die Klammer?"}),
      number("value","Kleinster Wert",2,{wrong:"Ein reelles Quadrat kann nicht negativ werden. Was bleibt übrig, wenn das Quadrat null ist?"})],
    hint:"Für x = 3 ist das Quadrat null. Kann ein anderes x einen noch kleineren Beitrag liefern?",
    solution:"(x − 3)² ≥ 0 gilt für alle reellen x. Nur bei x = 3 tritt Gleichheit ein. Deshalb ist h(3) = 2 das eindeutige Minimum.",
    transfer:"Mit dieser Information kannst du schon vor dem Rechnen sagen, dass die Gleichung h(x) = 0 keine reelle Lösung hat. Die Parabel bleibt vollständig über der x-Achse.",
    picture:readAxes({x:[0,6],y:[0,12],point:[3,2],graphs:[x=>(x-3)**2+2],dy:2,yTitle:"h(x)",
      alt:"Eine nach oben geöffnete Parabel. Die Formel lautet h von x gleich Klammer x minus drei zum Quadrat plus zwei.",
      explain:"Der tiefste Punkt liegt bei x gleich drei, zwei Einheiten über der Achse.",
      start:"h(x) = (x − 3)² + 2",finish:"S (3 | 2)",paper:"night"})
  },
  "9E/8F":{
    source:"m08f02",goal:"Eine Wurzel und alle Lösungen unterscheiden",
    task:"Kreuze jede reelle Zahl an, deren Quadrat 49 ist.",
    fields:[multi("both","Lösungen von x² = 49",{a:"−7",b:"0",c:"7",d:"49"},["a","c"],
      {wrong:"Probiere neben der positiven Wurzel auch ihre Gegenzahl. Achte beim Einsetzen auf die Klammern."})],
    hint:"√49 benennt die nichtnegative Wurzel. Die Gleichung fragt nach allen Zahlen, deren Quadrat 49 ergibt.",
    solution:"7² = 49 und (−7)² = 49. Andere reelle Lösungen gibt es nicht, denn |x| muss 7 sein. Der einzelne Ausdruck √49 hat dagegen nur den Wert 7.",
    transfer:"Darum taucht beim Lösen quadratischer Gleichungen das Zeichen ± auf. Wenn das Quadrat null ist, fallen die beiden Möglichkeiten zu einer zusammen.",
    picture:working([[[pow("x",2),"=",49],"Gleichung"],[["|x|","=",root(49)],"Abstand zur 0"],["x = −7 oder x = 7","beide Seiten"]],{
      alt:"Die Gleichung x Quadrat gleich neunundvierzig.",
      explain:"Der Abstand zur Null ist sieben. Die beiden passenden Zahlen sind minus sieben und sieben.",paper:"dusk"})
  },
  "9F/8G":{
    source:"m08g05",goal:"Die Berührung an einem Punkt prüfen",
    task:"Ein Rad berührt eine gerade Schiene im Punkt P. M ist der Mittelpunkt. Welchen Winkel bildet MP mit der Schiene, wenn die Schiene Tangente an das Rad ist?",
    fields:[number("angle","Winkel bei P",90,{unit:"°",wrong:"Der Radius zum Berührpunkt steht auf der Tangente senkrecht."})],
    hint:"Denke an den kürzesten Weg vom Mittelpunkt zur Schiene. Wie trifft diese Strecke die Gerade?",
    solution:"Der Abstand von M zur Schiene ist der Radius. Die kürzeste Verbindung zu einer Geraden ist das Lot. Daher beträgt der Winkel 90°.",
    transfer:"In 9F legst du Tangenten an einen Kreis, um ein äußeres Vieleck zu konstruieren. Genau dieser rechte Winkel liefert die Dreiecke für eine obere Schranke des Kreisumfangs.",
    picture:unfold({paper:"linen",body:321,alt:"Eine waagerechte Schiene berührt das Rad unten im Punkt P. M liegt in der Kreismitte.",
      explain:"Der Radius MP steht im Berührpunkt senkrecht zur Schiene.",start:"Tangente in P",finish:"MP ⟂ Schiene",
      draw({ctx,p,progress}){
        const M=[380,139],P=[380,252];
        line(ctx,[[88,252],[672,252]],p.ink,6);
        arc(ctx,M,113,0,Math.PI*2,p.other,6);
        for(let i=0;i<8;i++)line(ctx,[M,[380+113*Math.sin(i*Math.PI/4),139+113*Math.cos(i*Math.PI/4)]],p.other,2.4);
        line(ctx,[M,P],p.ink,4);dot(ctx,...M,8,p.ink);
        label(ctx,"M",398,108,{size:31,color:p.ink,halo:p.paper});
        label(ctx,"P",380,282,{size:31,color:p.ink});
        group(ctx,{opacity:progress},()=>line(ctx,[[380,222],[410,222],[410,252]],p.mark,5));
      }})
  },
  "9F/9B":{
    source:"m09b02",goal:"Die Gegenkathete ins Verhältnis setzen",
    task:"Ein rechtwinkliges Dreieck hat Katheten der Länge 3 und 4. Die Hypotenuse ist 5 lang. Dem Winkel α liegt die Kathete 3 gegenüber. Wie groß ist sin α?",
    fields:[number("sine","Sinus des Winkels α","3/5",{wrong:v=>v==="3/4"?"Gegenkathete durch Ankathete ergibt den Tangens. Für den Sinus brauchst du die Hypotenuse.":"Die Gegenkathete ist bekannt. Teile sie durch die Seite gegenüber dem rechten Winkel."})],
    hint:"sin α ist Gegenkathete geteilt durch Hypotenuse.",
    solution:"sin α = 3/5 = 0,6. Der Wert hat keine Längeneinheit, weil Zähler und Nenner Längen in derselben Einheit sind.",
    transfer:"Für ein einbeschriebenes regelmäßiges Vieleck halbierst du ein Dreieck am Kreismittelpunkt. Dann ist die halbe Seitenlänge die Gegenkathete und der Radius die Hypotenuse.",
    picture:rightRope(4,3,{angle:"α",unknown:"height",cover:false,paper:"meadow",start:"sin α = ?",
      finish:["sin α","=",frac(3,5),"=","0,6"],alt:"Dreieck mit Grundseite vier, Höhe drei und Hypotenuse fünf. α liegt am linken Ende der Grundseite.",
      explain:"Die Gegenkathete mit Länge drei wird markiert. Ihr Verhältnis zur Hypotenuse ist drei Fünftel."})
  },
  "9G/8K":{
    source:"m08k04",goal:"Den Mantel eines Prismas ausbreiten",
    task:"Eine Schachtel hat einen rechteckigen Boden von 5 cm mal 3 cm und ist 4 cm hoch. Wie viele Quadratzentimeter Papier braucht man allein für die vier Seitenwände? Kleberänder lassen wir weg.",
    fields:[number("band","Mantelfläche",64,{unit:"cm²",wrong:"Fahre mit dem Finger einmal ganz um den Boden. Diese Länge ist die Breite des aufgefalteten Mantels."})],
    hint:"Die vier Wände sind alle 4 cm hoch. Ihre Breiten folgen aufeinander als 5, 3, 5 und 3 cm.",
    solution:"Der Boden hat den Umfang 5 + 3 + 5 + 3 = 16 in Zentimetern. Das aufgefaltete Rechteck misst 16 cm mal 4 cm. Seine Fläche ist 64 cm².",
    transfer:"Beim geraden Kreiszylinder wird aus dem umlaufenden Rand eine Kreislinie. Auch dort ist der abgewickelte Mantel ein Rechteck aus Umfang und Höhe.",
    picture:unfold({paper:"linen",body:306,develop:3.7,start:"5 cm · 3 cm am Boden",finish:"16 cm · 4 cm = 64 cm²",
      alt:"Vier rechteckige Wände umschließen den fünf mal drei Zentimeter großen Boden. Deckel und Boden fehlen.",
      explain:"Die Wände bilden einen Streifen mit den Breiten fünf, drei, fünf und drei und gemeinsamer Höhe vier.",
      draw({ctx,p,progress,done}){
        const fold=1-progress,net=prism(rectangle(5,3),4,fold);
        const camera=vesselNet(ctx,net,fold,{x:52,y:20,w:609,h:266,omit:["base","lid"]});
        if(done)stripLegend(ctx,p,camera,net,{height:"4",width:"",parts:[5,3,5,3],caps:false});
      }})
  },
  "9G/9F":{
    source:"m09f04",goal:"Die Länge eines Kreisrandes bestimmen",
    task:"Ein kreisrunder Deckel hat einen Durchmesser von 18 cm. Eine Schnur soll genau einmal um seinen Rand laufen. Gib ihre Länge als Vielfaches von π an.",
    fields:[number("factor","Zahl vor π",18,{unit:"· π cm",wrong:"Umfang ist 2 · π · Radius. Die 18 cm sind bereits der Durchmesser."})],
    hint:"Bestimme zuerst den Radius. Prüfe, ob in deiner Rechnung eine Länge oder eine Fläche entsteht.",
    solution:"Der Radius beträgt 9 cm. Für den Umfang gilt U = 2 · π · 9 cm = 18π cm. Ein Zahlenwert mit gerundetem π wäre eine Näherung.",
    transfer:"Diese exakte Randlänge wird beim Aufrollen eines Zylindermantels zur Breite. Beim Kegel ist sie die Bogenlänge eines Kreisausschnitts.",
    picture:sectorSteps({n:2,parts:2,radius:"9 cm",paper:"dusk",start:"d = 18 cm",finish:"U = 18π cm",
      alt:"Eine waagerechte Strecke durch die Mitte ist der Durchmesser von achtzehn Zentimetern.",
      explain:"Beide Halbkreise zusammen ergeben den vollen Umfang von achtzehn Pi Zentimetern."})
  },
  "9G/9A":{
    source:"m09a02",goal:"Die schräge Länge aus zwei senkrechten Strecken bestimmen",
    task:"Vom Fuß eines senkrechten 12 m hohen Mastes führt ein waagerechter Weg 5 m bis zum Anker. Wie lang ist die geradlinige Verbindung vom Anker zur Mastspitze?",
    fields:[number("length","Länge",13,{unit:"m",wrong:"Welche Seite liegt dem rechten Winkel gegenüber? Ihr Quadrat ist die Summe der beiden anderen Quadrate."})],
    hint:"5² + 12² = 25 + 144. Suche die positive Quadratwurzel dieser Summe.",
    solution:"Die Hypotenuse ist √(5² + 12²) m = √169 m = 13 m lang. Die 12 m sind nur die senkrechte Höhe.",
    transfer:"Im Schnitt durch die Achse eines geraden Kreiskegels spielen Radius und Höhe dieselbe Rolle. Die schräge Mantellinie brauchst du zur Berechnung der Oberfläche.",
    picture:rightRope(5,12,{unit:"m",start:"s² = 5² + 12²",finish:["s","=",root(169),"m","=","13 m"],paper:"tide",
      alt:"Höhe zwölf Meter, waagerechter Abstand fünf Meter. Gesucht ist die schräge Verbindung.",
      explain:"Die markierte Hypotenuse hat eine Länge von dreizehn Metern."})
  },
  "9H/9E":{
    source:"m09e02",goal:"Alle Nullstellen eines Produkts sichern",
    task:"Löse (x + 2)(x − 3) = 0 über den reellen Zahlen. Gib die beiden Lösungen der Größe nach an.",
    fields:[number("lower","Kleinere Lösung",-2,{wrong:"Setze x + 2 gleich null. Mit welchem x verschwindet dieser Faktor?"}),
      number("upper","Größere Lösung",3,{wrong:"Ein Produkt kann auch dann null sein, wenn nur der zweite Faktor verschwindet."})],
    hint:"Bei welchen x ist mindestens einer der beiden Faktoren null?",
    solution:"Für x = −2 wird x + 2 null, für x = 3 wird x − 3 null. Sind beide Faktoren ungleich null, ist auch das Produkt ungleich null.",
    transfer:"Wenn du jetzt voreilig durch x + 2 teilst, verlierst du die Lösung −2. In 9H lernst du, wann eine Umformung Lösungen verlieren oder neue Kandidaten erzeugen kann.",
    picture:working([["(x + 2)(x − 3) = 0"],["x + 2 = 0   oder   x − 3 = 0"],["x = −2   oder   x = 3"]],{
      alt:"Zwei Faktoren x plus zwei und x minus drei haben zusammen das Produkt null.",
      explain:"Mindestens einer der beiden Faktoren verschwindet. Die Lösungen sind minus zwei und drei.",paper:"night"})
  },
  "9H/9C":{
    source:"m09c05",goal:"Eine gerade Potenz rückwärts lesen",
    task:"Welche Aussage über die vierte Wurzel von (−3)⁴ ist richtig? Die Wurzel bezeichnet die nichtnegative reelle Hauptwurzel.",
    fields:[choice("value","Wert und Begründung",{negative:"−3, denn die beiden Rechenzeichen heben sich ausnahmslos auf.",positive:"3, denn (−3)⁴ = 81 und die vierte Wurzel ist nichtnegativ.",both:"Sowohl −3 als auch 3, denn beide haben dieselbe vierte Potenz."},"positive",
      {wrong:"Trenne den Wert des einzelnen Wurzelausdrucks von den Lösungen einer Potenzgleichung."})],
    hint:"Welche nichtnegative Zahl ergibt viermal mit sich als Faktor das Produkt 81?",
    solution:"(−3)⁴ = 81 und ⁴√81 = 3. Die Gleichung x⁴ = 81 hat trotzdem zwei reelle Lösungen. Nur der Wurzelausdruck wählt die nichtnegative davon.",
    transfer:"Für reelle x gilt ⁴√(x⁴) = |x|. Wenn man eine gerade Potenz rückgängig macht, muss man die Information über das Vorzeichen gesondert beachten.",
    picture:working([[[root(pow(parens("−3"),4),4)],"Hauptwurzel"],[[root(81,4)],"Potenz"],["3","nichtnegativ"]],{
      alt:"Die vierte Wurzel aus der vierten Potenz von minus drei.",
      explain:"Die vierte Potenz ist einundachtzig. Ihre nichtnegative vierte Wurzel ist drei.",paper:"clay"})
  },
  "9I/8A":{
    source:"m08a02",goal:"Eine Folge vom richtigen Index aus fortsetzen",
    task:"Ein Muster beginnt mit a₀ = 4. Für den nächsten Wert verdoppelst du immer den vorherigen. Wie groß ist a₃?",
    fields:[number("stage","Wert bei Index 3",32,{wrong:v=>v==="16"?"Das ist der Wert bei Index 2. Die 4 trägt bereits den Index 0.":"Schreibe die Indizes 0, 1, 2 und 3 über die Zahlen. Wie oft verdoppelst du?"})],
    hint:"Vom Index 0 bis zum Index 3 gehst du drei Schritte.",
    solution:"Die Werte sind 4, 8, 16, 32. Drei Verdopplungen führen von a₀ zu a₃, also ist a₃ = 4 · 2³ = 32.",
    transfer:"Die Regel für den nächsten Wert ist eine rekursive Beschreibung. In 9I vergleichst du sie mit der direkten Formel aₙ = 4 · 2ⁿ und untersuchst die Summe der Folgenglieder.",
    picture:pairTable([["Index",0,1,2,3],["Wert",4,8,16,32]],{from:2,to:3,arrows:["+ 1","· 2"],
      alt:"Die Folge beginnt beim Index null mit vier. Danach verdoppelt sich jeder Wert.",
      explain:"Am Index drei steht nach drei Verdopplungen der Wert zweiunddreißig.",start:"a₀ = 4",finish:[4,"·",pow(2,3),"=",32],paper:"dusk"})
  },
  "9I/9C":{
    source:"m09c04",goal:"Beim Teilen gleicher Basen die Schritte zählen",
    task:"Bei jeder Stufe wird die Zahl der Zweige im Modell verdreifacht. Die Stufen 4 und 7 enthalten 3⁴ und 3⁷ Zweige. Wie oft ist der frühere Bestand im späteren enthalten?",
    fields:[number("factor","Faktor von Stufe 4 bis 7",27,{wrong:"Die Differenz 7 − 4 zählt die Verdreifachungen. Jede von ihnen trägt einen Faktor 3 bei."})],
    hint:"Kürze bei 3⁷/3⁴ vier gemeinsame Faktoren 3.",
    solution:"3⁷/3⁴ = 3³ = 27. Du kannst dieselbe Antwort ohne Ausrechnen der Bestände aus drei weiteren Verdreifachungen gewinnen.",
    transfer:"Bei einer geometrischen Folge hängt der Quotient zweier positiver Glieder mit festem Indexabstand nur von diesem Abstand und dem konstanten Faktor ab.",
    picture:working([[[frac(pow(3,7),pow(3,4))],"Vergleich"],[[pow(3,"7 − 4")],"kürzen"],[[pow(3,3),"=",27],"Faktor"]],{
      alt:"Drei hoch sieben geteilt durch drei hoch vier.",explain:"Nach dem Kürzen bleiben drei Faktoren drei übrig.",paper:"meadow",height:405})
  },
  "9J/8I":{
    source:"m08i02",goal:"Jeden möglichen Pfad genau einmal erfassen",
    task:"In einem Beutel liegen die drei verschiedenen Steine A, B und C. Du ziehst zwei nacheinander ohne Zurücklegen. Wie viele geordnete Paare sind möglich?",
    fields:[number("count","Anzahl der geordneten Paare",6,{wrong:v=>v==="9"?"Nach dem ersten Zug kann derselbe Stein nicht noch einmal gezogen werden.":"Zähle zuerst die möglichen ersten Steine. Wie viele Möglichkeiten bleiben jeweils für den zweiten?"})],
    hint:"Beginnt der Weg mit A, sind als zweiter Zug nur B oder C möglich.",
    solution:"Es gibt drei erste Züge und jeweils zwei Fortsetzungen. Die möglichen Paare sind AB, AC, BA, BC, CA und CB. Das ergibt 3 · 2 = 6.",
    transfer:"Diese Zahl erhältst du aus dem Aufbau des Baums, ohne die Wahrscheinlichkeit eines Pfads zu kennen. In 9J ersetzt das Produktprinzip das vollständige Zeichnen großer Bäume.",
    picture:unfold({body:353,paper:"linen",start:"erster Zug",finish:"3 · 2 = 6 Wege",
      alt:"Der erste Zug verzweigt sich in A, B oder C. Die zweite Stufe ist noch offen.",
      explain:"Von jedem ersten Stein führen zwei Wege weiter. Kein Stein tritt zweimal im selben Pfad auf.",
      draw({ctx,p,progress}){
        const keys=["A","B","C"],root=choices(keys.flatMap(a=>keys.filter(b=>a!==b).map(b=>[a,b])));
        choiceTree(ctx,p,root,{steps:2,labelDepth:2,radius:23,x:140,w:478,y:11,h:330,reveal:j=>j===2?progress:1});
      }})
  },
  "9J/7A":{
    source:"m07a02",goal:"Gemeinsame Fälle aus zwei Listen erkennen",
    task:"Von den Zahlen 1 bis 12 wird jede durch 2 teilbare Zahl und jede durch 3 teilbare Zahl markiert. Wie viele verschiedene Zahlen bekommen mindestens eine Markierung?",
    fields:[number("union","Verschiedene markierte Zahlen",8,{wrong:v=>v==="10"?"Bei 6 und 12 hast du je zwei Markierungen gesetzt. Zähle jede Zahl nur einmal.":"Schreibe beide Listen auf. Welche Zahlen kommen in beiden vor?"})],
    hint:"Unter den zwölf Zahlen gibt es sechs gerade Zahlen und vier Vielfache von 3. Prüfe besonders die Vielfachen von 6.",
    solution:"Die geraden Zahlen sind 2, 4, 6, 8, 10 und 12. Durch 3 teilbar sind 3, 6, 9 und 12. Die 6 und die 12 sind doppelt erfasst. Also bleiben 6 + 4 − 2 = 8.",
    transfer:"In 9J heißt der gemeinsame Teil zweier Mengen ihr Schnitt. Beim Zählen der Vereinigung ziehst du ihn einmal ab, damit jeder gemeinsame Fall genau einmal bleibt.",
    picture:unfold({body:224,paper:"dusk",start:"durch 2 oder 3 teilbar",finish:"6 + 4 − 2 = 8",
      alt:"Die zwölf Zahlen von eins bis zwölf stehen in einer Reihe.",
      explain:"Eine Markierung über den geraden und eine unter den durch drei teilbaren Zahlen. Sechs und zwölf haben beide.",
      draw({ctx,p,progress}){
        for(let i=1;i<=12;i++){
          const x=380+(i-6.5)*57;
          label(ctx,i,x,108,{size:31,color:p.ink});
          if(!(i%2))group(ctx,{opacity:progress*2},()=>dot(ctx,x,58,11,p.other));
          if(!(i%3))group(ctx,{opacity:progress*2-1},()=>line(ctx,[[x-14,159],[x+14,159]],p.mark,9));
          if(progress===1&&!(i%6))arc(ctx,[x,108],25,0,Math.PI*2,p.ink,2.4);
        }
      }})
  },
  "9K/8G":{
    source:"m08g02",goal:"Die Umkehrung des Satzes von Thales anwenden",
    task:"In einem nicht entarteten Dreieck ABC ist der Winkel ACB ein rechter Winkel. Welche Aussage über C folgt daraus zwingend?",
    fields:[choice("locus","Ortslinie des Punktes C",{circle:"C liegt auf dem Kreis mit Durchmesser AB.",middle:"C liegt auf der Mittelsenkrechten von AB.",radius:"C hat von A und B jeweils den Abstand AB."},"circle",
      {wrong:"Der rechte Winkel legt keine gleichen Katheten fest. Betrachte den Mittelpunkt der Hypotenuse."})],
    hint:"Die direkte Aussage geht von einem Punkt auf einem Kreis über AB aus. Vertausche Voraussetzung und Folgerung.",
    solution:"Nach der Umkehrung des Satzes von Thales liegt C auf dem Kreis mit Durchmesser AB. Der Mittelpunkt von AB ist von A, B und C gleich weit entfernt.",
    transfer:"In 9K unterscheidest du bei Beweisen beide Richtungen. Aus einer Ortsbedingung auf einen Winkel zu schließen und aus dem Winkel auf die Ortsbedingung sind zwei verschiedene Aufgaben.",
    picture:unfold({paper:"linen",body:339,start:"∠ACB = 90°",finish:"MA = MB = MC",
      alt:"Ein rechtwinkliges Dreieck mit rechtem Winkel bei C und dem Mittelpunkt M der Hypotenuse AB.",
      explain:"Der Halbkreis um M mit dem Radius MA führt von A über C nach B.",
      draw({ctx,p,progress}){
        const v=diameter([172,276],[588,276]).at(64);
        const {A,B,C,O,r}=v;
        line(ctx,[A,C,B,A],p.ink,3.8);
        if(progress){
          arc(ctx,O,r,Math.PI,Math.PI*(1+progress),p.mark,3.5);
          const at=[O[0]+(C[0]-O[0])*progress,O[1]+(C[1]-O[1])*progress];
          line(ctx,[O,at],p.other,3.5);
        }
        rightMark(ctx,p,A,C,B,{ink:p.mark,size:23,weight:3.6});
        if(progress===1)for(const z of [A,B,C])segmentMarks(ctx,O,z,p.other,1,9);
        for(const [q,s] of [[A,"A"],[B,"B"],[C,"C"],[O,"M"]]){
          const isTop=s==="C";
          label(ctx,s,q[0]+(isTop?19:0),q[1]+(isTop?-24:30),{color:p.ink,size:28,halo:p.paper});
          dot(ctx,...q,5,p.ink);
        }
      }})
  },
  "9K/9F":{
    source:"m09f04",goal:"Den Bogen vom geraden Verbindungsstück unterscheiden",
    task:"Ein Kreis ist in acht gleich große Sektoren unterteilt. Ein Weg folgt dem Rand über drei benachbarte Sektoren. Welchen Mittelpunktswinkel überstreicht er in Grad?",
    fields:[number("angle","Mittelpunktswinkel",135,{unit:"°",wrong:"Die Winkel am Mittelpunkt ergeben zusammen 360°. Teile zuerst durch acht und nimm dann drei Teile."})],
    hint:"Ein Sektor entspricht einem Achtel der vollen Drehung.",
    solution:"360° : 8 = 45° pro Sektor. Drei Sektoren ergeben 135°. Der Weg folgt einem Kreisbogen. Die gerade Verbindung seiner Endpunkte wäre die Sehne.",
    transfer:"In 9K fragst du, unter welchem Winkel derselbe Bogen von einem Punkt auf dem übrigen Kreis erscheint. Die genaue Wahl des Bogens ist dafür unverzichtbar.",
    picture:sectorSteps({n:8,parts:3,start:"3 von 8 Sektoren",finish:"3 · 45° = 135°",
      alt:"Eine Kreisscheibe ist in acht gleich große Sektoren geteilt.",explain:"Der markierte Bogen umfasst drei Achtel des Kreises und damit hundertfünfunddreißig Grad."})
  },
  "9L/9G":{
    source:"m09g02",goal:"Einen Radius im Volumen wiederfinden",
    task:"Ein gerader Kreiszylinder hat Radius 2 dm und Höhe 5 dm. Bestimme das Volumen als Vielfaches von π dm³.",
    fields:[number("factor","Zahl vor π",20,{unit:"· π dm³",wrong:"Die Grundfläche ist ein Kreis. Verwende den Radius zweimal und die Höhe einmal."})],
    hint:"Berechne zuerst G = πr² und multipliziere G mit der Höhe.",
    solution:"Die Grundfläche ist 4π dm². Fünf Dezimeter Höhe ergeben 20π dm³. Als Flüssigkeitsmenge wären das 20π l.",
    transfer:"Während sich ein gerader Zylinder füllt, bleibt seine Querschnittsfläche gleich. Darum bringt jeder zusätzliche Dezimeter Wasserhöhe dasselbe Volumen von 4π l.",
    picture:working([["r = 2 dm, h = 5 dm"],["G = π · 2² dm² = 4π dm²"],["V = 4π dm² · 5 dm = 20π dm³"]],{
      alt:"Zylinder mit Radius zwei und Höhe fünf Dezimeter.",explain:"Vier Pi Quadratdezimeter mal fünf Dezimeter sind zwanzig Pi Kubikdezimeter.",paper:"tide"})
  },
  "9L/9D":{
    source:"m09d02",goal:"Lineares und quadratisches Wachsen trennen",
    task:"Die Fläche einer kreisförmigen Öffnung ist A(r) = πr². Der Radius r ist positiv. Mit welchem Faktor ändert sich die Fläche, wenn sich der Radius verdreifacht?",
    fields:[number("factor","Flächenfaktor",9,{wrong:"Setze 3r in die gesamte Klammer (3r)² ein. Auch die 3 wird quadriert."})],
    hint:"Schreibe (3r)² als 3r · 3r. Welche Zahl steht dann vor r²?",
    solution:"A(3r) = π(3r)² = 9πr² = 9A(r). Der Faktor ist 9, unabhängig vom positiven Anfangsradius.",
    transfer:"In einem geraden Kreiskegel wächst der Radius vom Scheitel aus proportional zur Höhe. Die Fläche eines zur Achse senkrechten Querschnitts wächst daher quadratisch mit der Entfernung vom Scheitel entlang der Achse.",
    picture:unfold({body:286,paper:"dusk",start:"r → 3r",finish:"A(3r) = 9A(r)",
      alt:"Zwei Kreise mit den Radien r und drei r. Der große Radius ist dreimal so lang.",
      explain:"Die Radien stehen im Verhältnis eins zu drei. Die Flächen stehen im Verhältnis eins zu neun.",
      draw({ctx,p,progress}){
        for(const [x,r,s] of [[186,40,"r"],[506,120,"3r"]]){
          dot(ctx,x,143,r,p.soft,p.other,3.8);
          line(ctx,[[x,143],[x+r,143]],p.ink,3);
          label(ctx,s,x+r/2,120,{size:28,color:p.ink,max:r-6});
          group(ctx,{opacity:progress},()=>label(ctx,x===186?"A":"9A",x,165,{size:26,color:p.mark}));
        }
      }})
  },
  "9L/8L":{
    source:"m08l03",goal:"Bestand und Zufluss auseinanderhalten",
    task:"Zwei senkrechte Behälter starten leer. In beide fließen 3 l pro Minute. Nach 4 Minuten ist der Wasserstand in A höher als in B. Keiner läuft über, und es geht kein Wasser verloren. Was weißt du über die Wassermengen?",
    fields:[choice("water","Sichere Aussage",{a:"In A ist mehr Wasser, weil der Pegel höher liegt.",same:"In beiden stehen je 12 l.",b:"Ohne die Grundflächen kann man die Wassermengen nicht vergleichen."},"same",
      {wrong:"Bestimme die eingelaufene Menge aus dem Zufluss und der Zeit. Welche Rolle spielt dafür der Querschnitt?"})],
    hint:"Stelle dir vor, du gießt denselben Liter einmal in ein breites und einmal in ein schmales Gefäß.",
    solution:"Ohne Verluste sind in beiden 3 · 4 l = 12 l. Verschiedene Gefäßformen können bei derselben Menge zu unterschiedlichen Höhen führen.",
    transfer:"In 9L brauchst du deshalb zwei Zuordnungen. Die eine führt von der Zeit zum Volumen, die andere vom Volumen zur Wasserhöhe. Erst ihre Verbindung beschreibt den Pegelverlauf.",
    picture:unfold({body:300,paper:"tide",start:"je 3 l pro Minute",finish:"12 dm³ = 12 l",
      alt:"Beide Behälter erhalten vier Minuten lang denselben konstanten Zufluss.",
      explain:"Zwei Wasserquader mit jeweils zwölf Einheiten. Links sechs pro Schicht und zwei Schichten, rechts zwölf in einer einzigen Schicht.",
      draw({ctx,p,progress}){
        for(const [i,a,b,c] of [[0,3,2,2],[1,4,3,1]]){
          const x=i?463:87,y=227;
          blocks(ctx,p,{x,y,a,b,c,cell:50,grid:progress>.15,gap:progress*.37,highlight:progress===1?0:-1});
          label(ctx,i?"B":"A",x+25*a,264,{size:33,color:p.ink});
        }
      }})
  }
};
