import { augmented } from "../models/gauss.js";
import { clamp,mix } from "../core/numbers.js";
import { group,box,line,label } from "./draw.js";
import { notation,frac } from "./notation.js";

const minus=s=>String(s).replace("-","−");
export const coefficient=q=>q.d===1n?minus(q.n):frac(minus(q.n),String(q.d));
export const rowName=i=>["I","II","III","IV","V","VI"][i]??String(i+1);
export function rowText({type,to,from,factor:k}){
  const a=rowName(to),b=rowName(from);
  if(type==="swap")return a+" ↔ "+b;
  if(type==="scale")return a+" ← "+(k.n<0n?"("+minus(k)+")":String(k))+" · "+a;
  const f=k.n<0n?k.mul(-1):k;
  return a+" ← "+a+(k.n<0n?" − ":" + ")+(f.equals(1)?"":f+" · ")+b;
}

// The row labels stay in place. Swaps move two intact rows on separate
// tracks. During scaling or addition no intermediate number is invented.
export function rowBoard(ctx,p,input,{view=[41,23,678,350],names=["x","y","z"],right="rechts",
  headings=true,size=43,focus=[],col=-1,leading=[],step,progress=1,opacity=1,cell}={}){
  const rows=step?.before??augmented(input);
  const [l,t,w,h]=view,op=step?.action,n=rows[0].length;
  const top=t+(headings?Math.min(h*.18,47):0),left=l+.128*w,len=w*.865;
  const dx=len/n,dy=(h+t-top)/rows.length;
  const X=j=>left+(j+.5)*dx,Y=i=>top+(i+.5)*dy;
  const ySize=Math.min(size,dy*.58);
  const side=Array.isArray(right)?right:[right],firstRight=n-side.length;
  if(!side.length||firstRight<1)throw RangeError("Spaltenzahl der rechten Seite prüfen");
  const sep=left+firstRight*dx;
  group(ctx,{opacity},()=>{
    box(ctx,left-4,top,len+8,dy*rows.length,p.grid,12);
    if(col>=0)box(ctx,X(col)-dx*.485,top,dx*.97,dy*rows.length,p.other+"22",9);
    if(headings)for(let j=0;j<n;j++)
      label(ctx,j>=firstRight?side[j-firstRight]:names[j]??"x"+(j+1),X(j),.5*(t+top),{color:j===col?p.mark:p.ink,
        size:Math.min(26,h*.1),max:dx*.94,weight:600});
    line(ctx,[[sep,top+3],[sep,t+h-3]],p.ink,2.1);
    for(let i=0;i<rows.length;i++){
      const y=Y(i);
      if(i)line(ctx,[[left,y-dy/2],[left+len,y-dy/2]],p.grid,1.8);
      label(ctx,rowName(i),l+w*.05,y,{color:focus.includes(i)||op?.to===i?p.mark:p.ink,
        size:Math.min(ySize*.76,27),max:w*.09,face:"Fraunces"});
    }
    const draw=(row,i,dyShift=0,sx=1,shift=0,alpha=1)=>{
      const active=focus.includes(i)||i===op?.to;
      const source=op?.from===i;
      const ink=active?p.mark:source?p.other:p.ink;
      group(ctx,{x:left+len/2+shift,y:Y(i)+dyShift,sx,opacity:alpha},()=>{
        if(active||source)box(ctx,-len/2,-.44*dy,len,.88*dy,ink+"17",9,ink);
        for(const [j,q] of row.entries()){
          const u=X(j)-left-len/2;
          const pivot=leading[i]===j;
          const fill=cell?.(i,j,q)??(pivot?p.mark:null);
          if(fill)box(ctx,u-dx*.4,-.381*dy,.8*dx,.762*dy,fill,9);
          notation(ctx,p,coefficient(q),u,0,{size:ySize,width:dx*.84,height:dy*.66,
            ink:fill?p.paper:j===col?p.other:ink});
        }
      });
    };
    for(const [i,row] of rows.entries()){
      if(op?.type==="swap"&&(i===op.from||i===op.to)){
        const sign=i===op.to?1:-1,k=Math.sin(Math.PI*progress);
        const j=i===op.to?op.from:op.to;
        draw(row,i,(Y(j)-Y(i))*progress,1-.56*k,len*.25*sign*k);
      }else if(op?.type==="swap"&&(i-op.to)*(i-op.from)<0){
        draw(row,i,0,1,0,clamp(1-5*Math.sin(Math.PI*progress)));
      }else if(op&&i===op.to){
        const before=progress<.5;
        draw(before?row:step.rows[i],i,0,1,0,clamp(Math.abs(progress-.5)*5));
      }else draw(row,i);
    }
    if(op?.type==="add"){
      const k=Math.sin(Math.PI*progress);
      const x=l+w*.104;
      line(ctx,[[x,Y(op.from)],[x,mix(Y(op.from),Y(op.to),progress)]],p.other,4*k+.1);
    }
  });
  return {X,Y,dx,dy};
}
