import { Fraction } from "../../shared/math/core/numbers.js";
import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number,writing } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { paperGarden,dimension,altitude,footnote } from "../../shared/math/scenes/paper-garden.js";
import { stripCut } from "../../shared/math/models/strip-cut.js";
import { span } from "../../shared/math/view/interval.js";
import { readingWindow } from "../../shared/math/models/reading-window.js";
import { imageRange } from "../../shared/math/models/interval.js";
import { decimal } from "../../shared/math/view/plot.js";
import { group,label,line,trace } from "../../shared/math/view/draw.js";

const {stage,patch}=paperGarden(303);
const gold="#ffcb64",mint="#aaf3e4",cream="#fff7d4",ink="#0e3734";
const a=stripCut(6,4,0),b=stripCut(6,4,3);
const alt="Plan A ist ein Rechteck von 6 m mal 4 m. Plan B ist ein Parallelogramm mit Grundseite 6 m, senkrechter Höhe 4 m und schräger Seite 5 m.";
function plans(kind,explain,start,finish){
  return reveal({duration:4.7,alt,explain,
    paint({ctx,p,m,model}){
      stage(ctx);
      const t=model.show?m.range(.35,3.8):0;
      const shift=kind==="area"?t:0;
      const point=([x,y])=>[376+31*x-12*shift,244-31*y];
      const A=a.polygon.map(([x,y])=>[102+31*x,244-31*y]),B=b.polygon.map(point);
      const name=(s,x)=>label(ctx,s,x,47,{size:35,color:cream});
      name("A",195);name("B",516);
      patch(ctx,A);
      if(shift>0){
        const strip=b.strips[0],{main,tip}=strip.positions(shift,shift);
        patch(ctx,main.map(point),{anchor:point(strip.body[0])});
        group(ctx,{y:-136*shift*(1-shift)},()=>patch(ctx,tip.map(point),{
          anchor:point(strip.corner[0]),edge:gold,tint:"#fac53167"}));
      }else patch(ctx,B);
      dimension(ctx,A[0],A[1],"6 m",{offset:[0,34]});
      altitude(ctx,p,A[3],A[0],A[1],"4 m",{offset:[-57,0]});
      if(!shift){
        dimension(ctx,B[0],B[1],"6 m",{offset:[0,34]});
        dimension(ctx,B[1],B[2],"5 m",{offset:[71,0]});
        altitude(ctx,p,B[3],B[0],B[1],"4 m",{offset:[53,0]});
      }else if(shift===1){
        const [u,v,w,z]=b.strips[0].positions(1,1).main.map(point);
        const end=[w[0],v[1]];
        dimension(ctx,u,end,"6 m",{offset:[0,34]});
        altitude(ctx,p,z,u,end,"4 m",{offset:[-57,0]});
      }
      if(kind==="fence")for(const shape of [A,B])
        line(ctx,trace([...shape,shape[0]],t),gold,7.3);
      footnote(ctx,t===1?finish:start);
    }});
}
// Only the recorded height is rounded. The ground line and seed rate
// are exact in this model, and the same interval maps through both.
const height=imageRange(readingWindow(400,10).band,new Fraction(1,100));
const area=imageRange(height,6),mass=imageRange(area,15);
function record(answer=false){
  return reveal({duration:3.9,
    alt:"Die Höhe von Beet B wurde auf Zehntelmeter gerundet. Angezeigt sind 4,0 m. Die Grundseite misst genau 6 m.",
    explain:answer?"Alle Höhen ab 3,95 m bis unter 4,05 m sind möglich. Der Bedarf liegt bei mindestens 355,5 und unter 364,5 Gramm.":
      "Der Punkt bei 3,95 ist eingeschlossen, der bei 4,05 offen. Die Messung erlaubt jede Höhe dazwischen.",
    paint({ctx,p,m,model}){
      stage(ctx);
      const at=v=>380+2700*(v-4);
      const word=(s,x,y,color=cream)=>label(ctx,s,x,y,{size:32,color,halo:ink,haloWidth:5});
      word("B   ·   gemessene Höhe 4,0 m",380,53,gold);
      line(ctx,[[67,174],[693,174]],cream,3);
      for(let j=-10;j<=10;j++){
        const v=4+j/100,x=at(v),major=j%5===0;
        line(ctx,[[x,174],[x,major?196:184]],cream,major?4:2.1);
        if(major)word(j?decimal(v,2):"4,0",x,222);
      }
      if(model.show){
        group(ctx,{opacity:m.range(.3,1.55)},()=>{
          span(ctx,{...p,paper:ink},height,{at,y:137,min:3.89,max:4.11,color:mint,thick:8});
          for(const n of [3.95,4.05])line(ctx,[[at(n),152],[at(n),176]],mint,3,[4,5]);
        });
        if(answer)group(ctx,{opacity:m.range(1.7,3.3)},()=>{
          word("23,7 m²  bis unter  24,3 m²",380,284,mint);
        });
      }
      footnote(ctx,model.show?(answer?"355,5 g  bis unter  364,5 g":"Ab 3,95 m bis unter 4,05 m"):"Auf 0,1 m gerundet");
    }});
}
exercise({decoration:false,steps:[
  {title:"Gleicher Platz für beide?",tag:"Pläne",
    question:"Im Plan stimmen alle Längen genau. Beet B ist schräg und an der Seite länger als Beet A. Berechne die Pflanzfläche beider Beete. Welcher Abstand entscheidet bei B über die Fläche?",
    widget:plans("area","Das Dreieck von links schließt die Lücke rechts. Beide Rechtecke messen 6 m mal 4 m.",
      "Die gleiche Grundseite","Beide Flächen messen 24 m²"),
    fields:[number("a","Beet A",24,{unit:"m²",wrong:"Multipliziere Länge und Breite des Rechtecks."}),
      number("b","Beet B",24,{unit:"m²",wrong:v=>v==="30"?"Die 5 m führen schräg nach oben. Wo ist der kürzeste Abstand der parallelen Seiten?":"Stelle dir vor, du schiebst das Dreieck links an die rechte Kante."}),
      choice("why","Zur Grundseite von 6 m gehört",{s:"die schräge Seite mit 5 m.",h:"die senkrechte Höhe mit 4 m."},"h",
        {wrong:"Suche das Zeichen für den rechten Winkel."})],
    hint:"Die Grundseiten und die senkrechten Abstände zwischen oben und unten sind gleich.",
    solution:"Für beide Beete rechnen wir 6 m · 4 m = 24 m². Bei B lässt sich die linke Ecke rechts ansetzen. Die schräge Seite zählt später beim Zaun."},
  {title:"Eine Mischung für beide Beete",tag:"Saat",
    question:"Ihr plant 15 g Saat auf jedem Quadratmeter. Wie viel braucht eine Gruppe nach Plan? Wie viel bleibt von einer Packung mit 750 g übrig, wenn ihr beide Beete ansät?",
    widget:plans("seed","Zwei Flächen von je 24 m² ergeben 48 m². Ihr verteilt insgesamt 720 g.",
      "15 g auf jedem Quadratmeter","48 · 15 g = 720 g"),
    fields:[number("one","Saat pro Gruppe",360,{unit:"g",wrong:"Auf jeden der 24 Quadratmeter kommen 15 g."}),
      number("left","Rest nach beiden Beeten",30,{unit:"g",wrong:"Teilt zuerst beiden Gruppen ihre Saat zu und zieht erst dann den Gesamtbedarf von 750 g ab."})],
    hint:"Der Bedarf pro Gruppe ist gleich. Du brauchst ihn zweimal.",
    solution:"Für eine Gruppe sind es 24 · 15 g = 360 g. Von 750 g bleiben nach dem Verteilen beider Portionen noch 30 g."},
  {title:"Zwei vollständige Zäune",tag:"Kosten",
    question:"Jede Gruppe umzäunt ihr Beet allein. Der Zaun kostet 12,50 € je Meter. Wie lang sind die beiden Zäune und wie viel teurer ist der längere? Es gibt keine Lücken oder gemeinsamen Seiten.",
    widget:plans("fence","Die Spur um A misst 20 m, die Spur um B 22 m. Die 4 m hohe Senkrechte im Inneren von B gehört nicht zum Zaun.",
      "12,50 € je Meter","A kostet 250 €   ·   B kostet 275 €"),
    fields:[number("a","Zaun A",20,{unit:"m",wrong:"Es gibt zwei lange und zwei kurze Seiten."}),
      number("b","Zaun B",22,{unit:"m",wrong:"Gehe an den schrägen Seiten entlang. Die Höhe liegt im Inneren."}),
      number("more","Preisunterschied",25,{unit:"€",wrong:"Bezahle nur die zusätzlichen Meter. Wie viele sind es?"})],
    hint:"Die Stücke von je 6 m sind in beiden Plänen gleich. Vergleiche die übrigen Seiten.",
    solution:"A braucht 2 · (6 m + 4 m) = 20 m. B braucht 2 · (6 m + 5 m) = 22 m. Zwei zusätzliche Meter kosten 25 € mehr."},
  {title:"Was wurde draußen gemessen?",tag:"Messung",
    question:"Draußen ist B ein Parallelogramm mit genau 6 m Grundseite. Die Höhe kennen wir nur durch eine gerundete Messung. Sie lautet 4,0 m auf den nächsten Zehntelmeter. An der Mitte wird aufgerundet. Bestimme die Grenzen der möglichen Flächen.",
    widget:record(),fields:[
      number("low","Kleinste mögliche Fläche",area.lo.toString(),{unit:"m²",wrong:"3,95 m werden gerade schon zu 4,0 m. Multipliziere die kleinste Höhe mit der Grundseite."}),
      number("high","Obere Flächengrenze",area.hi.toString(),{unit:"m²",wrong:"Die Mitte zwischen 4,0 m und 4,1 m ist die obere Grenze. Rechne damit weiter."}),
      choice("open","Gehört die obere Grenze dazu?",{yes:"Ja",no:"Nein"},"no",{wrong:"Prüfe, welche Anzeige 4,05 m erzeugen."})],
    hint:"Bei einer Schrittweite von 0,1 m ist der halbe Schritt 0,05 m. Gehe so weit nach links und rechts.",
    solution:"Die Höhe kann 3,95 m erreichen, muss aber unter 4,05 m bleiben. Mit 6 m multipliziert reicht die Fläche von 23,7 m² bis unter 24,3 m²."},
  {title:"Eine Nachricht an die Gruppe",tag:"Rat",
    question:"Für das wirkliche Beet B sollen es weiter 15 g je m² sein. Reichen die geplanten 360 g sicher? Wie viel würdest du aus dem Rest zusätzlich mitgeben, wenn du nur ganze Gramm abwiegen kannst? Begründe, warum dein Vorschlag in jedem Fall reicht.",
    widget:record(true),fields:[
      number("extra","Kleinste sichere Zugabe",Math.ceil(mass.hi.number())-360,{unit:"g",wrong:"Rechne mit der oberen Flächengrenze. Wie viel fehlt über die 360 g hinaus? Wähle genug ganze Gramm."}),
      writing("letter","Meine Empfehlung an Gruppe B")],
    criteria:["Ich habe erklärt, warum 4,0 m als Messwert auch etwas mehr als vier Meter bedeuten kann.",
      "Ich habe mit der oberen Grenze gerechnet und eine ausreichende Menge in ganzen Gramm begründet.",
      "Ich habe geprüft, ob der Rest dafür reicht."],
    hint:"Nutze 24,3 m² als obere Grenze und vergleiche die Saatmenge mit den geplanten 360 g.",
    solution:"360 g sind bei mehr als 4 m Höhe zu wenig. Der Bedarf bleibt unter 24,3 · 15 g = 364,5 g, kann aber über 364 g liegen. Ich gebe 5 g aus den 30 g Rest dazu. 365 g reichen sicher, und 25 g bleiben in Reserve."}
],ending:"Eine Fläche bestimmt die Saatmenge, ein Rand die Zaunkosten. Wie genau du planen kannst, hängt auch von der Genauigkeit deiner Messung ab."});
