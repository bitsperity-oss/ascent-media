import { sequence } from "../../shared/math/stage/sequence.js";
import { ladder } from "../../shared/math/view/powers.js";
import { beaker,strip } from "../../shared/math/view/amount.js";
import { track } from "../../shared/math/core/motion.js";
import { integerPower } from "../../shared/math/models/powers.js";
import { Fraction } from "../../shared/math/core/numbers.js";
import { arrow,group,label,box,line } from "../../shared/math/view/draw.js";
import { proofLines } from "../../shared/math/view/reason.js";

const write=(ctx,p,t,x,y,size=37,color=p.ink)=>label(ctx,t,x,y,{size,color,face:"Fraunces"});
function glasses({ctx,p,m}){
  for(let i=0;i<4;i++){
    const x=140+171*i;
    const k=i===0?1:m.stagger(i-1,7,3,3.8);
    beaker(ctx,p,{x,y:297,w:109,capacity:1.08,unit:225,volume:2**(-i)*k,parts:8,markers:i===0?[0,1]:[],fill:"#237875"});
    group(ctx,{opacity:k},()=>{
      write(ctx,p,(i?"1/"+(2**i):"1")+" l",x,347,34);
      if(i)arrow(ctx,[x-105,179],[x-69,179],p.mark,3,12);
    });
  }
}
function descend({ctx,p,m}){
  const pos=m.at(track([0,3],[6,3],[10,2],[13,2],[17,1],[23,1],[27,0],[32,0],[36,-1],[40,-1],[43,-2],[48,-2],[51,-3]));
  const n=Math.ceil(pos);
  ladder(ctx,p,{cursor:pos,visible:n});
  arrow(ctx,[459,56],[459,346],p.other,4,19);
  write(ctx,p,"÷ 2",602,88,44,p.other);
  write(ctx,p,n===3?"2 · 2 · 2":integerPower(2,n+1)+" ÷ 2",599,174,36);
  line(ctx,[[493,217],[706,217]],p.grid,2.4);
  write(ctx,p,"= "+integerPower(2,n),601,272,46,p.mark);
}
function up({ctx,p,m}){
  const k=m.at(track([0,-3],[4,-3],[9,-2],[13,-1],[18,0],[24,3]));
  const n=Math.floor(k);
  ladder(ctx,p,{cursor:k});
  arrow(ctx,[462,335],[462,58],p.mark,4,18);
  write(ctx,p,"· 2",604,78,46,p.mark);
  for(let j=0;j<8;j++){
    const amount=n===3?1:2**n-j;
    if(amount<=0&&n>=0)continue;
    if(j&&n<0)break;
    const x=494+(j%2)*111,y=139+53*Math.floor(j/2);
    strip(ctx,p,{x,y,unit:99,parts:8,amount:Math.min(1,amount),height:36});
  }
}
function general({ctx,p,m}){
  ladder(ctx,p,{base:"a",value:n=>["1/a³","1/a²","1/a","1","a","a²","a³"][n+3],
    cursor:m.at(track([0,2],[7,1],[14,0],[20,0],[27,-1],[34,-2],[41,-3]))});
  write(ctx,p,"a > 0",584,63,38);
  for(const [i,t] of ["a ÷ a = 1","1 ÷ a = 1/a","a⁻ⁿ = 1/aⁿ"].entries())group(ctx,{opacity:m.stagger(i,12,10,3)},()=>{
    if(i===2)box(ctx,454,290,268,75,p.glow,12);
    write(ctx,p,t,588,139+94*i,34);
  });
}
function exceptions({ctx,p,m}){
  const cursor=m.at(track([0,3],[8,1],[14,0],[19,-1],[23,-2],[26,-2]));
  const base=new Fraction(1,2);
  ladder(ctx,p,{base:"(½)",value:n=>String(integerPower(base,n)),cursor,visible:Math.ceil(cursor)});
  write(ctx,p,"a = 1/2",572,78,37);
  write(ctx,p,"÷ 1/2",572,164,45,p.other);
  arrow(ctx,[573,208],[573,256],p.mark,3.6,15);
  write(ctx,p,"· 2",572,312,51,p.mark);
}
function signs({ctx,p,m}){
  proofLines(ctx,p,m,[[0,"2⁻³ = 1/8","Kehrwert"],[4,"−2³ = −8","Minus davor"],[8,"0⁻³ = 1/0³ ?","Division prüfen"],[14,"1/0","nicht definiert"]],{top:68,gap:83,size:39});
}
sequence([
 {paper:"tide",paint:glasses,lines:[
   [0,"Vier gleich breite Gläser zeigen verschiedene Füllmengen. Der erste Messwert ist ein Liter."],
   [7,"Jeder neue Messwert ist die Hälfte des vorigen. Ein halber Liter, dann ein Viertelliter."],
   [15,"Nach drei Halbierungen haben wir ein Achtel. Wie könnten Potenzen von zwei auch diese Bruchteile beschreiben?"]
 ]},
 {paper:"linen",paint:descend,lines:[
   [24,"Auf einer Leiter steht an jeder Sprosse eine Potenz. Die oberste zeigt zwei hoch drei. Das sind drei Faktoren zwei.","2³ = 2 · 2 · 2 = 8"],
   [32,"Eine Sprosse hinunter bedeutet, dass der Exponent um eins fällt. Wir entfernen einen Faktor zwei durch Division.","2² = 8 : 2 = 4"],
   [40,"Ein weiterer Schritt lässt einen einzigen Faktor übrig. Jetzt kommt die entscheidende Stelle.","2¹ = 4 : 2 = 2"],
   [48,"Die Regel soll auch auf der nächsten Sprosse gelten. Zwei geteilt durch zwei ist eins. Also setzen wir zwei hoch null gleich eins.","2⁰ = 2 : 2 = 1"],
   [57,"Noch eine Sprosse tiefer. Der Exponent wird negativ, der Wert ist weiterhin positiv. Eins geteilt durch zwei ergibt ein Halb.","2⁻¹ = 1/2"],
   [66,"Ein Halb geteilt durch zwei ist ein Viertel. Im Nenner kommt ein weiterer Faktor zwei dazu.","2⁻² = 1/4"],
   [74,"Drei Sprossen unter der Null finden wir unseren letzten Messwert wieder. Der Exponent zählt die Halbierungen mit negativem Vorzeichen.","2⁻³ = 1/8"]
 ]},
 {paper:"meadow",paint:up,lines:[
   [82,"Zur Probe klettern wir zurück. Ein ganzer Streifen steht für einen Liter. Die acht Unterteilungen bleiben immer gleich groß."],
   [90,"Ein Schritt aufwärts verdoppelt die Menge. Zwei Achtel sind ein Viertel. Vier Achtel sind ein Halb."],
   [99,"Drei Schritte über dem Achtel liegt wieder ein Ganzes. Beim Exponenten null steht der Wert eins."],
   [106,"Noch drei Schritte und wir sind oben. Die Sprossen haben gleiche Abstände. Die Zahlenwerte wachsen mit demselben Faktor."]
 ]},
 {paper:"linen",paint:general,lines:[
   [114,"Die Zwei kann durch jede positive Zahl a ersetzt werden. Dann bedeutet jede Sprosse nach unten eine Division durch a."],
   [123,"Von a hoch eins aus erreichen wir a hoch null. Eine positive Zahl geteilt durch sich selbst ist eins.","a⁰ = a/a = 1"],
   [132,"Von dort aus teilen wir immer weiter durch a. Die Faktoren sammeln sich im Nenner."],
   [141,"Zweimal durch a teilen heißt durch a² teilen. Dreimal durch a teilen heißt durch a³ teilen."],
   [150,"Für jede positive ganze Zahl n erhalten wir so den Kehrwert. Der negative Exponent gibt die Richtung auf der Leiter an.","a⁻ⁿ = 1/aⁿ"]
 ]},
 {paper:"clay",paint:exceptions,lines:[
   [158,"Achtung bei einer Basis zwischen null und eins. Probiere ein Halb. Die dritte Potenz ist ein Achtel."],
   [166,"Abwärts teilen wir durch ein Halb. Das entspricht einer Multiplikation mit zwei. Der Wert wird größer."],
   [174,"Wieder liegt bei Exponent null der Wert eins. Bei minus eins erreichen wir die Zwei, bei minus zwei die Vier.","(1/2)⁻² = 4"]
 ]},
 {paper:"linen",paint:signs,lines:[
   [184,"Ein Minus im Exponenten bildet den Kehrwert. Ein Minus vor der Potenz wechselt ihr Vorzeichen."],
   [191,"Die Basis null scheidet für negative Exponenten aus. Der Nenner des Kehrwerts wäre null."],
   [198,"Durch null können wir nicht teilen. Auch null hoch null legen wir hier nicht fest. Für positive Basen trägt die Leiter in beide Richtungen."]
 ]}
],{cover:79});
