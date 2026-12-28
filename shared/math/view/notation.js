import { measuredBox } from "./formula-areas.js";
import { group,label,line } from "./draw.js";

// Authored expressions, independent of the answer grammar. Coordinates use
// the math axis (fraction rule / equal sign). Every child reserves its own
// ascent and descent. Scale the entire expression once, after typesetting.
export const frac=(a,b)=>({kind:"fraction",a,b});
export const pow=(a,b)=>({kind:"power",a,b});
export const sub=(a,b)=>({kind:"index",a,b});
export const root=(a,n)=>({kind:"root",a,n});
export const parens=a=>({kind:"parentheses",a});
export const tint=(a,ink)=>({kind:"color",a,ink});

export function typeset(ctx,node,s,ink){
  return measuredBox(ctx,node,layout(ctx,node,s,ink));
}
function layout(ctx,node,s,ink){
  const child=(t,f=1,color=ink)=>typeset(ctx,t,s*f,color);
  if(!Number.isFinite(s)||s<=0)throw RangeError("Schriftgröße prüfen");
  if(typeof node==="number"||typeof node==="string"){
    const text=String(node);
    ctx.save();ctx.font="500 "+s+"px Fraunces,Georgia,serif";
    const w=ctx.measureText(text).width;
    ctx.restore();
    return {w,up:.51*s,down:.51*s,draw(x,y){
      label(ctx,text,x+w/2,y,{size:s,color:ink,face:"Fraunces"});
    }};
  }
  if(Array.isArray(node)){
    if(!node.length)throw Error("Leere Formel");
    const nodes=node.map(n=>child(n)),gap=.17*s;
    const w=nodes.reduce((u,n)=>u+n.w+gap,-gap);
    return {w,up:Math.max(...nodes.map(n=>n.up)),down:Math.max(...nodes.map(n=>n.down)),
      draw(x,y){for(const n of nodes){n.draw(x,y);x+=n.w+gap;}}};
  }
  const {kind}=node;
  if(kind==="color")return child(node.a,1,node.ink);
  if(kind==="fraction"){
    const a=child(node.a,.86),b=child(node.b,.86);
    const w=Math.max(a.w,b.w)+.31*s,pad=.11*s;
    return {w,up:a.up+a.down+pad,down:b.up+b.down+pad,draw(x,y){
      a.draw(x+(w-a.w)/2,y-a.down-pad);b.draw(x+(w-b.w)/2,y+b.up+pad);
      line(ctx,[[x,y],[x+w,y]],ink,s*.047);
    }};
  }
  const a=child(node.a);
  if(kind==="power"||kind==="index"){
    const exp=kind==="power",b=child(node.b,.66);
    const rise=exp?-Math.max(.44*s,a.up-.09*s,b.down+.09*s):Math.max(.34*s,a.down-.16*s,b.up+.04*s);
    return {w:a.w+b.w+.06*s,up:Math.max(a.up,b.up-rise),down:Math.max(a.down,b.down+rise),
      draw(x,y){a.draw(x,y);b.draw(x+a.w+.06*s,y+rise);}};
  }
  if(kind==="root"){
    const degree=node.n===undefined?null:child(node.n,.49);
    const lead=Math.max(.78*s,(degree?.w??0)+.46*s);
    const w=lead+a.w+.18*s,top=a.up+.12*s;
    return {w,up:Math.max(top,degree?degree.up+degree.down+.18*s:0),down:a.down,
      draw(x,y){
        const u=x+lead;
        degree?.draw(x,y-.19*s-degree.down);
        line(ctx,[[u-.76*s,y+.04*s],[u-.6*s,y-.035*s],[u-.41*s,y+a.down-.04*s],
          [u-.09*s,y-top],[x+w,y-top]],ink,.05*s);
        a.draw(u,y);
      }};
  }
  if(kind==="parentheses"){
    const k=.35*s,w=a.w+2*k;
    return {w,up:a.up+.08*s,down:a.down+.08*s,draw(x,y){
      for(const d of [1,-1]){
        const u=d===1?x+k-.06*s:x+w-k+.06*s;
        const arc=Array.from({length:25},(_,i)=>{
          const v=i/24;
          return [u-d*.23*s*4*v*(1-v),y-a.up-.06*s+(a.up+a.down+.12*s)*v];
        });
        line(ctx,arc,ink,.05*s);
      }
      a.draw(x+k,y);
    }};
  }
  throw Error("Unbekannte Satzform");
}
export function notation(ctx,p,node,x,y,{size=46,width=700,height=Infinity,ink=p.ink,align="center",axis=false}={}){
  const box=typeset(ctx,node,size,ink);
  const k=Math.min(1,width/box.w,height/(box.up+box.down));
  const offset=align==="left"?0:align==="right"?-box.w:-box.w/2;
  group(ctx,{x,y,sx:k},()=>box.draw(offset,axis?0:(box.up-box.down)/2));
  return {width:box.w*k,height:(box.up+box.down)*k};
}
