import { sequence } from "../../shared/math/stage/sequence.js";
import { balance,weight } from "../../shared/math/view/balance.js";
import { label,box,line,group,arrow } from "../../shared/math/view/draw.js";
import { derivation,proofLines } from "../../shared/math/view/reason.js";
import { Fraction,mix } from "../../shared/math/core/numbers.js";
import { linear } from "../../shared/math/models/linear.js";

const start=linear("3x+2","=","14");
const without=start.add("-2");
const solved=without.scale(new Fraction(1,3));
const x=solved.solution.bound.number();
function load(ctx,side,m){
  const u=m.range(28,35),v=m.range(36,39);
  const a=m.range(47,54);
  for(let i=0;i<3;i++){
    const dx=mix((i-1)*42-37,(i-1)*60,v);
    group(ctx,{opacity:i===1?1:1-a},()=>{
      if(side) {
        for(let j=0;j<x;j++){
          box(ctx,dx-16,-23-j*23,32,22,"#eeb24c",3,"#815320");
          label(ctx,"1",dx,-12-j*23,{size:19,color:"#3d220a"});
        }
      } else weight(ctx,dx,0,{w:40,h:56,text:"x",shade:"jade"});
    });
  }
  for(const dx of [45,82]){
    group(ctx,{opacity:1-u,y:-154*u},()=>{
      box(ctx,dx-16,-23,32,22,"#eeb24c",3,"#815320");
      label(ctx,"1",dx,-12,{size:19,color:"#3d220a"});
    });
  }
}
function weigh({ctx,p,m,index}){
  balance(ctx,{arm:216,drop:167,base:307,y:72,left:c=>load(c,false,m),right:c=>load(c,true,m)});
  const a=index<3?"3x + 2 = 14":index===3?"−2 auf jeder Seite":index<6?"3x = 12":"x = "+x;
  label(ctx,a,380,360,{size:39,face:"Fraunces",color:p.ink});
}
function layers({ctx,p,m,index}){
  const rows=["3x + 2 = 14","3x = 12","x = 4"];
  const reverse=index>=3;
  for(let j=0;j<3;j++){
    const y=70+j*132;
    group(ctx,{opacity:m.stagger(j,8,0,1.2)},()=>{
      box(ctx,143,y-37,474,74,p.soft,17);
      label(ctx,rows[j],380,y,{size:39,color:p.ink,face:"Fraunces"});
    });
    if(!j)continue;
    group(ctx,{opacity:m.range(j*8-2,j*8)},()=>{
      arrow(ctx,[275,y-92],[275,y-43],p.other,3,13);
      label(ctx,j===1?"− 2":": 3",232,y-66,{size:28,color:p.other});
    });
    if(reverse)group(ctx,{opacity:m.stagger(2-j,4,24,1.5)},()=>{
      arrow(ctx,[486,y-43],[486,y-92],p.mark,3,13);
      label(ctx,j===1?"+ 2":"· 3",536,y-66,{size:28,color:p.mark});
    });
  }
}
function substitute({ctx,p,m,index}){
  const seen=index>=2;
  for(const [i,n] of [x,x+1].entries()){
    const origin=i?553:207;
    if(i&&!seen)continue;
    const valid=start.test(n);
    const ok=i?m.range(21,23):m.range(6,9);
    label(ctx,"x = "+n,origin,55,{size:39,color:p.ink});
    label(ctx,"3 · "+n+" + 2",origin,137,{size:37,color:p.other});
    label(ctx,"= "+(3*n)+" + 2",origin,203,{size:35,color:p.other});
    group(ctx,{opacity:ok},()=>{
      box(ctx,origin-128,266,256,80,valid?p.soft:p.glow,19);
      label(ctx,(3*n+2)+(valid?" = ":" ≠ ")+"14",origin,306,{size:37,color:p.ink});
    });
  }
  if(seen)line(ctx,[[380,31],[380,362]],p.grid,3);
}
function collapsed({ctx,p,m,index}){
  for(const [i,n] of [4,5].entries()){
    const x=i?550:210;
    label(ctx,"x = "+n,x,49,{size:33,color:p.ink});
    const v=3*n+2;
    label(ctx,v+(v===14?" = ":" ≠ ")+"14",x,114,{size:39,color:i?p.mark:p.other});
    group(ctx,{opacity:m.range(4,8)},()=>{
      arrow(ctx,[x,152],[x,228],p.ink,3,12);
      label(ctx,"· 0",x+47,187,{size:30,color:p.mark});
    });
    group(ctx,{opacity:m.range(9,12)},()=>{
      box(ctx,x-130,243,260,75,p.soft,16);
      label(ctx,"0 = 0",x,281,{size:42,color:p.ink});
    });
  }
  if(index>=2)label(ctx,"Aus 0 = 0 folgt kein bestimmtes x.",380,362,{size:29,color:p.mark});
}
sequence([
 {paint:weigh,paper:"linen",lines:[
  [0,"Drei gleich schwere grüne Päckchen. Jedes hat die unbekannte Masse x. In Gold liegen links noch zwei Einheitsgewichte."],
  [10,"Rechts zählen wir drei Stapel zu vier und zwei einzelne. Zusammen vierzehn. Die Schalen selbst sind gleich schwer."],
  [20,"Das Gleichheitszeichen sagt, dass beide Seiten denselben Wert haben. Die Frage ist, für welches x das stimmt.","3x + 2 = 14"],
  [28,"Nimm auf beiden Seiten zwei Einheiten weg. Wer links und rechts gleich viel abzieht, erhält das Gleichgewicht."],
  [36,"Drei gleiche Päckchen wiegen zusammen zwölf Einheiten. Teile die Ladung jeder Schale in drei gleich schwere Gruppen.","3x = 12"],
  [45,"Vergleiche je eine Gruppe. Links ein Päckchen, rechts ein Stapel aus vier Gewichten."],
  [55,"Damit wiegt ein Päckchen vier Einheiten. Beide Seiten wurden durch dieselbe Zahl geteilt.","x = 4"]
 ]},
 {paint:layers,paper:"dusk",lines:[
  [64,"Nun schreiben wir das Bild als Folge von Gleichungen. Die blauen Pfeile gelten jeweils für die komplette linke und die komplette rechte Seite."],
  [72,"Oben verschwindet das zusätzliche Paar. Auf der rechten Seite werden aus vierzehn zwölf."],
  [80,"Teile die drei Päckchen und die zwölf Einheiten durch drei. Übrig bleibt eine Aussage über ein einziges x."],
  [88,"Geht es zurück? Multipliziere beide Seiten mit drei. Addiere dann wieder zwei auf beiden Seiten."],
  [98,"Jeder Schritt lässt sich umkehren. Genau deshalb sind die Lösungsmengen gleich. Solche Schritte heißen Äquivalenzumformungen.","⇔   gilt in beiden Richtungen"]
 ]},
 {paint:substitute,paper:"meadow",lines:[
  [109,"Zur Probe setzen wir vier in die erste Gleichung ein. Rechne links zuerst das Produkt aus."],
  [117,"Dreimal vier plus zwei ergibt vierzehn. Das stimmt mit rechts überein. Vier ist also wirklich eine Lösung."],
  [127,"Und fünf? Dreimal fünf plus zwei ergibt siebzehn. Der Wert fünf erfüllt die Gleichung nicht."],
  [136,"Die Probe bestätigt die vier. Dass keine weitere Zahl passt, wissen wir aus der umkehrbaren Rechnung bis x gleich vier."]
 ]},
 {paint:collapsed,paper:"night",lines:[
  [147,"Ein scheinbar erlaubter Schritt. Multiplizieren wir auf beiden Seiten mit null. Was geschieht mit der richtigen und der falschen Probe?"],
  [157,"Links wird aus vierzehn null. Daneben wird auch aus siebzehn null. Beide Male steht am Ende eine wahre Aussage.","0 · (3x + 2) = 0 · 14"],
  [167,"Jede Zahl erfüllt die neue Gleichung. Von ihr kommen wir nicht mehr zurück. Teilen durch null ist nicht definiert."],
  [176,"Gleiches tun genügt also nicht. Bei einer Multiplikation müssen wir wissen, dass der Faktor nicht null sein kann.","Gleiche Lösungsmenge ⇔ beide Richtungen gelten"]
 ]},
 {paper:"tide",paint:({ctx,p,m})=>proofLines(ctx,p,m,[
   [0,"5x + 1 = 2x + 13","Start"],
   [6,"3x + 1 = 13","beidseits − 2x"],
   [13,"3x = 12","beidseits − 1"],
   [16,"x = 4","beidseits : 3"],
   [23,"21 = 21","Probe"]
 ]),lines:[
  [187,"Auch wenn auf beiden Seiten ein x steht, hilft die Idee. Links sind fünf Päckchen, rechts zwei."],
  [194,"Ziehe auf beiden Seiten zwei Päckchen ab. Das ist immer umkehrbar. Man kann dieselben zwei Päckchen wieder hinzufügen."],
  [201,"Dann noch die eine Einheit weg und durch drei teilen. Wieder erhalten wir vier."],
  [210,"In der ersten Zeile ergeben fünfmal vier plus eins und zweimal vier plus dreizehn beide 21."]
 ]},
 {paint:({ctx,p,m})=>derivation(ctx,p,m,[
   [0,[["a","3x + 2"],["b","=","mark"],["c","14"]],"Eine Frage an die unbekannte Zahl"],
   [8,[["a","x = 4"],["b","⇔","mark"],["c","3x + 2 = 14"]],"Dieselben Lösungen in beiden Richtungen"]
 ]),paper:"linen",lines:[
  [220,"Bei einer Waage sind Massen positiv. Eine Gleichung kann auch für negative Zahlen gelten. Was bleibt, ist die Idee der Umkehrbarkeit."],
  [229,"Das Gleichheitszeichen vergleicht Werte. Der Doppelpfeil verbindet zwei Aussagen, die für genau dieselben x gelten.","=   zwischen Werten     ·     ⇔   zwischen Aussagen"]
 ]}
],{cover:20});
