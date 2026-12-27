import { sequence } from "../../shared/math/stage/sequence.js";
import { mapGrid,counts,places,observation,surveys } from "../../shared/math/scenes/sampling.js";
import { scale,baseline } from "../../shared/math/view/boxplot.js";
import { decimal } from "../../shared/math/view/plot.js";
import { label,group,dot,line } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";
const field=mapGrid();
const path=observation(counts,places.slice(0,8)),all=observation(counts,places),samples=surveys(3);
function roadside({ctx,p,m}){
  field(ctx,p,{numbers:m.range(16,21),grid:m.range(3,8),selected:m.t<9?null:path.sites,
    word:m.t<9?"Modellwiese":"Wegreihe",value:m.t>=23?path:null});
}
function randomView({ctx,p,m}){
  const n=m.t<24?0:m.t<33?1:2;
  const chosen=samples[n],k=Math.round(m.range(3,13)*8);
  field(ctx,p,{selected:chosen.sites.slice(0,k),numbers:k===8?1:0,ink:p.other,
    word:"Los "+(n+1),value:k===8?chosen:null});
  if(k<8)label(ctx,k+" von 8",630,230,{size:31,color:p.other});
}
function census({ctx,p,m}){
  const k=Math.round(m.range(4,17)*32);
  field(ctx,p,{numbers:i=>Number(i<k),grid:1,word:"Alle Felder",value:k===32?all:null});
  if(k<32)label(ctx,k+" von 32",635,229,{size:29,color:p.ink});
}
const scaleX=scale(0,8,{left:178,right:667});
function compare({ctx,p,m}){
  baseline(ctx,p,scaleX,326,{grid:293});
  const mean=scaleX.x(all.mean);
  line(ctx,[[mean,38],[mean,318]],p.ink,3,[4,6]);
  label(ctx,"alle 32",mean,21,{size:23,color:p.ink});
  for(const [i,s] of [path,...samples].entries()){
    const u=m.stagger(i,3.8,0,2.4),ink=i?p.other:p.mark,y=76+66*i;
    const px=scaleX.x(s.mean);
    label(ctx,i?"Los "+i:"Am Weg",93,y,{size:25,color:ink});
    line(ctx,[[mean,y],[mix(mean,px,u),y]],ink,5);
    group(ctx,{opacity:u},()=>{
      dot(ctx,px,y,10,ink);
      label(ctx,decimal(s.mean,3),px+(s.mean>=4?19:-19),y,{align:s.mean>=4?"left":"right",size:25,color:ink});
    });
  }
}
function last({ctx,p,m}){
  const pick=m.t<7?path.sites:samples[0].sites;
  field(ctx,p,{selected:pick,word:m.t<7?"Nur oben":"Alle Orte",numbers:1});
  label(ctx,"Auswahlchance",638,180,{size:23,color:p.ink});
  label(ctx,m.t<7?"1 oder 0":"8/32",638,245,{size:34,color:p.mark});
}
sequence([
 {paper:"meadow",paint:roadside,lines:[
   [0,"Wir wollen wissen, wie viele offene Blüten der Glockenblume auf dieser Modellwiese pro Quadratmeter stehen. Der Weg verläuft am oberen Rand."],
   [7,"Teilen wir die Wiese in 32 gleich große Felder zu je einem Quadratmeter. Zeit ist nur für acht Zählungen."],
   [15,"Naheliegend wäre die helle Reihe am Weg. Von hier erreichen wir alle acht Felder, ohne quer über die Wiese zu laufen."],
   [23,"Wir zählen 56 Blüten in acht Feldern. Im Mittel sind das sieben pro Quadratmeter."],
   [31,"Aber der Blick auf die übrige Fläche macht stutzig. Haben die Felder tief in der Wiese überhaupt eine Chance, ausgewählt zu werden?"]
 ]},
 {paper:"linen",paint:randomView,lines:[
   [39,"Geben wir jedem Feld ein Los. Wir mischen alle 32 Lose und ziehen acht verschiedene. Die ausgewählten Felder leuchten auf."],
   [47,"Wir ziehen ohne Zurücklegen. So kann jedes Feld höchstens einmal in die Stichprobe kommen."],
   [53,"Diese erste Auswahl enthält 29 Blüten. Das sind im Mittel 3,625 pro Quadratmeter. Dieselbe Wiese, ein anderer Wert."],
   [63,"Jetzt beginnen wir von vorn mit allen Losen. In dieser zweiten Auswahl erhalten wir 34 durch acht, also 4,25."],
   [72,"Eine dritte Auswahl liefert 3,125. Auch bei gleichem Vorgehen schwankt das Ergebnis durch Zufall."]
 ]},
 {paper:"tide",paint:census,lines:[
   [81,"Im Modell können wir zur Kontrolle alle 32 Felder zählen. Das wäre bei einer großen echten Wiese oft zu aufwendig."],
   [89,"Die Zahlen in den Feldern haben sich während des Films nicht geändert. Nur unsere Auswahl hat sich bewegt."],
   [98,"Alle Felder zusammen enthalten 128 Blüten. Durch 32 geteilt ergibt das genau vier pro Quadratmeter."]
 ]},
 {paper:"linen",paint:compare,lines:[
   [106,"Die gestrichelte Linie steht für den Mittelwert der ganzen Modellwiese. Die Wegreihe allein überschätzt ihn hier um drei."],
   [114,"Die ausgelosten Mittelwerte können auf beiden Seiten liegen. Ein einzelnes Losverfahren garantiert keinen besonders nahen Wert."],
   [123,"Wiederholen wir immer dieselbe Wegauswahl, bleibt der Fehler bestehen. Mehrfaches Nachzählen behebt diese Verzerrung nicht."],
   [132,"Das Beispiel zeigt auch keine Ursache. Ob das Licht für die vielen Blüten am Weg verantwortlich ist, müssten wir gesondert untersuchen."]
 ]},
 {paper:"meadow",paint:last,lines:[
   [140,"Bei der Wegregel kommt jedes Feld oben sicher vor. Alle übrigen Felder sind ausgeschlossen."],
   [147,"Beim fairen Losen hat jedes Feld die Chance acht von 32. So erhält in der langen Reihe von Stichproben jedes Feld dasselbe Gewicht."]
 ]}
],{cover:56});
