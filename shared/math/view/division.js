import { group,label,line,box } from "./draw.js";
import { pow,frac,notation,parens } from "./notation.js";
import { Fraction } from "../core/numbers.js";

const signed=(a,first)=>a.n<0n?"−":first?"":"+";
function monomial(a,k,first){
  const n=a.n<0n?-a.n:a.n;
  const number=a.d===1n?String(n):frac(String(n),String(a.d));
  const symbol=k===1?"x":pow("x",k);
  const items=[signed(a,first)];
  if(!k||a.d!==1n||n!==1n)items.push(number);
  if(k)items.push(symbol);
  return items.filter(x=>x!=="");
}
export function polyLine(coefficients,{zeros=false,downTo=0}={}){
  const terms=[];
  for(let k=coefficients.length-1;k>=downTo;k--){
    const a=coefficients[k];
    if(a.n||zeros)terms.push(monomial(a,k,!terms.length));
  }
  return terms.length?terms:"0";
}

// One stage each for division, multiplication and subtraction. The
// coefficients, blank spaces and operation order share one data source.
export function divisionBoard(ctx,p,D,{stage=D.steps.length*3,progress=1}={}){
  const n=D.initial.length-1;
  if(n<1||n>6)throw RangeError("Ein bis sechs Teilungsschritte möglich");
  const w=544/(n+1),h=Math.min(67,310/(2*n+1));
  const x=k=>143+(n-k+.5)*w,y=i=>71+h*(i+.5);
  const size=Math.min(33,h*.68,w*.32);
  const reveal=(i,draw)=>{if(stage>=i)group(ctx,{opacity:i===stage?progress:1},draw);};
  notation(ctx,p,["Teiler",parens(polyLine([D.a.mul(-1),new Fraction(1)]))],155,34,{size:31,width:264});
  const q=D.quotient.slice();
  while(q.length<n)q.push(new Fraction(0));
  const at=Math.max(0,Math.min(n,Math.ceil(stage/3)));
  if(at)reveal(1,()=>notation(ctx,p,["Q(x)","=",polyLine(q,{downTo:n-at}),at===n?"":"…"].filter(v=>v!==""),
    513,34,{size:31,width:415,ink:p.other}));
  line(ctx,[[26,65],[730,65]],p.grid,2.4);
  for(let i=0;i<=n;i++)box(ctx,x(i)-w*.47,73,.94*w,h*(2*n+1),i%2?p.grid:p.soft+"47",7);
  function term(a,k,j,first,ink){
    notation(ctx,p,monomial(a,k,first),x(k),y(j),{size,height:h*.76,width:w*.9,ink});
  }
  label(ctx,"f(x)",82,y(0),{color:p.ink,size:27});
  for(let k=n;k>=0;k--)term(D.initial[k],k,0,k===n,p.ink);
  for(const [i,s] of D.steps.entries()){
    const k=s.power,j=1+i*2;
    reveal(i*3+1,()=>{
      notation(ctx,p,monomial(s.coefficient,k,true),71,y(j+1),{size,height:h*.78,width:118,ink:p.other});
    });
    reveal(i*3+2,()=>{
      const left=x(k+1)-w*.5,right=x(k)+w*.5;
      label(ctx,"− (",left-27,y(j),{size,color:p.mark});
      label(ctx,")",right+11,y(j),{size,color:p.mark});
      term(s.product[k+1],k+1,j,true,p.mark);term(s.product[k],k,j,false,p.mark);
      line(ctx,[[left-10,y(j)+h*.47],[right+14,y(j)+h*.47]],p.ink,1.9);
    });
    reveal(i*3+3,()=>{
      for(let d=k;d>=0;d--)term(s.rest[d],d,j+1,d===k,k===0?p.other:p.ink);
      if(!k)label(ctx,"Rest",x(1),y(j+1),{color:p.other,size:Math.min(23,size)});
    });
  }
}
