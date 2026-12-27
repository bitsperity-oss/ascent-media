import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { lineFamily } from "../../shared/math/tasks/line-family.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { spacePlane,meetPlanes,meetLine } from "../../shared/math/models/space-plane.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { lineWindow } from "../../shared/math/models/line-window.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { float3,crossProduct } from "../../shared/math/models/triple.js";
import { stoneSeam } from "../../shared/math/scenes/stone-seam.js";
import { glassPlanes } from "../../shared/math/view/plane-window.js";
import { planeLine } from "../../shared/math/view/plane-line.js";
import { path3 } from "../../shared/math/view/line-window.js";
import { spot3 } from "../../shared/math/view/space.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { notation } from "../../shared/math/view/notation.js";

const E=spacePlane([1,1,1,4]),F=spacePlane([1,-1,0,2]),g=spaceLine([0,1,0],[1,0,2]);
const edge=meetPlanes(E,F).line,hit=meetLine(E,g),box=[[0,4],[0,4],[0,4]];
const seam=stoneSeam([E,F],edge,box);
function sight({ctx,p,m,model}){
  const k=model.show?m.range(.1,2.4):0;
  const c=spaceFrame({box,yaw:1.75+.97*k,pitch:.43,view:[56,27,648,346]});
  const [cut]=glassPlanes(ctx,c,[{row:[1,1,1,4],ink:p.other}],{shine:true});
  planeLine(ctx,c,lineWindow(g,box),cut,{ink:p.mark,halo:p.paper});
  if(k===1){
    path3(ctx,c,lineWindow(edge,box),p.ink,{width:5.5});
    spot3(ctx,p,c,float3(hit.point),{name:"P",ink:p.mark,offset:[22,-13]});
  }
}
exercise({decoration:false,lead:"Zwei Felsflächen liegen in E mit x + y + z = 4 und F mit x − y = 2. Eine Visierlinie folgt g(t) = (t | 1 | 2t). Alle Koordinaten sind in Metern angegeben. Verwende zunächst die unbegrenzten Ebenen und die ganze Gerade.",
  steps:[
    {tag:"Modell",title:"Welche Form hat die gemeinsame Kante?",question:"Lies je eine Normale aus den Gleichungen ab. Übernimm die Koeffizienten unverändert. Welche Schnittmenge folgt daraus?",
      paper:"clay",paint:({ctx,p})=>seam(ctx,p),alt:"Eine blaugraue und eine rostrote Gesteinsschicht. Der Messwürfel zeigt nur einen Ausschnitt der gemeinsamen Kante.",
      fields:[tripleField("n","Normale aus E",E.n,{wrong:"Lies die Koeffizienten in der Reihenfolge x, y, z ab. Die rechte Seite gehört nicht zur Normalen."}),
        tripleField("m","Normale aus F",F.n,{wrong:"Das fehlende z erhält den Koeffizienten null. Achte auf das Vorzeichen von y."}),
        choice("case","Unbegrenzte Ebenen",{line:"Die Normalen sind unabhängig. Der Schnitt ist eine Gerade.",single:"Die Normalen sind senkrecht. Es gibt nur einen Punkt.",plane:"Beide Ebenen haben denselben x-Koeffizienten. Sie fallen zusammen."},"line",
          {wrong:"Für zwei unabhängige lineare Bedingungen an drei Koordinaten bleibt ein Parameter frei."})],
      hint:"Die dritte Komponente ist in der einen Normalen eins, in der anderen null. Prüfe, ob die Vektoren Vielfache sein können.",
      solution:"Die Normalen sind n = (1 | 1 | 1) und m = (1 | −1 | 0). Sie sind keine Vielfachen voneinander. Zwei unabhängige Zeilen ergeben Rang zwei, also eine gemeinsame Gerade."},
    {tag:"Rechnung",title:"Trenne die beiden Schnitte",question:"Gib die gemeinsame Gerade von E und F mit drei linearen Termen in s an. Berechne getrennt davon den Wert t, bei dem g die Ebene E trifft, und den zugehörigen Punkt P.",
      widget:reveal({paper:"tide",paint:sight,alt:"Visierlinie g durch den Ausschnitt der ersten Ebene.",
        explain:"Der Durchstoßpunkt P und die Schnittgerade der Felsflächen werden getrennt markiert."}),
      fields:[lineFamily("line","E ∩ F mit s ∈ ℝ",edge,{variable:"s",start:"Erfüllt der Start bei s = 0 sowohl x + y + z = 4 als auch x − y = 2?",
          direction:"Der Start stimmt. x und y müssen sich gleich stark ändern. z gleicht die Summe beider Änderungen aus."}),
        number("t","Schnittparameter von g mit E",String(hit.t),{wrong:"Setze alle drei Koordinaten von g in E ein. Das ergibt t + 1 + 2t = 4."}),
        tripleField("P","Durchstoßpunkt P",hit.point,{wrong:"Gehe mit dem gefundenen t zurück zur Visierlinie. Die zweite Koordinate bleibt immer eins."})],
      hint:"Wähle für den Ebenenschnitt y = s. Dann steht x schon durch F fest. Die Visierlinie hat mit dieser Wahl des Parameters nichts zu tun.",
      solution:"Für y = s liefert F den Wert x = s + 2. Aus E folgt z = 2 − 2s. Die Kante verläuft entlang (s + 2 | s | 2 − 2s). Auf g gilt 3t + 1 = 4, also t = 1 und P(1 | 1 | 2)."},
    {tag:"Begründung",title:"Trifft die Visierlinie genau die Kante?",question:"Bestätige die Richtung der Kante unabhängig durch n × m. Berechne bei P den Wert x − y und begründe, ob g irgendwo die Kante treffen kann.",
      paper:"linen",alt:"Die Normalen n und m mit den Einträgen 1, 1, 1 und 1, −1, 0. Die Kante soll auf beiden senkrecht stehen.",
      paint({ctx,p,model}){
        arrayMath(ctx,p,[col([1,1,1],{ink:p.mark}),"×",col([1,-1,0],{ink:p.other}),"=",model.done?col([1,1,-2]):"?"],380,121,{height:180});
        notation(ctx,p,"P(1 | 1 | 2)    x − y = 2 ?",380,300,{size:36});
      },
      fields:[tripleField("cross","n × m",crossProduct(E.n,F.n),{wrong:"Die ersten zwei Einträge sind jeweils eins. Bei der z-Komponente steht 1 · (−1) − 1 · 1."}),
        number("check","x − y bei P",0,{wrong:"Verwende nur die ersten beiden Koordinaten von P."}),
        choice("why","Aussage über g",{yes:"P liegt in E. Damit gehört P auch zur Kante.",later:"g kann die Kante noch bei einem anderen t treffen.",no:"P ist der einzige Treffer in E und fehlt in F. Also trifft g die Kante nie."},"no",
          {wrong:"Jeder Punkt auf der Kante muss insbesondere in E liegen. Wie oft trifft g diese Ebene?"})],
      hint:"Beide Normalen müssen senkrecht zur Kante stehen. Prüfe danach, ob der einzige Kandidat P auch die zweite Ebenengleichung erfüllt.",
      solution:"n × m = (1 | 1 | −2) ist die Richtung der Schnittgeraden. P liefert 1 − 1 = 0 statt 2. Da jeder Kantenpunkt in E liegt und P der einzige Punkt von g in E ist, gibt es keinen Treffer auf der Kante."},
    {tag:"Rückbezug",title:"Wie viel Kante liegt im Messwürfel?",question:"Im Würfel läuft jede Koordinate von 0 bis 4. Nutze jetzt ausdrücklich X(s) = (s + 2 | s | 2 − 2s). Bestimme die beiden Grenzwerte von s und die exakte Länge der sichtbaren Kante.",
      paper:"dusk",paint:({ctx,p})=>seam(ctx,p,{turn:1,texture:.75}),
      alt:"Gedrehte Ansicht der im Messwürfel beleuchteten Strecke. Die beiden Endpunkte liegen auf Würfelflächen.",
      fields:[number("low","Kleinster Wert von s",0,{wrong:"Die zweite Koordinate muss mindestens null sein. Prüfe die übrigen Koordinaten an dieser Grenze."}),
        number("high","Größter Wert von s",1,{wrong:"Die Höhe 2 − 2s darf nicht unter null sinken."}),
        radical("length","Streckenlänge",1,6,{unit:"m",wrong:"Berechne die Länge des Pfeils vom ersten zum letzten sichtbaren Punkt. Die Änderung in z zählt quadriert."})],
      hint:"Setze die Bedingungen 0 ≤ s + 2 ≤ 4, 0 ≤ s ≤ 4 und 0 ≤ 2 − 2s ≤ 4 gleichzeitig durch. Nimm die gemeinsame Spanne.",
      solution:"Die drei Intervalle sind [−2, 2], [0, 4] und [−1, 1]. Gemeinsam bleibt [0, 1]. Vom Punkt (2 | 0 | 2) geht es nach (3 | 1 | 0). Der Verbindungsvektor (1 | 1 | −2) hat die Länge √6 m. Für die wirkliche Felskante gilt diese Zahl nur im ebenen Modell und innerhalb dieses Würfels."}
  ]});
