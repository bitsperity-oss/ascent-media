import { pouch } from "../material/pouch.js";
import { bean } from "../material/bean.js";
import { box,group,label } from "../view/draw.js";
import { layer } from "../view/surface.js";
import { digitGroups } from "../models/digit-groups.js";

function sample(n){
  return layer(286,240,ctx=>{
    pouch(ctx,137,129,260,[],{seed:55+n});
    const cols=n<7?3:4,rows=Math.ceil(n/cols);
    const r=48/rows;
    for(let i=0;i<n;i++){
      const j=Math.floor(i/cols),count=Math.min(cols,n-j*cols);
      bean(ctx,137+(i%cols-(count-1)/2)*r*2.08,154+(j-(rows-1)/2)*r*2.13,r,{light:true,id:i+11*n});
    }
  },1.65);
}

export function packingTest(total,options=[5,6,9]){
  const tally=digitGroups(total);
  const title=total+" Bohnen";
  const samples=options.map(sample);
  return {duration:4.2,paper:"meadow",
    alt:title+". Zur Wahl stehen Tüten für "+options.join(", ")+" Bohnen.",
    explain:({done})=>done?options.map(n=>Math.floor(total/n)+" Tüten zu "+n+", Rest "+total%n+".").join(" "):
      "Endziffer "+tally.last+", Quersumme "+tally.sum+".",
    paint({ctx,p,m,model}){
      label(ctx,title,380,41,{size:41,weight:580,color:p.ink});
      for(const [i,n] of options.entries()){
        const x=380+243*(i-(options.length-1)/2);
        ctx.drawImage(samples[i],x-111,73,230,193);
        label(ctx,"je "+n,x,290,{size:33,color:p.ink});
        if(model.done)group(ctx,{opacity:m.stagger(i,.75,.3,.42)},()=>{
          const rest=total%n;
          box(ctx,x-106,323,212,59,rest?p.paper:p.glow,11,p.grid);
          label(ctx,rest?"Rest "+rest:Math.floor(total/n)+" Tüten",x,353,
            {size:32,max:197,color:rest?p.mark:p.ink,weight:610});
        });
      }
      if(!model.done&&model.show)group(ctx,{opacity:m.range(.1,.64)},()=>{
        label(ctx,"Endziffer "+tally.last+"      Quersumme "+tally.sum,380,351,{size:32,color:p.ink});
      });
    }};
}
