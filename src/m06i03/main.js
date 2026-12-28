import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { squareUnit } from "../../shared/math/scenes/square-unit.js";
import { Fraction } from "../../shared/math/core/numbers.js";
import { convert } from "../../shared/math/core/units.js";

const {point,draw,ladder}=squareUnit();
function units(id,label,value,from,unit,wrong){
  return number(id,label,convert(Fraction.decimal(value),from,unit).toString(),{unit,wrong});
}
function scale(from,to,alt,explain){
  return reveal({alt,explain,duration:2.5,
    paint({ctx,m,model}){ladder(ctx,from,to,model.show?m.range(.3,1.8):0);}});
}
exercise({decoration:false,steps:[
  {title:"Den Boden auslegen",tag:"Quadrat",
    question:"Eine Platte misst 1 dm mal 1 dm. Der Boden misst 1 m mal 1 m. Ziehe die rote Ecke, bis alles bedeckt ist. Zähle Spalten und Reihen. Wie viele Quadratdezimeter bedeckst du mit allen Platten?",
    widget:afterAnswer(handles,{duration:2,alt:"Quadratischer Boden. Auf jede Seite passen zehn Platten. Eine Platte bedeckt einen Quadratdezimeter.",
      controls:[{key:"i",label:"Spalten",min:1,max:10,start:4},{key:"j",label:"Reihen",min:1,max:10,start:3}],
      points:({i,j})=>[{at:point(i,j),pick:(x,y)=>({i:(x-point(0,0)[0])/30,j:(y-point(0,0)[1])/30})}],
      describe:({i,j})=>"Belegt sind "+i+" Spalten in "+j+" Reihen.",
      paint({ctx,m,model}){draw(ctx,{...model.positions,handle:true,show:m.range(.1,1.2)});}}),
    validate:({i=4,j=3})=>i<10?"Noch ist rechts ein Streifen frei. Zehn Dezimeter füllen einen Meter.":j<10?"Die Breite stimmt. Lege auch die Reihen bis nach unten aus.":null,
    fields:[units("tiles","Ganzer Boden",1,"m²","dm²","Zehn Platten reichen nur für eine Reihe. Wie viele solcher Reihen brauchst du?"),
      choice("why","Warum ändert sich die Zahl so stark?",{one:"Wir teilen nur die Breite durch zehn.",both:"In jeder der beiden Richtungen passen zehn kleine Längen."},"both",{wrong:"Zeige im Bild die zweite Richtung, die zum Quadrat dazugehört."})],
    hint:"1 m = 10 dm. Schreibe 1 m · 1 m mit Dezimetern auf beiden Seiten des Malzeichens.",
    solution:"10 dm · 10 dm = 100 dm². Das ist derselbe Boden wie 1 m². Bei Längen kommt der Faktor zehn einmal vor, bei Flächen zweimal."},
  {title:"Ein kleines Blatt",tag:"Kleine Flächen",
    question:"Auf Millimeterpapier nimmt ein Blatt 1,5 cm² ein. Wie viele Quadratmillimeter sind das? Das ganze Papier hat 320 cm². Wie viele Quadratdezimeter sind das?",
    widget:scale(2,0,"Von dm² zu cm² und von cm² zu mm² wird jeweils mit hundert multipliziert. Zurück wird durch hundert geteilt.",
      "Ein Quadratdezimeter entspricht hundert Quadratzentimetern oder zehntausend Quadratmillimetern."),
    fields:[units("leaf","Blatt","1,5","cm²","mm²","Ein Zentimeter enthält zehn Millimeter. Das gilt in beiden Richtungen."),
      units("paper","Ganzes Papier",320,"cm²","dm²","Jetzt wird die Einheit größer. Wie viele Hunderter von Quadratzentimetern hast du?")],
    hint:"In kleineren Einheiten wird die Maßzahl größer. Beim Wechsel in die nächste größere Einheit kehrt sich der Rechenschritt um.",
    solution:"1 cm² = 100 mm². Eineinhalb solcher Quadrate ergeben 150 mm². In 320 cm² stecken drei volle Hunderter und zwei Zehntel eines Hunderters, also 3,2 dm²."},
  {title:"Vom Garten zum Feld",tag:"Ar und Hektar",
    question:"Ein Quadrat mit 10 m Seitenlänge hat die Fläche ein Ar, kurz a. Ein Quadrat mit 100 m Seitenlänge hat die Fläche ein Hektar, kurz ha. Im Bild ist jedes kleine Feld ein Ar. Welche Zahlen gehören zu den drei Angaben?",
    widget:reveal({duration:2.8,alt:"Ein Feld von 100 m mal 100 m ist mit zehn mal zehn gleich großen Quadraten belegt. Jedes davon misst 10 m mal 10 m.",
      explain:"Ein Hektar enthält hundert Ar. Ein Ar enthält hundert Quadratmeter.",
      paint({ctx,m,model}){draw(ctx,{large:"ha",side:"100 m",show:model.show?m.range(.25,1.4):0});}}),
    fields:[units("are","1 a in Quadratmetern",1,"a","m²","Multipliziere 10 m mit 10 m."),
      units("hectare","1 ha in Ar",1,"ha","a","Zähle alle kleinen Felder, nicht nur die in der oberen Reihe."),
      units("large","1 ha in Quadratmetern",1,"ha","m²","Multipliziere die beiden Hunderter oder gehe zweimal einen Schritt zur kleineren Einheit.")],
    hint:"Ein Ar ist ein Flächenmaß. Ein Feld von 5 m mal 20 m hat dieselbe Fläche wie ein Quadrat von 10 m mal 10 m.",
    solution:"1 a = 100 m². 1 ha = 100 a = 10 000 m². Ein Feld muss nicht quadratisch sein, um genau einen Hektar groß zu sein."},
  {title:"Die Größe eines Waldstücks",tag:"Kilometer",
    question:"Ein Quadratkilometer ist die Fläche eines Quadrats mit 1 000 m Seitenlänge. Ein Waldstück ist 0,06 km² groß. Rechne in Hektar und Quadratmeter um. Wie viele ganze Wiesen mit je 1 ha hätten zusammen denselben Flächeninhalt?",
    widget:scale(6,3,"Von km² über ha und a nach m². Jeder Pfeil zur kleineren Einheit hat den Faktor hundert.",
      "Drei Schritte mit je hundert ergeben eine Million Quadratmeter in einem Quadratkilometer."),
    fields:[units("ha","Waldstück und Anzahl der Hektarwiesen","0,06","km²","ha","Zehn Abschnitte von je 100 m passen entlang einer Kilometerseite. Wie viele Hektarquadrate passen ins ganze Quadrat?"),
      units("metres","Fläche des Waldstücks","0,06","km²","m²","Gehe von Hektar noch zwei Schritte weiter, erst zu Ar und dann zu Quadratmetern.")],
    hint:"Tausend mal tausend ergibt eine Million. Welcher Anteil davon sind sechs Hundertstel?",
    solution:"1 km² = 100 ha = 1 000 000 m². Sechs Hundertstel davon sind 6 ha oder 60 000 m². Sechs Hektarwiesen hätten zusammen diese Fläche."}
],ending:"Teile jede Seite eines Quadrats in zehn Abschnitte und ziehe die Gitterlinien. So entstehen hundert kleine Quadrate. Die Fläche bleibt gleich, wenn du sie in einer anderen Einheit angibst."});
