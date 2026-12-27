import { sequence } from "../../shared/math/stage/sequence.js";
import { integerPower } from "../../shared/math/models/integer-power.js";
import { powerPlot,oppositeBranch } from "../../shared/math/view/integer-power.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { notation,tint,pow,parens,frac } from "../../shared/math/view/notation.js";
import { line,group,dot,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { track } from "../../shared/math/core/motion.js";
import { glow } from "../../shared/math/material/fireflies.js";

const powers=[2,3,6].map(integerPower);
const move=track([0,1],[9,1],[14,-1],[24,-1],[31,0],[36,0],[41,.5],[53,.5],[57,1.25]);
function cutting({ctx,p,m}){
  const g=plane([-2,2],[-2,4],[62,47,357,305]),x=Number(m.at(move).toFixed(2));
  coordinateWindow(ctx,p,g,{size:23});
  const inks=[p.mark,p.other,p.ink];
  line(ctx,[g.point(x,-2),g.point(x,4)],p.ink,2.4,[4,7]);
  label(ctx,"x = "+decimal(x,2),595,51,{size:32,color:p.ink});
  for(const [i,f] of powers.entries()){
    const color=inks[i],y=f.value(x),pos=132+i*87;
    powerPlot(ctx,p,g,f,{ink:color,width:i===2?3.7:5,dash:i===2?[9,7]:[]});
    line(ctx,[[473,pos],[522,pos]],color,4,i===2?[9,7]:[]);
    notation(ctx,p,[pow("x",f.n),Math.abs(y-Number(y.toFixed(4)))>1e-10?"≈":"=",decimal(y,4)],628,pos,{size:30,width:189,ink:color});
  }
  for(const [i,f] of powers.entries()){
    const y=f.value(x),at=g.point(x,y);
    glow(ctx,...at,25,inks[i]);dot(ctx,...at,9-2*i,p.glow,inks[i],3);
  }
}
function copy(n){
  const f=integerPower(n);
  return ({ctx,p,m})=>{
    const g=plane([-2,2],[-2,2],[60,53,316,302],true);
    coordinateWindow(ctx,p,g,{size:22});
    const x=Number((1-.5*m.range(18,23)).toFixed(2));
    const [a,b]=oppositeBranch(ctx,p,g,f,x,m.range(6,12));
    const show=m.range(10,13);
    notation(ctx,p,["f(x)","=",pow("x",n)],563,62,{size:39});
    notation(ctx,p,["f("+decimal(x,2)+")","=",decimal(f.value(x),6)],565,150,{ink:p.mark,size:31,width:299});
    group(ctx,{opacity:show},()=>{
      notation(ctx,p,["f("+decimal(a,2)+")","=",decimal(b,6)],565,233,{ink:p.other,size:31,width:307});
      label(ctx,f.even?"Spiegelachse y":"180° um (0 | 0)",565,325,{size:29,color:p.ink,face:"Fraunces"});
    });
  };
}
function factor({ctx,p,m}){
  const u=m.range(8,12),v=m.range(18,21);
  notation(ctx,p,[pow(parens("−x"),"n"),"=",tint(pow(parens("−1"),"n"),p.mark),"·",pow("x","n")],380,56,{size:52});
  for(const [i,n] of [6,5].entries()){
    const h=161+130*i;
    for(let k=0;k<n;k++){
      const x=83+65*k,c=k===4&&i?p.mark:p.ink;
      label(ctx,"−1",x,h,{size:29,color:c});
      if(k+1<n)label(ctx,"·",x+32.5,h,{size:21,color:p.ink});
      if(k%2===1){
        group(ctx,{opacity:u},()=>{
          line(ctx,[[x-88,h+22],[x-88,h+30],[x+24,h+30],[x+24,h+22]],p.other,3);
          label(ctx,"+1",x-32,h+52,{size:25,color:p.other});
        });
      }
    }
    group(ctx,{opacity:v},()=>{
      label(ctx,i?"= −1":"= +1",482,h,{color:p.mark,size:32});
      label(ctx,i?"ungerade":"gerade",630,h,{size:30,color:p.ink,face:"Fraunces"});
    });
  }
}
function statement({ctx,p,m}){
  for(const [i,name] of ["gerade","ungerade"].entries()){
    const y=95+i*185;
    group(ctx,{opacity:i?m.range(6,9):1},()=>{
      label(ctx,"n "+name,142,y-23,{size:30,color:p.ink,max:215});
      notation(ctx,p,["f(−x)","=",tint(i?"−f(x)":"f(x)",p.mark)],489,y-23,{size:43});
      label(ctx,i?"Punktsymmetrie zum Ursprung":"Achsensymmetrie zur y-Achse",482,y+48,{size:27,color:p.other,max:444});
    });
  }
  line(ctx,[[48,196],[710,196]],p.grid,2.6);
}
function reciprocal({ctx,p,m}){
  const x=m.at(track([0,1],[11,1],[16,.5],[24,.5],[30,1.8]));
  for(const [i,n] of [-1,-2].entries()){
    const g=plane([-2,2],[-4,4],[58+365*i,127,263,222]),f=integerPower(n);
    const ink=i?p.other:p.mark;
    notation(ctx,p,[pow("x","−"+(-n)),"=",frac("1",i?pow("x",2):"x")],185+365*i,57,{size:33,ink});
    coordinateWindow(ctx,p,g,{size:21,dy:2});
    powerPlot(ctx,p,g,f,{ink});
    for(const a of [-x,x]){
      line(ctx,[g.point(a,0),g.point(a,f.value(a)),g.point(0,f.value(a))],ink,2,[6,6]);
      dot(ctx,...g.point(a,f.value(a)),7,p.glow,ink,3);
    }
  }
}
sequence([
 {paper:"linen",paint:cutting,lines:[
   [0,"Drei verschiedene Wege durch denselben Punkt. Bei x = 1 liefern alle drei Potenzen eins. Auch sechsmal die Eins als Faktor ändert nichts."],
   [9,"Und bei minus eins? Lass die senkrechte Linie zur anderen Seite wandern."],
   [17,"Das Quadrat und die sechste Potenz liefern wieder eins. Die dritte Potenz trifft minus eins. Ein Minus bleibt ungepaart."],
   [26,"In der Mitte treffen sie sich noch einmal. Jede positive ganzzahlige Potenz von null ist null."],
   [36,"Setze ein Halb ein. Mit jedem weiteren Faktor ein Halb halbiert sich der Wert."],
   [44,"Ein Viertel, ein Achtel, ein Vierundsechzigstel. Zwischen null und eins hält der höhere Exponent den Graphen näher am Boden.","0 < x < 1  ⇒  x⁶ < x³ < x²"],
   [53,"Rechts von eins multiplizierst du mit mehr als eins. Die Reihenfolge dreht sich um. Bei 1,25 ist die sechste Potenz schon größer als drei.","x > 1  ⇒  x⁶ > x³ > x²"]
 ]},
 {paper:"tide",paint:copy(2),lines:[
   [63,"Erinnere dich an die Eisblume. Welche Bewegung ergänzt diesen halben Parabelbogen?"],
   [70,"Falte ihn an der y-Achse. Die Eins wechselt nach links. Die Höhe bleibt gleich."],
   [78,"Verfolge jetzt eine andere Stelle. Zu jedem positiven x gehört links ein −x mit derselben Höhe."],
   [87,"Beim Quadrieren heben sich die zwei Minuszeichen auf. Damit ist die Spiegelung für alle reellen x begründet.","(−x)² = (−x) · (−x) = x²"]
 ]},
 {paper:"dusk",paint:copy(3),lines:[
   [97,"Für die dritte Potenz soll (1 | 1) durch eine halbe Drehung nach (−1 | −1) gelangen. Wo liegt die Mitte der Verbindung?"],
   [105,"Im Ursprung. Drehe den Ast um diesen Punkt um eine halbe Runde. Beide Koordinaten wechseln ihr Vorzeichen."],
   [114,"Auch bei einem Halb passen die Punkte zusammen. Rechts liegt der Wert bei einem Achtel, links bei minus einem Achtel."],
   [122,"Drei Minuszeichen enthalten ein Paar und einen einzelnen Faktor minus eins. Also gilt die Regel für jedes x.","(−x)³ = −x³"]
 ]},
 {paper:"meadow",paint:factor,lines:[
   [131,"Fasse beide Argumente zusammen. Schreibe −x als Produkt aus minus eins und x. Potenziere beide Faktoren mit derselben positiven ganzen Zahl n."],
   [141,"Bilde Paare der Minuszeichen. Jedes Paar trägt den Faktor plus eins bei."],
   [151,"Bei sechs sind alle verbraucht. Bei fünf bleibt genau eines übrig. Für jedes gerade n gibt es nur Paare, für jedes ungerade n ein übriges Minus."],
   [161,"Darum verrät schon der Exponent, wie du die zweite Hälfte des Graphen zeichnen kannst."]
 ]},
 {paper:"linen",paint:statement,lines:[
   [169,"Die Regel heißt gerade Funktion, wenn f von minus x stets gleich f von x ist."],
   [177,"Bei einer ungeraden Funktion ist f von minus x stets das Negative von f von x. Beide Tests brauchen zu jeder erlaubten Zahl auch ihr Gegenstück."],
   [187,"Diese Begriffe gelten auch für andere Funktionen. Ein einziges Gegenbeispiel widerlegt die jeweilige Regel. Ein passendes Punktepaar allein beweist sie noch nicht."]
 ]},
 {paper:"night",paint:reciprocal,lines:[
   [197,"Und bei negativen ganzen Exponenten? Bilde den Kehrwert. Bei null wäre der Nenner null. Beide Graphen haben dort eine Lücke im Definitionsbereich."],
   [207,"Der Kehrwert erhält das Vorzeichen. Bei −½ und ½ bekommst du links −2 und 2, rechts zweimal 4."],
   [217,"Je näher du an null kommst, desto größer wird der Betrag. Bei großen Beträgen von x wird der Kehrwert dagegen winzig."],
   [227,"Auch hier erkennt man die Eisblume wieder. Eine halbe Drehung für den Exponenten −1, eine Spiegelung an der y-Achse für −2. Die fehlende Null bleibt ausgeschlossen."]
 ]}
],{cover:216});
