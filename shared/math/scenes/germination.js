import { bench,shadow } from "../material/bench.js";
import { sapling } from "../material/sapling.js";
import { seedbed } from "../material/seedbed.js";
import { gradient,ellipse } from "../view/surface.js";
import { box,dot,line,group,label,polygon,trace } from "../view/draw.js";
import { ease } from "../core/numbers.js";
import { scaleBars,barAxes } from "../view/bars.js";
import { decimal } from "../view/plot.js";

export function twins(){
  const table=bench("dawn",731);
  return (ctx,left,right,{title,veil}={})=>table(ctx,()=>{
    shadow(ctx,380,334,250,36);
    polygon(ctx,[[171,223],[589,223],[558,333],[202,333]],gradient(ctx.createLinearGradient(170,0,583,0),
      "#693426","#ac5432","#d3844f","#7d3321"),"#5b321e",3);
    box(ctx,155,206,450,42,gradient(ctx.createLinearGradient(155,205,600,206),"#803525","#f4a666","#a14e2e"),8,"#79381e");
    ellipse(ctx,380,207,224,20);ctx.fillStyle="#57321d";ctx.fill();
    for(const [i,t] of [left,right].entries()){
      const x=269+222*i;
      sapling(ctx,x,209,(i?158:177)*t,58+i*47);
      ellipse(ctx,x,212,19-10*t,10-5*t,i?.22:-.32);
      ctx.fillStyle="#f2bc68";ctx.fill();
    }
    if(veil)ctx.drawImage(veil,0,0,760,400);
    for(const i of [0,1])label(ctx,i?"R":"L",269+222*i,289,{size:35,color:"#fff2c3",weight:600,halo:"#692e1b"});
    if(title){
      box(ctx,202,342,356,49,"#173e37ef",17);
      label(ctx,title,380,366,{size:27,color:"#fff1cb",max:332});
    }
  });
}

// Keep outcome tiles distinct as their probability masses stack up.
// A common baseline and height scale apply to every piece of a column.
export function seedLaw({rows,law}){
  const pots=rows.map(({a,b},j)=>seedbed(2,1,i=>[a,b][i]?"green":"seed",{seed:372+j,side:60}));
  const max=law.atoms.some(a=>a.p.number()>.8)?100:80;
  const s=scaleBars({x:383,y:61,w:353,h:268,min:0,max,count:3,step:20});
  return (ctx,p,{focus=-1,showValues=true,showMass=true,progress=[1,1,1,1],totals=true,bars=true}={})=>{
    if(bars){
      barAxes(ctx,p,s,{unit:"%",size:21});
      for(let x=0;x<3;x++)label(ctx,"X = "+x,s.X(x),s.baseline+35,{size:24,color:p.ink});
    }
    label(ctx,"L",83,29,{color:p.ink,size:23});
    label(ctx,"R",143,29,{color:p.ink,size:23});
    if(showValues)label(ctx,"X",219,29,{color:p.ink,size:23});
    if(showMass)label(ctx,"P",294,29,{color:p.ink,size:23});
    const levels=[0,0,0];
    for(const [j,row] of rows.entries()){
      const y=90+81*j,x=row.x,mass=row.p.number()*100;
      const ink=j===1?p.mark:p.other;
      group(ctx,{opacity:focus===-1||focus===j?1:.58},()=>{
        if(focus===j)box(ctx,12,y-37,325,74,p.soft,12,ink);
        group(ctx,{x:53,y:y-30},()=>pots[j].draw(ctx));
        if(showValues)label(ctx,x,219,y,{size:30,color:ink,weight:600});
        if(showMass)label(ctx,decimal(mass,2)+" %",294,y,{size:24,color:p.ink,max:75});
      });
      if(!bars)continue;
      const top=s.Y(levels[x]+mass),h=s.Y(levels[x])-top;
      const t=progress[j];
      if(t>0&&mass>0){
        // Route the cue above previous columns. Never drag a probability
        // through a different outcome or show it at an intermediate height.
        const center=s.X(x);
        if(t<1){
          const thread=trace([[335,y],[335,12],[center,12],[center,top]],Math.min(1,t/.68));
          group(ctx,{opacity:1-ease((t-.68)/.31)},()=>{
            line(ctx,thread,ink,2.4,[4,5]);
            dot(ctx,...thread.at(-1),7,ink,p.paper,2.3);
          });
        }
        const u=ease((t-.62)/.28);
        if(u>0)box(ctx,center-39*u,top,78*u,h,ink,0,p.paper);
        if(h>30)group(ctx,{opacity:ease((t-.86)/.13)},()=>{
          label(ctx,decimal(mass,2),center,top+h/2,{size:24,color:p.paper});
        });
      }
      levels[x]+=mass;
    }
    if(bars&&totals)for(const [i,{p:chance}] of law.atoms.entries())
      label(ctx,decimal(chance.number()*100,2)+" %",s.X(i),s.Y(levels[i])-22,{size:25,color:p.ink});
    if(!bars&&focus>=0){
      const {x,a,b}=rows[focus];
      label(ctx,a+" + "+b,545,157,{color:p.ink,size:51});
      line(ctx,[[434,203],[655,203]],p.grid,3);
      label(ctx,"X = "+x,545,257,{color:p.mark,size:50});
    }
  };
}
