import { label,line,box } from "../view/draw.js";
import { bean } from "../material/bean.js";
import { product } from "../view/product.js";
import { factors } from "../models/groups.js";

// Try every possible short side, including equality at a square.
// A failed trial shows the excess beans on a separate short row.
export function shortSides(n){
  const limit=Math.floor(Math.sqrt(n)),pitch=300/limit;
  if(n<4||n>25||!Number.isInteger(n))throw RangeError("4 bis 25 Bohnen nötig");
  return {duration:4.7,requireAnswer:true,paper:"linen",
    alt:n+" Bohnen. Probiere alle kurzen Seiten von 1 bis "+limit+".",
    explain:"Ohne Rest passen "+Array.from({length:limit},(_,i)=>i+1).filter(d=>n%d===0).map(d=>d+" mal "+n/d).join(" und ")+".",
    paint({ctx,p,m,model}){
      label(ctx,n+" Bohnen",380,39,{size:35,color:p.ink});
      for(let d=1;d<=limit;d++){
        const y=70+pitch*(d-.5),u=Math.min(409/n,pitch/(d+1)*.92,36);
        const cols=Math.floor(n/d),rest=n%d;
        const t=m.range(.41+(d-1)*.73,1.36+(d-1)*.73);
        label(ctx,d+" · ?",80,y,{color:p.ink,size:32});
        for(let i=0;i<n;i++){
          const x0=159+i*u,y0=y;
          const x=159+u*Math.floor(i/d),v=y+u*((i%d)-(d-1)/2);
          const loose=i>=n-rest;
          bean(ctx,x0+t*(x-x0+(loose?12:0)),y0+t*(v-y0),u*.47,{id:i,light:t>.9&&loose});
        }
        if(t===1&&model.show)label(ctx,rest?"Rest "+rest:d+" · "+cols,659,y,{size:34,color:rest?p.mark:p.ink});
      }
    }};
}

export function twoBranches(a,b){
  const children=[a,b].map(n=>factors(n));
  if(children.some(v=>v.length!==2))throw RangeError("Zwei Primfaktoren je Ast nötig");
  return {duration:3.9,requireAnswer:true,paper:"meadow",alt:a*b+" zerfällt in "+a+" mal "+b+". Zwei Zweige sind noch offen.",
    explain:"Alle vier Enden sind Primzahlen. "+children.flat().join(" mal ")+" ergibt "+a*b+".",
    paint({ctx,p,m}){
      function node(n,x,y,leaf){
        box(ctx,x-53,y-37,106,74,leaf?p.glow:p.paper,17,p.ink);
        label(ctx,n,x,y,{size:41,color:p.ink});
      }
      for(const [i,n] of [a,b].entries()){
        const x=208+344*i;
        line(ctx,[[380,60],[x,184]],p.other,4.2);
        for(let j=0;j<2;j++){
          const v=x+176*(j-.5),t=m.stagger(2*i+j,.57,.24,.46);
          line(ctx,[[x,184],[v,328]],p.other,4.2);
          node(t===1?children[i][j]:"?",v,328,t===1);
        }
        node(n,x,184,false);
      }
      node(a*b,380,60,false);
    }};
}

export function trialRectangle(ctx,p,n,d){
  if(!(d>1&&n%d===0&&d<n)){
    label(ctx,"? · ? = "+n,380,91,{size:54,color:p.ink,face:"Fraunces"});
    const u=Math.min(56,655/Math.min(15,n));
    for(let i=0;i<n;i++)bean(ctx,380+((i%15)-(Math.min(n,15)-1)/2)*u,
      229+(Math.floor(i/15)-(Math.ceil(n/15)-1)/2)*u,u*.45,{id:i});
    return;
  }
  const hi=Math.max(d,n/d),lo=n/hi;
  product(ctx,p,{total:n,from:hi,unit:Math.min(86,610/hi,292/lo),y:217,
    cell(g,p,unit,i){bean(g,0,0,unit*.455,{id:i});}});
}
