import { Fraction as Q } from "../core/numbers.js";
import { regions } from "./overlap.js";

// Row 0 means A, column 0 means B. Index 1 is the complement,
// index 2 the margin. A zero conditioning count yields no probability.
export function contingency(total,a,b,both){
  if(![total,a,b,both].every(Number.isSafeInteger)||!total)
    throw RangeError("Anzahlen und eine positive Gesamtzahl angeben");
  const {left,right,neither}=regions(total,a,b,both);
  const cells=[[both,left,a],[right,neither,total-a],[b,total-b,total]];
  const p=(i,j)=>new Q(cells[i][j],total);
  const givenRow=(i,j)=>cells[i][2]?new Q(cells[i][j],cells[i][2]):null;
  const givenColumn=(i,j)=>cells[2][j]?new Q(cells[i][j],cells[2][j]):null;
  const independent=p(0,0).equals(p(0,2).mul(p(2,0)));
  const transpose=()=>contingency(total,b,a,both);
  function tree(){
    const nodes=[];
    function node(path,count,base){
      const value={path,count,ratio:base?[count,base]:null,mass:new Q(count,total),branches:[]};
      nodes.push(value);return value;
    }
    const root=node([],total,total);
    for(const i of [0,1]){
      const group=node([i],cells[i][2],total);
      root.branches.push(group);
      if(group.count)for(const j of [0,1])group.branches.push(node([i,j],cells[i][j],group.count));
    }
    return {nodes,root,kinds:[0,1],draws:2};
  }
  return {total,a,b,both,cells,p,givenRow,givenColumn,independent,transpose,tree};
}

export function recordsOf(events,left,right){
  if(!events.length)throw RangeError("Die Auswahl ist leer.");
  const parts=events.map(item=>[Boolean(left(item)),Boolean(right(item))]);
  return contingency(events.length,parts.filter(([u])=>u).length,
    parts.filter(([,v])=>v).length,parts.filter(([u,v])=>u&&v).length);
}
