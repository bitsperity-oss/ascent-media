import { group,dot,line,box } from "../view/draw.js";
import { polar } from "../models/geometry.js";
import { slice } from "../view/sector.js";
import { random } from "../core/numbers.js";
import { gradient } from "../view/surface.js";

export function sprinkler(ctx,p,center,r,alpha,{start=0,progress=1,t=0,hose=172}={}){
  const [x,y]=center;
  const rand=random(720);
  const a=alpha*progress;
  if(hose>0)group(ctx,{x,y},()=>{
    const path=Array.from({length:41},(_,i)=>[-.65*D(i)-10*Math.sin(i/6),D(i)]);
    function D(i){return hose*i/40;}
    line(ctx,path,"#09252661",14);
    line(ctx,path,"#2d5a39",10);
    line(ctx,path,"#739455",4);
  });
  const piece=slice(ctx,p,center,r,alpha,{start,ink:"#fffde4",outline:"#ffffda90",rim:"#fffddc",opacity:.16});
  slice(ctx,p,center,r,a,{start,ink:"#163d41",fill:"#217d8c",outline:null,spokes:false,angle:false,opacity:.65});
  const ray=start-a;
  const end=polar(center,r,ray);
  line(ctx,[center,end],"#c9ffffb8",3);
  for(let i=0;i<120;i++){
    const u=(rand()+t*.92)%1;
    const theta=ray+Math.min(a,.14*rand())*u;
    const q=polar(center,r*(.19+.81*u),theta);
    dot(ctx,...q,.7+rand()*1.7,"#d4fcffcf");
  }
  group(ctx,{x,y,angle:ray},()=>{
    dot(ctx,1,3,18,"#20332070");
    dot(ctx,0,0,16,gradient(ctx.createLinearGradient(-7,-12,7,10),"#f6d08d","#ce8936","#7c4220"),"#442c19",2);
    box(ctx,2,-6,26,12,"#eda139",3,"#573f23");
    box(ctx,24,-7,7,14,"#2f4d45",2);
    dot(ctx,0,0,5,"#f5d485","#a25924",2);
  });
  return piece;
}
