import { plane,ticks } from "../models/plane.js";
import { group,label,line,dot,arrow,box } from "./draw.js";
import { notation } from "./notation.js";
import { curve,decimal } from "./plot.js";
import { slopeLine } from "./rates.js";
import { specimen } from "../material/specimen.js";

// The two traces are synchronised by the same model abscissa. Each
// diagram is scaled independently, so print the *model* slope as well.
export function calculusCard({range,rate,amount,dx=1,exclude=[],symbol="x"}){
  const pair=[rate,amount].map((data,i)=>({...data,
    g:plane(range,data.range,[62+i*372,133,272,153])}));
  return (ctx,p,x,{show=1,tangent=1,values=true}={})=>{
    if(!Number.isFinite(x)||exclude.includes(x)||x<range[0]||x>range[1])
      throw RangeError("Stelle im Definitionsbereich wählen");
    const slope=rate.f(x);
    for(const [i,{g,name,f}] of pair.entries()){
      const color=i?p.mark:p.other,l=62+i*372,center=l+136;
      const present=i?show:1;
      box(ctx,l-48,12,351,375,p.grid,15);
      label(ctx,i?"Stammfunktion F":"Ausgangsfunktion f",center,40,{size:23,color:p.ink});
      specimen(ctx,l-16,38,19,{red:!!i,teeth:!!i});
      group(ctx,{opacity:1-present},()=>label(ctx,"?",center,200,{size:73,color,face:"Fraunces"}));
      group(ctx,{opacity:present},()=>{
        notation(ctx,p,name,center,89,{size:34,width:307,height:61,ink:color});
        for(const y of new Set([0,g.y0,g.y1])){
          if(y<g.y0||y>g.y1)continue;
          line(ctx,[g.point(g.x0,y),g.point(g.x1,y)],y?p.grid:p.ink,y?1.5:2);
          label(ctx,decimal(y),l-8,g.y(y),{size:18,color:p.ink,align:"right",max:37});
        }
        for(const a of ticks(...range,dx)){
          line(ctx,[g.point(a,g.y0),g.point(a,g.y1)],a?p.grid:p.ink,a?1.3:2);
          label(ctx,decimal(a),g.x(a),305,{size:19,color:p.ink});
        }
        for(const a of exclude)line(ctx,[g.point(a,g.y0),g.point(a,g.y1)],p.mark,2.1,[7,5]);
        curve(ctx,g,f,color,{exclude,width:4.2});
        const point=g.point(x,f(x));
        line(ctx,[g.point(x,g.y0),point],p.ink,2.2,[4,5]);
        if(i&&tangent)slopeLine(ctx,p,g,[x,f(x)],slope,{progress:tangent,width:3,dash:[8,5],ink:p.ink});
        if(!i)arrow(ctx,g.point(x,0),point,p.ink,3.8,11);
        dot(ctx,...point,7,p.glow,p.ink,2.7);
        if(values)label(ctx,(i?"Steigung":"Höhe")+" ≈ "+decimal(slope,3),center,337,{size:22,color,weight:600});
        label(ctx,symbol+" ≈ "+decimal(x,2),center,367,{size:20,color:p.ink});
      });
    }
  };
}
