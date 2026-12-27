import { binomial } from "./binomial.js";
import { notation,pow,parens } from "./notation.js";
import { label,group,line } from "./draw.js";

// Keep the two counting arguments and the two powers legible on a
// narrow screen. Terms may be symbols, decimals, or typeset fractions.
export function binomialMass(ctx,p,{n="n",k="k",missing="n − k",hit="p",miss="1 − p",
  x=380,y=166,size=43,width=710,show=[1,1,1],captions=true}={}){
  const marks=["Muster","Treffer","Nieten"];
  const cells=[x-width*.34,x-width*.053,x+width*.256],inks=[p.other,p.mark,p.ink];
  for(const [i,c] of cells.entries())group(ctx,{opacity:show[i]},()=>{
    if(!i)binomial(ctx,p,c,y,n,k,{size,ink:inks[i]});
    else notation(ctx,p,pow(i===1?hit:parens(miss),i===1?k:missing),c,y,{
      size:size*1.14,width:width*(i===1 ? .21 : .366),height:2.6*size,ink:inks[i]});
    if(i)label(ctx,"·",x+width*(i===1?-.19:.064),y,{size,color:p.ink});
    if(captions){
      line(ctx,[[c,y+1.33*size],[c,y+1.77*size]],inks[i],2.2);
      label(ctx,marks[i],c,y+2.35*size,{size:size*.66,color:inks[i],weight:600});
    }
  });
}
