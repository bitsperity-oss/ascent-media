import {coarse,fine} from "../../../src/m06i14/logbook.js";
import {A,note} from "../../../src/m06i15/field.js";
import {shoreChart} from "../../../shared/math/scenes/shore-chart.js";
import {reedOutline} from "../../../shared/math/material/reed-bed.js";
import {page,lead,fig,aside,question,lines,answer,scale} from "./layout.js";
import {clay,dot,glow,group,ink,leaf,mark,many,mist,path,rect,round,seg,svg} from "./art.js";

const map=shoreChart({length:16});
const film=plan=>map.vertices(plan);
const paper=([u,v])=>[6+(u-map.x(0))*10/37,78+(v-map.y(0))*10/37];
export const bank=reedOutline(film(fine)).map(paper);
const poly=pts=>"M"+pts.map(([x,y])=>round(x)+" "+round(y)).join("L");
function jetty(answer){
  const edge=path(poly(bank)+"Z",leaf,.48,"#eef7f4");
  let survey="";
  if(answer){
    const fix=film(fine).map(paper);
    survey=[2,4].map(i=>path(poly(fix.slice(i,i+3))+"Z",clay,.44,glow)).join("")+
      path(poly(film(coarse).map(paper)),ink,.51,"none","2 1")+
      path(poly(fix),clay,.48)+
      fix.map(([x,y])=>seg(x,78,x,y,leaf,.3)+dot(x,y,.72,ink,ink)).join("")+
      seg(34,12,59,22,clay,.56)+mark(21,12,"+4 m²",clay,6.6)+
      seg(130,12,111,35,clay,.56)+mark(144,12,"−4 m²",clay,6.6);
  }
  return edge+survey+rect(6,78,160,6,ink,.5,"#f8f2df")+
    many(17,j=>seg(6+10*j,78,6+10*j,j%4?80:84,ink,j%4?.24:.5))+
    many(5,j=>mark(6+40*j,90,4*j,ink,4.2))+
    (answer?"":mark(9,12,"1 cm für 1 m",ink,4,"start"));
}
export function pond(){
  return svg(172,93,"Die unregelmäßige Uferlinie im Film. Auf der geraden Stegkante stehen von links nach rechts Markierungen für die Meter null bis sechzehn.",jetty(false));
}
function graph(){
  const X=x=>26+10*x,Y=w=>68-10*w;
  const chart=many(13,j=>seg(X(j),Y(0),X(j),Y(6),mist,.27))+
    many(7,j=>seg(X(0),Y(j),X(12),Y(j),mist,.27)+mark(19,Y(j)+1.4,j,ink,4.1))+
    many(13,j=>mark(X(j),Y(0)+7,j,ink,4.1))+
    seg(X(0),Y(0),X(12),Y(0),ink,.56)+mark(155,75,"m",ink,4)+mark(9,9,"m",ink,4);
  const pins=note.survey.points.map(({x,w})=>dot(X(x.number()),Y(w.number()),1,clay,clay)).join("");
  return svg(172,78,"An den Stellen 0, 4, 5, 8 und 12 sind die Breiten 0, 4, 5, 4 und 0 Meter eingetragen. Beide Richtungen haben denselben Maßstab.",chart+pins);
}
function options(){
  const points=s=>s.points.map(({x,w})=>[100+5*x.number(),43-5*w.number()]);
  const via=points(note.survey);
  return svg(172,50,"Links decken sich die beiden Uferkarten bis auf zwei gleich große Dreiecke. Rechts zwei mögliche Linien durch die fünf Punkte, einmal mit und einmal ohne zusätzliche Spitze bei Meter 6.",
    group(0,1,jetty(true),"scale(.52)")+
    seg(91,5,91,47,mist,.3)+
    path(poly(points(A.survey))+"Z",leaf,.47,"#eef7f4")+
    path(poly(via),clay,.57,"none","2 1")+
    via.map(p=>dot(...p,.84,ink,ink)).join("")+
    seg(130,13,130,43,leaf,.27,"1 1")+
    mark(130,8,"6 m",ink,4)+mark(130,49,"Stelle 6",ink,4));
}
export const inlet={
  works:["m06i14","m06i15"],label:"Uferkarten zum Vermessen",edition:"Bucht",
  first:page("schilf","6I14 · Der Steg vor dem Schilf","Eine Karte vom Ufer",
    lead("Wie viel Wasser liegt zwischen dem Steg und dem Schilf? Zeichne mit zwei Farben.")+
    question(1,"Miss bei 4, 8 und 12 m im rechten Winkel ab der oberen Stegkante bis zur grünen Linie. Runde auf ganze Meter. Verbinde die drei Uferpunkte und beide Stegenden der Reihe nach.")+
    fig(pond())+
    question(2,"Zerlege die Karte in zwei Dreiecke und zwei Trapeze. Welche Fläche ergibt sich?",lines(1))+
    question(3,"Miss nun auch bei Meter 2, 6, 10 und 14. Zeichne die neue Karte in der zweiten Farbe. Wo kommt ein Stück hinzu? Wo geht etwas weg? Ändert sich die Fläche? Begründe.",lines(2))+
    scale()),
  second:page("zwei-linien","6I15 · Ein zweiter Teich","Reicht das für 35 m²?",
    lead("Diese fünf Punkte sind gemessen. Dazwischen liegt Nebel. Die untere Kante ist der Steg.")+
    question(1,"Verbinde die Messpunkte der Reihe nach mit dem Lineal. Bestimme die Fläche zwischen deiner Linie und dem Steg.",lines(1))+
    fig(graph())+
    question(2,"Zweite Farbe, dieselben Punkte. Füge bei Meter 6 eine Spitze mit Breite 6 m ein. Verbinde wieder geradlinig. Wie groß ist die Fläche?",lines(2))+
    question(3,"Kannst du der Schule 35 m² zusagen? Belege es mit beiden Linien. Wo würdest du als Nächstes messen?",lines(2))+
    question(4,"Zeichne zwischen zwei benachbarten Punkten einen kleinen Bogen. Muss die echte Fläche zwischen den beiden Kartenwerten liegen?",lines(1))),
  title:"Zwei Schätzungen prüfen",
  key:lead("Was können wir für die Zeichnung beweisen, was für die Bucht nur schätzen? Lass den Unterschied am Bild zeigen.")+
    answer("1–2","Bei Meter 4, 8 und 12 sind die Breiten 4, 6 und 4 m. Die äußeren Dreiecke liefern je 4 · 4 : 2 = 8 m², die Trapeze je (4 + 6) : 2 · 4 = 20 m². Die erste Karte ergibt 56 m².","Am langen Steg")+
    fig(options())+
    answer(3,"Bei Meter 2 und 14 sind es je 2 m. An der Stelle 6 finden wir 7 statt 5 m, an der Stelle 10 nur 3 statt 5 m. Die goldenen Dreiecke sind gleich groß. Die Karte ändert ihre Form und behält die 56 m².")+
    aside("Wo ist die Höhe?","Die Breitenänderung steht schräg zur alten Uferlinie. Nehmt die Zusatzstrecke von 2 m selbst als Grundseite für zwei Dreiecke. Die Abstände der beiden äußeren Spitzen zur Geraden sind je 2 m. Jedes Dreieck liefert 2 m².")+
    answer("1–2","Bis zur Breite 4 m ergeben die äußeren Dreiecke und das Quadrat in der Mitte 32 m². Das zusätzliche Dreieck über dem Quadrat hat in der ersten Karte 1 m Höhe, in der zweiten 2 m. Damit kommen 2 oder 4 m² dazu. Beide Karten treffen alle fünf Punkte.","Am kurzen Steg")+
    answer("3–4","34 m² und 36 m² sind beide möglich. Bei Meter 6 unterscheiden sich die Linien. Selbst wenn die neue Messung zu einer der beiden passt, können wir uns zwischen den Punkten einen Bogen nach außen oder innen denken. Die Karten bilden keine sicheren Grenzen.")
};
