import { sample } from "../models/sample.js";
import { statistics } from "../models/chance.js";
import { meadow } from "../view/meadow.js";
import { decimal } from "../view/plot.js";
import { group,line,label,box } from "../view/draw.js";
import { random } from "../core/numbers.js";

// Two deliberately artificial populations. A path runs by the top row.
// Locations are sampled, never the displayed counts after sorting.
export const counts=[8,7,9,6,6,8,7,5,4,3,3,5,4,4,2,3,3,2,4,2,3,1,1,4,2,4,2,4,4,3,3,2];
export const other=[5,4,8,6,3,4,3,4,6,3,4,4,7,5,4,3,2,3,7,4,6,3,5,6,5,6,7,8,5,6,4,4];
export const places=counts.map((_,i)=>i);
export function observation(population,sites){
  const values=sites.map(i=>population[i]);
  return {values,...statistics(values),sum:values.reduce((a,b)=>a+b,0),sites};
}
export function surveys(n,seed=129){
  const rng=random(seed);
  return Array.from({length:n},()=>observation(counts,sample(places,8,rng)));
}
export function mapGrid(population=counts,seed=170){
  const field=meadow(population,8,{cell:61,seed,edge:true});
  return function(ctx,p,{numbers=0,grid=1,selected=null,word="Wiese",value,ink=p.mark}={}){
    group(ctx,{x:26,y:51},()=>{
      box(ctx,0,0,488,43,"#c49b71",6);
      line(ctx,[[0,21],[488,21]],"#f4d6aa",25);
      label(ctx,"Weg",244,21,{color:"#4c2b19",size:23});
      field.paint(ctx,p,0,43,{selected,numbers,grid,ink:"#fff09f"});
    });
    label(ctx,word,638,113,{size:31,color:p.ink,max:199,face:"Fraunces"});
    if(value){
      label(ctx,value.sum+" : "+value.sites.length,635,192,{size:32,color:p.ink});
      label(ctx,"= "+decimal(value.mean,4),635,248,{size:34,color:ink,weight:600});
      label(ctx,"Blüten je Feld",635,310,{size:24,color:p.ink});
    }
  };
}
