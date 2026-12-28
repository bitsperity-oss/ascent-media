import { sequence } from "../../shared/math/stage/sequence.js";
import { fieldProduct } from "../../shared/math/models/field-product.js";
import { cutBed } from "../../shared/math/scenes/cut-bed.js";
import { columnPaper } from "../../shared/math/view/column-paper.js";
import { box,label,line,group } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const field=fieldProduct([20,3],[10,4]);
const draw=cutBed(field,{unit:17});
const [large,small]=field.rows;
const row=n=>[...String(n)].reverse().map(Number);
function paint({ctx,p,m}){
  const t=m.t;
  const gapY=15*(m.range(23.3,25.9)-m.range(146.2,149.2));
  const gapX=14*(m.range(40.6,43.2)-m.range(135.7,138.3));
  const low=t>=31&&t<73,high=t>=73&&t<107;
  const light=k=>low?k>=2:high?k<2:true;
  const reveal=[83,88.3,56.9,48.7];
  const labels=field.parts.map(({n},k)=>t>=reveal[k]&&t<135.7?n:null);
  draw(ctx,p,{x:61,y:77,gapY,gapX,labels,
    focus:k=>k===3&&t>=44&&t<56||k===2&&t>=56&&t<64||
      k===0&&t>=81&&t<88||k===1&&t>=88&&t<96,
    opacity:k=>light(k)?1:.28});
  const message=t<23?"eine Pflanze je Platz":t<40?"14 = 10 + 4":t<48?"23 = 20 + 3":
    t<64?"4 Reihen":t<73?"4 · 23":t<81?"10 Reihen":t<107?"10 · 23":t<146?"14 Reihen":"322 Pflanzen";
  label(ctx,message,260,365,{size:31,color:p.ink,max:410});
  const pitch=53;
  const a=t>=70.7?row(small):t>=65.1?[2]:[];
  const result=row(field.total).map((d,i)=>t>=[116.3,118.2,120][i]?d:null);
  box(ctx,486,21,261,356,"#f7e6bf",17,"#936233");
  label(ctx,"23 · 14",619,65,{size:47,color:p.ink});
  line(ctx,[[508,104],[726,104]],p.ink,3.3);
  const shift=m.range(96.7,99.9);
  columnPaper(ctx,p,{x:697,top:117,pitch,height:241,
    active:t>=99.9&&t<107?0:-1,cols:3,rows:[
      {values:a,y:156,size:43,color:low?p.mark:p.ink},
      {values:shift===1?row(large):[],y:233,size:43,sign:t>=107?"+":null,color:high?p.mark:p.ink},
      {values:result,y:324,size:47,color:p.mark}
    ],lines:t>=107?[275]:[]});
  if(shift>0&&shift<1)group(ctx,{opacity:m.range(96.7,97.3)},()=>{
    for(const [k,d] of row(field.width).entries())
      label(ctx,d,697-pitch*(k+mix(0,1,shift)),233,{size:43,color:p.mark,weight:550});
  });
}
sequence([{paint,paper:"linen",lines:[
  [0,"Für jede Pflanze brauchst du ein Schild. Wie viele Schilder bestellst du? Fang mit einer einzigen Reihe an."],
  [8,"Quer durch das Feld stehen 23 Pflanzen nebeneinander. Von oben nach unten zählst du 14 solche Reihen.","23 · 14"],
  [16,"Du könntest vierzehnmal 23 addieren. Wir teilen das Feld so, dass zwei Rechnungen reichen."],
  [23,"Zwischen der zehnten und elften Reihe öffnet sich ein Weg. Oben bleiben zehn Reihen, unten vier.","23 · 14 = 23 · 10 + 23 · 4"],
  [31,"In der Rechnung rechts fangen wir mit der 4 von 14 an. Sie gehört zu den vier Reihen unten."],
  [40,"Auch die lange Seite lässt sich teilen. Von den 23 Plätzen liegen 20 links und drei rechts vom zweiten Weg."],
  [48,"Die kleine Ecke rechts unten hat drei Pflanzen in jeder der vier Reihen.","4 · 3 = 12"],
  [56,"Links daneben kommen viermal 20 dazu. Das sind acht Zehner.","4 · 20 = 80"],
  [64,"Die zwölf von eben sind ein Zehner und zwei Einer. Die 2 schreiben wir rechts hin. Der Zehner kommt zu den acht dazu.","80 + 12 = 92"],
  [73,"Jetzt zählt der obere Teil. Die 1 in 14 steht an der Zehnerstelle. Sie meint alle zehn Reihen."],
  [81,"Links oben sind es zehnmal 20, rechts daneben zehnmal drei. Das ergibt zusammen 23 Zehner.","200 + 30 = 230"],
  [90,"Wo gehört die 3 hin? Sie steht für drei Zehner. Also muss sie genau unter die 9."],
  [96,"Beide Ziffern rücken um eine Stelle nach links. Den leeren Einerplatz schreiben wir hier mit einer Null aus.","23 · 10 = 230"],
  [107,"Was wäre ohne die Verschiebung? 23 in der zweiten Zeile würde nur eine der zehn oberen Reihen mitzählen."],
  [115,"Jetzt addieren wir die Teilprodukte. Neun und drei Zehner geben zwölf Zehner. Das ist ein Hunderter mehr und zwei Zehner bleiben.","92 + 230 = 322"],
  [125,"Jeder Pflanzplatz kommt genau einmal vor. Zeig im Feld, welche beiden Teile in der 92 stecken."],
  [135,"Der senkrechte Weg schließt sich. Unten siehst du die vier Reihen für die 92. Die 230 liegen oberhalb des langen Weges."],
  [146,"Das Feld ist wieder ganz. Die beiden Zeilen deiner Rechnung gehören zusammen. Bestelle 322 Schilder.","23 · 14 = 322"]
]}],{cover:64});
