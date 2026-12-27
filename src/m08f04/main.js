import { sequence } from "../../shared/math/stage/sequence.js";
import { group,dot,line,label } from "../../shared/math/view/draw.js";
import { mosaic } from "../../shared/math/view/root-tiles.js";
import { proofLines } from "../../shared/math/view/reason.js";
import { slat } from "../../shared/math/material/slat.js";
import { mix } from "../../shared/math/core/numbers.js";
function field({ctx,p,m}){
  const u=3,v=2,unit=89,x=104,y=293;
  mosaic(ctx,p,{x,y,w:u,h:v,unit,mode:"jade",caption:"A",size:49});
  const w=u*unit,h=v*unit;
  line(ctx,[[x,y-h-15],[x+w,y-h-15]],p.ink,3);
  line(ctx,[[x-15,y-h],[x-15,y]],p.ink,3);
  label(ctx,"√a",x+w/2,y-h-48,{size:35,color:p.other});
  label(ctx,"√b",47,y-h/2,{size:34,color:p.mark});
  label(ctx,"a ≥ 0     b ≥ 0",563,83,{size:30,color:p.ink});
  group(ctx,{opacity:m.range(7,12)},()=>label(ctx,"A = √a · √b",563,186,{size:38,color:p.ink}));
  group(ctx,{opacity:m.range(16,21)},()=>label(ctx,"A ≥ 0",563,277,{size:37,color:p.other}));
  group(ctx,{opacity:m.range(23,29)},()=>label(ctx,"A² = ?",380,360,{size:36,color:p.ink}));
}
function pair({ctx,p,m}){
  const k=m.range(7,14),u=m.range(17,21);
  const x=[152,mix(299,446,k),mix(446,299,k),593];
  label(ctx,"A² = (√a · √b) · (√a · √b)",380,56,{size:37,color:p.ink});
  for(const [i,t] of ["√a","√b","√a","√b"].entries()){
    const dy=(i===1?-55:i===2?55:0)*Math.sin(Math.PI*k);
    slat(ctx,x[i],170+dy,t,{w:112,h:66,size:36,tint:i%2?"#ffd1a0":"#b9ebdc"});
  }
  for(const z of [225.5,372.5,519.5])dot(ctx,z,170,4*(1-Math.sin(Math.PI*k)),p.ink);
  for(const [i,c] of [226,520].entries()){
    group(ctx,{opacity:u},()=>{
      line(ctx,[[c-124,225],[c-124,239],[c+124,239],[c+124,225]],p.ink,2.4);
      label(ctx,i?"b":"a",c,276,{size:37,color:i?p.mark:p.other});
    });
  }
  group(ctx,{opacity:m.range(24,28)},()=>label(ctx,"A² = a · b",380,352,{size:38,color:p.ink}));
}
function apply({ctx,p,m}){
  mosaic(ctx,p,{x:58,y:312,w:6,h:6,unit:47,mode:"blue",grid:true});
  for(let i=0;i<6;i++)group(ctx,{opacity:m.stagger(i,.7,1,.65)},()=>{
    line(ctx,[[59+i*47,324],[103+i*47,324]],p.mark,6);
  });
  label(ctx,"6 · √2",199,363,{size:31,color:p.ink});
  proofLines(ctx,p,m,[
    [-2,"√72"],[6,"= √(36 · 2)"],[13,"= √36 · √2"],[20,"= 6 · √2"]
  ],{left:404,right:724,top:65,gap:81,size:38});
}
sequence([
 {paper:"linen",paint:field,lines:[
   [0,"Stell dir ein Rechteck vor. Die Maßzahlen der Seiten heißen Wurzel aus a und Wurzel aus b. Beide Zahlen unter den Wurzeln sind nichtnegativ."],
   [9,"A steht für die Maßzahl des Flächeninhalts bei einer festen Längeneinheit. Wir multiplizieren beide Seitenlängen."],
   [17,"A ist also nichtnegativ. Das ist gleich wichtig. Welcher einzelne Wurzelterm könnte denselben Wert haben?"],
   [25,"Dazu quadrieren wir die Zahl A. Wir rechnen mit den Maßzahlen. Die Fläche selbst bleibt das gezeichnete Rechteck."]
 ]},
 {paper:"tide",paint:pair,lines:[
   [34,"Das Produkt mit sich selbst multiplizieren ergibt vier Faktoren. Jede Wurzel kommt genau zweimal vor."],
   [41,"Wir dürfen die Reihenfolge der Faktoren vertauschen. So stehen gleiche Wurzeln nebeneinander."],
   [51,"Wurzel aus a mal Wurzel aus a ergibt wieder a. Dasselbe gilt für b. Das ist genau die Definition der Quadratwurzel."],
   [59,"Damit kennen wir das Quadrat der Maßzahl. A zum Quadrat ist a mal b."]
 ]},
 {paper:"linen",paint:({ctx,p,m})=>proofLines(ctx,p,m,[
    [-1,"A = √a · √b","Ausgangspunkt"],
    [6,"A² = ab","Quadrat"],
    [13,"A ≥ 0","Vorzeichen"],
    [19,"A = √(ab)","eindeutig"],
    [27,"√a · √b = √(ab)","a, b ≥ 0"]
  ],{top:48,size:38}),lines:[
   [67,"Nun kommt der Schluss. Das Quadrat von A kennen wir. Reicht das allein schon?"],
   [74,"Zu einem positiven Quadrat gehören zwei mögliche reelle Zahlen, eine positive und eine negative."],
   [80,"Doch beide Faktoren von A sind Quadratwurzeln. Ihr Produkt kann nicht negativ sein."],
   [86,"Diese beiden Eigenschaften kennzeichnen genau die nichtnegative Wurzel aus dem Produkt a mal b."],
   [94,"Ist eine Zahl null, ist auch das Produkt null. Das Rechteck schrumpft zur Strecke oder zum Punkt. Die Formel bleibt gültig."],
   [102,"Bei einer negativen Zahl unter einer einzelnen Quadratwurzel wäre schon der Ausgangsausdruck über den reellen Zahlen nicht definiert."]
 ]},
 {paper:"meadow",paint:apply,lines:[
   [111,"Zurück zu den sechs Reihen mit je sechs Fliesen. Wir können die eben bewiesene Regel auch von rechts nach links lesen."],
   [117,"Zerlege zweiundsiebzig in die Quadratzahl sechsunddreißig und den Faktor zwei."],
   [124,"Beide Faktoren sind positiv. Ihre Wurzeln dürfen einzeln gezogen und anschließend multipliziert werden."],
   [131,"Die erste Wurzel ist sechs. Die zweite bleibt stehen. Das erklärt den kurzen Ausdruck aus der Mosaikaufgabe.","√72 = 6√2"]
 ]}
],{cover:56});
