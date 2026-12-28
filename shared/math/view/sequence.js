import { label,arrow,box,group } from "./draw.js";
import { decimal } from "./plot.js";
import { notation,sub } from "./notation.js";

// Nodes are values, edges are operations. A row of n transitions has
// n + 1 nodes. Keep indices visible even before the next value appears.
export function chain(ctx,p,values,{x=76,y=175,end=684,origin=0,name="a",ink=p.other,show=()=>1,
  link=()=>"",active=-1,r=42,advance=show,caption,node,unknown}={}){
  const n=values.length;
  if(n<2||n>12)throw RangeError("Zwei bis zwölf Folgeglieder darstellen");
  const dx=(end-x)/(n-1),width=Math.min(r*2,dx*.65);
  for(const [i,v] of values.entries()){
    const a=x+i*dx,u=show(i);
    const hot=active===i;
    box(ctx,a-width/2,y-r,width,2*r,hot?p.paper:p.soft,14,hot?p.mark:p.grid);
    notation(ctx,p,caption?caption(i):sub(name,origin+i),a,y+r+30,{width,height:38,size:28,ink:hot?p.mark:p.ink});
    if(i>0){
      const start=a-dx+width/2+5,dist=dx-width-10,t=advance===show?u:advance(i);
      group(ctx,{opacity:t},()=>{
        arrow(ctx,[start,y],[start+dist*t,y],ink,3.8,11);
        label(ctx,link(i),a-dx/2,y-32,{color:ink,max:dx-width-5,size:24});
      });
    }
    if(unknown&&!u)label(ctx,unknown,a,y,{color:p.ink,size:30});
    group(ctx,{opacity:u},()=>{
      if(node)return node({x:a,y,i,v,width,height:2*r});
      const text=typeof v==="number"?decimal(v):v;
      label(ctx,text,a,y,{color:hot?p.mark:p.ink,max:width-8,size:34,face:"Fraunces"});
    });
  }
}
