import { seedTray } from "../material/seed-tray.js";
import { forestTable } from "../material/bark.js";
import { random } from "../core/numbers.js";
import { sample } from "../models/sample.js";
import { percentOf } from "../models/percent.js";
import { box,line,group,label } from "../view/draw.js";
import { shareLine } from "../view/share-line.js";
import { decimal } from "../view/plot.js";

const ink="#123b36",cream="#fff7d4",mint="#aaf3e4",gold="#ffcb64";

// Equal sized seeds and equal sized wholes are different choices.
// Keep both views tied to the same observations. Never add plants
// to the actual bed when extending a fraction.
export function trialPair(pairs,{seed=904,names=["A","B"]}={}){
  if(pairs.length!==2||names.length!==2)throw RangeError("Zwei Beete angeben");
  const table=forestTable(),rng=random(seed);
  const trials=pairs.map(([k,n,cols],i)=>{
    if(!Number.isSafeInteger(n)||n<1||!Number.isSafeInteger(cols)||cols<1||cols>10||n%cols||n/cols>5)
      throw RangeError("Ein bis fünf vollständige Reihen wählen");
    const rows=n/cols;
    const ids=Array.from({length:n},(_,j)=>j);
    const hits=new Set(sample(ids,k,rng));
    const trays=Array.from({length:rows},(_,j)=>seedTray(cols,{seed:seed+151*i+11*j}));
    const percent=percentOf(k,n),rate=decimal(percent.number(),2)+" %";
    const text=k+" von "+n,accent=i?gold:mint;
    const x=202+356*i,y=100+151*i;
    return {i,k,n,cols,rows,ids,hits,trays,percent,rate,text,x,y,accent,name:names[i]};
  });
  const size=Math.min(58,309/(Math.max(...trials.map(q=>q.cols))+20/58),245/(Math.max(...trials.map(q=>q.rows))*1.36));
  function stage(ctx){
    table(ctx);
    box(ctx,19,14,722,371,"#0a302be0",17,"#fdd887");
  }
  function word(ctx,s,x,y,{color=cream,size=34,max=316}={}){
    label(ctx,s,x,y,{size,color,max,halo:ink,haloWidth:5});
  }
  function note(ctx,text){
    word(ctx,text,380,348,{size:35,max:687,color:gold});
  }
  function beds(ctx,{current=-1,growth=()=>1,title=q=>q.name,footer,marks=false}={}){
    stage(ctx);
    line(ctx,[[380,40],[380,312]],"#f5deb38c",1.9,[9,8]);
    for(const q of trials){
      const {x,i,rows,cols,accent,hits}=q;
      word(ctx,title(q),x,49,{color:accent});
      const w=size*(cols+20/58),top=197-1.36*size*(rows-1)/2;
      for(const [j,tray] of q.trays.entries()){
        const y=top+j*1.36*size;
        const row=Array.from({length:cols},(_,u)=>{
          const index=j*cols+u;
          return hits.has(index)?growth(q,index):0;
        });
        tray(ctx,x,y,w,row);
        if(marks)row.forEach((v,u)=>{
          if(v<1)return;
          const cx=x+size*(u+.5-cols/2);
          line(ctx,[[cx-.28*size,y+.51*size],[cx+.28*size,y+.51*size]],cream,4.2);
        });
      }
      if(current!==-1&&current!==i)box(ctx,x-169,75,338,249,ink+"ae",8);
    }
    if(footer)note(ctx,footer);
  }
  function bars(ctx,{equal=1,caption=q=>q.text,footer,split=true,top=118,step=134,progress=1}={}){
    stage(ctx);
    const maximum=Math.max(...trials.map(q=>q.n));
    for(const q of trials){
      const {i,k,n,name,accent}=q,y=top+i*step;
      const w=503*(equal+(1-equal)*n/maximum);
      word(ctx,caption(q),378,y-38,{color:accent,max:538});
      group(ctx,{opacity:progress},()=>shareLine(ctx,{x:179,y,w,h:51,part:k,total:n,title:name,split,
        dark:i?"#9f351c":"#11685b",light:"#ffe2a3",ink:cream,background:ink}));
    }
    if(footer)note(ctx,footer);
  }
  return {trials,stage,word,note,beds,bars};
}
