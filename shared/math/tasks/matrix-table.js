import { entries } from "../models/rational-matrix.js";
import { rational } from "../models/triple.js";
import { ledger } from "./ledger.js";
import { number } from "./answer.js";

// Typed cells are also available as live rational values. Incomplete
// or malformed input is unknown, never silently replaced with zero.
export function matrixTable({caption,corner="Ziel",rows,columns,expected,wrong,visual,after}){
  const A=entries(expected);
  if(A.length!==rows.length||A[0].length!==columns.length)throw Error("Zeilen und Spalten prüfen");
  const key=(i,j)=>"cell"+i+"_"+j;
  const read=v=>A.map((row,i)=>row.map((_,j)=>{
    try{
      const s=v[key(i,j)];
      return s?.trim()?rational(s):null;
    }catch{return null;}
  }));
  const cells=A.map((row,i)=>[rows[i],...row.map((q,j)=>number(key(i,j),rows[i]+" · "+columns[j],String(q),{
    wrong:wrong?.(i,j)??"Prüfe den Eintrag mit dieser Zeile und Spalte."}))]);
  const task=ledger({caption,columns:[corner,...columns],rows:cells,
    visual:visual&&{...visual,paint:frame=>visual.paint(frame,read(frame.model.values))},after});
  return {...task,read};
}
