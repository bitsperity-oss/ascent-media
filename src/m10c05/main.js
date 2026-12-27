import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { wave } from "../../shared/math/models/wave.js";
import { orbitPoint,wavePlot,waveWindow } from "../../shared/math/view/wave.js";
import { plane } from "../../shared/math/models/plane.js";
import { polar } from "../../shared/math/models/rotation.js";
import { millwheel } from "../../shared/math/material/wheel.js";
import { group,label,line,dot,arrow } from "../../shared/math/view/draw.js";
import { components } from "../../shared/math/view/components.js";
import { notation,tint,frac } from "../../shared/math/view/notation.js";

const pi=Math.PI,a=pi/6,b=pi/4,c=[187,195],r=138;
const wheel=millwheel(),g=plane([-1,1],[-1,1],[49,57,276,276]);
function paths({ctx,p,m}){
  const u=m.range(1,6),v=m.range(10,16),angle=b*u+a*v;
  group(ctx,{opacity:1-m.range(16,23)},()=>wheel(ctx,...c,r,angle));
  for(const [i,t] of [0,b,angle].entries()){
    const P=orbitPoint(c,r,t);
    line(ctx,[c,P],i===2?p.mark:p.ink,i===2?5:3,i===2?[]:[7,7]);
    dot(ctx,...P,7,i===2?p.mark:p.ink,p.paper,2.4);
  }
  for(const [i,text] of ["β = 45°","α = 30°","α + β = 75°"].entries()){
    group(ctx,{opacity:[u,v,m.range(16,21)][i]},()=>label(ctx,text,555,97+i*101,{size:41,color:i===2?p.mark:p.ink}));
  }
}
function axes(ctx,p){
  dot(ctx,...c,r,p.grid,p.ink+"88",2);
  arrow(ctx,g.point(-1.1,0),g.point(1.17,0),p.ink,1.9,10);
  arrow(ctx,g.point(0,-1.1),g.point(0,1.17),p.ink,1.9,10);
}
function basis({ctx,p,m}){
  axes(ctx,p);
  const t=m.range(7,14)*a;
  arrow(ctx,c,orbitPoint(c,r,t),p.other,6,18);
  arrow(ctx,c,orbitPoint(c,r,t+pi/2),p.mark,6,18);
  const q=m.range(22,28);
  group(ctx,{opacity:Math.sin(q*pi)},()=>{
    const P=orbitPoint(c,r,t+q*pi/2);
    arrow(ctx,c,P,p.ink,4,14);
  });
  const x=m.t<7?"(1 | 0)":"(cos α | sin α)",y=m.t<7?"(0 | 1)":"(−sin α | cos α)";
  for(const [i,t] of ["erste Richtung","zweite Richtung"].entries()){
    const color=i?p.mark:p.other;
    const top=81+177*i;
    line(ctx,[[388,top],[430,top]],color,5.2);
    label(ctx,t,575,top,{size:26,color,face:"Fraunces"});
    if(m.t<7||m.t>=(i?27:13))label(ctx,i?y:x,553,top+67,{size:36,color});
  }
}
function split(ctx,p,angle,first=b){
  axes(ctx,p);
  const u=polar(Math.cos(first),angle),v=polar(Math.sin(first),angle+pi/2);
  return components(ctx,p,g,[u,v],{parallel:true,width:6.1});
}
function pair({ctx,p,m}){
  const phase=m.range(11,18);
  split(ctx,p,phase*a);
  const rows=["cos β","sin β","Winkel  "+(phase<1?"β":"α + β")];
  for(const [i,t] of rows.entries()){
    const color=[p.other,p.mark,p.ink][i];
    label(ctx,t,555,89+i*107,{color,size:39,face:"Fraunces"});
  }
}
function shadows({ctx,p,m,data}){
  const side=data==="x",show=m.range(1,5),second=m.range(10,15),sum=m.range(19,23);
  const {points:[A,B,C]}=split(ctx,p,a);
  const K=side?[B[0],A[1]]:[A[0],B[1]],L=side?[C[0],B[1]]:[B[0],C[1]];
  for(const [i,[start,base,end,t]] of [[A,K,B,show],[B,L,C,second]].entries()){
    group(ctx,{opacity:t},()=>{
      const ink=i?p.mark:p.other;
      line(ctx,[base,end],ink,2.5,[6,6]);
      arrow(ctx,start,base,ink,6.6,13);
    });
  }
  const texts=side?["cos β · cos α","− sin β · sin α","cos(α + β)"]:["cos β · sin α","+ sin β · cos α","sin(α + β)"];
  label(ctx,side?"Waagerecht":"Senkrecht",555,50,{color:p.ink,size:31,face:"Fraunces"});
  for(const [i,t] of texts.entries()){
    group(ctx,{opacity:[show,second,sum][i]},()=>{
      if(i===2)line(ctx,[[382,266],[722,266]],p.ink,2.2);
      label(ctx,t,553,i===2?327:128+i*80,{size:36,color:[p.other,p.mark,p.ink][i]});
    });
  }
}
function sum({ctx,p,m}){
  const beta=m.at(track([0,b],[7,b],[14,2*pi/3,linear],[20,2*pi/3],[27,-pi/4,linear]));
  const turn=m.range(9,12);
  split(ctx,p,a,beta);
  label(ctx,"β ≈ "+Math.round(beta*180/pi)+"°",548,64,{size:31,color:p.ink});
  for(const [i,t] of ["cos β","sin β"].entries()){
    const value=(i?Math.sin(beta):Math.cos(beta));
    label(ctx,t+" ≈ "+value.toFixed(2).replace(".",",").replace("-","−"),548,150+i*71,{size:34,color:i?p.mark:p.other});
  }
  group(ctx,{opacity:turn},()=>label(ctx,"Vorzeichen mitdrehen",548,327,{size:29,color:p.ink,face:"Fraunces"}));
}
function identities({ctx,p,m}){
  for(const [i,row] of [["cos","cos α · cos β","−","sin α · sin β"],["sin","sin α · cos β","+","cos α · sin β"]].entries()){
    const [fn,u,op,v]=row;
    const t=m.stagger(i,7,0,2);
    group(ctx,{opacity:t},()=>{
      notation(ctx,p,[fn+"(α + β)","=",tint(u,p.other),op,tint(v,p.mark)],380,74+109*i,{size:35,width:687});
    });
  }
  group(ctx,{opacity:m.range(15,18)},()=>{
    line(ctx,[[65,245],[695,245]],p.grid,2);
    notation(ctx,p,["sin(60°)","≠","sin(30°) + sin(30°)"],380,319,{size:37,width:682});
  });
}
function quarter({ctx,p,m}){
  const h=m.range(7,14)*pi/2;
  const grid=plane([-pi,pi],[-1.25,1.25],[72,133,619,184]);
  waveWindow(ctx,p,grid,{size:22});
  wavePlot(ctx,p,grid,wave(),{ink:p.ink+"63",dash:[6,6],width:3});
  wavePlot(ctx,p,grid,wave(1,1,-h),{marks:[-h,pi/2-h]});
  if(h===pi/2)wavePlot(ctx,p,grid,wave(1,1,-pi/2),{ink:p.other,dash:[10,8],width:3});
  notation(ctx,p,["sin",["(x +",frac("π",2),")"],"=",m.t<6?"sin x · 0 + cos x · 1":"cos x"],380,60,{size:36,height:90,width:675});
}
sequence([
 {paper:"night",paint:paths,lines:[
   [0,"Am Rad drehen wir erst um β, hier fünfundvierzig Grad."],
   [9,"Danach drehen wir um α weiter, hier dreißig Grad. Der Zapfen steht jetzt bei fünfundsiebzig Grad."],
   [17,"Die Winkel addieren sich. Wie berechnen wir aber die Koordinaten des Zapfens aus den Werten der einzelnen Drehungen?"]
 ]},
 {paper:"tide",paint:basis,lines:[
   [25,"Betrachte zwei Pfeile der Länge eins. Der erste zeigt nach rechts. Der zweite steht senkrecht darauf und zeigt nach oben."],
   [32,"Drehe das Paar starr um α. Der erste Pfeil endet nun bei den Koordinaten Kosinus α und Sinus α."],
   [40,"Der zweite steht weiterhin im rechten Winkel zum ersten. Er entsteht aus dem ersten durch eine Vierteldrehung gegen den Uhrzeigersinn."],
   [48,"Dabei wird aus rechts oben und aus oben links. Ein Pfeil mit den Koordinaten u und v erhält die Koordinaten minus v und u."],
   [57,"Damit sind die Koordinaten des zweiten Pfeils minus Sinus α und Kosinus α. Das Minuszeichen kommt vom Richtungswechsel."]
 ]},
 {paper:"linen",paint:pair,lines:[
   [66,"Nun zurück zum Zapfen nach dem ersten Winkel β. Wir erreichen ihn über eine waagerechte und eine senkrechte Strecke."],
   [74,"Gehe zuerst cos β Einheiten in der ersten Richtung. Dann sin β Einheiten in der zweiten. Der schwarze Pfeil verbindet Anfang und Ende."],
   [81,"Drehe diesen ganzen Weg um α. Die Längen und der rechte Winkel zwischen den beiden Teilstrecken bleiben erhalten."],
   [89,"Der Endpunkt liegt jetzt beim Winkel α + β. Sein Ort ist zugleich das Ergebnis der beiden nacheinander gedrehten Strecken."]
 ]},
 ...["x","y"].map((axis,i)=>({paper:i?"dusk":"meadow",paint:shadows,
   lines:(i?[
     [128,"Lies nun die senkrechten Anteile. Der erste Pfeil trägt cos β mal sin α zur Höhe bei."],
     [138,"Die zweite Richtung hatte als Höhenanteil cos α. Ihr Beitrag ist sin β mal cos α."],
     [147,"Beide Beiträge zusammen ergeben die Höhe des Endpunkts. Das ist der Sinus des Summenwinkels."]
   ]:[
     [98,"Zuerst die waagerechten Anteile. Der erste Weg hat den Faktor cos β. Sein Anteil nach rechts ist daher cos β mal cos α."],
     [108,"Der zweite Weg steuert sin β mal den waagerechten Anteil der zweiten Richtung bei. Der ist minus sin α. Im Bild geht es nach links."],
     [117,"Addiere beide gerichteten Beiträge. Das ergibt die erste Koordinate des Endpunkts, also den Kosinus des Summenwinkels."]
   ]).map(([at,text])=>[at,text,"",axis])})),
 {paper:"tide",paint:sum,lines:[
   [158,"Unser Beispiel lag im ersten Viertel. Was geschieht, wenn eine der ursprünglichen Koordinaten negativ ist?"],
   [167,"Bei β größer als neunzig und kleiner als hundertachtzig Grad ist cos β negativ. Der erste Teilpfeil weist dann in die Gegenrichtung."],
   [177,"Auch bei negativen Winkeln addieren wir gerichtete Beiträge. In den Formeln sind ihre Vorzeichen bereits enthalten."]
 ]},
 {paper:"linen",paint:identities,lines:[
   [186,"Schreibe die Faktoren in der üblichen Reihenfolge. Beim Kosinus bleibt das Minus zwischen den beiden Produkten."],
   [193,"Beim Sinus entstehen zwei gemischte Produkte, die addiert werden. Diese beiden Gleichungen heißen Additionstheoreme."],
   [201,"Einfach die Sinuswerte zu addieren wäre falsch. Zweimal sin(30°) ist eins. Der Sinus von sechzig Grad ist kleiner als eins."]
 ]},
 {paper:"night",paint:quarter,lines:[
   [211,"Setze für den zweiten Winkel π/2 ein. Sein Kosinus ist null, sein Sinus eins. Übrig bleibt der Kosinus von x."],
   [218,"Ein Plus im Argument verschiebt den Sinusgraphen nach links. Nach einer Viertelperiode liegt er genau auf dem Kosinusgraphen."],
   [225,"Die Vierteldrehung am Rad und die Verschiebung der Kurve erzählen dasselbe."]
 ]}
],{cover:115});
