import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,label } from "../../shared/math/view/draw.js";
import { canvasTriangle,compareTriangle,triangleMeasures } from "../../shared/math/view/similarity.js";
import { paperFold } from "../../shared/math/view/fold.js";
import { sail,ocean } from "../../shared/math/material/sail.js";
import { wedge,rightMark } from "../../shared/math/view/angles.js";
import { dilation } from "../../shared/math/models/similarity.js";
import { plus } from "../../shared/math/models/geometry.js";
import { mix } from "../../shared/math/core/numbers.js";
import { track } from "../../shared/math/core/motion.js";

const fold=track([0,0],[4,0],[13,1],[22,1],[29,0],[35,0],[42,1]);
function mirror({ctx,p,m}){
  const tri=canvasTriangle(118,286,49);
  line(ctx,[[380,24],[380,302]],p.ink,2,[8,8]);
  compareTriangle(ctx,p,tri,{angles:m.range(13,16)});
  paperFold(ctx,[380,0],[380,400],m.at(fold),()=>{
    compareTriangle(ctx,p,tri,{oceanBlue:true,angles:m.range(13,16),cloth:.66});
  },{lift:[.04,-.22]});
  if(m.t>14)label(ctx,"deckungsgleich",380,351,{size:35,color:p.ink,face:"Fraunces"});
}
const small=canvasTriangle(76,277,36),big=canvasTriangle(397,277,72);
function sides({ctx,p,m}){
  const show=[m.range(6,9),m.range(22,25),m.range(14,17)];
  const u=m.range(39,49);
  compareTriangle(ctx,p,small,{lengths:["4","5","3"],show,opacity:1-u*.58});
  compareTriangle(ctx,p,big,{oceanBlue:true});
  if(u){
    const from=canvasTriangle(mix(76,397,u),277,36*(1+u));
    compareTriangle(ctx,p,from,{cloth:.5,angles:m.range(50,53)});
  }
  // Measurements belong to the fixed sail, above both layers of cloth.
  triangleMeasures(ctx,p,big,["8","10","6"],show);
  const text=m.t<6?"entsprechende Seiten":m.t<14?"8 : 4 = 2":m.t<22?"8 : 4 = 6 : 3 = 2":"8 : 4 = 6 : 3 = 10 : 5 = 2";
  label(ctx,text,380,359,{size:32,color:p.ink});
}
const a=[[82,287],[264,287],[142,136]],b=a.map(dilation(a[0],1.5)).map(q=>plus(q,[308,0]));
function angles({ctx,p,m}){
  const first=m.range(2,7),second=m.range(10,14),third=m.range(45,48);
  const u=m.range(22,31),v=m.range(31,40);
  function shape([l,r,h],oceanBlue,opacity){
    group(ctx,{opacity},()=>{
      sail(ctx,[l,r,h],{...(oceanBlue?ocean:{}),opacity:.62});
      line(ctx,[l,r],oceanBlue?p.other:p.mark,4);
      wedge(ctx,p,r,l,h,{r:39,ink:p.ink,t:first});
      wedge(ctx,p,h,r,l,{r:47,arcs:2,ink:p.ink,t:second});
      wedge(ctx,p,l,h,r,{r:36,arcs:3,ink:p.ink,t:third});
    });
  }
  shape(a,false,1-.75*u);shape(b,true,1);
  if(u)shape(a.map(dilation(a[0],1+.5*u)).map(q=>plus(q,[308*v,0])),false,.77);
  label(ctx,m.t<20?"zwei Winkel":m.t<31?"Grundseite anpassen":"Winkel · Seite · Winkel",380,351,{size:31,color:p.ink});
}
const squish=track([0,1],[6,1],[12,.5],[19,.5],[25,1]);
function check({ctx,p,m}){
  const k=m.at(squish);
  compareTriangle(ctx,p,small,{angles:1,cloth:.43});
  const unit=2-m.range(25.3,29);
  const tri=canvasTriangle(397,277,36*unit).map(([x,y])=>[x,277+(y-277)*k]);
  compareTriangle(ctx,p,tri,{oceanBlue:true,angles:k===1?1:0,cloth:.48});
  if(k<1)rightMark(ctx,p,tri[1],tri[0],tri[2],{size:16,ink:p.ink,weight:3});
  label(ctx,k===1?"gleicher Faktor":"unterschiedliche Faktoren",380,342,{size:30,color:p.ink});
  if(unit===1)label(ctx,"k = 1",158,90,{size:34,color:p.mark});
}
sequence([
 {paper:"linen",paint:mirror,lines:[
   [0,"Eine Segelmacherin braucht ein zweites Stück Stoff. Die Naht soll auf der anderen Seite sitzen."],
   [6,"Wir klappen eine Kopie über die gestrichelte Gerade. Die Seite wechselt, die Länge jeder Kante bleibt erhalten."],
   [14,"Auch die Winkel sind gleich groß. Die beiden Segel sind Spiegelbilder."],
   [22,"Beim Zurückklappen liegen ihre Ecken paarweise aufeinander. Auch die ganzen Kanten und Flächen passen genau zusammen."],
   [30,"Dafür gibt es ein Wort. Die Dreiecke sind kongruent, also deckungsgleich."],
   [36,"Zum Vergleichen sind Verschieben, Drehen und Spiegeln erlaubt. Alle diese Bewegungen erhalten Abstände."]
 ]},
 {paper:"tide",paint:sides,lines:[
   [44,"Das nächste Segel soll an ein größeres Boot. Seine Form soll erhalten bleiben, seine Größe darf sich ändern."],
   [51,"Ordne die zusammengehörigen Seiten. Vergleiche immer die Länge rechts mit der passenden Länge links. Aus vier wird acht."],
   [59,"Bei den senkrechten Kanten wird aus drei jetzt sechs. Der Quotient ist wieder zwei."],
   [67,"Auch die schrägen Kanten passen ins Muster. Zehn geteilt durch fünf ergibt zwei."],
   [75,"Alle drei Verhältnisse sind gleich. Das ist bei Dreiecken ein Kriterium für Ähnlichkeit. Warum genügt es?"],
   [83,"Vergrößere das kleine Dreieck mit diesem gemeinsamen Faktor. Jetzt hat es genau die drei Seitenlängen des großen."],
   [93,"Drei Seiten bestimmen ein Dreieck bis auf seine Lage und Spiegelung. Das ist der Kongruenzsatz SSS."],
   [101,"Damit passen nach der Streckung auch alle Winkel. Die ursprünglichen Dreiecke sind ähnlich."]
 ]},
 {paper:"meadow",paint:angles,lines:[
   [109,"Manchmal kennen wir gar keine Seitenlängen. Bei diesen Dreiecken stimmen die beiden linken Basiswinkel überein."],
   [118,"Auch die beiden rechten Basiswinkel sind gleich groß. Die kleinen Doppelbögen markieren dieses zweite Paar."],
   [126,"Nimm die Seiten zwischen den passenden Winkeln. Vergrößere das erste Dreieck so weit, bis diese Seiten gleich lang sind."],
   [134,"Die Streckung ändert die Winkel nicht, denn die Bildseiten verlaufen parallel zu den ursprünglichen Seiten."],
   [141,"Lege die gleich langen Grundseiten aufeinander. Richte beide Spitzen zur selben Seite aus."],
   [149,"Zwei Winkel und die Seite dazwischen stimmen überein. Nach WSW fallen die Spitzen zusammen."],
   [155,"Der dritte Winkel war ohnehin festgelegt. Ziehe die beiden bekannten Winkel von 180 Grad ab."],
   [162,"Also genügen bei Dreiecken schon zwei übereinstimmende Winkelpaare für Ähnlichkeit."]
 ]},
 {paper:"clay",paint:check,lines:[
   [169,"Die beiden Segel von eben sind ähnlich. Die Streckung wirkt in alle Richtungen mit demselben Faktor."],
   [176,"Drücke nur die Höhe des großen Segels zusammen. Die Grundseite bleibt doppelt so lang."],
   [182,"Der rechte Winkel bleibt. Die anderen Winkel und das Seitenverhältnis ändern sich. Ein einziger gleicher Winkel genügt nicht."],
   [190,"Erst wenn auch die Höhe wieder doppelt so groß ist, passt die Form."],
   [195,"Kongruenz ist der Sonderfall der Ähnlichkeit mit Längenfaktor eins."]
 ]}
],{cover:68});
