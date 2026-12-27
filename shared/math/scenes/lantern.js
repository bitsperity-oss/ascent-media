import { hill } from "../models/profile.js";
import { landscape,pine } from "../material/valley.js";
import { lantern } from "../material/cottage.js";
import { layer,gradient } from "../view/surface.js";
import { plane } from "../models/plane.js";
import { group,dot,box,label,line,polygon } from "../view/draw.js";
import { decimal,axes } from "../view/plot.js";
import { random } from "../core/numbers.js";
export const trail=hill();
const unit=626/trail.span;
const path=s=>{
  const [x,y]=trail.point(s);
  return [74+x*unit,226-y*unit];
};
export function atDistance(x,y){
  return y<270?trail.distance((x-74)/unit):400*(x-74)/626;
}
const sample=(end,point)=>Array.from({length:201},(_,i)=>point(end*i/200));
export function mountainside(){
  const sky=landscape(),r=random(101);
  const scene=layer(760,270,g=>{
    sky(g,760,270,"night",102);
    const pts=sample(400,path);
    for(let i=0;i<64;i++){
      const s=r()*400,[x,y]=path(s);
      pine(g,x,y+14,21+r()*50,"#0c2a2a",i+350);
    }
    polygon(g,[[0,270],[0,238],...pts,[760,237],[760,270]],gradient(g.createLinearGradient(0,77,0,254),"#385648","#132e30","#091f29"));
    for(let i=0;i<280;i++){
      const [x,y]=path(400*r());
      line(g,[[x,y],[x+r()*6-3,y-8*r()]],"#8eaa676e",1.3);
    }
    line(g,pts,"#f8e6a482",2);
    for(const s of [0,100,200,300,400]){
      const [x,y]=path(s);
      line(g,[[x,y+1],[x,y+10]],"#9ebda0",2.4);
      label(g,s+" m",x,y+(s===100||s===300?44:25),{color:"#fff9df",size:21});
    }
  },1.65);
  return (ctx,s,t=0)=>{
    ctx.drawImage(scene,0,0,760,270);
    line(ctx,sample(s,path),"#ffda80",3.3);
    const [x,y]=path(s);
    group(ctx,{x,y},()=>{
      line(ctx,[[0,0],[0,-26]],"#d3af71",3.7);
      box(ctx,-8,-41,16,24,"#ffcf6d",2,"#4f351f");
      polygon(ctx,[[-12,-41],[0,-50],[12,-41]],"#b48747");
      lantern(ctx,[0,-29],53+2*Math.sin(t*2.7));
      dot(ctx,0,0,5,"#fff4c4");
    });
  };
}
export function uphillGraph(ctx,p,{s=400,at=[s],size=22,x=74,y=320,w=626,h=174,level}={}){
  const g=plane([0,400],[0,80],[x,y,w,h]);
  axes(ctx,g,p,{dx:100,dy:20,xTitle:"",yTitle:"Höhe in m",size});
  label(ctx,"Weg in m",x+w,y+h+size*2.22,{align:"right",color:p.ink,size});
  line(ctx,sample(s,v=>g.point(v,trail.height(v))),p.other,4);
  if(level!==undefined)line(ctx,[g.point(0,level),g.point(400,level)],p.mark,2.7,[7,6]);
  for(const d of at){
    const value=trail.height(d),pt=g.point(d,value);
    line(ctx,[g.point(0,value),pt,g.point(d,0)],p.mark,2,[7,7]);
    dot(ctx,...pt,7,p.glow,p.ink,2.2);
  }
  return g;
}
export function reading(s){
  const h=trail.height(s);
  return "Weg "+s+" m. Höhe "+(Math.abs(h-Math.round(h))<1e-8?"":"rund ")+decimal(h,1)+" m.";
}
