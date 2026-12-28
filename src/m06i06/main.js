import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { twinPatch } from "../../shared/math/scenes/twin-patch.js";
import { altitude,dimension,footnote } from "../../shared/math/scenes/paper-garden.js";
import { group,line,polygon } from "../../shared/math/view/draw.js";

const cream="#fff7d4",gold="#ffcb64",mint="#aaf3e4";
const pair=twinPatch(6,4,3,1,{unit:28,y:180}),side=twinPatch(5,3,4,0,{unit:51,x:457,y:177,seed:181});
function bed(turn){
  return reveal({duration:turn?5:3,
    alt:"Trapez. Unten 6 m, oben parallel dazu 4 m. Senkrechter Abstand 3 m. Auf der rechten schrägen Kante ist die Mitte markiert.",
    explain:turn?"Eine halbe Drehung ergänzt 4 m rechts an die 6 m. Oben stoßen 4 m an 6 m. Beide Streifenränder haben 10 m Länge. Abstand 3 m.":
      "Die 4 m von oben liegen nach einer halben Drehung unten rechts an den 6 m. Der Höhenabschnitt steht quer dazu.",
    paint({ctx,p,m,model}){
      const t=turn&&model.show?m.range(.6,3.55):0;
      // Follow both paper pieces without cutting off the rotating tip.
      const k=2.2-.56*t-(.57+.41*(1-t))*Math.sin(Math.PI*t);
      const dx=70*(1-t);
      const map=([x,y])=>[380+k*(x+dx-380),180+k*(y-180)];
      group(ctx,{x:380,y:180,sx:k},()=>group(ctx,{x:dx-380,y:-180},
        ()=>pair.paint(ctx,t,{mark:1,opacity:turn&&model.show?1:0})));
      const [a,b,c,d]=pair.shape.map(map),end=pair.whole.map(map)[1];
      if(t===0||t===1){
        const shade=model.show?gold:cream;
        dimension(ctx,a,b,"6 m",{color:shade,offset:[0,31]});
        dimension(ctx,d,c,"4 m",{color:shade,offset:[0,-31]});
        altitude(ctx,p,d,a,b,"3 m",{offset:[-73,0]});
        if(t===1){
          dimension(ctx,b,end,"4 m",{color:gold,offset:[0,31]});
          dimension(ctx,c,pair.whole.map(map)[2],"6 m",{color:gold,offset:[0,-31]});
        }
      }
      if(t===0||t===1)footnote(ctx,t===1?"10 m · 3 m = 30 m² für beide":
        model.show&&!turn?"Oben und unten liegen die parallelen Seiten.":"Ein Beet und die Mitte der rechten Seite");
    }
  });
}
exercise({decoration:false,steps:[
  {title:"Welche Kante kommt unten an?",tag:"Drehung",
    question:"Ein Trapez ist ein Viereck mit mindestens zwei parallelen Seiten. Lege eine Kopie genau auf das Beet. Drehe sie um den goldenen Punkt um 180°. Welche Kante der Kopie verlängert den unteren Rand nach rechts?",
    widget:bed(false),fields:[choice("join","Die neue Nachbarin",{
      a:"Die untere Kante von 6 m",c:"Die obere Kante von 4 m",h:"Der Höhenabschnitt von 3 m",s:"Die markierte schräge Kante"},"c",
      {wrong:v=>v==="h"?"Die Höhe verläuft senkrecht zu den Rändern. Bleibt das bei einer halben Drehung so?":v==="s"?"Die schräge Kante dreht sich um ihre eigene Mitte. Wo liegt sie danach?":"Die Enden der schrägen Seite tauschen die Plätze. Was war vorher am oberen Ende befestigt?"})],
    hint:"Die rechte obere Ecke landet rechts unten. Welche waagerechte Kante bringt sie mit?",
    solution:"Aus der oberen Kante wird rechts unten die Verlängerung um 4 m. Die schräge Seite bleibt auf sich selbst. Oben fügt sich die 6 m lange Kante der Kopie an."},
  {title:"Ein Beet oder zwei?",tag:"Fläche",
    question:"Jetzt bilden die beiden Schablonen ein Parallelogramm. Wie lang ist dessen Grundseite? Wie hoch ist es? Berechne dann, wie viel Erde ein einzelnes Beet bedeckt.",
    widget:bed(true),fields:[
      number("base","Gemeinsame Grundseite",10,{unit:"m",wrong:"Verfolge nur den unteren Rand. Ein Stück stammt vom Beet und eines von der Kopie."}),
      number("height","Höhe der Doppelfigur",3,{unit:"m",wrong:"Liegen die beiden Beete übereinander oder nebeneinander zwischen denselben parallelen Rändern?"}),
      number("one","Fläche eines Beets",15,{unit:"m²",wrong:v=>v==="30"?"Das reicht für zwei Beete. Welcher Anteil gehört zum ersten?":"Erst Grundseite mal Höhe für die ganze Figur, dann gerecht aufteilen."})],
    hint:"Die gemeinsame Grundseite besteht aus 6 m und 4 m. Der senkrechte Abstand bleibt. Wie oft passt das Beet in die neue Figur?",
    solution:"Zusammen haben die Beete die Grundseite 6 m + 4 m = 10 m und die Höhe 3 m. Von 30 m² entfällt genau die Hälfte auf ein Beet. Das sind 15 m². Eine durchgehend 5 m breite Fläche derselben Höhe wäre gleich groß."},
  {title:"Die Probe mit der geraden Seite",tag:"Zerlegen",
    question:"Hier steht der linke Rand senkrecht auf der Grundseite. Trenne rechts ein Dreieck ab. Bestimme seine Grundseite, dann die Flächen von Dreieck und ganzem Beet. Passt das zur Regel mit der Kopie?",
    widget:reveal({duration:3.3,alt:"Rechtwinkliges Trapez, unten 5 m, oben 3 m. Linke Seite 4 m hoch. Die gestrichelte Senkrechte trennt rechts das Dreieck ab.",
      explain:"Ein Rechteck mit 3 m mal 4 m und ein Dreieck mit Grundseite 2 m und Höhe 4 m ergeben 12 m² plus 4 m².",
      paint({ctx,p,m,model}){
        side.paint(ctx,0,{mark:0,opacity:0});
        const [a,b,c,d]=side.shape,f=[c[0],a[1]];
        const t=model.show?m.range(.2,2.2):0;
        group(ctx,{opacity:t},()=>polygon(ctx,[c,f,b],"#f3c83f93",gold,3));
        line(ctx,[c,f],cream,4,[8,7]);
        altitude(ctx,p,d,a,b,"4 m",{offset:[-61,0]});
        dimension(ctx,d,c,"3 m",{offset:[0,-31]});
        if(t===1){
          dimension(ctx,a,f,"3 m",{color:mint,offset:[0,31]});
          dimension(ctx,f,b,"2 m",{color:gold,offset:[0,31]});
        }else dimension(ctx,a,b,"5 m",{offset:[0,31]});
        footnote(ctx,t===1?"12 m² + 4 m² = 16 m²":"Links ein Rechteck, rechts ein Dreieck");
      }}),
    fields:[number("tip","Grundseite des Dreiecks",2,{unit:"m",wrong:"Von den 5 m gehört ein Teil zum Rechteck. Wie breit ist es oben?"}),
      number("triangle","Fläche des Dreiecks",4,{unit:"m²",wrong:"Das Dreieck ist halb so groß wie ein 2 m breites Rechteck der Höhe 4 m."}),
      number("total","Ganzes Beet",16,{unit:"m²",wrong:"Addiere das Rechteck und das Dreieck jeweils genau einmal."})],
    hint:"Unter der oberen Kante liegt ein Rechteck mit 3 m Breite. Der Rest der Grundseite gehört zum Dreieck.",
    solution:"5 m − 3 m = 2 m. Das Dreieck bedeckt 2 m · 4 m : 2 = 4 m². Zusammen mit 12 m² vom Rechteck sind das 16 m². Die Probe stimmt. (5 m + 3 m) · 4 m : 2 ergibt ebenfalls 16 m²."},
  proof({title:"Warum klappt das für jedes Trapez?",tag:"Beweis",
    question:"Die parallelen Seiten heißen a und c, ihr Abstand h. Begründe die Regel für den Flächeninhalt A. Ordne die passenden Karten oder erkläre es mit eigenen Worten.",
    cards:{
      finish:{text:"Die beiden Flächen sind gleich groß. Also ist A = (a + c) · h : 2.",needs:["area"]},
      trap:{text:"Zwei Kopien brauchen die doppelte Höhe. Die neue Höhe beträgt deshalb 2 · h.",error:"Die beiden Beete liegen nebeneinander. Dieselben beiden Geraden begrenzen sie oben und unten."},
      ends:{text:"Die beiden Seiten außen sind parallel, weil die halbe Drehung sie aufeinander abbildet. Oben und unten schließen die Stücke gerade aneinander an.",needs:["turn"]},
      first:{text:"Ich lege eine deckungsgleiche Kopie auf das Trapez."},
      area:{text:"Das Parallelogramm hat unten die Länge a + c und unverändert die Höhe h. Es bedeckt (a + c) · h.",needs:["ends"]},
      turn:{text:"Ich drehe sie um 180° um die Mitte einer der beiden übrigen Seiten. Deren Endpunkte tauschen sich, die Kopie liegt lückenlos daneben.",needs:["first"]}
    },
    criteria:["Ich habe den Drehpunkt und den Drehwinkel genau beschrieben.",
      "Ich habe die parallelen Außenränder, die neue Länge a + c und die alte Höhe h erklärt.",
      "Ich habe begründet, weshalb eine der beiden Flächen genau die Hälfte ausmacht."],
    hint:"Zeichne eine Ecke und ihren Bildpunkt ein. Was verlängert nun die Seite a? Was passiert mit den beiden Geraden im Abstand h?",
    solution:"Die halbe Drehung um die Mitte eines Schenkels setzt c hinter a und a hinter c. Die beiden äußeren Schenkel sind parallel. Beide Trapeze füllen ein Parallelogramm mit Grundseite a + c und Höhe h. Eines davon hat die Fläche (a + c) · h : 2."})
],ending:"Teilst du schon die Summe der beiden parallelen Seiten durch zwei, erhältst du ihre mittlere Länge. Diese Länge mal Höhe ergibt dieselbe Fläche. Bei zwei gleich langen Seiten erscheint wieder die Parallelogrammregel."});
