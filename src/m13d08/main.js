import { sequence } from "../../shared/math/stage/sequence.js";
import { label,line,dot,arrow,group } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { mix } from "../../shared/math/core/numbers.js";
import { linear } from "../../shared/math/core/motion.js";
import { heaven,valley,lattice,whale,pointer,roles,at } from "./sky.js";
import { stars } from "./whale.js";

const rest=[[1,0],[0,1]],pulled=[[1,-1],[.5,1]],mirrored=[[-1,0],[0,1]],flat=[[1,.6],[.5,.3]];
const blend=(A,B,t)=>A.map((row,i)=>row.map((v,j)=>mix(v,B[i][j],t)));
const turn=a=>[[Math.cos(a),-Math.sin(a)],[Math.sin(a),Math.cos(a)]];
function motionAt(m){
  if(m.t<57)return blend(rest,pulled,m.range(28,34));
  if(m.t<65)return blend(pulled,rest,m.range(57.5,62));
  if(m.t<77)return turn(Math.PI/2*(m.range(66,69)+3*m.range(70,76)));
  if(m.t<86)return blend(rest,mirrored,m.range(78,82));
  return blend(mirrored,flat,m.range(87,92));
}
const digits=n=>{
  const s=(Math.round(n*10)/10).toFixed(Math.abs(n*10-10*Math.round(n))<.5?0:1);
  return s.replace("-0,0","0").replace(/^-0$/,"0").replace("-","−").replace(".",",");
};
// The entries are read from the drawn arrows, also halfway through a motion.
function numbers(ctx,M,{x,y,size=44,columns=[1,1],bracket=1,ink="#fff8dd"}){
  const dx=size*1.02,dy=size*.62;
  for(const j of [0,1])group(ctx,{opacity:columns[j]},()=>{
    for(const i of [0,1])label(ctx,digits(M[i][j]),x+(j?dx:-dx),y+(i?dy:-dy),{face:"Fraunces",size,color:roles[j]});
  });
  group(ctx,{opacity:bracket},()=>{
    for(const s of [-1,1])line(ctx,Array.from({length:21},(_,i)=>{
      const k=i/10-1;
      return [x+s*(size*(2.06-.24*k*k)),y+size*1.22*k];
    }),ink,size*.055);
  });
}
const wish=stars.filter((_,i)=>i%9===4).map(([x,y],i)=>[[x,y],[x+.95*Math.cos(2.4*i),y+.8*Math.sin(2.4*i)]]);
function night({ctx,m}){
  heaven(ctx);
  const M=motionAt(m),x=mix(380,268,m.range(35,38)),place={x,y:188,unit:44};
  const grid=m.range(17,20.5);
  lattice(ctx,M,{...place,opacity:grid});
  whale(ctx,M,{...place,t:m.t,still:m.reduced,born:m.range(.4,5.6,linear),flesh:m.range(4,7.4)});
  group(ctx,{opacity:m.range(9,11)-m.range(15.4,16.8)},()=>{
    for(const [a,b] of wish)arrow(ctx,[x+44*a[0],188-44*a[1]],[x+44*b[0],188-44*b[1]],"#fff2c4",1.5,8);
  });
  pointer(ctx,M,1,{...place,shown:m.range(23.4,25)});
  pointer(ctx,M,0,{...place,shown:m.range(20.6,22.2)});
  dot(ctx,x,188,grid*4.5,"#fff8dd");
  for(const [j,from] of [[0,38.5],[1,47.5]]){
    const [u,v]=at(M,j?[0,1]:[1,0]).map(n=>n*44),a=m.range(from,from+1.5),b=m.range(from+2,from+3.5);
    group(ctx,{opacity:1-m.range(from+6.6,from+7.8)},()=>{
      if(a)line(ctx,[[x,188],[x+u*a,188]],"#fff8dd",2.4,[2,6]);
      if(b)line(ctx,[[x+u,188],[x+u,188-v*b]],"#fff8dd",2.4,[2,6]);
    });
  }
  valley(ctx);
  numbers(ctx,M,{x:622,y:188,columns:[m.range(41.5,43),m.range(50.5,52)],bracket:m.range(52.4,54)});
}
const pod=[[196,138,31,0],[424,92,16,1.9],[566,204,22,3.4],[352,248,13,5.1]];
function many({ctx,m}){
  heaven(ctx);
  const leave=m.range(11,14);
  for(const [i,[x,y,unit,phase]] of pod.entries()){
    const a=m.stagger(i,.7,.2,2)*(1-leave);
    if(!a)continue;
    const s=.75*m.t+phase,bend=.19*Math.sin(s),M=blend(turn(.14*Math.sin(s+1.2)),[[1,bend],[-.12*Math.sin(s+.6),1]],.5);
    const px=x-3.2*m.t,spot={x:px,y:y+3*Math.sin(s),unit};
    group(ctx,{opacity:a},()=>{
      whale(ctx,M,{...spot,t:m.t,still:m.reduced});
      numbers(ctx,M,{x:px+unit*.1,y:y+unit*1.95+20,size:Math.max(21,unit*.72),ink:"#fff8ddaa"});
    });
  }
  const sink=m.range(12.6,17.5);
  for(const j of [0,1])group(ctx,{opacity:m.range(11.4,13)},()=>{
    const x=mix(380,j?556:204,sink),y=mix(188,332,sink);
    const glow=mix(7,118,m.range(15.6,20));
    ctx.save();ctx.translate(x,y);ctx.scale(1,mix(1,.34,sink));
    dot(ctx,0,0,glow,gradient(ctx.createRadialGradient(0,0,0,0,0,glow),roles[j]+"dd",roles[j]+"55",roles[j]+"00"));
    ctx.restore();
    if(sink<.4)pointer(ctx,rest,j,{x,y,unit:44*(1-sink*2.5)});
  });
  valley(ctx);
  group(ctx,{opacity:m.range(16.4,19.5)},()=>{
    for(const j of [0,1])for(let i=0;i<34;i++){
      const r=Math.sqrt((i+.5)/34),a=i*2.39996,wave=m.reduced?0:Math.sin(1.1*m.t+i);
      const x=(j?556:204)+104*r*Math.cos(a)+3*wave,y=345+27*r*Math.sin(a)+2*Math.cos(1.3*m.t+2*i)*(m.reduced?0:1);
      dot(ctx,x,y,6,roles[j]+"2c");dot(ctx,x,y,1.8,roles[j]);
    }
  });
}
sequence([
 {paint:night,paper:"night",lines:[
  [0,"Über dem Tal steht ein Wal aus Sternen."],
  [8,"Er soll sich strecken, drehen und umkehren. Muss dafür jeder Stern einzeln erfahren, wohin er gehört?"],
  [17,"Ein Gitter aus Licht hilft. Dazu zwei Pfeile. Gold zeigt einen Schritt nach rechts, Grün einen nach oben."],
  [27,"Nur diese beiden Pfeile bekommen ein neues Ziel. Das Gitter geht mit und mit ihm jeder Stern."],
  [37,"Gold endet jetzt einen Schritt rechts und einen halben oben. Das sind die ersten beiden Zahlen."],
  [46,"Grün endet einen Schritt links und einen oben. Vier Zahlen in einer Klammer. So etwas heißt Matrix."],
  [57,"Bleibt alles an seinem Platz, sieht die Matrix so aus."],
  [65,"Dreht sich der Himmel, drehen sich die Pfeile. Die vier Zahlen schreiben mit."],
  [77,"Im Spiegel zeigt Gold nach links. Nur ein Minus ist dazugekommen."],
  [86,"Liegen beide Pfeile auf einer Linie, fällt der ganze Wal darauf. Von hier führt keine Matrix zurück."]
 ]},
 {paint:many,paper:"night",lines:[
  [97,"Wenn sich in einem Spiel eine Welt bewegt, rechnen solche Zahlen mit. Hier hat jeder Wal seine eigene Matrix."],
  [108,"Und wenn die Pfeile gar keine Richtungen sind? Gold könnte für eine Wiese stehen, Grün für eine andere."]
 ]}
],{cover:33});
