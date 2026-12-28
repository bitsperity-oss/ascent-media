import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { point } from "../../shared/math/tasks/coordinates.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { complexPlane } from "../../shared/math/view/complex-plane.js";
import { complex } from "../../shared/math/models/complex.js";
import { turnOrbit } from "../../shared/math/models/turn-orbit.js";
import { dot } from "../../shared/math/view/draw.js";

const i=complex(0,1),start=complex(3,-2);
function illustration({ctx,p,m,model},reverse=false){
  const g=complexPlane({unit:reverse?42:124,rx:reverse?5.8:1.9,ry:reverse?4:1.31});
  g.axes(ctx,p,{numbers:reverse?"outer":false,gridLines:reverse});
  const z=reverse?start:complex(1);
  const orbit=turnOrbit(z.point,reverse?-90:90);
  dot(ctx,...g.center,g.unit*z.modulus,null,p.grid,3.8);
  const a=model.show?m.range(0,1.3)+(reverse?0:m.range(1.6,2.9)):0;
  if(!reverse){
    g.mark(ctx,p,i,{name:"i",offset:[-24,-20],ink:p.other,size:31});
    g.mark(ctx,p,z,{name:"1",offset:[21,26],ink:p.other,size:31});
  }else g.mark(ctx,p,z,{name:"z",offset:[23,19],ink:p.other,size:29});
  g.vector(ctx,p,z,{ink:p.other,dash:[6,6]});
  if(!model.show)return;
  g.turn(ctx,p,z.modulus*.64,z.angle,(reverse?-1:1)*a*Math.PI/2);
  g.vector(ctx,p,orbit.at(a));
  g.mark(ctx,p,orbit.at(a),{ring:true});
}
const component=(id,label,value,wrong)=>expression(id,label,value,{symbols:["x","y"],wrong});
shortTest({decoration:false,lead:"Welche Bewegung steckt im Multiplizieren mit i? Gib Punkte mit Realteil | Imaginärteil an und verwende für die allgemeine Regel die Variablen x und y.",
  steps:[{title:"Zwei gleiche Schritte",question:"Bilde zuerst die Bilder von 1 und i. Was wird allgemein aus x + iy? Welche Bewegung ergibt sich und was passiert bei zweimaliger Anwendung?",
    widget:reveal({paint:illustration,paper:"night",alt:"1 liegt rechts, i liegt oben auf dem Einheitskreis.",
      explain:"Die Drehung führt die 1 über i nach −1. Beide Schritte sind gleich groß."}),
    fields:[point("one","Bild von 1",[0,1],{wrong:"Multipliziere die reelle Einheit mit i. Auf welcher Achse liegt das Ergebnis?"}),
      point("unit","Bild von i",i.pow(2).point,{wrong:"Trage i² als Paar mit reellem und imaginärem Anteil ein."}),
      component("real","Neuer Realteil","-y","Aus i · iy wird i²y."),
      component("imag","Neuer Imaginärteil","x","Welche Zahl steht nach dem Ausmultiplizieren vor i?"),
      choice("move","Ein Schritt um 0",{right:"90° im Uhrzeigersinn",left:"90° gegen den Uhrzeigersinn",flip:"Spiegelung an der imaginären Achse"},"left",
        {wrong:"Gehe von der positiven reellen zur positiven imaginären Richtung."}),
      choice("twice","Zwei Schritte",{same:"Zurück bei (x | y).",opposite:"Gegenüber bei (−x | −y).",mirror:"Gespiegelt bei (x | −y)."},"opposite",
        {wrong:"Setze nach dem ersten Schritt beide neuen Koordinaten in dieselbe Regel ein."})],
    hint:"Schreibe i(x + iy) als Summe. Entscheide die Drehrichtung am Bild von 1.",
    solution:"1 wird zu i, i zu −1. Aus i(x + iy) = −y + ix folgt (x | y) ↦ (−y | x). Das ist eine positive Vierteldrehung um 0. Zweimal angewandt erhältst du (−x | −y), genau die Multiplikation mit −1."}]},
  {title:"Die Richtung umkehren",question:"Jetzt wirkt der Faktor −i auf z = 3 − 2i. Bestimme das Bild als Paar, die Bewegung um 0 und den Faktor, der das Bild wieder auf z führt.",
    widget:reveal({paint:f=>illustration(f,true),duration:1.6,paper:"meadow",
      alt:"Der Pfeil z führt nach (3 | −2).",explain:"Eine Drehung im Uhrzeigersinn führt den Pfeil in den dritten Quadranten."}),
    fields:[point("image","Bild von z",start.mul(i.mul(-1)).point,{wrong:"Das Produkt (−i)(−2i) ist 2i². Prüfe das Vorzeichen des Realteils."}),
      choice("move","Drehsinn",{same:"90° gegen den Uhrzeigersinn",back:"90° im Uhrzeigersinn",half:"Eine halbe Umdrehung"},"back",
        {wrong:"Wo landet die 1 beim Multiplizieren mit −i?"}),
      point("undo","Rückweg als Faktor (Paar)",i.point,{wrong:"Der Hin- und Rückfaktor müssen zusammen das Produkt 1 ergeben."})],
    hint:"Für den Rückweg suche w mit (−i)w = 1.",
    solution:"(−i)(3 − 2i) = −2 − 3i. Der Pfeil dreht um 90° im Uhrzeigersinn. Der Faktor i = (0 | 1) macht die Bewegung rückgängig, denn i(−i) = 1."});
