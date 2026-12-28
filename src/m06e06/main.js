import { sequence } from "../../shared/math/stage/sequence.js";
import { halfCloth } from "../../shared/math/material/half-cloth.js";
import { fieldProduct } from "../../shared/math/models/field-product.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { columnPaper } from "../../shared/math/view/column-paper.js";
import { notation,frac } from "../../shared/math/view/notation.js";

const cloth=halfCloth(),q=fieldProduct([100,25],[1,1,1,1]);
const green="#143b33",ivory="#fff5da";
function measure({ctx,m,p,index}){
  const t=m.t;
  const {x,y,s}=cloth(ctx,{column:m.range(8.7,12.7),row:m.range(17.2,21.2),square:m.range(25,27),
    extend:m.range(34,38),fine:m.range(46.3,49.5)-m.range(96,99),
    parts:Array.from({length:4},(_,i)=>m.stagger(3-i,2.35,108.2,2.1))});
  const plaque=(u,v,w,text)=>{
    box(ctx,u-w/2,v-19,w,38,green,5);
    label(ctx,text,u,v,{size:29,color:ivory,weight:570,max:w-10});
  };
  const full=t<34||t>=117.6;
  plaque(x+s*(full?.5:.625),27,188,full?"1 m":"1,25 m");
  group(ctx,{x:26,y:y+(t<34?150:t>=117.6?75:60),angle:-Math.PI/2},
    ()=>plaque(0,0,124,t<34?"1 m":t>=117.6?"0,5 m":"0,4 m"));
  const head=["ein Quadratmeter","zehn Spalten","zehn Reihen","ein kleines Quadrat","unser Tuch",
    "andere Einteilung","ein feines Rechteck","vier Reihen","Einer und Zehner","Hunderter",
    "der Stellenwert","500 Tausendstel","vier Stücke","eine neue Reihe","genau die Hälfte"][index];
  box(ctx,451,31,293,334,ivory,13,green);
  label(ctx,head,597,66,{size:30,max:267,color:green,weight:590});
  if(t>=62&&t<88){
    const digits=[0,0,5].map((n,i)=>t>=[72,76,81][i]?n:null);
    columnPaper(ctx,p,{x:691,pitch:61,cols:3,top:98,height:243,rows:[
      {values:[null,t>=72?2:null,t>=76?1:null],y:117,size:31,color:p.mark},
      {values:[5,2,1],y:167,size:44},{values:[4],sign:"·",y:223,size:44},
      {values:digits,y:304,size:50,color:p.mark}
    ],lines:[261]});
  }else{
    const rows=[
      ["1 m · 1 m","1 m²"],["1 : 10","0,1 m"],["10 · 10","100 Quadrate"],
      ["0,1 · 0,1","0,01 m²"],["1,25 · 0,4","? m²"],["125 Spalten","4 Reihen"],
      [[frac(1,100),"·",frac(1,10)],"0,001 m²"],
      null,null,null,[[frac(125,100),"·",frac(4,10)],frac(q.total,1000)],
      ["0,500 m²","0,5 m²"],["4 · 0,25 m","1 m"],["1 m · 0,1 m","0,1 m²"],["5 von 10","0,5 m²"]
    ][index];
    notation(ctx,p,rows[0],597,165,{size:39,width:256,height:88});
    line(ctx,[[480,228],[717,228]],p.grid,2);
    notation(ctx,p,rows[1],597,295,{size:43,width:251,height:86,ink:p.mark});
  }
}
sequence([{paint:measure,paper:"linen",lines:[
  [0,"Die helle Unterlage ist ein Quadrat. Sie ist einen Meter lang und einen Meter breit. Ihre Fläche ist ein Quadratmeter."],
  [8,"Teile die obere Kante in zehn gleiche Strecken. Jede davon misst einen Zehntelmeter. Aus dem Quadrat werden zehn Streifen."],
  [17,"Teile auch die linke Kante in zehn gleiche Strecken. Jetzt entstehen zehn Reihen mit je zehn kleinen Quadraten."],
  [25,"Das goldene Quadrat misst 0,1 Meter mal 0,1 Meter. Es ist eines von hundert. Seine Fläche ist ein Hundertstel Quadratmeter.","0,1 m · 0,1 m = 0,01 m²"],
  [34,"Unser grüngoldenes Tuch ragt rechts etwas über die Unterlage. Es misst 1,25 Meter mal 0,4 Meter. Wie groß ist seine Fläche?"],
  [44,"Zähle die Länge in Hundertstelmetern, die Breite in Zehntelmetern. So bekommen wir 125 schmale Spalten und vier Reihen."],
  [53,"Ein Rechteck ist jetzt 1/100 Meter lang und 1/10 Meter breit. In den ganzen Quadratmeter passen tausend davon.","1/100 · 1/10 = 1/1000"],
  [62,"Rechne auf dem Papier zuerst mit den Anzahlen. Vier Reihen mit je 125 kleinen Rechtecken. Beginne rechts."],
  [70,"Viermal fünf sind zwanzig. Schreibe null und übertrage zwei Zehner. Viermal zwei Zehner plus zwei Zehner sind zehn Zehner."],
  [80,"Schreibe wieder null. Übertrage einen Hunderter. Vier Hunderter und einer dazu ergeben fünf. Also 500 Rechtecke.","125 · 4 = 500"],
  [88,"Zwei Stellen nach dem Komma beim ersten Faktor und eine beim zweiten. Deshalb ist die Einheit des Ergebnisses ein Tausendstel.","100 · 10 = 1000"],
  [96,"500 Tausendstel sind 0,500. Die beiden Endnullen können weg. Bleibt ein halber Quadratmeter. Prüfen wir das am Tuch.","1,25 m · 0,4 m = 0,500 m²"],
  [105,"Zerschneide nur den goldenen Überstand in vier Stücke. Jedes ist einen Viertelmeter lang und einen Zehntelmeter breit."],
  [113,"Leg sie nebeneinander unter den grünen Teil. Vier Viertelmeter füllen genau eine ganze Reihe."],
  [120,"Das Tuch bedeckt jetzt fünf von zehn Reihen. Keine Lücke, keine Überlappung. Das ist genau ein halber Quadratmeter.","1 m · 0,5 m = 0,5 m²"]
]}],{cover:118});
