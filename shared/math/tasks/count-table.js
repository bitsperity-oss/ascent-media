import { ledger } from "./ledger.js";
import { number } from "./answer.js";

// "ij" identifies a cell counted from zero. The same indices as
// fourFields() apply to the margins and to the underlying count model.
export function countTable({table,caption,rows,columns,editable,visual,after}){
  const rowNames=rows.concat("Summe"),columnNames=columns.concat("Summe");
  const values=table.cells.map((row,i)=>[rowNames[i],...row.map((count,j)=>{
    const key=""+i+j;
    if(!Object.hasOwn(editable,key))return count;
    return number("cell"+key,rowNames[i]+" · "+columnNames[j],count,{
      wrong:editable[key]||"Verwende die Zeilen- oder Spaltensumme."});
  })]);
  return ledger({caption,columns:["",...columnNames],rows:values,visual,after});
}
