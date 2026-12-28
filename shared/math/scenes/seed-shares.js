import { seedTray } from "../material/seed-tray.js";
import { group,label,line,box } from "../view/draw.js";
import { frac,notation } from "../view/notation.js";
import { unfold } from "./unfold.js";

// Keep the physical spacing and identities of the plants. Only the
// second scale is normalised. Each mark on it is one observation.
export function seedShares(rows,{names=["A","B"],start,finish,alt,explain,seed=182}){
  if(rows.length!==2||names.length!==2||rows.some(data=>!data.length||data.length>12||
    data.some(n=>n!==1&&n!==0)))throw RangeError("Zwei Beete mit je 1 bis 12 Beobachtungen wählen");
  const side=Math.min(58,501/(Math.max(...rows.map(r=>r.length))+.35));
  const plots=rows.map((bits,i)=>({bits,n:bits.length,k:bits.reduce((a,b)=>a+b),i}));
  return unfold({paper:"dusk",body:321,develop:2.1,alt,explain,start,finish,
    draw({ctx,p,progress,done}){
      const x=111,w=501;
      for(const row of plots){
        const {bits,n,k,i}=row,y=57+152*i,width=side*(n+20/58);
        row.draw??=seedTray(n,{seed:seed+19*i});
        label(ctx,names[i],61,y,{size:35,color:p.ink,max:80});
        row.draw(ctx,x+width/2,y,width,bits);
        group(ctx,{opacity:Math.min(1,progress*3)},()=>{
          const top=y+55,ink=i?p.mark:p.other;
          box(ctx,x,top,w,20,p.soft,4);
          if(k)box(ctx,x,top,w*k/n*progress,20,ink,4);
          for(let j=0;j<=n;j++){
            const a=x+w*j/n;
            line(ctx,[[a,top-4],[a,top+24]],p.ink,2.4);
          }
          if(done)notation(ctx,p,[frac(k,n)],680,y+27,{size:41,width:101,height:115});
        });
      }
    }});
}
