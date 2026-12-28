import { beaker } from "../view/amount.js";
import { arrow,label,line,box,group } from "../view/draw.js";
import { notation,frac } from "../view/notation.js";
import { sharedUnit } from "../models/shared-unit.js";

// A transfer between straight-sided vessels. The vertical scale stays
// fixed on both sides. A wrong prediction has its own mark, never water.
export function pourPair(a,b,{guess,refine=false,explain}){
  const pair=sharedUnit([a,b]);
  const [u,v]=pair.given.map(q=>q.ratio.number());
  if(u+v>1)throw RangeError("Ein Liter reicht nicht");
  const alt="Zwei gleiche Literbecher mit "+a.join("/")+" l links und "+b.join("/")+" l rechts."+
    (guess?" Die vermutete Menge steht unten.":"");
  return {alt,explain,duration:4.7,paper:"linen",paint({ctx,p,m,model}){
    const t=model.show?m.range(1.1,3.2):0;
    const fine=refine&&model.show?m.range(.1,1.1):0,done=t===1;
    const y=276,dy=214;
    const cup=(x,parts,volume,fill,tickRight)=>beaker(ctx,p,{x,y,w:157,unit:dy,capacity:1,parts,
      volume,fill,markers:[0,1],refine:pair.n,reveal:fine,size:27,tickRight});
    const level=cup(229,a[1],u+v*t,"#197b7c",false);
    cup(531,b[1],v*(1-t),"#24758b",true);
    if(t>0&&t<1)arrow(ctx,[428,138],[332,138],p.mark,5,16);
    if(guess&&model.show){
      const f=guess[0]/guess[1];
      line(ctx,[[147,level(f)],[335,level(f)]],p.mark,3.6,[5,6]);
      box(ctx,336,level(f)-25,89,50,"#fff8e4",10,p.mark);
      label(ctx,guess.join("/"),380,level(f),{size:31,color:p.mark});
    }
    const proposed=guess?frac(...guess):"?";
    const result=pair.sum.ratio;
    const row=done?[frac(...a),"+",frac(...b),"=",frac(String(result.n),String(result.d))]:
      [frac(...a),"+",frac(...b),guess?"?":"=",proposed];
    group(ctx,{opacity:t>0&&t<1?0:1},()=>{
      notation(ctx,p,row,380,342,{size:42,height:91,width:686});
    });
  }};
}
