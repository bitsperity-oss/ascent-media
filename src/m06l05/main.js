import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,multi } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { working } from "../../shared/math/scenes/working.js";
import { litreView,paintLitre } from "../../shared/math/scenes/litre-tiles.js";
import { waterBench } from "../../shared/math/scenes/water-bench.js";
import { orbit } from "../../shared/math/view/solid.js";
import { motion } from "../../shared/math/core/motion.js";
import { group,line } from "../../shared/math/view/draw.js";

const {stage,word,ink,gold,mint,cream}=waterBench("night",194);
function show(ctx,x,gap){
  const view=litreView(motion(64));
  const size=15.4;
  view.scale=size;
  view.c=orbit({target:[5,5,5+gap/2],center:[x,193],yaw:-.55,pitch:.29,scale:size});
  const q=view.tiles.map(t=>t.col<5?t:{...t,at:[0,0,t.at[2]+gap]});
  paintLitre(ctx,{...view,tiles:q});
}
function pair({ctx,m}){
  stage(ctx);
  paintLitre(ctx,litreView(motion(0)));
  const u=m.range(.1,2.1);
  if(u>0)group(ctx,{opacity:u},()=>show(ctx,561,0));
  else word(ctx,"Wie hoch?",561,189,gold,37,278);
  word(ctx,"10 dm  ×  10 dm",214,377,cream,29);
  word(ctx,u===1?"100 · 1 mm":"Je 1 mm",561,377,gold,31,264);
}
function fail({ctx,m}){
  stage(ctx);
  const gap=3.63*(1-m.range(1.2,3.8));
  show(ctx,207,0);show(ctx,557,gap);
  if(gap){
    const y=193+15.4*5*(Math.sin(.55)+Math.cos(.55))*Math.sin(.29);
    const x=557-15.4*5*(Math.cos(.55)-Math.sin(.55));
    const a=gap*15.4*Math.cos(.29)/2;
    line(ctx,[[x-11,y-a],[x-11,y+a]],ink,8.5);
    line(ctx,[[x-11,y-a],[x-11,y+a]],gold,3.9);
  }
  word(ctx,"Ohne Lücke",207,35,cream,33);
  word(ctx,gap?"Mit Lücke":"Geschlossen",557,35,gold,33);
  word(ctx,gap?"Was zählt zur Wassermenge?":"Das Wasser füllt beide Würfel aus.",380,365,mint,31);
}
exercise({decoration:false,steps:[
  {title:"Der Weg über die Kanten",tag:"Stapeln",
    question:"Auf 1 m² steht 1 mm Wasser. Teile jede Seite in zehn Abschnitte von je 1 dm. Wie viele quadratische Plättchen erhältst du? Wie viele Zentimeter hoch wird der Stapel aller Plättchen, wenn sie genau aufeinanderliegen?",
    widget:reveal({duration:3.3,alt:"Quadrat von zehn Dezimetern Seite, eingeteilt in zehn Zeilen und zehn Spalten.",
      explain:"Die hundert Plättchen werden hundert Millimeter hoch. Die Seiten der Grundfläche bleiben je einen Dezimeter lang.",paint:pair}),
    fields:[number("tiles","Anzahl der Plättchen",100,{wrong:"Zehn Felder liegen nur in einer Zeile. Wie viele Zeilen hast du?"}),
      number("height","Höhe des Stapels",10,{unit:"cm",wrong:x=>x==="100"?"Das sind die Millimeter. Wie viele davon passen in einen Zentimeter?":"Jedes Plättchen trägt einen Millimeter zur Höhe bei. Zehn zusammen sind einen Zentimeter hoch."})],
    hint:"Zähle die Felder erst zeilenweise. Lege dann alle Stücke auf die Grundfläche eines einzigen Feldes.",
    solution:"10 · 10 = 100 Stück. 100 · 1 mm = 100 mm = 10 cm = 1 dm. Jede der drei Abmessungen ist jetzt 1 dm. Der Würfel hat 1 dm³, also 1 l Inhalt."},
  {title:"Der Weg ohne Stapeln",tag:"Rechnen",
    question:"Jetzt bleibt die Wasserschicht liegen. Sie ist 1 m lang, 1 m breit und 1 mm hoch. Rechne alle Längen in Zentimeter um. Bestimme Bodenfläche, Höhe und Volumen des flachen Quaders.",
    widget:reveal({...working([
      ["1 m · 1 m · 1 mm","Ausgangslage"],
      ["100 cm · 100 cm","Grundfläche"],
      ["10 000 cm² · 0,1 cm","mal Höhe"],
      ["1 000 cm³ = 1 l","Volumen"]
    ],{size:38,height:403,alt:"Flüssigkeitsschicht mit den drei Längen ein Meter, ein Meter und ein Millimeter.",
      explain:"Die Grundfläche hat zehntausend Quadratzentimeter. Mal ein Zehntel Zentimeter ergibt tausend Kubikzentimeter."}),requireAnswer:true}),
    fields:[number("floor","Bodenfläche",10000,{unit:"cm²",wrong:"Wandle beide Meterlängen um. In jeder der hundert Reihen liegen hundert Quadratzentimeter."}),
      number("h","Höhe","1/10",{unit:"cm",wrong:"Der Millimeter ist kleiner als ein Zentimeter. Welchen Teil davon brauchst du?"}),
      number("volume","Wasservolumen",1000,{unit:"cm³",wrong:"Multipliziere die Bodenfläche in Quadratzentimetern mit der Höhe in Zentimetern."})],
    hint:"In jede Richtung am Boden passen 100 cm. Senkrecht dazu ist das Wasser nur einen Zehntelzentimeter hoch.",
    solution:"100 cm · 100 cm = 10 000 cm². Die Höhe ist 0,1 cm. Also 10 000 cm² · 0,1 cm = 1 000 cm³. So viele Zentimeterwürfel passen in 1 dm³. Wir erhalten wieder genau 1 l."},
  {title:"Der Fehler im rechten Stapel",tag:"Lücke",
    question:"Was bleibt beim Umlegen der Schicht zum Würfel gleich? Wähle alles Zutreffende. Rechts halten wir fünfzig der hundert Teile etwas höher. Jemand multipliziert die Grundfläche mit der gesamten Höhe bis ganz oben. Was zählt er dabei mit?",
    widget:reveal({duration:4.7,alt:"Gleiche Plättchen. Links liegen alle direkt aufeinander. Rechts ist zwischen zwei Hälften ein Spalt.",
      explain:"Die Luft zwischen den beiden Hälften verschwindet. Die Höhe bis ganz oben nimmt ab, die Summe der Plättchenvolumina bleibt gleich.",paint:fail}),
    fields:[multi("same","Von der flachen Schicht zum Würfel unverändert",
      {floor:"Grundfläche des gesamten Körpers",tiles:"Anzahl und Größe der Teile",height:"Höhe des gesamten Körpers",sum:"Summe der Teilvolumina"},
      ["tiles","sum"],{wrong:"Liegt nach dem Stapeln noch das ganze Feld am Boden? Überlege, ob ein Teil weggeschüttet wurde."}),
      choice("patch","Was steckt fälschlich im Ergebnis?",{hole:"Die Luft im Spalt.",none:"Nichts, die Teile sind gleich.",tile:"Das obere Stück zweimal."},"hole",
        {wrong:"Die ganze Höhe schließt auch einen Abschnitt ohne Wasser ein."})],
    hint:"Was füllt den Raum in der Mitte aus? Wann ist ein Produkt aus Bodenfläche und äußerer Höhe wirklich das Volumen des Wassers?",
    solution:"Grundfläche und Höhe dürfen sich ändern. Zahl und Größe der Teile bleiben gleich. Ihre Volumina addieren sich zum Wasservolumen. Rechts zählt die Rechnung auch Luft. Erst ohne Lücken oder Überschneidungen füllen die Teile den Würfel genau aus."},
  proof({title:"Überzeuge den Nachbarn auf zwei Wegen",tag:"Beweis",
    question:"Warum entspricht 1 mm Regen auf einer waagerechten Fläche von 1 m² genau einem Liter? Begründe es durch Umlegen und durch Rechnen in Zentimetern. Du darfst mit jedem Weg anfangen. Eine Karte enthält einen Fehler.",
    cards:{
      end:{text:"Beide Wege ergeben denselben Inhalt. 1 dm³ und 1 000 cm³ sind je ein Liter.",needs:["sum","same"]},
      pile:{text:"Übereinander messen diese Plättchen 100 mm, also 1 dm. So entsteht ein Würfel mit 1 dm Kantenlänge.",needs:["first"]},
      units:{text:"Für die Rechnung in Zentimetern misst die Schicht 100 cm mal 100 cm mal 0,1 cm."},
      trap:{text:"Weil sich die Grundfläche beim Stapeln verkleinert, muss auch Wasser verschwinden.",error:"Die Grundfläche ist kleiner. Was geschieht zugleich mit der Höhe?"},
      first:{text:"Ich zerlege die Schicht in 10 · 10 Plättchen. Jedes misst 1 dm mal 1 dm mal 1 mm."},
      same:{text:"Alle Teile füllen diesen Würfel lückenlos und ohne Überschneidung. Sein Volumen ist das der ganzen Schicht.",needs:["pile"]},
      sum:{text:"Das Produkt dieser drei Längen ergibt 1 000 cm³.",needs:["units"]}
    },
    criteria:["Ich habe erklärt, warum hundert Teile einen Würfel von 1 dm Kantenlänge bilden.",
      "Ich habe erklärt, warum beim Umlegen das Volumen gleich bleibt.",
      "Ich habe alle drei Längen in Zentimetern eingesetzt und das Ergebnis in Liter übersetzt."],
    hint:"Ein Weg erklärt die Würfelform. Der andere rechnet mit drei Längen in derselben Einheit. Jeder braucht seine eigene Begründung vor dem gemeinsamen Schluss.",
    solution:"100 Plättchen von je 1 dm² und 1 mm Höhe füllen genau einen Würfel mit 1 dm Kantenlänge aus. Alle Teile werden einmal verwendet und passen lückenlos hinein. Der Inhalt ist 1 dm³. Die flache Schicht misst 100 cm · 100 cm · 0,1 cm = 1 000 cm³. Beides entspricht 1 l."})
],ending:"Die Einheit verbindet die beiden Wege. Der Liter ist der Raum eines Würfels mit der Kantenlänge 1 dm."});
