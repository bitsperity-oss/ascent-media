import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { mosaic } from "../../shared/math/view/root-tiles.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { radical } from "../../shared/math/view/radical.js";
import { localFrame } from "../../shared/math/models/close-up.js";
import { slopeLine } from "../../shared/math/view/rates.js";
import { notation,pow,parens,frac } from "../../shared/math/view/notation.js";
import { label,dot,line } from "../../shared/math/view/draw.js";
import { arrow,box } from "../../shared/math/view/draw.js";

const {tangent:T}=localFrame([4,2],.25);
const error=x=>Math.abs(T(x)-Math.sqrt(x));
function squares({ctx,p,model}){
  for(const [x,a,mode,caption] of [[88,4.1,"blue","4,1 m²"],[422,9,"pearl","9 m²"]]){
    const shape=mosaic(ctx,p,{x,y:327,unit:93,w:Math.sqrt(a),mode,caption});
    label(ctx,model.done?"≈ "+String(T(a)).replace(".",",")+" m":"?",x+shape.width/2,363,{size:29,color:p.ink});
  }
}
function diagram({ctx,p}){
  const g=plane([0,10],[0,4],[67,50,624,247]);
  chart(ctx,p,g,{yTitle:"Seitenlänge in m",xTitle:"Fläche in m²"});
  radical(ctx,p,g,0);
  slopeLine(ctx,p,g,[4,2],.25,{dash:[10,5]});
  for(const x of [4.1,9]){
    const a=g.point(x,T(x)),b=g.point(x,Math.sqrt(x));
    line(ctx,[a,b],p.ink,3.8);
    dot(ctx,...a,6,p.mark,p.paper);dot(ctx,...b,6,p.other,p.paper);
    line(ctx,[b,g.point(x,0)],p.ink,1.9,[5,6]);
  }
  label(ctx,"Wurzel",162,364,{size:26,color:p.other});
  label(ctx,"Tangente",376,364,{size:26,color:p.mark});
}
function gauge({ctx,p,model}){
  const X=mm=>188+mm*410;
  box(ctx,X(0),76,410,212,p.soft,8);
  label(ctx,"erlaubt",X(.5),44,{size:28,color:p.ink});
  for(const [i,name] of ["4,1 m²","9 m²"].entries()){
    const y=132+i*102;
    label(ctx,name,X(0)-18,y,{size:28,align:"right",color:p.ink});
    if(!model.done)label(ctx,"?",X(.5),y,{size:40,color:p.mark});
    else if(i){
      box(ctx,X(0),y-20,470,40,p.mark,4);arrow(ctx,[X(1)+58,y],[733,y],p.mark,6,20);
      label(ctx,"250 mm",X(.5),y,{size:27,color:p.paper});
    }else{
      box(ctx,X(0),y-20,1000*error(4.1)*410,40,p.other,4);
      label(ctx,"0,15 mm",X(.31),y,{size:27,color:p.other});
    }
  }
  line(ctx,[[X(0),288],[X(1),288]],p.ink,3);
  for(const v of [0,1]){
    line(ctx,[[X(v),76],[X(v),300]],p.ink,v?3:2,v?[8,6]:[]);
    label(ctx,v+" mm",X(v),328,{size:26,color:p.ink});
  }
}
exercise({decoration:false,
  lead:"Um ein quadratisches Mosaik kommt eine Leiste. Die Fläche x ist in m² angegeben, √x ist die Seitenlänge in m. Für jede Seite darf der rechnerische Längenfehler höchstens 1 mm betragen.",
  steps:[{tag:"Schätzen",title:"Rechne erst nur mit der Geraden",question:"Bei x = 4 ist die Seitenlänge 2 und die Steigung 1/4. Gib die Tangente T als Term in x an und nutze sie für beide Schätzungen.",
    paint:squares,paper:"meadow",alt:"Zwei quadratische Mosaike mit den Flächen 4,1 und 9 Quadratmeter.",
    fields:[term("line","T(x)","x","2+(x-4)/4",{wrong:"Gehe von der Stelle 4 aus. Zur bekannten Länge kommt die Steigung mal die Änderung der Fläche."}),
      number("near","T(4,1)",T(4.1),{unit:"m",wrong:"Vergrößere 2 um ein Viertel von 0,1. Gib die lineare Schätzung ein."}),
      number("far","T(9)",T(9),{unit:"m",wrong:"Die Fläche hat um 5 zugenommen. Wie viel kommt laut der Geraden zu 2 hinzu?"})],
    hint:"Die Tangente liefert für eine Änderung h den Wert 2 + h/4. Setze h = x − 4.",
    solution:"T(x) = 2 + (x − 4)/4 = 1 + x/4. Für 4,1 ergibt das 2,025 m. Für 9 liefert die Gerade 3,25 m. Beides sind zunächst Schätzungen."},
    {tag:"Vergleichen",title:"Wie viel fehlt zur Kurve?",question:"Berechne die tatsächliche Seitenlänge für 4,1 m² und die beiden absoluten Fehler in Metern. Runde auf fünf Nachkommastellen oder gib Rechnungen mit sqrt(…) ein. Nutze intern möglichst ungerundete Werte.",
      paper:"linen",paint:diagram,alt:"Bei 4,1 liegen Wurzelkurve und Tangente optisch fast aufeinander. Bei 9 ist ein Abstand zu sehen.",
      fields:[measured("root","√4,1",Math.sqrt(4.1),{unit:"m",tolerance:.000005,wrong:"Berechne die Quadratwurzel direkt, nicht über die Tangente. Fünf Nachkommastellen genügen."}),
        measured("small","Fehler bei 4,1 m²",error(4.1),{unit:"m",tolerance:.000005,wrong:"Ziehe die Wurzel von 2,025 ab. Die gesuchte kleine Zahl ist noch in Metern."}),
        number("large","Fehler bei 9 m²",error(9),{unit:"m",wrong:"Vergleiche 3,25 m mit der exakten Seitenlänge von 9 m²."})],
      hint:"Der absolute Fehler ist |T(x) − √x|. Ein Fehler ist eine Länge, kein Flächeninhalt.",
      solution:"√4,1 ≈ 2,02484567. Der Fehler ist rund 0,00015433 m, auf fünf Nachkommastellen 0,00015 m. Bei 9 ist √9 = 3 und der Fehler 3,25 − 3 = 0,25 m."},
    {tag:"Begründen",title:"Ist die Überschätzung Zufall?",question:"Setze u = √x, also x = u². Forme 4 · (T(x) − √x) zu einem Term in u um. Woran erkennst du das Vorzeichen für jedes x ≥ 0?",
      paper:"night",alt:"Viermal die Abweichung. Ersetze die Wurzel durch u und die Fläche durch u².",
      paint({ctx,p,model}){
        notation(ctx,p,[4,parens(["1 +",frac(pow("u",2),4),"− u"])],380,125,{size:49});
        notation(ctx,p,model.done?["=",pow(parens("u − 2"),2),"≥ 0"]:["= ?"],380,285,{size:50,ink:p.other});
      },
      fields:[term("difference","Vierfache Abweichung in u","u","(u-2)^2",{wrong:"Multipliziere jeden Summanden mit 4. Achte auf das Minus vor u."}),
        choice("sign","Die Abweichung …",{positive:"ist strikt positiv, da u nie negativ ist.",square:"ist nichtnegativ, weil die vierfache Abweichung ein Quadrat ist.",cross:"wechselt das Vorzeichen an der Berührstelle."},"square",{wrong:"Vergleiche mit der zweiten binomischen Formel. An der Stelle 4 stimmen beide Werte genau überein."})],
      hint:"Ordne nach fallenden Potenzen von u. Welches Quadrat hat den gemischten Term −4u?",
      solution:"4(T(x) − √x) = u² − 4u + 4 = (u − 2)². Die Tangente liegt außer bei x = 4 stets höher. Der Fehler ist ein Viertel des Quadrats der Abweichung von der Ausgangslänge 2."},
    {tag:"Zuschnitt",title:"Welche Leiste darf in die Werkstatt?",paper:"linen",paint:gauge,alt:"Messbereich von 0 bis 1 Millimeter. In zwei Zeilen fehlen die Fehler für 4,1 und 9 Quadratmeter.",question:"Maximal 1 mm Abweichung pro Seite. Gib die Fehler in Millimetern an, den kleinen auf zwei Nachkommastellen. Entscheide, bei welcher Fläche die lineare Rechnung allein die geforderte Genauigkeit erreicht.",
      fields:[measured("mm","Fehler bei 4,1 m²",1000*error(4.1),{unit:"mm",tolerance:.005,wrong:"Multipliziere den Fehler in Metern mit 1 000."}),
        number("cm","Fehler bei 9 m²",250,{unit:"mm",wrong:"Ein Viertelmeter enthält mehr als einhundert Millimeter."}),
        choice("permit","Freigabe",{both:"Beide, weil die Tangente die richtige Steigung hat.",only:"Nur die Leiste für 4,1 m².",none:"Keine, weil beide Schätzungen zu groß sind."},"only",{wrong:"Vergleiche beide Fehler einzeln mit genau einem Millimeter."})],
      hint:"Die Toleranz erlaubt auch einen kleinen positiven Fehler. Betrachte jede Seite einzeln.",
      solution:"0,15 mm liegen unter 1 mm, 250 mm weit darüber. Für das erste Mosaik reicht die Näherung rechnerisch. Für das zweite ist die exakte Seitenlänge 3 m leicht zu ermitteln. Die Steigung an einer Stelle garantiert keine feste Genauigkeit für beliebige Entfernungen."}
  ]
});
