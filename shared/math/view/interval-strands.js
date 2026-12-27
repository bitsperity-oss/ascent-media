import { line,group,dot,label } from "./draw.js";
import { decimal } from "./plot.js";
import { ticks } from "../models/plane.js";

// Keep both endpoints closed when an interval misses. In the film the
// unhooked strand arches upwards, without changing its horizontal extent.
export function intervalStrands(rows,target,{limits,view=[56,54,648,247]}={}){
  const [l,t,w,h]=view;
  if(!rows.length||!Number.isFinite(target)||rows.some(r=>!(r.lo<=r.value&&r.value<=r.hi)))
    throw RangeError("Intervallmitte und Grenzen prüfen");
  const values=rows.flatMap(r=>[r.lo,r.hi]);
  const [a,b]=limits??[Math.min(target,...values),Math.max(target,...values)];
  if(!(b>a&&w>0&&h>0)||[target,...values].some(q=>!Number.isFinite(q)||q<a||q>b))
    throw RangeError("Das Fenster muss alle Intervalle und den Parameter enthalten");
  const X=q=>l+w*(q-a)/(b-a),Y=i=>t+(i+.5)*h/rows.length,x=X(target);
  const items=rows.map((row,i)=>({i,row,y:Y(i),left:X(row.lo),mid:X(row.value),right:X(row.hi),
    hit:row.lo<=target&&target<=row.hi}));
  function paint(ctx,p,{active=()=>1,opacity=()=>1,moveY=item=>item.y,curve=0,
    thread=1,ink=p.other,miss=p.mark,pin=p.ink,caps=true,dashed=true,
    width=Math.min(5,h/rows.length*.24),radius=Math.min(6.6,h/rows.length*.32),join=false,start=t,end=t+h}={}){
    if(thread>0)line(ctx,[[x,start],[x,start+(end-start)*thread]],pin,3.8);
    for(const item of items){
      const {mid,left,right,hit}=item,k=active(item);
      if(!(k>0))continue;
      group(ctx,{opacity:opacity(item)},()=>{
        const color=hit?ink:miss;
        const y=moveY(item),u=mid+(left-mid)*k,v=mid+(right-mid)*k;
        const bend=curve*(hit?.17:-1)*k;
        const path=Array.from({length:curve?41:2},(_,i)=>{
          const a=i/(curve?40:1);
          return [u+(v-u)*a,y+4*a*(1-a)*bend];
        });
        line(ctx,path,color,width,hit||!dashed?[]:[7,5]);
        if(caps)for(const e of [u,v])dot(ctx,e,y,radius*.65,color);
        const ratio=left===right?0:(mid-left)/(right-left);
        dot(ctx,mid,y+4*ratio*(1-ratio)*bend,radius,color,p.paper,1.3);
        if(join&&hit&&k===1){
          const q=right===left?0:(x-left)/(right-left);
          dot(ctx,x,y+4*q*(1-q)*bend,radius*.8,pin);
        }
      });
    }
  }
  function scale(ctx,p,{step=1,unit="",size=22,y=t+h+9}={}){
    line(ctx,[[l,y],[l+w,y]],p.ink,2);
    for(const v of ticks(a,b,step)){
      const u=X(v);
      line(ctx,[[u,y],[u,y+6]],p.ink,2.1);
      label(ctx,decimal(v)+unit,u,y+size+4,{size,color:p.ink});
    }
  }
  return {a,b,X,Y,x,items,paint,scale};
}
