import { patterns } from "../models/bernoulli.js";
import { seedTray } from "../material/seed-tray.js";
import { group } from "../view/draw.js";
import { unfold } from "./unfold.js";

// One concrete arrangement, then every other one with the same count.
// Symmetry never identifies different positions. Order stays left to right
// inside each tray even when the explanation is played backwards.
export function seedCases(n,k,{alt,explain,start,finish,paper="meadow",seed=861}){
  if(!Number.isInteger(n)||n<2||n>6||!Number.isInteger(k)||k<=0||k>=n)
    throw RangeError("Zwei bis sechs Plätze und einen gemischten Fall wählen");
  const items=patterns(n).filter(row=>row.k===k);
  if(items.length>12)throw RangeError("Höchstens zwölf Muster nebeneinanderstellen");
  const cols=items.length<=3?1:items.length<=8?2:3;
  const rows=Math.ceil(items.length/cols),rise=Math.min(145,346/rows);
  const height=rows*rise+22,slot=695/cols;
  const width=Math.min(slot-23,(58*n+20)*(rise-17)/78,458);
  const delay=Math.min(.57,3/(items.length-1)),develop=1.38+delay*(items.length-2)+.55;
  let tray;
  return unfold({alt,explain,start,finish,paper,develop,body:height,foot:121,draw({ctx,model,m}){
    tray??=seedTray(n,{seed});
    const step=model.show?m.range(.13,1.21):0;
    for(const [i,{bits}] of items.entries()){
      const a=i%cols,b=Math.floor(i/cols);
      const x=380+slot*(a-(Math.min(cols,items.length-b*cols)-1)*.5);
      const y=height/2+(b-(rows-1)*.5)*rise;
      if(!i)tray(ctx,380+(x-380)*step,height/2+(y-height/2)*step,
        width+(Math.min(532,(height-30)*(58*n+20)/78)-width)*(1-step),bits);
      else if(model.show)group(ctx,{opacity:m.stagger(i-1,delay,1.38,.49)},()=>tray(ctx,x,y,width,bits));
    }
  }});
}
