import { unfold } from "./unfold.js";
import { diceRecord } from "../models/dice-record.js";
import { die } from "../material/die.js";
import { group,box } from "../view/draw.js";
import { frac } from "../view/notation.js";

export function diceRows(rolls,face,columns,{alt,explain,paper="dusk",finish}={}){
  const {list,hits,positions}=diceRecord(rolls,face,columns);
  return unfold({alt,explain,paper,body:360,develop:8.4,rest:2.1,foot:122,
    start:rolls.length+" Würfe",finish:finish??[frac(hits,rolls.length)," der Würfe"],
    draw({ctx,p,m}){
      const view=positions(m);
      list.forEach(({n,i,hit})=>{
        const [x,y,r]=view[i];
        if(hit)group(ctx,{opacity:m.range(.1,.8)},()=>{
          box(ctx,x-r*1.17,y-r*1.17,r*2.34,r*2.34,p.mark,r*.36);
        });
        die(ctx,n,x,y,r,{tone:m.t>=.55&&hit?"red":"ivory"});
      });
    }});
}
