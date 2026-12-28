import { label,box,line,group,polygon } from "../view/draw.js";
import { forestTable } from "../material/bark.js";
import { layer,gradient } from "../view/surface.js";
import { readDecimal } from "../tasks/written-decimal.js";
import { readDigits } from "../tasks/numeral.js";

// Return only a complete written entry. A failed parse stays a blank,
// never an invented zero. During the explanation, replace the draft
// by an independently specified example, one line at a time.
export function receiptBook(){
  const desk=forestTable(),ink="#163832",paper="#fff9e6",brown="#893315";
  const slip=layer(760,400,ctx=>{
    desk(ctx);
    box(ctx,77,18,629,363,"#2012047e",6);
    const edge=(x,y,d)=>Array.from({length:69},(_,j)=>[x+j*d*9,y+6*(j%2)]);
    polygon(ctx,[...edge(73,10,1),...edge(685,376,-1)],gradient(ctx.createLinearGradient(73,10,688,376),
      "#efe4bb","#fff8e0","#fffbee","#efe6cc"),"#886b41",1.3);
    box(ctx,86,26,586,53,ink,6);
    line(ctx,[[90,318],[669,318]],"#795b3b",2,[8,6]);
    for(let i=1;i<4;i++)line(ctx,[[94,90+i*55],[662,90+i*55]],"#bdaf89",1.4);
  },1.65);
  return ({title,lines,footer,alt,explain})=>{
    if(lines.length!==4)throw RangeError("Vier Rechnungszeilen nötig");
    const entry=(raw,unit)=>{
      if(!raw)return;
      const text=String(raw).trim();
      const digits=readDigits(text);
      if(!digits&&!readDecimal(text))return;
      if(text.length>9)return "…";
      return (digits??text.replace(".",","))+(unit?" "+unit:"");
    };
    return {duration:4.35,alt,explain,paint({ctx,m,model}){
      ctx.drawImage(slip,0,0,760,400);
      label(ctx,title,379,53,{color:paper,size:35,max:546,weight:580,face:"Fraunces"});
      for(const [i,[name,result,key,unit]] of lines.entries()){
        const y=117+i*55;
        const show=model.show?m.stagger(i,.72,.24,.64):0;
        const guess=key&&entry(model.values?.[key],unit);
        const value=!key||show>.5?result:guess??"…";
        label(ctx,name,109,y,{align:"left",color:ink,size:32,max:345});
        const opacity=key?Math.abs(1-2*show):1;
        group(ctx,{opacity},()=>label(ctx,value,647,y,{
          align:"right",color:key?brown:ink,size:34,max:179,weight:600}));
      }
      label(ctx,model.show&&m.t>=3.2?footer:"Markt am Waldrand",380,346,{color:ink,size:31,max:550,weight:570});
    }};
  };
}
