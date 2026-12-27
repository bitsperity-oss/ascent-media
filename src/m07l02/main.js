import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,label,box,arrow } from "../../shared/math/view/draw.js";
import { orbit,brick,bricks,dimension } from "../../shared/math/view/solid.js";
import { stackTiles } from "../../shared/math/models/stack.js";
import { track } from "../../shared/math/core/motion.js";
import { mix } from "../../shared/math/core/numbers.js";
import { catchment } from "../../shared/math/models/catchment.js";
import { sprout } from "../../shared/math/view/garden.js";
import { layer } from "../../shared/math/view/surface.js";
import { random } from "../../shared/math/core/numbers.js";
import { glass } from "../../shared/math/view/vessel.js";
import { vessel } from "../../shared/math/models/water.js";
const word=(ctx,p,t,x,y,size=31,ink=p.ink)=>label(ctx,t,x,y,{size,color:ink,face:"Fraunces"});
const lawn=layer(340,340,ctx=>{
  const r=random(71);
  box(ctx,0,0,340,340,"#80a864");
  for(let i=0;i<177;i++)sprout(ctx,r()*340,r()*340,6+22*r(),i+802);
},1.6);
function lawnView({ctx,p,m}){
  ctx.drawImage(lawn,71,33,320,320);
  group(ctx,{opacity:m.range(4,13)},()=>box(ctx,71,33,320,320,"#177981d4"));
  box(ctx,71,33,320,320,null,0,p.ink);
  for(let i=1;i<10;i++){
    line(ctx,[[71+i*32,33],[71+i*32,33+320*m.stagger(i,.32,17,1.2)]],p.paper,1.5);
    line(ctx,[[71,33+i*32],[71+320*m.stagger(i,.32,24,1.2),33+i*32]],p.paper,1.5);
  }
  group(ctx,{opacity:m.range(31,35)},()=>box(ctx,71,321,32,32,p.glow,0,p.mark));
  word(ctx,p,m.t<14?"1 m":"100 cm",231,377,25);
  word(ctx,p,"1 m²",560,90,44);
  if(m.t>5)word(ctx,p,"1 mm Regen",564,167,32,p.other);
  if(m.t>18)word(ctx,p,m.t<25?"10 Streifen":"10 · 10 Felder",561,251,31);
  group(ctx,{opacity:m.range(31,35)},()=>word(ctx,p,"10 cm × 10 cm",566,318,30,p.mark));
}
function detail({ctx,p,m}){
  const c=orbit({target:[5,5,.05],center:[229,186],yaw:.49,pitch:mix(.99,.44,m.range(1,8)),scale:27});
  const project=brick(ctx,c,[0,0,0],[10,10,.1],{edge:p.other,width:1.4});
  dimension(ctx,p,project([0,0,0]),project([1,0,0]),"10 cm",{dx:-6,dy:25});
  dimension(ctx,p,project([1,0,0]),project([1,1,0]),"10 cm",{dx:24,dy:12,tx:29,ty:13});
  group(ctx,{opacity:m.range(8,13)},()=>{
    word(ctx,p,"Kante vergrößert",589,55,26);
    for(let i=0;i<10;i++){
      const y=114+i*18;
      box(ctx,533,y,107,18,i===9?p.other:p.soft,0,p.ink);
    }
    line(ctx,[[642,284],[660,284]],p.other,2.4);
    word(ctx,p,"1 mm",700,284,24,p.other);
    line(ctx,[[525,114],[506,114],[506,294],[525,294]],p.mark,3);
    word(ctx,p,"10 mm = 1 cm",586,350,28,p.mark);
  });
}
function stack({ctx,p,m}){
  const focus=m.at(track([0,[50,50,0]],[16,[50,50,0]],[20,[50,5,0]],[33.5,[50,5,0]],[44,[5,5,5]]));
  const scale=m.at(track([0,3.54],[15.5,3.54],[20,5.15],[34,5.15],[44,19]));
  const c=orbit({target:focus,center:[365,189],scale,yaw:mix(.55,.74,m.range(44,55)),pitch:mix(.57,.4,m.range(33,47))});
  const tiles=stackTiles(m).map(tile=>({...tile,width:scale<6?.85:.58,
    edge:scale<6?"#195662":"#185b6388",
    colors:tile.col%2?["#337988","#4fa7b8","#a0dfdb"]:["#206671","#3696a0","#81c8c0"]}));
  bricks(ctx,c,tiles);
  if(m.t<34){
    const row=m.t<17;
    word(ctx,p,row?"10 Felder je Streifen":"10 Stapel",380,39,28);
    word(ctx,p,row?"10 · 1 mm = 1 cm":"10 · 1 cm = 10 cm",380,354,31,p.mark);
  }
  group(ctx,{opacity:m.range(44,47)},()=>{
    const pt=(...v)=>c.project(v);
    dimension(ctx,p,pt(0,0,0),pt(10,0,0),"10 cm",{dx:-11,dy:23,tx:-25,ty:22});
    dimension(ctx,p,pt(10,0,0),pt(10,10,0),"10 cm",{dx:18,dy:23,tx:23,ty:21});
    dimension(ctx,p,pt(10,10,0),pt(10,10,10),"10 cm",{dx:39,dy:0,tx:51,ty:0});
  });
}
const litre=vessel("cylinder",5,1000/(Math.PI*25));
function units({ctx,p,m}){
  const c=orbit({target:[5,5,5],center:[194,190],scale:18,yaw:.7,pitch:.42});
  const t=m.range(4,14);
  if(t<1)brick(ctx,c,[0,0,0],[10,10,10*(1-t)],{width:2});
  brick(ctx,c,[0,0,0],[10,10,10],{colors:["#16655e0c","#16655e0c","#16655e0c"],edge:p.ink});
  arrow(ctx,[342,188],[455,188],p.mark,5,22);
  glass(ctx,{model:litre,x:569,y:324,height:litre.height*18,volume:1000*t,tick:litre.height});
  word(ctx,p,"1 dm³",196,357,34);
  word(ctx,p,"1 l",565,367,34);
}
function example({ctx,p,m}){
  const area=3,depth=4,total=catchment({area,depth}).gross.number();
  for(let i=0;i<area;i++){
    for(let j=0;j<depth;j++){
      const u=m.stagger(i+.1*j,4.1,1,1.6);
      group(ctx,{opacity:u},()=>{
        box(ctx,100+i*191,236-j*62,168,57,p.soft,6,p.ink);
        word(ctx,p,"1 l",184+i*191,265-j*62,26);
      });
    }
    word(ctx,p,"1 m²",184+i*191,323,25);
  }
  group(ctx,{opacity:m.range(10,13)},()=>word(ctx,p,total+" Liter",380,372,31,p.mark));
}
sequence([
 {paint:lawnView,paper:"meadow",lines:[
  [0,"Spanne auf der Wiese ein Quadrat ab. Jede Seite ist genau einen Meter lang.","1 m · 1 m = 1 m²"],
  [7,"Denke dir eine dichte Folie darunter. Nichts versickert. Das Wasser steht überall einen Millimeter hoch."],
  [15,"Ein Meter sind hundert Zentimeter. Teile jede Seite in zehn gleich lange Abschnitte.","100 cm ÷ 10 = 10 cm"],
  [23,"In der einen Richtung entstehen zehn Streifen. Schneide auch quer dazu. Zehn Reihen mit je zehn Feldern ergeben hundert Felder."],
  [32,"Was liegt über einem einzigen Feld? Seine Grundfläche hat zehn mal zehn Quadratzentimeter.","10 cm · 10 cm = 100 cm²"]
 ]},
 {paint:detail,paper:"linen",lines:[
  [42,"Stell dir die Wasserschicht für einen Moment als feste, formbare Platte vor. Ihre Fläche ist groß im Vergleich zur Dicke."],
  [50,"Rechts siehst du die Kante vergrößert. Erst zehn solcher Platten übereinander wären einen Zentimeter dick."],
  [59,"Eine einzige Platte ist also nur ein Zehntel Zentimeter hoch.","1 mm = 0,1 cm"],
  [68,"Multipliziere Grundfläche und Höhe in derselben Längeneinheit. Aus Quadratzentimetern werden Kubikzentimeter.","100 cm² · 0,1 cm = 10 cm³"],
  [77,"Jedes Feld trägt zehn Kubikzentimeter. Alle hundert zusammen tragen tausend. Wie sieht dieser Raum aus?","100 · 10 cm³ = 1 000 cm³"]
 ]},
 {paint:stack,paper:"tide",lines:[
  [87,"Nimm erst aus jedem Streifen zehn dünne Platten und schiebe sie übereinander. Die waagerechten Kanten bleiben jeweils zehn Zentimeter lang."],
  [96,"Zähle die Höhen. Zehnmal ein Millimeter sind zehn Millimeter, also ein Zentimeter."],
  [105,"Wir haben zehn solcher Stapel. Jeder ist einen Zentimeter hoch und enthält hundert Kubikzentimeter."],
  [114,"Lege nun die Stapel aufeinander. Die Höhe wächst um jeweils einen Zentimeter."],
  [123,"Wir kommen näher. In diesem Würfel sind noch sämtliche hundert ursprünglichen Schichten enthalten."],
  [132,"Länge, Breite und Höhe messen nun alle zehn Zentimeter. Das ist jeweils ein Dezimeter.","10 cm · 10 cm · 10 cm = 1 dm³"]
 ]},
 {paint:units,paper:"linen",lines:[
  [143,"Der Liter ist das Volumen eines solchen Dezimeterwürfels. Denk dir unsere Schichten wieder flüssig.","1 dm³ = 1 000 cm³ = 1 l"],
  [151,"Gieße ohne Verlust um. Die Höhe ändert sich mit der Gefäßform, das Volumen bleibt."],
  [161,"Kontrolliere direkt in Metern. Ein Millimeter sind 0,001 Meter. Denke an die drei Raumrichtungen.","1 m² · 0,001 m = 0,001 m³"],
  [170,"Ein Kubikmeter enthält tausend Liter. Sein tausendster Teil ist genau ein Liter.","1 mm auf 1 m² ergibt 1 l"]
 ]},
 {paint:example,paper:"night",lines:[
  [179,"Vier Millimeter Regen auf einem Quadratmeter. Lege für jeden Millimeter einen Liter übereinander."],
  [186,"Die Fläche wächst auf drei Quadratmeter, die Höhe bleibt gleich. Jeder weitere Quadratmeter trägt wieder vier Liter."],
  [194,"Zwölf Liter wären es bei vollständigem Auffangen. Jetzt weißt du, wie aus der Höhe über dem Garten eine Wassermenge wird.","4 l/m² · 3 m² = 12 l"]
 ]}
],{cover:138});
