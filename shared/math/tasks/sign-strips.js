import { spotMap } from "./spot-map.js";
import { label,line,box,dot } from "../view/draw.js";


// Each column denotes an open interval. Spacing is categorical, so
// infinite rays can be displayed without inventing endpoint values.
export function signStrips({name,labels,signs,centers=true,explain,key="signs",paper="linen",alt,top}){
  const n=signs.length,w=686/n,at=i=>37+w*i;
  if(n<2||n>4||!signs.every(x=>[-1,1].includes(x))||labels.length!==n+1)
    throw Error("Zwei bis vier Vorzeichenbereiche erwartet");
  const interval=i=>labels[i]+" < x < "+labels[i+1];
  const values=v=>v[key]??Array(n).fill(0);
  const title=s=>s===1?"positiv":s===-1?"negativ":"offen";
  function widget({container,record,update}){
    function select(i){
      const next=values(record.values).slice();
      next[i]=next[i]===1?-1:1;
      update(key,next);
    }
    const spots=signs.map((_,i)=>({x:at(i+.5),y:321,w:w-9,h:125,
      name:()=>name+" für "+interval(i)+", "+title(values(record.values)[i])}));
    function paint(frame){
      const {ctx,p}=frame;
      if(top)top({...frame,model:record});
      else label(ctx,name,380,80,{size:44,color:p.ink,face:"Fraunces"});
      const now=values(record.values);
      line(ctx,[[37,235],[723,235]],p.ink,2.4);
      for(const [j,text] of labels.entries()){
        const x=at(j);
        line(ctx,[[x,228],[x,242]],p.ink,2.8);
        label(ctx,text,x,202,{size:28,color:p.ink,max:67});
        if(j>0&&j<n&&centers)dot(ctx,x,235,7,p.glow,p.ink,2.7);
      }
      for(const [i,s] of now.entries()){
        const x=at(i+.5),ink=s>0?p.mark:s<0?p.other:p.ink;
        box(ctx,x-w/2+6,265,w-12,112,s>0?p.mark+"1d":s<0?p.other+"1a":p.soft,17,ink);
        label(ctx,s>0?"+":s<0?"−":"?",x,303,{size:42,color:ink});
        label(ctx,title(s),x,349,{size:22,color:ink,max:w-15});
      }
    }
    return spotMap(container,{label:alt,spots,select,frame:()=>({paint,paper})});
  }
  function validate(v){
    const i=signs.findIndex((s,j)=>s!==values(v)[j]);
    if(i===-1)return null;
    if(!values(v)[i])return "Markiere noch das Vorzeichen im Bereich "+interval(i)+".";
    return "Prüfe "+interval(i)+". "+(explain?.[i]??"Setze eine Stelle aus diesem Bereich ein.");
  }
  return {widget,validate};
}
