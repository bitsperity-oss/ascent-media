import {rainGauge} from "../../../shared/math/models/rain-gauge.js";
import {page,lead,fig,aside,question,lines,answer,table,scale} from "./layout.js";
import {clay,glow,group,ink,leaf,mark,many,mist,path,rect,seg,svg} from "./art.js";

export const receivers=[[10,10],[20,10],[15,10]].map(opening=>rainGauge([10,10],opening));
export function levels(){
  return svg(172,58,"Ein Schnitt durch ein geradwandiges Gefäß. Vom inneren Boden an sind die Millimeter in Originalgröße eingetragen. Auf der rechten Seite ist Platz für die Mengen.",
    path("M28 2V49H128V2",ink,.62)+path("M25 2V52H131V2",leaf,.29)+
    seg(28,49,128,49,ink,.5)+
    many(46,i=>seg(28,49-i,28+(i%10===0?9:i%5===0?6:3),49-i,ink,.26))+
    many(5,i=>mark(23,50.4-10*i,i*10,ink,4.1,"end"))+
    mark(7,8,"mm",clay,4)+mark(151,6,"ml",clay,4)+
    seg(137,49,166,49,mist,.26));
}
export function apertures(){
  const square=rect(0,0,50,50,ink,.42,"#eef5ef")+many(9,i=>
    seg(0,5+5*i,50,5+5*i,mist,.22)+seg(5+5*i,0,5+5*i,50,mist,.22));
  return svg(172,64,"Zwei Öffnungen von oben. Links ein Quadrat mit 10 cm Seitenlänge. Rechts ein Rechteck von 20 mal 10 cm. Eine Kästchenseite entspricht einem Zentimeter.",
    group(4,11,square)+group(67,11,square+group(50,0,square))+
    mark(29,7,"A",clay,5.1)+mark(117,7,"B",clay,5.1));
}
function solution(){
  return svg(172,50,"Zweimal gleich viel Regen je Fläche. Die doppelte Öffnung rechts fängt doppelt so viel Wasser auf.",
    many(2,i=>{
      const w=30*(i+1),y=45-10*(i+1);
      const drops=many(4*(i+1),j=>{
        const u=(j+.5)*7.5-w/2;
        return path("M"+u+" 2q-3 5 0 5q3 0 0 -5Z",leaf,.39,glow);
      });
      return group(42+86*i,0,drops+seg(-w/2,10,w/2,10,leaf,.51)+
        path("M-15 17V45H15V17",ink,.4)+rect(-15,y,30,45-y,leaf,.31,"#def1eb")+
        mark(0,15,i?"B":"A",clay,4.5)+mark(0,43,(i+1)*8+" mm",ink,4));
    }));
}
export const catchment={
  works:["m06l04"],label:"Eine eigene Regenskala",edition:"Messglas",
  first:page("regenrand","6L04 · Am Messglas","Wo beginnt die Skala?",
    lead("Wie viele Milliliter Wasser sind ein Millimeter Regen?")+
    question(1,"Das Gefäß ist innen 10 cm lang und 10 cm breit. Die Wände stehen senkrecht. Ein Milliliter füllt einen Kubikzentimeter. Berechne die Wassermenge für eine 1 mm hohe Schicht.",lines(2))+
    question(2,"Trage rechts an der Wand Marken für 0, 50, 100 und 250 ml ein. Zeichne den Wasserstand für 150 ml. Wo liegt die Null?")+
    fig(levels())+
    question(3,"Prüfe mit dem Lineal. Welche Wassermenge entspricht einem Abstand von 2 cm zwischen zwei Marken? Begründe.",lines(2))+
    aside("Mit einem eigenen Gefäß","Wähle eine durchsichtige, gerade Schachtel mit rechteckigem Boden, die Wasser hält. Miss die Innenmaße. Sage die Höhe für 100 ml voraus und prüfe sie mit dem Messbecher. Passt die Skala vom Blatt?")+
    scale()),
  second:page("regenfelder","6L04 · Ein breiterer Trichter","Zwei Gläser, ein Regenschauer",
    lead("Zwei gleiche Messgläser wie auf dem ersten Blatt stehen nebeneinander. Über B sitzt ein breiter Trichter.")+
    question(1,"Blick von oben. Ein Kästchen steht für 1 cm². Wie viel Wasser gelangt bei 1 mm Regen ohne Verluste in jedes Glas?",lines(1))+
    fig(apertures())+
    table("Fülle die Lücken. Die Gläser waren vor jedem Schauer leer.",["Regen","A in ml","A in mm","B in ml","B in mm"],
      [["5 mm","","","",""],["","","","","16"],["","120","","",""]],true)+
    question(2,"Beweist die doppelte Wasserhöhe, dass über B doppelt so viel Regen pro Quadratmeter gefallen ist? Nutze die Zeichnung.",lines(1))+
    question(3,"Ein drittes Glas hat unten wieder 10 cm mal 10 cm. Bei 8 mm Regen steht das Wasser 12 mm hoch. Entwirf eine dazu passende rechteckige Öffnung.",lines(2))),
  title:"Vom Wasserstand zum Regen",
  key:answer(1,"Ein Millimeter ist 0,1 cm. Für eine Schicht von 0,1 cm über 100 cm² braucht man 10 cm³ = 10 ml.","Am Messglas")+
    answer("2–3","Am inneren Boden beginnt die Skala. Die drei weiteren Striche liegen bei 5, 10 und 25 mm Höhe. 150 ml reichen bis 15 mm. Zwei Zentimeter Höhenunterschied entsprechen 200 ml.")+
    aside("Für die eigene Schachtel","100 cm³ geteilt durch die innere Grundfläche in cm² ergibt die Höhe in cm. Runde Ecken und schräge Wände können das Ergebnis ändern.")+
    fig(solution())+
    answer(1,"Bei 100 und 200 cm² Öffnungsfläche ergibt jeder Millimeter Regen 10 beziehungsweise 20 ml. Beide Gläser haben die gleiche Grundfläche.","Unter dem Trichter")+
    table("Regen in mm, Volumen in ml und Wasserstand in mm",["Regen","A in ml","A in mm","B in ml","B in mm"],
      [5,8,12].map(h=>[h,...receivers.slice(0,2).flatMap(g=>[g.amount(h),g.height(g.amount(h))])]))+
    answer(2,"Bei gleicher Regenhöhe fängt die doppelte Fläche doppelt so viele Milliliter auf. Daher steigt der Wasserstand in B doppelt so hoch.")+
    answer(3,"12 mm Wasser stehen für 120 ml. Bei 8 mm Regen, also 0,8 cm, sind dafür 120 cm³ : 0,8 cm = 150 cm² nötig. Eine Öffnung mit 15 cm mal 10 cm oder mit 25 cm mal 6 cm passt.")
};
