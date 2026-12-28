import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,multi,choice } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { observatory } from "../../shared/math/scenes/observatory.js";
import { notation,pow,frac } from "../../shared/math/view/notation.js";
import { box,label,polygon } from "../../shared/math/view/draw.js";
import { ellipse } from "../../shared/math/view/surface.js";

const tower=observatory();
const area=(id,label,v,wrong)=>piTerm(id,label,v+"π",{unit:"m²",wrong});
const volume=(id,label,v,wrong)=>piTerm(id,label,v+"π",{unit:"m³",wrong});
function bucket(ctx,x,y,extra){
  polygon(ctx,[[x-20,y-17],[x+20,y-17],[x+15,y+21],[x-15,y+21]],extra?"#c8653a":"#7ba79c","#f7eccc",1.6);
  ellipse(ctx,x,y-17,20,6);ctx.fillStyle=extra?"#ffc987":"#d5efe3";ctx.fill();
}
function paintwork({ctx,model}){
  tower(ctx,{labels:false});
  box(ctx,424,36,308,328,"#0b2529c9",14);
  for(let i=0;i<15;i++)bucket(ctx,466+56*(i%5),92+66*Math.floor(i/5));
  if(model.done)bucket(ctx,466,290,true);
  label(ctx,model.done?"einer mehr: 16":"je Eimer 10 m²",model.done?612:578,model.done?290:312,{size:27,color:"#f7eccc"});
}
exercise({decoration:false,lead:"Eine Sternwarte besteht aus einem Zylinder mit r = 3 m und h = 5 m und einer passenden Halbkugel. Wir vernachlässigen Wanddicke, Fugen und Öffnungen. Verwende π oder pi.",
 steps:[{tag:"Hülle",title:"Wo endet das Gebäude?",question:"Markiere alle Teile der Außenfläche einschließlich Boden. Die Halbkugel sitzt bündig auf dem Turm. Bestimme auch die gesamte Höhe.",
   widget:reveal({paper:"night",duration:5.2,paint({ctx,m}){tower(ctx,{gap:1.55*(m.range(0,1.9)-m.range(3.2,5.1))});},
    alt:"Sternwarte aus einem 5 m hohen Turm mit Radius 3 m und einer Halbkugel mit demselben Radius.",
    explain:"Beim Anheben wird der Kreis zwischen Kuppel und Turm sichtbar. Im zusammengebauten Modell liegt er innen."}),
   fields:[multi("parts","Welche Flächen gehören zur äußeren Hülle?",{floor:"Kreis unter dem Turm",wall:"Zylindermantel",lid:"Deckkreis des Turms",foot:"Kreis unter der Kuppel",roof:"Gekrümmte Kuppelfläche"},["floor","wall","roof"],
     {wrong:"Fahre den Rand des zusammengesetzten Modells ab. Die beiden Kreise an der Verbindungsstelle verschwinden im Inneren."}),
     number("height","Gesamthöhe",8,{unit:"m",wrong:"Eine Halbkugel ist genau einen Radius hoch."})],
   hint:"Der Kontaktkreis liegt innen. Den Boden unter dem Zylinder zählen wir in dieser Aufgabe ausdrücklich mit.",
   solution:"Zur Hülle gehören Mantel, gekrümmte Halbkugel und Boden. Die Höhe ist 5 m + 3 m = 8 m. Deckkreis und Kuppelgrundfläche liegen aufeinander."},
 {tag:"Volumen",title:"Wie viel Raum ist innen?",question:"Berechne die Anteile des Zylinders und der Kuppel sowie das gesamte Volumen. Warum gibt es beim Addieren keinen Abzug?",
   paper:"linen",alt:"Zylinder mit Höhe 5 m und Halbkugel, beide mit Radius 3 m.",
   paint({ctx,p}){
     notation(ctx,p,["V Zylinder","=","π",pow("r",2),"h"],380,106,{size:45});
     notation(ctx,p,["V Kugel","=",frac(4,3),"π",pow("r",3)],380,265,{size:45,ink:p.other});
   },
   fields:[volume("c","Turm",45,"Die Kreisfläche ist 9π m². Multipliziere sie mit 5 m."),
     volume("d","Kuppel",18,"Nimm die Hälfte des Kugelvolumens mit Radius 3 m."),
     volume("v","Gesamtvolumen",63,"Addiere die beiden Teilvolumina."),
     choice("join","Was teilen sich die Körper?",{none:"Einen Kreis ohne Dicke und deshalb ohne eigenes Volumen.",disc:"Eine 1 m dicke Platte, deren Volumen zweimal gezählt wird."},"none",{wrong:"Eine Fläche allein ist kein räumlicher Körper. Wandstärken bleiben hier unberücksichtigt."})],
   hint:"Die Kugel fasst 4π · 27/3 m³. Für die Kuppel brauchst du nur die Hälfte.",
   solution:"V = (45π + 18π) m³ = 63π m³. Die Kontaktfläche hat kein Volumen. Deshalb gehen beide Teile vollständig in die Summe ein."},
 {tag:"Oberfläche",title:"Was müsste eine Folie bedecken?",question:"Berechne die gekrümmten Flächen und dann die gesamte Außenfläche mit Boden. Lass die Verbindungsflächen weg.",
   paper:"night",alt:"Die gekrümmte Kuppel sitzt ohne Überstand auf den Zylinderwänden.",
   paint({ctx}){tower(ctx);},
   fields:[area("wall","Zylindermantel",30,"Multipliziere 2πr mit h. Verwende die Höhe des Zylinders."),
    area("roof","Gekrümmte Kuppelfläche",18,"Halbiere die Oberfläche 4πr². Der flache Grundkreis gehört nicht zur Wölbung."),
    area("total","Außenfläche inklusive Boden",57,"Addiere zu den beiden gekrümmten Teilen einen Kreis mit Radius 3 m.")],
   hint:"Außenfläche = 2πrh + 2πr² + πr². Jeder Summand hat die Einheit m².",
   solution:"Die Wand hat 30π m² und die Kuppel 18π m². Mit 9π m² Boden kommen wir auf 57π m². Beide Kontaktseiten sind ausgeschlossen."},
 {tag:"Anstrich",title:"Reichen fünfzehn Eimer?",paper:"night",alt:"Die Sternwarte bei Nacht. Daneben stehen fünfzehn Farbeimer.",paint:paintwork,question:"Nur die Wand und die gewölbte Kuppel erhalten einen Anstrich. Ein Eimer reicht im Modell für genau 10 m². Wie viel wird gestrichen und wie viele ganze Eimer brauchst du mindestens? Rechne ohne Reserve und runde erst am Ende.",
   fields:[area("coat","Zu streichende Fläche",48,"Entferne die Bodenfläche aus dem vorigen Ergebnis."),
    number("count","Ganze Eimer",16,{wrong:"48π m² sind etwas mehr als 150 m². Ein teilweise genutzter Eimer zählt beim Einkauf ganz."}),
    choice("limit","Was könnte den Bedarf in Wirklichkeit erhöhen?",{rough:"Ein rauer Untergrund verringert die Reichweite pro Eimer.",more:"Ein Eimer reicht für mehr Quadratmeter als angegeben."},"rough",{wrong:"Überlege, wie sich der Quotient Fläche durch Reichweite bei kleinerem Nenner ändert."})],
   hint:"Vergleiche 48π mit 150 und 160. Die Folie sollte noch den Boden bedecken. Die Farbe soll es nicht.",
   solution:"48π m² ≈ 150,80 m². Fünfzehn Eimer reichen knapp nicht. Schon für einen einzigen Anstrich brauchst du im Modell 16 Eimer. In der Praxis muss man die Reichweite am tatsächlichen Untergrund prüfen."}]});
