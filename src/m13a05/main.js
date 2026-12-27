import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { expGap } from "../../shared/math/models/exp-gap.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { gapGlass } from "../../shared/math/view/gap-glass.js";
import { label,line,dot } from "../../shared/math/view/draw.js";

const fmt=(x,n=5)=>x.toFixed(n).replace(".",",");
function pair({ctx,p}){
  for(const [x,a] of [[191,-.1],[569,.1]]){
    gapGlass(ctx,Math.exp,u=>1+u,a,18500,{x});
    label(ctx,"x = "+decimal(a),x,366,{size:31,color:p.ink});
  }
}
function distances({ctx,p,m,model}){
  const g=plane([-.12,.12],[0,.008],[94,61,594,243]);
  chart(ctx,p,g,{dx:.04,dy:.002,size:21,yTitle:"Absoluter Fehler",xTitle:"x"});
  const a=g.y(.005);
  line(ctx,[[g.x(-.12),a],[g.x(.12),a]],p.other,3.8,[9,6]);
  label(ctx,"Schranke  0,005",681,39,{color:p.other,size:22,align:"right"});
  if(!model.show)return;
  curve(ctx,g,x=>expGap(x).error,p.ink,{width:4.5,end:-.12+.24*m.range(0,2)});
  for(const x of [-.11,-.1,.09,.1]){
    const v=expGap(x).error;
    if(m.t<2)continue;
    const c=v<=.005?p.other:p.mark;
    line(ctx,[g.point(x,0),g.point(x,v)],c,2,[5,6]);
    dot(ctx,...g.point(x,v),6,p.glow,c,3);
  }
  if(m.t>=2)label(ctx,"Letzte zulässige Rasterpunkte   −0,10 und 0,09",354,370,{size:23,color:p.ink});
}
exercise({lead:"Ersetze f(x) = eˣ nahe null durch L(x) = 1 + x. Erlaubt ist ein absoluter Fehler von höchstens 0,005. Im Rechenfeld und für gerundete Werte kannst du exp(…) verwenden. Runde erst nach der Rechnung.",decoration:false,
  steps:[{tag:"Werte",title:"Zwei gleich lange Schritte",
    question:"Berechne bei x = −0,1 und +0,1 jeweils den Wert der Tangente und den Wert von f. Gib die Funktionswerte von f auf sechs Nachkommastellen an oder trage den Rechenausdruck ein. Bewahre für die nächste Rechnung die volle Genauigkeit.",
    ...illustrated({widget:calculation(null,{example:"exp(0,25)"})},{paper:"meadow",alt:"Graph von e hoch x und gestrichelte Tangente durch (0 | 1). Die markierten Stellen sind −0,1 und 0,1.",
      paint({ctx,p}){
        const g=plane([-.25,.25],[.7,1.3],[88,62,590,251]);
        chart(ctx,p,g,{dx:.1,dy:.1,yTitle:"Funktionswert",xTitle:"x",size:21});
        curve(ctx,g,Math.exp,p.other,{width:5.4});
        curve(ctx,g,x=>1+x,p.mark,{width:4,dash:[10,5]});
        for(const x of [-.1,.1]){
          line(ctx,[g.point(x,.7),g.point(x,1.3)],p.ink,2.4,[4,5]);
          dot(ctx,...g.point(x,Math.exp(x)),8,p.glow,p.ink,2.4);
        }
      }}),
    fields:[number("u","L(−0,1)","0,9",{wrong:"Setze das Minuszeichen mit ein."}),
      rounded("a","f(−0,1)",fmt(expGap(-.1).f,6),{wrong:"Schreibe exp(−0,1). Ein negativer Exponent bedeutet einen Kehrwert."}),
      number("v","L(0,1)","1,1",{wrong:"Addiere 0,1 zur Höhe am Berührpunkt."}),
      rounded("b","f(0,1)",fmt(expGap(.1).f,6),{wrong:"Gib exp(0,1) ein oder verwende sechs Nachkommastellen."})],
    hint:"Die Tangente braucht nur die Addition 1 + x. Für die Kurve kannst du den negativen Exponenten auch durch 1/exp(0,1) berechnen.",
    solution:"Links sind es 0,9 und etwa 0,904837. Rechts sind es 1,1 und etwa 1,105171. In beiden Fällen liegt die Gerade unter der Kurve."},
  {tag:"Fehler",title:"Die Skala im Messglas",
    question:"Die Skalenstriche beider Lupen haben die Länge 0,005 in den Koordinaten der Zeichnung. Bestimme |f(x) − L(x)| auf fünf Nachkommastellen. Entscheide mit den ungerundeten Werten, wo die Toleranz eingehalten ist.",
    ...illustrated({widget:calculation(null,{example:"exp(0,25)−1,25"})},{paint:pair,paper:"night",
      alt:"Zwei gleich skalierte Lupen zeigen die senkrechten Abstände zwischen Kurve und Gerade links bei minus 0,1 und rechts bei 0,1."}),
    fields:[rounded("left","Fehler links",fmt(expGap(-.1).error),{wrong:"Ziehe 0,9 vom tatsächlichen Wert ab. Der Abstand ist positiv."}),
      rounded("right","Fehler rechts",fmt(expGap(.1).error),{wrong:"Subtrahiere die ganze Näherung 1 + 0,1 und bilde den Betrag."}),
      choice("accept","Genau genug",{left:"Nur bei −0,1",both:"Beide, sie ergeben gerundet 0,005.",right:"Nur bei +0,1",none:"Keiner der beiden Werte"},"left",
        {wrong:"Vergleiche vor dem Runden. Runde erst nach der Entscheidung auf die verlangten fünf Nachkommastellen."})],
    hint:"Vergleiche jeden Abstand mit 0,005. Bei genau 0,005 wäre die Forderung erfüllt.",
    solution:"Links ergibt sich 0,004837418… ≈ 0,00484. Rechts ergibt sich 0,005170918… ≈ 0,00517. Nur links bleibt der Fehler unter der Schwelle. Durch Runden auf drei Nachkommastellen würden beide als 0,005 erscheinen."},
  {tag:"Grenzen",title:"Wie weit reicht das Verfahren?",
    question:"Auf dem Raster …, −0,02, −0,01, 0, 0,01, 0,02, … suchen wir die äußersten zulässigen Eingaben. Prüfe zusätzlich −0,11 und +0,09. Gib ihre absoluten Fehler auf fünf Nachkommastellen an. Was rechtfertigt den Schluss auf das gesamte Raster?",
    widget:calculation(reveal({paint:distances,paper:"tide",duration:2.4,
      alt:"Ein Fehlerdiagramm mit gestrichelter Schranke bei 0,005.",
      explain:"Die äußeren zulässigen Hundertstel sind −0,10 und 0,09. Jeweils einen Schritt weiter liegt der Fehler über der Grenze."}),{example:"exp(0,25)−(1+0,25)"}),
    fields:[rounded("out","Fehler bei −0,11",fmt(expGap(-.11).error),{wrong:"Die Gerade hat dort die Höhe 0,89."}),
      rounded("inside","Fehler bei +0,09",fmt(expGap(.09).error),{wrong:"Die Höhe der Geraden ist hier 1,09."}),
      number("min","Kleinste erlaubte Eingabe","−0,10",{wrong:"Finde links die letzte Stelle, die noch innerhalb der Toleranz liegt."}),
      number("max","Größte erlaubte Eingabe","0,09",{wrong:"Vergleiche die Stellen 0,09 und 0,10."}),
      choice("why","Vollständigkeit",{grid:"Die vier getesteten Stellen allein schließen alle weiteren Fälle aus.",sign:"R = eˣ − 1 − x ist nichtnegativ. R′ ist links von null negativ und rechts positiv.",same:"Die Fehlerfunktion ist achsensymmetrisch."},"sign",
        {wrong:"Zeige, dass der Fehler nach außen auf beiden Seiten immer weiter wächst."})],
    hint:"R′(x) = eˣ − 1. Was folgt für eine Bewegung von null nach links beziehungsweise nach rechts? Suche auf jeder Seite ein benachbartes Paar knapp unter und über der Schwelle.",
    solution:"Bei −0,11 ist der Fehler etwa 0,00583, bei 0,09 etwa 0,00417. Also genügen genau die Rasterwerte von −0,10 bis 0,09 einschließlich. Weiter außen wächst R streng. Die genauen Grenzen für beliebige reelle Eingaben liegen zwischen den jeweils benachbarten Hundertsteln."}]});
