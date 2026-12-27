import { Fraction } from "../core/numbers.js";

// Finite colour tree. Each edge stores the conditional fraction and each
// node the probability of its complete prefix. Zero-weight draws are absent.
export function urn(counts,draws=2,{replace=false}={}){
  const kinds=Object.keys(counts);
  const total=bag=>kinds.reduce((s,key)=>s+bag[key],0);
  const n=total(counts);
  if(!Number.isSafeInteger(n)||n<=0||kinds.some(k=>!Number.isSafeInteger(counts[k])||counts[k]<0))
    throw new RangeError("Nichtnegative Anzahlen und mindestens ein Objekt erwartet");
  if(!Number.isSafeInteger(draws)||draws<1||draws>100||(!replace&&draws>n))
    throw new RangeError("Anzahl der Züge prüfen");
  const leaves=[],nodes=[];
  function grow(bag,path,mass,chance,ratio){
    if(nodes.length>=10000)throw new RangeError("Zu viele Pfade für die Darstellung");
    const node={bag,path,mass,chance,ratio,branches:[]};
    nodes.push(node);
    if(path.length===draws){leaves.push(node);return node;}
    const size=total(bag);
    for(const key of kinds)if(bag[key]){
      const weight=new Fraction(bag[key],size);
      const next=replace?bag:{...bag,[key]:bag[key]-1};
      node.branches.push(grow(next,[...path,key],mass.mul(weight),weight,[bag[key],size]));
    }
    return node;
  }
  const one=new Fraction(1),root=grow({...counts},[],one,one,[1,1]);
  const event=test=>leaves.filter(node=>test(node.path)).reduce((acc,node)=>acc.add(node.mass),new Fraction(0));
  return {kinds,draws,replace,root,nodes,leaves,event};
}
