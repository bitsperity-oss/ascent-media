import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { basin } from "../../shared/math/models/basin.js";
import { plane } from "../../shared/math/models/plane.js";
import { sectionView,elevation,disc } from "../../shared/math/view/basin.js";
import { chart,crosshair } from "../../shared/math/view/chart.js";
import { curve } from "../../shared/math/view/plot.js";
import { group,label,line,dot } from "../../shared/math/view/draw.js";
import { notation,pow,parens,frac,tint } from "../../shared/math/view/notation.js";

const cup=basin("cone",6,12),shape=elevation(cup);
const ruler=frac("h","H"),radius=frac("r","R");
function show(ctx,p,formula,y,fade=1){
  group(ctx,{opacity:fade},()=>notation(ctx,p,formula,548,y,{size:41,width:376,height:99}));
}
function cut({ctx,p,m}){
  const u=m.at(track([0,.27],[8,.78],[15,.5],[28,.5],[34,.7],[42,.34],[48,.5]));
  const s=sectionView(ctx,p,shape,u,{labels:m.range(.5,4),ratio:m.range(8,15),marks:m.range(15,21)});
  group(ctx,{opacity:1-m.range(7,11)},()=>{
    const k=m.range(1,7);
    disc(ctx,p,193+349*k,s.Y+(185-s.Y)*k,s.r*shape.k,{aspect:.21+.79*k});
  });
  group(ctx,{opacity:m.range(10,15)},()=>{
    label(ctx,"gleiche Winkel",550,54,{size:30,color:p.other,face:"Fraunces"});
    const t=m.range(14,22);
    show(ctx,p,[frac("r","h"),"=",frac("R","H")],144,t);
    show(ctx,p,[tint(radius,p.other),"=",ruler],260,m.range(22,29));
    show(ctx,p,["r","=",frac("R","H"),"·","h"],353,m.range(33,38));
  });
}
function area({ctx,p,m}){
  const u=m.at(track([0,.5],[8,.5],[17,.75],[25,.25],[31,.5],[46,.5]));
  const t=m.range(0,7),y=121;
  const s=sectionView(ctx,p,shape,u,{ratio:1,labels:1,radiusLabel:m.range(3,4)});
  group(ctx,{opacity:t},()=>{
    dot(ctx,554,y,105,p.grid,p.ink,2.4);
    line(ctx,[[554,y],[659,y]],p.ink,2.7,[5,6]);
  });
  disc(ctx,p,193+361*t,s.Y+(y-s.Y)*t,u*(shape.w+(105-shape.w)*t),{aspect:.22+.78*t});
  show(ctx,p,["A","=","π",pow("r","2")],262,m.range(5,9));
  show(ctx,p,["A","=","π",pow(parens(frac("R","H")),2),pow("h",2)],340,m.range(18,23));
}
function content({ctx,p,m}){
  const u=m.at(track([0,.5],[10,.79],[18,.5],[28,.5],[34,.67],[42,.5]));
  const s=sectionView(ctx,p,shape,u,{ratio:1,labels:1,radiusLabel:0});
  for(let i=1;i<=12;i++){
    const t=m.stagger(i-1,.46,0,.8),c=shape.cut(u*i/12);
    group(ctx,{opacity:.43*t*(1-m.range(9,17))},()=>disc(ctx,p,shape.x,c.Y,shape.k*c.r,{spoke:false,aspect:.16}));
  }
  label(ctx,"r",(s.right[0]+shape.x)/2,s.Y-34,{size:26,color:p.other});
  show(ctx,p,["V","=",frac(1,3),"·","A","·","h"],72,m.range(.1,6));
  show(ctx,p,["V","=",frac(1,3),"π",pow("r",2),tint("h",p.mark)],180,m.range(7,13));
  show(ctx,p,["V","=",frac("π",3),pow(parens(frac("R","H")),2),tint(pow("h",3),p.mark)],292,m.range(14,20));
  group(ctx,{opacity:m.range(29,35)},()=>label(ctx,"0 ≤ h ≤ H",550,370,{color:p.ink,size:26}));
  if(u===.5&&m.t>34)line(ctx,[s.left,s.right],p.mark,4);
}
const g=plane([0,1],[0,1],[91,68,335,258]);
const tags=["r","A","V"];
function compare({ctx,p,m}){
  chart(ctx,p,g,{dx:.25,dy:.25,size:24,yTitle:"Anteil am vollen Wert",xTitle:"Höhenanteil h/H"});
  const inks=[p.ink,p.other,p.mark],names=["Radius","Fläche","Inhalt"];
  const u=m.at(track([0,.24],[8,.72],[17,.5],[37,.5],[43,1],[50,.5]));
  for(const [i,key] of ["radius","area","volume"].entries()){
    const k=m.range(i*6,5+i*6,linear);
    if(k===0)continue;
    const fn=x=>cup.level(x)[key],ink=inks[i];
    curve(ctx,g,fn,ink,{width:5,end:k,dash:i===1?[10,6]:[]});
    if(k>=u)crosshair(ctx,p,g,u,fn(u),{ink,r:6});
    const v=["1/2","1/4","1/8"][i],text=u===.5?v:tags[i];
    const y=82+i*91;
    label(ctx,names[i],492,y,{color:ink,size:27,align:"left"});
    notation(ctx,p,text,678,y,{ink,size:35});
    if(i>0)notation(ctx,p,["∝",pow("h",i+1)],591,y+35,{ink,size:25});
  }
}
function last({ctx,p,m}){
  const u=m.at(track([0,.5],[4,.8],[7,.27],[10,.5]));
  for(const [i,obj] of [basin("cylinder",4,12),cup].entries()){
    const x=i?568:183;
    const v=elevation(obj,{x,y:313,height:245});
    sectionView(ctx,p,v,u);
    if(u===.5)label(ctx,i?"⅛ des Inhalts":"½ des Inhalts",x,363,{size:31,color:p.ink});
  }
}
sequence([
 {paper:"linen",paint:cut,lines:[
  [0,"Hebe die Wasseroberfläche gedanklich ab. Sie ist eine Kreisscheibe. Im Schnitt durch die Achse siehst du ihren Durchmesser."],
  [8,"Wir messen ab der Spitze. Die volle Höhe heißt H, der Radius am Rand R. Das Wasser reicht bis h und hat dort den Radius r."],
  [17,"Betrachte nur die rechte Hälfte. Die beiden Dreiecke teilen den Spitzenwinkel. Waagerechte Radien stehen senkrecht zur Achse."],
  [26,"Zwei gleiche Winkelpaare bedeuten Ähnlichkeit. Radius geteilt durch zugehörige Höhe ergibt bei beiden dasselbe Verhältnis.","r/h = R/H   für h > 0"],
  [36,"Durch Umformen erhältst du r/R = h/H. Der Radius wächst proportional zur Höhe. Auch bei h = 0 stimmt die neue Gleichung.","r = (R/H) · h"],
  [44,"Eine halb so hohe Füllung reicht also nur halb so weit nach rechts. Was geschieht mit der ganzen Kreisfläche?"]
 ]},
 {paper:"tide",paint:area,lines:[
  [52,"Kippe die Scheibe in die Draufsicht. Der äußere Kreis ist die Öffnung. Beide Radien werden im selben Maßstab gezeigt."],
  [60,"Die Kreisfläche ist π mal Radius zum Quadrat. Wird der Radius größer, wächst die Scheibe in zwei Richtungen.","A = πr²"],
  [70,"Ersetze r durch seinen Ausdruck mit h. Beim Quadrieren bekommt sowohl der feste Faktor R/H als auch die Höhe ein Quadrat."],
  [79,"Halbe Höhe liefert halben Radius. Die Kreisfläche ist nur noch ein Viertel so groß.","A / Öffnungsfläche = (h/H)²"],
  [88,"Damit kennst du den obersten Querschnitt. Wie viel Wasser befindet sich darunter?"]
 ]},
 {paper:"meadow",paint:content,lines:[
  [96,"Unter der Fläche liegt ein kleiner Kegel. Seine Querschnitte werden nach unten immer schmaler."],
  [104,"Drehe den Kegel in Gedanken um. Seine Grundfläche ist die Wasserscheibe. Nach der Kegelformel brauchst du ein Drittel des Produkts aus Fläche und Höhe."],
  [114,"Die Fläche liefert zweimal den Faktor h, die Höhe einmal. Alles andere bleibt bei diesem Gefäß fest.","h² · h = h³"],
  [123,"Vergleiche mit dem vollen Kegel. π, das Drittel und das feste Verhältnis kürzen sich. Übrig bleibt der Höhenanteil hoch drei."],
  [132,"Bei halber Höhe ist das ein Achtel. Jetzt wissen wir, warum im Film ein Liter die Kerbe im Achtlitergefäß erreicht.","(1/2)³ = 1/8"]
 ]},
 {paper:"linen",paint:compare,lines:[
  [141,"Lies nach rechts, welchen Teil der Höhe wir erreichen. Nach oben tragen wir jeden Wert als Anteil seines vollen Werts auf."],
  [150,"Der Radius folgt einer Geraden. Die Fläche zeichnet den rechten Teil einer Parabel. Der Inhalt bleibt im Inneren darunter.","0 < h/H < 1"],
  [159,"Bei der Hälfte kannst du alle drei Werte ablesen. Ein Halb, ein Viertel und ein Achtel gehören zum selben Wasserstand."],
  [168,"Das Zeichen ∝ steht hier für proportional. Die blaue Kurve folgt dem Quadrat, die rostrote der dritten Potenz."],
  [177,"Erst am Rand erreichen alle drei Größen gleichzeitig ihren vollen Wert. Ganz unten an der Spitze waren alle null."]
 ]},
 {paper:"tide",paint:last,lines:[
  [189,"Ein Zylinder hat immer dieselbe Querschnittsfläche. Die Höhe kommt im Volumen nur einmal vor."],
  [197,"Links halb hoch und halb voll. Rechts halb hoch und erst zu einem Achtel voll. Die Form entscheidet, wie die Skala aussehen muss."]
 ]}
],{cover:69});
