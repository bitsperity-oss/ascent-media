import { unfold } from "./unfold.js";
import { ribbon } from "../material/ribbon.js";
import { dot,box,label,group,line } from "../view/draw.js";

// Compare several group sizes against a single fixed count. Each row
// preserves all the units, including any ungrouped remainder.
export function divisorCards(total,cards,{paper="meadow",start="Teiler von "+total+"?",finish,alt,explain}={}){
  if(!Number.isSafeInteger(total)||total<2||total>16||cards.length<2||cards.length>6||
    !cards.every(v=>Number.isSafeInteger(v)&&v>=1&&v<=total))throw RangeError("Teilung und Karten prüfen");
  const pitch=524/total;
  return unfold({paper,body:385,alt,explain,start,finish,develop:4.7,
    draw({ctx,p,m,progress}){
      for(const [i,n] of cards.entries()){
        const y=195+60*(i-(cards.length-1)/2),rest=total%n,full=total-rest;
        ribbon(ctx,77,y,n,{pinned:false,w:67,h:54,size:29});
        for(let j=0;j<total;j++)dot(ctx,122+(j+.5)*pitch,y,pitch*.23,p.soft,p.ink,1.7);
        if(!progress)continue;
        const order=.08+i*3.1/cards.length;
        group(ctx,{opacity:m.range(order,order+.54)},()=>{
          for(let j=0;j<full;j+=n)box(ctx,122+j*pitch+2,y-19,pitch*n-4,38,"#e1ebbe",8,p.ink);
          for(let j=0;j<total;j++)dot(ctx,122+(j+.5)*pitch,y,pitch*.23,
            j<full?p.other:p.glow,p.ink,1.7);
          if(rest)label(ctx,"Rest "+rest,704,y,{color:p.mark,weight:570,size:27,max:101,read:true});
          else line(ctx,[[691,y],[701,y+9],[718,y-11]],p.ink,4.5);
        });
      }
    }});
}
