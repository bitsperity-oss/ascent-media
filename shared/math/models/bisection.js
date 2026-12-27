import { Fraction as Q } from "../core/numbers.js";
const q=x=>x instanceof Q?x:Q.decimal(x);

// Preserve sign brackets, not a purported proof of existence. Continuity
// on the closed interval has to be justified separately by the author.
export function bisection(f,left,right){
  const read=x=>({x,y:q(f(x))});
  const bracket=(a,b)=>{
    if(a.x.sub(b.x).n>0n||a.y.n*b.y.n>0n)throw RangeError("Intervall und Randvorzeichen prüfen");
    const root=!a.y.n?a:!b.y.n?b:null;
    const width=b.x.sub(a.x);
    function halve(){
      if(root)return {test:root,next:bracket(root,root)};
      const test=read(a.x.add(b.x).div(2));
      const next=!test.y.n?bracket(test,test):a.y.n*test.y.n<0n?bracket(a,test):bracket(test,b);
      return {test,next};
    }
    return {a,b,root,width,halve};
  };
  return bracket(read(q(left)),read(q(right)));
}
