import { line,box,dot,group,label,arrow } from "./draw.js";
import { chart } from "./chart.js";
import { clipped } from "./plot.js";

// Show only actual indices. The frame may be cropped on either axis.
// Decide membership from exact data, independently of pixel rounding.
export function limitPlot(ctx,p,g,{value,from=Math.ceil(g.x0),to=Math.floor(g.x1),show=()=>1,
  band=null,entry=null,focus=null,r=7,title="",ink=p.other,axes={}}){
  const {x,y,x0,x1,y0,y1}=g;
  if(![from,to].every(Number.isSafeInteger)||to-from>2000)throw RangeError("Indexfenster prüfen");
  const across=(v,color,dash=[])=>line(ctx,[[x(x0),y(v)],[x(x1),y(v)]],color,2.7,dash);
  if(band)clipped(ctx,g,()=>{
    const hi=band.high.number(),lo=band.low.number();
    box(ctx,x(x0),y(hi),x(x1)-x(x0),y(lo)-y(hi),p.other+"32");
    for(const edge of [lo,hi])across(edge,p.ink,[7,6]);
    across(band.a.number(),p.other);
  });
  const start=entry!==null&&entry>=x0&&entry<=x1;
  chart(ctx,p,g,start?{...axes,yTitle:""}:axes);
  if(start){
    const room=x(entry)-x(x0)-28;
    if(axes.yTitle&&room>30)label(ctx,axes.yTitle,x(x0)+13,y(y1)-20,
      {size:axes.size??23,color:p.ink,align:"left",max:room});
    line(ctx,[[x(entry),y(y0)],[x(entry),y(y1)]],p.ink,2.3,[5,6]);
    label(ctx,"N",x(entry),y(y1)-19,{size:23,color:p.ink});
    if(x(x1)-x(entry)>37)arrow(ctx,[x(entry)+15,y(y1)-19],[x(x1),y(y1)-19],p.ink);
  }
  for(let n=from;n<=to;n++){
    if(n<x0||n>x1)continue;
    const a=value(n),v=typeof a==="number"?a:a.number();
    if(v<y0||v>y1)continue;
    group(ctx,{opacity:show(n)},()=>{
      const inside=!band||!band.side(a),color=inside?ink:p.mark;
      if(focus===n)dot(ctx,x(n),y(v),r+7,null,p.ink,2.3);
      dot(ctx,x(n),y(v),r,inside?color:p.paper,inside?p.paper:color,2.6);
    });
  }
  if(title)label(ctx,title,380,368,{color:p.ink,size:27,max:696});
}
