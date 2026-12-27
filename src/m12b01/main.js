import { sequence } from "../../shared/math/stage/sequence.js";
import { clearing } from "../../shared/math/material/clearing.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { line,group,dot,box,label,trace } from "../../shared/math/view/draw.js";
import { productChange } from "../../shared/math/models/product-change.js";
import { productTiles } from "../../shared/math/view/product-change.js";

const forest=clearing(229),area=productChange(6,4,2,1);
function meadow({ctx,p,m}){
  forest(ctx,m.reduced?0:m.t);
  box(ctx,0,0,760,400,"#08282bc8");
  const x=236,y=290,unit=36;
  const open=[m.range(11,19),m.range(24,32),m.range(44,50)];
  const shift=14*(m.range(52,57)-m.range(61,67));
  const rects=productTiles(ctx,p,area,{x,y,unit,open,shift,edges:false,
    names:[],frame:"#ffedaf",colors:["#1a664727","#63feda80","#fac357b3","#ffe695"]});
  for(const [i,[l,t,u,v]] of rects.entries()){
    if(i>0&&!open[i-1])continue;
    const start=[0,11,24,44][i];
    const h=m.range(start,start+6);
    const path=trace([[l,t+v],[l,t],[l+u,t],[l+u,t+v],[l,t+v]],h);
    if(path.length>0){
      const ink=["#ffdd9b","#9efbce","#ffb65c","#fff6aa"][i];
      line(ctx,path,ink,3.8);
      glow(ctx,...path.at(-1),27,ink);
    }
    const names=["24","8","6","2"];
    const alpha=m.range([6,19,32,55][i],[8,21,34,57][i]);
    group(ctx,{opacity:alpha},()=>{
      const a=l+u/2,b=t+v/2;
      dot(ctx,a,b,i===0?29:i===1?20:16,"#152c2cda","#fff1c1",1.3);
      label(ctx,names[i],a,b,{size:i===0?34:24,color:"#fff4d2",face:"Fraunces"});
    });
  }
  for(const [i,name] of ["6 m","4 m","+2 m","+1 m"].entries()){
    const k=[1,1,open[0],open[1]][i];
    if(k<=0)continue;
    const [u,v]=[[344,325],[188,218],[488+shift,325],[181,128-shift]][i];
    group(ctx,{opacity:k},()=>{
      box(ctx,u-42,v-21,84,42,"#102d2ff3",16,"#f1cb85");
      label(ctx,name,u,v,{color:p.ink,size:24});
    });
  }
  group(ctx,{opacity:m.range(66,72)},()=>{
    box(ctx,198,23,364,55,"#082b2bf3",22,"#ebc476");
    label(ctx,"24 + 8 + 6 + 2 = 40 m²",380,50,{color:p.ink,size:28,face:"Fraunces"});
  });
}
sequence([{paint:meadow,paper:"night",lines:[
  [0,"Am Abend markieren Lichter ein Rechteck im Wald. Sechs Meter breit und vier Meter tief."],
  [7,"Die leuchtende Fläche umfasst vierundzwanzig Quadratmeter."],
  [13,"Am rechten Rand kommen zwei Meter hinzu. Der erste Saum reicht bis zur alten oberen Kante."],
  [20,"Viermal zwei. Acht Quadratmeter mehr."],
  [26,"Zugleich verschiebt sich der obere Rand um einen Meter. Miss ihn an der alten Breite."],
  [33,"Das bringt weitere sechs Quadratmeter. Mit beiden Säumen zusammen wären es jetzt achtunddreißig."],
  [40,"Zähle noch einmal von außen. Acht mal fünf ergibt vierzig. Wo sind die fehlenden zwei?"],
  [47,"Dort, wo die beiden Säume zusammentreffen, leuchtet ein drittes Stück auf."],
  [54,"Seine Breite ist der Zuwachs in der einen Richtung, seine Tiefe der Zuwachs in der anderen."],
  [62,"Das kleine Eckstück hat genau die Fläche, die uns gefehlt hat."],
  [70,"Bei einer endlichen Änderung zählt es mit. Was wird daraus, wenn die Zeitspanne gegen null geht?"]
]}],{cover:60});
