import { number } from "./answer.js";
import { reveal } from "./reveal.js";
import { polynomial } from "../core/expression.js";
import { table } from "../view/table.js";
import { group,label } from "../view/draw.js";

// A table mirrors exactly the quantities submitted, including erroneous ones.
// An invalid or partial edit is a gap and never becomes a plotted zero.
export function numericRow(values,keys){
  return keys.map(key=>{
    if(!String(values[key]??"").trim())return null;
    try{return polynomial(values[key])[0];}catch{return null;}
  });
}
export function columns({paper="meadow",headings,xs,keys=xs.map((_,i)=>"y"+i),ys,unit,name,
  title,alt,wrong,probe,compare,explain}){
  if(keys.length!==xs.length||ys.length!==xs.length||new Set(keys).size!==keys.length)
    throw Error("Tabellenfelder prüfen");
  const fields=keys.map((key,i)=>number(key,name(xs[i]),ys[i],{unit,wrong:(txt,v)=>wrong(xs[i],txt,v)}));
  const widget=reveal({paper,alt,explain,
    paint({ctx,p,m,model}){
      const values=numericRow(model.values,keys);
      const short=v=>v==null?null:String(v).length>9?"…":String(v).replace("-","−");
      const rows=[[headings[0],...xs],[headings[1],...values.map(short)]];
      if(model.show&&probe){
        rows.push([headings[2],...values.map((v,i)=>short(v==null?null:probe(v,xs[i])))]);
      }
      const pending=model.last?.pending??-1;
      label(ctx,title,380,46,{color:p.ink,face:"Fraunces",size:34,max:700});
      table(ctx,p,rows,{h:76,y:88,active:pending,key:208,show:(i,j)=>j<2?1:m.stagger(i,.25,0,.7)});
      if(model.show&&compare)group(ctx,{opacity:m.range(.8,2)},()=>{
        label(ctx,compare,380,355,{color:p.mark,max:685,size:28});
      });
    }});
  return {fields,widget};
}
