import { fit,paintPanels } from "../view/panels.js";
import { group,dot,box,label,polygon,line } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";
import { panelLetter,tabEdge } from "../models/folding-box.js";
import { forestTable } from "../material/bark.js";
import { grain } from "../material/fibre.js";
import { random } from "../core/numbers.js";
import { dotProduct } from "../models/plane.js";

const cream="#fff6dc",ink="#123b36",ruby="#922910",mint="#007267";
const papers=[
  ["#f3c38a","#e09d63"],["#88d7b6","#54ae97"],["#f4c18c","#e29967"],
  ["#8ad9b7","#67ad92"],["#a4ced8","#78afb6"],["#a5cbda","#84b7c8"]
];

export function boxStudio(){
  const table=forestTable(),rng=random(361);
  const texture=papers.map((colors,i)=>layer(240,200,g=>{
    box(g,0,0,240,200,gradient(g.createLinearGradient(0,0,236,198),...colors));
    for(let j=0;j<90;j++){
      const x=rng()*240,y=rng()*200;
      line(g,[[x,y],[x+5+6*rng(),y-1]],j%2?"#fff1c775":"#24170623",rng()+.33);
    }
    box(g,8,7,224,186,null,1,"#335b4369");
    for(const x of [19,221])for(const y of [16,184])dot(g,x,y,3.8,"#fff8dd89",ink,1.3);
    grain(g,17,i+868);
  },1.3));
  function stage(ctx){
    table(ctx);box(ctx,0,0,760,400,"#201f1891");
  }
  function note(ctx,text){
    box(ctx,51,326,658,58,ink,10,cream);
    label(ctx,text,380,356,{size:31,color:cream,max:632});
  }
  function paint(ctx,box,{yaw=0,pitch=0,letters=true,opacity=1,omit=[],bounds={},hot=[],shade=.39}={}){
    const panels=box.panels.filter((_,i)=>!omit.includes(i));
    const c=fit(panels,{yaw,pitch,x:59,y:24,w:642,h:276,...bounds});
    function style(f,d){
      const index=box.panels.indexOf(f);
      return {texture:texture[index],width:1.75,stroke:"#452616",
        glaze:hot.includes(index)?"#ffab2d93":"rgba(24,36,37,"+shade*(1-Math.abs(d))+")"};
    }
    group(ctx,{x:6,y:9},()=>{
      for(const f of panels)polygon(ctx,f.vertices.map(c.project),"#27160871");
    });
    paintPanels(ctx,c,panels,style);
    if(letters&&opacity>0)group(ctx,{opacity},()=>{
      for(const [i,f] of box.panels.entries()){
        if(!panels.includes(f)||letters!==true&&!letters.includes(i))continue;
        const facing=Math.abs(dotProduct(c.normal,f.normal));
        if(facing<.13)continue;
        const [x,y]=c.project(f.at([f.w/2,f.h/2]));
        label(ctx,panelLetter(i),x,y,{color:ink,size:32,weight:620,halo:cream,haloWidth:5,max:Math.min(50,f.w*c.scale*.68)});
      }
    });
    return c;
  }
  function pin(ctx,c,box,key,type=0){
    const ends=tabEdge(box,key).map(c.project),color=type?mint:ruby;
    line(ctx,ends,cream,12);
    line(ctx,ends,color,7,type===1?[10,8]:[]);
    for(const p of ends)dot(ctx,...p,5.1,color,cream,2.1);
  }
  return {stage,paint,pin,note};
}
