import { haloLabel } from "../../shared/math/view/halo.js";
import { sequence } from "../../shared/math/stage/sequence.js";
import { blade } from "../../shared/math/material/leaf.js";
import { layer,gradient } from "../../shared/math/view/surface.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { random } from "../../shared/math/core/numbers.js";
import { frond } from "../../shared/math/material/botany.js";
import { grain } from "../../shared/math/material/fibre.js";
import { changed } from "../../shared/math/models/percent.js";

const leaf=blade(26),seed=random(26);
const air=layer(760,400,ctx=>{
  box(ctx,0,0,760,400,gradient(ctx.createRadialGradient(628,84,20,660,30,670),
    "#ffe8a3","#b2b960","#54835b","#225849","#132f30"));
  for(let i=0;i<97;i++){
    const x=760*seed(),y=400*seed(),r=5+51*seed();
    dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x,y,0,x,y,r),"#fff6b10e","#fcffad1b","#fff9d400"));
  }
  ctx.globalAlpha=.44;
  frond(ctx,770,421,367,3.54,29);
  ctx.globalAlpha=1;
  grain(ctx,11,45);
},1.7);
const base={x:148,y:264,angle:-.27};
const next=changed(1,25),last=changed(next,25);
function scene({ctx,m,index}){
  ctx.drawImage(air,0,0,760,400);
  const a=m.range(7,15),b=m.range(28,37);
  const area=1+(next.number()-1)*a+(last.number()-next.number())*b;
  const t=m.reduced?0:m.t;
  for(let i=0;i<49;i++){
    const x=(i*78.32+Math.cos(i+.3*t)*15)%760,y=200+182*Math.cos(i*13.73+t*.094);
    dot(ctx,x,y,1+(i%4)*.52,"#fff9bdd1");
  }
  line(ctx,[[-10,395],[58,322],[105,282],[160,261]],"#426738",12);
  line(ctx,[[-10,390],[57,319],[108,280],[158,262]],"#b6c86c",4);
  leaf(ctx,{...base,area,edge:"#dcdf81"});
  const outline=(value,opacity,edge,dash)=>group(ctx,{opacity},()=>{
    leaf(ctx,{...base,area:value,paint:false,edge,dash});
  });
  outline(1,m.range(2,6)*(1-m.range(20,25)),"#fff5b4",[8,5]);
  outline(next.number(),m.range(21,26),"#fffbd7",[8,5]);
  outline(last.number(),m.range(40,44),"#fff7b4",[]);
  group(ctx,{x:base.x,y:base.y,angle:base.angle,sx:Math.sqrt(area)},()=>{
    for(const [x,y,r] of [[151,16,15],[115,1,6],[228,-34,11],[250,-25,4],[296,8,7]]){
      dot(ctx,x+1,y+2,r+1,"#16352158");
      dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x+5,y-3,1,x,y,r),
        "#efffcdca","#9cc27583","#193d2dbe","#dde89a"));
      dot(ctx,x+r*.38,y-r*.38,r*.22,"#fffddc");
    }
  });
  const n=index<2?80:index<5?100:125;
  const text=index===1||index===4?"Fläche  +25 %":n+" cm²";
  box(ctx,38,33,268,65,"#102f28d9",30);
  label(ctx,text,172,66,{size:35,color:"#fff9df",face:"Fraunces"});
  if(index>=2&&index!==4)haloLabel(ctx,{ink:"#fff9dc",paper:"#143e33"},index<5?"+20 cm²":"+25 cm²",550,336,{size:33,width:6,weight:500});
}
sequence([{paint:scene,paper:"night",lines:[
  [0,"Gestern hatte das Blatt in unserem Modell eine Fläche von 80 Quadratzentimetern. Das ist der erste Umriss."],
  [7,"Über Nacht wächst seine Fläche um ein Viertel. Der alte Rand bleibt als helle Spur zurück."],
  [15,"Ein Viertel von 80 sind 20. Nun bedeckt das Blatt 100 Quadratzentimeter."],
  [21,"Am nächsten Abend legen wir die Spur neu. Für den nächsten Zuwachs ist das heutige Blatt das Ganze."],
  [28,"Die Fläche wächst noch einmal um ein Viertel. Genau derselbe Prozentsatz."],
  [37,"Diesmal kommen 25 Quadratzentimeter hinzu. Dabei war der Zuwachs doch wieder ein Viertel."],
  [43,"Worauf wird sich das nächste Viertel beziehen?"]
]}],{cover:19});
