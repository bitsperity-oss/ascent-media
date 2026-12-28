import { label,box,line,group } from "../view/draw.js";
import { readRegion } from "../view/reading.js";
import { unfold } from "./unfold.js";

// Lay out the same tokens before and after the answer. Each bracket
// follows an inclusive token interval. Two disjoint scopes can be
// named separately, even on a narrow phone.
export function markedTerm({parts,marks,alt,explain,start,finish}){
  if(![1,2].includes(marks.length)||marks.some(([l,r,title],i)=>
    !Number.isInteger(l)||!Number.isInteger(r)||l<0||l>r||r>=parts.length||
    !title||(i&&l<=marks[i-1][1])))throw Error("Getrennte Bereiche des Terms angeben");
  return unfold({alt,explain,start,finish,body:267,foot:105,develop:2.1,draw({ctx,progress}){
    const dark="#113b3a",light="#fff2ce",gold="#ffcb71";
    box(ctx,24,17,712,244,dark,15);
    ctx.save();ctx.font="540 84px Plex,system-ui,sans-serif";
    const widths=parts.map(s=>ctx.measureText(s).width);
    ctx.restore();
    const length=widths.reduce((x,y)=>x+y)+5*(parts.length-1);
    const scale=Math.min(1,604/length);
    const bounds=[];
    let x=380-scale*length/2;
    for(const [i,w] of widths.entries()){
      label(ctx,parts[i],x+w*scale/2,91,{weight:540,size:84*scale,color:light});
      bounds.push([x,x+w*scale]);x+=(w+5)*scale;
    }
    readRegion(ctx,bounds[0][0]-5,32,length*scale+10,119,84*scale);
    for(const [j,[l,r,title]] of marks.entries()){
      const a=bounds[l][0],b=bounds[r][1],mid=(a+b)/2;
      const to=marks.length===1?380:j?550:210;
      const f=Math.min(1,Math.max(0,progress*1.65-j*.65));
      const color=j?"#bdebdc":gold;
      group(ctx,{opacity:f},()=>{
        const half=(b-a)*f/2;
        line(ctx,[[mid-half,144],[mid-half,156],[mid+half,156],[mid+half,144]],color,4);
        line(ctx,[[mid,156],[to,193]],color,2.4);
        label(ctx,title,to,218,{color,size:34,max:marks.length===1?627:320});
      });
    }
  }});
}
