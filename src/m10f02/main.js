import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line } from "../../shared/math/view/draw.js";
import { fractionGap } from "../../shared/math/view/fraction-gap.js";
import { chain } from "../../shared/math/view/sequence.js";
import { book } from "../../shared/math/view/book.js";
import { filling } from "../../shared/math/models/iteration.js";
import { notation,pow,sub,frac,tint,parens } from "../../shared/math/view/notation.js";
import { decimal } from "../../shared/math/view/plot.js";

const law=filling(20,.25),row=law.law.start(4);
const B=i=>row.term(i).number(),gap=i=>20-B(i),series=[0,1,2,3];
const b=i=>sub("B",i),l=i=>sub("L",i);
const diff=["K","−",b("n")];
function glass(i){
  return ({ctx,p,m})=>{
    const current=B(i),next=B(i+1),t=m.range(i?6:18,i?11:24);
    const color=p.mark;
    fractionGap(ctx,p,{capacity:20,previous:current,progress:t,markers:[0,current,20],
      opacity:m.range(i?0:8,i?2:12)});
    label(ctx,"Schritt "+(i+1),551,51,{size:31,color:p.ink,face:"Fraunces"});
    const rows=[
      ["20","−",decimal(current),"=",decimal(gap(i))],
      [frac(1,4),"·",decimal(gap(i)),"=",decimal(next-current)],
      [decimal(current),"+",decimal(next-current),"=",decimal(next)]];
    [i?1:m.range(7,11),i?m.range(3,5):m.range(14,18),t].forEach((opacity,j)=>group(ctx,{opacity},()=>{
      notation(ctx,p,rows[j],547,125+j*99,{size:36,ink:j===0?color:j===1?p.other:p.ink,width:314});
    }));
    if(!i&&m.t<8)label(ctx,"Wächst die Lücke mit?",545,202,{size:29,color:p.mark,max:335,face:"Fraunces"});
  };
}
function balances({ctx,p,m}){
  const first=["n","Inhalt B","Lücke L","Nächster Zufluss"];
  const rows=series.map(i=>[i,decimal(B(i)),decimal(gap(i)),decimal(gap(i)/4)]);
  book(ctx,p,[first,...rows],{weights:[.55,1.3,1.35,2.1],y:33,h:66,size:30,
    color:(i,j)=>i&&j===2?p.mark:null,active:(i,j)=>i===4&&m.t>=6&&j>=1,show:(i,j)=>i===4?m.stagger(j,.65,4,1):1});
}
function linesOf(items,start=0,every=8){
  return ({ctx,p,m})=>items(p).forEach((t,i)=>{
    const step=384/items(p).length;
    group(ctx,{opacity:i||start?m.stagger(i,every,start,1.65):1},()=>{
      notation(ctx,p,t,380,8+step*(.5+i),{width:685,size:40,height:step-5});
    });
  });
}
const rule=linesOf(p=>[
 [tint(b("n"),p.other)," + ",tint(l("n"),p.mark),"=","K"],
 [tint(l("n"),p.mark),"=",diff],
 [b("n + 1"),"=",tint(b("n"),p.other),"+",frac(1,4),tint(parens(diff),p.mark)]
],0,9);
const derive=linesOf(p=>[
 [l("n + 1"),"=","K","−",b("n + 1")],
 ["=","K","−",parens([b("n"),"+","0,25",l("n")])],
 ["=",tint(parens(diff),p.mark),"−","0,25",l("n")],
 ["=","0,75","·",tint(l("n"),p.mark)]
],0,8);
function parallel({ctx,p,m}){
  for(const [i,fn] of [B,gap].entries()){
    const color=i?p.mark:p.other;
    const show=k=>!k?1:m.stagger(k-1,4,i?5:1,1.4);
    chain(ctx,p,series.map(fn),{y:73+191*i,show,name:i?"L":"B",r:47,ink:color,
      link:k=>i?"· 0,75":"+ "+decimal(B(k)-B(k-1))});
  }
  line(ctx,[[42,185],[720,185]],p.grid,2.8);
}
const direct=linesOf(p=>[
 [l("n"),"=",tint(l(0),p.mark),"·",pow("0,75","n")],
 [b("n"),"=","K","−",tint(parens(["K","−",b(0)]),p.mark),"·",pow("0,75","n")],
 [b("n"),"=",20,"−",16,"·",pow("0,75","n")],
 [b(2),"=",20,"−",16,"·",pow("0,75",2),"=",11]
],0,7);
function end({ctx,p,m}){
  const n=Math.round(24*m.range(0,12));
  fractionGap(ctx,p,{capacity:20,previous:B(n),markers:[0,20],opacity:0});
  label(ctx,"Schritt "+n,506,46,{size:33,color:p.ink,face:"Fraunces"});
  const text=(tag,v,y,color)=>{
    const symbol=Math.abs(v-Number(v.toFixed(3)))>1e-10?"≈":"=";
    notation(ctx,p,[tag,symbol,decimal(v,3),"l"],508,y,{size:32,width:369,ink:color});
  };
  text(b(n),B(n),131,p.other);text(l(n),gap(n),215,p.mark);
  group(ctx,{opacity:m.range(14,16)},()=>notation(ctx,p,["20 + 0,25",parens("20 − 20"),"= 20"],501,327,{width:427,size:31}));
}
sequence([
 {paint:glass(0),paper:"tide",lines:[
  [0,"Am Glas steht die Frage vom Weiher. Wenn der Inhalt wächst, wächst dann auch die Lücke? Das Glas fasst zwanzig Liter und enthält vier."],
  [9,"Vier Liter Wasser lassen sechzehn Liter frei. Die Höhe des freien Raums ist proportional zu seinem Volumen, denn das Glas hat überall den gleichen Querschnitt."],
  [18,"Wir füllen genau ein Viertel des noch freien Volumens nach. Ein Viertel von sechzehn sind vier Liter."],
  [26,"Jetzt stehen acht Liter im Glas. Beim ersten Schritt hat sich der Inhalt verdoppelt. Wird er sich wieder verdoppeln?"]
 ]},
 {paint:glass(1),paper:"linen",lines:[
  [36,"Miss die Lücke neu. Nach dem ersten Schritt sind es noch zwölf Liter."],
  [44,"Ein Viertel von zwölf ergibt drei. Das ist der neue Zufluss. Der Inhalt steigt von acht auf elf Liter."],
  [53,"Wir haben dieselbe Regel benutzt und eine andere Menge eingefüllt. Die Bezugsgröße ändert sich bei jedem Schritt."]
 ]},
 {paint:balances,paper:"meadow",lines:[
  [62,"Lies jede Zeile als Momentaufnahme in Litern. Der Zufluss rechts führt zum Inhalt der nächsten Zeile."],
  [71,"Neun Liter sind nach dem zweiten Schritt frei. Ein Viertel davon ergibt 2,25 Liter. Dann stehen 13,25 Liter im Glas."],
  [81,"Der Inhalt wächst, die Lücke schrumpft. Ihre Summe bleibt in jeder Zeile zwanzig. Diese feste Zahl nennen wir K wie Kapazität."]
 ]},
 {paint:rule,paper:"dusk",lines:[
  [91,"Sei B mit Index n der Bestand nach n Schritten. L mit demselben Index ist die Lücke. Beide zusammen ergeben K."],
  [100,"Ziehe den Bestand von K ab. Dieser Unterschied ist die Menge, von der wir ein Viertel nehmen."],
  [109,"Zum bisherigen Bestand kommt dieses Viertel hinzu. Weil wir den neuen Bestand aus dem vorigen berechnen, heißt die Regel rekursiv."],
  [119,"Damit die Rechnung starten kann, fehlt noch der Anfangsbestand. Wir kennen ihn mit vier Litern.","B₀ = 4 l     K = 20 l"]
 ]},
 {paint:derive,paper:"linen",lines:[
  [128,"Lässt sich die neue Lücke direkt aus der alten bestimmen? Schreibe zuerst Kapazität minus neuen Bestand."],
  [136,"Ersetze den neuen Bestand durch den alten plus ein Viertel der alten Lücke."],
  [144,"Das Minus vor der Klammer zieht beide Beiträge ab. Die ersten beiden Terme ergeben wieder die alte Lücke."],
  [152,"Von der ganzen Lücke geht ein Viertel weg. Drei Viertel bleiben. Ihre Folge ist also geometrisch."],
  [161,"Die 75 Prozent beziehen sich auf das freie Volumen. Beim Inhalt gibt es hier keinen einheitlichen Wachstumsfaktor."]
 ]},
 {paint:parallel,paper:"tide",lines:[
  [170,"Vergleiche die oberen Pfeile. Wir addieren erst vier, dann drei, dann 2,25."],
  [179,"Unten brauchen wir jedes Mal nur mit 0,75 zu multiplizieren. Darin steckt die Abkürzung für viele Schritte."],
  [188,"Nach n Schritten hat der Anfangsabstand den Faktor 0,75 genau n Mal erhalten."]
 ]},
 {paint:direct,paper:"linen",lines:[
  [197,"Die n gleichen Faktoren werden zu einer Potenz. Die Anfangslücke ist K minus Anfangsbestand."],
  [205,"Ziehen wir die Lücke wieder von der Kapazität ab, erhalten wir eine direkte Formel für den Bestand."],
  [213,"Bei unserem Glas sind K gleich zwanzig und die Anfangslücke gleich sechzehn. Die Werte stehen in Litern."],
  [221,"Setze zur Probe zwei Schritte ein. Von sechzehn bleiben neun Liter Lücke. Es sind also elf Liter im Glas."]
 ]},
 {paint:end,paper:"tide",lines:[
  [230,"Die Lücke schrumpft unter jede positive Marke. Nach endlich vielen Schritten ist die Potenz allerdings noch positiv."],
  [239,"Selbst wenn das Bild schon voll aussieht, fehlt etwas. Bei Start unter zwanzig Litern erreicht dieses Modell die Grenze nie ganz."],
  [248,"Bei genau zwanzig Litern bliebe der Inhalt gleich. So einen Wert nennen wir Fixpunkt. Wo liegt er im Diagramm der Schrittregel?"]
 ]}
],{cover:48});
