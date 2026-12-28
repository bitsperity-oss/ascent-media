import { Fraction } from "../core/numbers.js";

// A deliberately small spreadsheet language. Read references as data.
// A dollar fixes the coordinate immediately following it. This lesson
// copies down, so a fixed column alone cannot keep the total in row 5.
function clean(raw){
  const text=raw.trim().toUpperCase();
  if(text.length>100)throw new SyntaxError("Kürze die Formel.");
  if(!text.startsWith("="))throw new SyntaxError("In der Tabelle beginnt eine Formel mit =.");
  const expr=text.slice(1).trim().replace(/\s*([+/:;(),])\s*/g,"$1");
  return expr;
}
function cell(raw){
  const result=/^(\$?)([A-Z])(\$?)([1-9]\d?)$/.exec(raw);
  if(!result)throw new SyntaxError("Schreibe einen Zellnamen mit Spalte und Zeile, zum Beispiel B2.");
  const [,colMark,col,rowMark,n]=result;
  const row=Number(n),fixed=Boolean(rowMark);
  const at=d=>row+(fixed?0:d);
  return {col,row,fixed,at,copy:d=>colMark+col+rowMark+at(d)};
}
export function checkTotal(raw,first=2,last=4){
  const expr=clean(raw);
  const sum=/^(?:SUMME|SUM)\(([^()]+)\)$/.exec(expr);
  const expected=Array.from({length:last-first+1},(_,i)=>first+i);
  if(sum&&sum[1].includes(":")){
    const range=sum[1].split(":").map(cell);
    return range.length===2&&range.every(r=>r.col==="B")&&
      Math.min(...range.map(r=>r.row))===first&&Math.max(...range.map(r=>r.row))===last;
  }
  const terms=(sum?sum[1]:expr).split(sum?/[;,]/:/\+/).map(cell);
  return terms.length===expected.length&&expected.every(row=>terms.some(c=>c.row===row&&c.col==="B"));
}
export function copyShares(raw,counts){
  if(!counts.length||counts.length>97||counts.some(v=>!Number.isSafeInteger(v)||v<0))
    throw RangeError("Anzahlen prüfen");
  const sum=counts.reduce((s,n)=>s+n,0),last=counts.length+2;
  if(!Number.isSafeInteger(sum)||sum<1)throw RangeError("Die Summe muss positiv sein.");
  const expr=clean(raw).replace(/^\(([^()]+)\)$/,"$1"),terms=expr.split("/");
  if(terms.length!==2)throw new SyntaxError("Teile die Zelle mit der Anzahl durch die Zelle mit der Summe. Nutze das Zeichen /.");
  const [a,b]=terms.map(cell);
  const values=[...counts,sum];
  function get(c,i){
    return c.col==="B"?values[c.at(i)-2]:undefined;
  }
  const rows=counts.map((_,i)=>{
    const x=get(a,i),y=get(b,i);
    return {formula:"="+a.copy(i)+"/"+b.copy(i),part:a.at(i),whole:b.at(i),
      value:x!=null&&y?new Fraction(x,y):null,
      reason:x==null?"Zähler fehlt":y==null?"Nenner fehlt":y===0?"Nenner ist null":""};
  });
  const numerator=a.col==="B"&&a.row===2;
  const denominator=b.col==="B"&&b.row===last;
  let issue="";
  if(!numerator)issue="Oben im Bruch brauchst du die Anzahl aus B2. Die erste Farbe steht in Zeile 2.";
  else if(!denominator)issue="Der Nenner soll die Summe aus B"+last+" sein. Prüfe den Zellnamen hinter dem Schrägstrich.";
  else if(a.fixed)issue="Der Zähler bleibt in Zeile 2 stehen. Lass dort die Zeilennummer beim Kopieren mitwandern.";
  else if(!b.fixed)issue="Die Summe wandert nach B"+(last+1)+". Setze das Dollarzeichen direkt vor ihre Zeilennummer.";
  return {rows,issue};
}
