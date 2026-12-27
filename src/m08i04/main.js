import { sequence } from "../../shared/math/stage/sequence.js";
import { urn } from "../../shared/math/models/urn.js";
import { chanceTree } from "../../shared/math/view/chance-tree.js";
import { urnTable } from "../../shared/math/view/urn-table.js";
import { marble,inventory,pouch } from "../../shared/math/material/pouch.js";
import { group,label } from "../../shared/math/view/draw.js";
import { fractionBar } from "../../shared/math/view/algebra.js";
import { toss } from "../../shared/math/core/motion.js";
const tree=urn({H:3,D:1},2,{replace:true}),balls=inventory(tree.root.bag);
function pocket({ctx,p,m}){
  const u=m.range(1,6)-m.range(10,15);
  pouch(ctx,192,226,294,u>0?balls.slice(1):balls);
  const a=toss([195,107],[467,142],76,u);
  if(u>0)marble(ctx,...a,42,"H",{lift:Math.sin(u*Math.PI)});
  if(m.t>6)label(ctx,"H",468,225,{color:p.ink,size:36});
  label(ctx,"?",628,224,{color:p.ink,size:42});
  if(m.t>14)label(ctx,"3/4   und   1/4",548,303,{color:p.mark,size:31});
}
function treeView({ctx,p,m}){
  const s=m.t,lo=m.range(3,8),hi=m.range(10,15);
  const focus=s<18?null:s<34?"HH":s<46?"DD":"both";
  chanceTree(ctx,p,tree,{first:lo,second:hi,unit:47,
    focus:n=>!focus||focus==="both"?(focus===null||n.path.length===1||n.path[0]===n.path[1]):
      focus.startsWith(n.path.join("")),
    totals:n=>n.path[0]===n.path[1]?m.range(n.path[0]==="H"?23:39,n.path[0]==="H"?26:42):0});
  if(s<3)label(ctx,"gleiche Farbe?",386,168,{color:p.ink,size:38,face:"Fraunces"});
}
function grid({ctx,p,m}){
  const which=m.t<12?"none":m.t<23?"HH":m.t<30?"DD":"both";
  urnTable(ctx,p,balls,{x:135,y:119,step:75,select:path=>which==="both"?path[0]===path[1]:path===which,
    show:(_,i,j)=>m.stagger(4*i+j,.26,0,.7)});
  label(ctx,"1. Zug ↓",555,69,{size:31,color:p.ink});
  label(ctx,"2. Zug →",555,125,{size:31,color:p.ink});
  const note={none:"4 · 4 = 16",HH:"3 · 3 = 9",DD:"1 · 1 = 1",both:"9 + 1 = 10"};
  label(ctx,note[which],555,227,{size:37,color:p.mark,face:"Fraunces"});
  if(which==="both")label(ctx,"10/16",555,304,{size:39,color:p.other});
}
function strip({ctx,p,m}){
  const t=m.range(0,6),u=m.range(7,11);
  fractionBar(ctx,61,72,640,64,16,9*t,p,p.mark);
  group(ctx,{opacity:u},()=>fractionBar(ctx,421,72,40,64,1,1,p,p.other));
  label(ctx,"9/16",241,172,{size:28,color:p.mark});
  group(ctx,{opacity:u},()=>label(ctx,"1/16",441,172,{size:28,color:p.other}));
  if(m.t<18)label(ctx,"9/16 + 1/16 = 10/16",380,253,{size:39,color:p.ink});
  else{
    label(ctx,"10/16 = 5/8",380,243,{size:36,color:p.ink});
    fractionBar(ctx,61,292,640,42,8,5,p,p.ink);
  }
  if(m.t>=25)label(ctx,"6/16",574,172,{size:28,color:p.ink});
}
sequence([
 {paint:pocket,paper:"meadow",lines:[
   [0,"Drei helle Steine und ein dunkler liegen im Beutel. Wir ziehen zweimal blind. Wie oft werden beide dieselbe Farbe haben?"],
   [8,"Angenommen, wir ziehen zuerst einen hellen Stein. Jetzt legen wir ihn zurück und mischen gründlich."],
   [16,"Egal, wie der erste Griff ausfällt, vor dem zweiten liegen wieder dieselben vier Steine im Beutel."]
 ]},
 {paint:treeView,paper:"linen",lines:[
   [23,"Der Baum erfasst alle Möglichkeiten. Jeder der vier Steine kann gleich wahrscheinlich gezogen werden."],
   [30,"Beim ersten Griff haben wir drei Viertel für hell und ein Viertel für dunkel."],
   [37,"An beiden Verzweigungen stehen dieselben Wahrscheinlichkeiten. Bei erneutem zufälligem Mischen sind die beiden Griffe unabhängig."],
   [43,"Nimm zuerst den Weg Hell, dann Hell. Nach dem ersten hellen Stein brauchst du noch einmal einen hellen."],
   [49,"Entlang eines Pfades multiplizieren wir. Drei Viertel von drei Vierteln sind neun Sechzehntel."],
   [57,"Zur gleichen Farbe führt noch ein zweiter Weg. Auch zwei dunkle Griffe erfüllen die Bedingung."],
   [63,"Mit Zurücklegen können wir denselben dunklen Stein wieder ziehen. Ein Viertel mal ein Viertel ist ein Sechzehntel."],
   [70,"Zweimal hell und zweimal dunkel schließen sich aus. Beim selben Versuch kann nie beides geschehen."]
 ]},
 {paint:grid,paper:"tide",lines:[
   [78,"Was zählt der Baum? Unterscheide die hellen Steine durch kleine Nummern. Zeilen stehen für den ersten Griff, Spalten für den zweiten."],
   [85,"Jede der vier ersten Möglichkeiten trifft auf vier zweite. Das ergibt sechzehn gleich wahrscheinliche geordnete Paare."],
   [91,"Oben links liegt ein Quadrat mit drei mal drei Feldern. Das sind die neun Paare für Hell und Hell."],
   [101,"Ganz unten rechts steht der dunkle Stein mit sich selbst. Nur dieses einzelne Feld liefert Dunkel und Dunkel."],
   [109,"Das Quadrat und das einzelne Feld haben keine Überschneidung. Wir dürfen sie ohne Doppelzählung zusammenfassen."],
   [116,"Zehn von sechzehn Feldern sind markiert. Du kannst dieselbe Summe direkt an den Pfadenden bilden."]
 ]},
 {paint:strip,paper:"linen",lines:[
   [123,"Die zweite Pfadregel addiert die Wahrscheinlichkeiten der verschiedenen vollständigen Pfade, die zum gesuchten Ereignis gehören."],
   [131,"Zusammen mit dem dunklen Paar werden aus neun Sechzehnteln zehn Sechzehntel."],
   [141,"Kürzen durch zwei fasst immer zwei Felder zusammen. Fünf von acht solchen Teilen gehören zu gleichen Farben."],
   [149,"Zur Probe bleiben sechs von sechzehn für verschiedene Farben. Zehn plus sechs ergibt alle sechzehn Fälle."]
 ]}
],{cover:110});
