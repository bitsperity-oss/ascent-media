import { box,label,line,group } from "../view/draw.js";
import { stockTiles } from "./seed-inventory.js";
import { forestTable } from "../material/bark.js";
import { crate,filledPacket } from "../material/seed-packet.js";
import { readDigits } from "../tasks/numeral.js";

const ink="#113e34",rust="#88360e";
const opt=(size,color=ink)=>({size,color,weight:580});
const groups=["Billionen","Milliarden","Millionen","Tausender","Einer"];
const right=i=>656-i*138;

// Match each printed digit to its package. Incorrect and unfinished
// input stays visible in the fields without inventing extra contents.
export function baseCards(base,{code="101",key,explain}={}){
  const table=forestTable();
  const live=record=>key?readDigits(record.values[key],base):code;
  const ready=record=>{
    const digits=live(record);
    return digits?.length===3?digits:null;
  };
  return {paper:"linen",duration:3.3,explain,requireAnswer:true,
    alt:r=>{
      const digits=ready(r);
      return "Eine Tüte fasst "+base+" Bohnen. Ein Karton fasst "+base+" Tüten. "+
        (digits?"Zu sehen sind von links nach rechts "+digits[0]+" Kartons, "+digits[1]+" Tüten und "+digits[2]+" einzelne Bohnen.":"Drei Felder warten auf deinen Eintrag.");
    },
    paint({ctx,m,model}){
      table(ctx);
      box(ctx,44,21,672,358,"#fff2d6",14,"#7b5734");
      const digits=ready(model);
      const counts=digits?[...digits].reverse().map(Number):[0,0,0];
      const large=base===2&&counts[2]===1;
      stockTiles(ctx,large?[counts[0],counts[1],0]:counts,{x:380,y:171,size:1.55,base});
      if(large){
        crate(ctx,181.6,171,153);
        for(const x of [145,218])filledPacket(ctx,x,171,124,2);
      }
      for(let i=0;i<3;i++){
        const x=380+198.4*(i-1);
        label(ctx,["Kartons","Tüten","Einzelne"][i],x,43,{...opt(29)});
        if(!model.show||m.stagger(2-i,.52,.2,.39)<.5)label(ctx,digits?.[i]??"?",x,319,opt(48,rust));
      }
      if(!model.show)return;
      const weights=[base*base,base,1];
      for(let i=0;i<3;i++){
        const x=380+198.4*(i-1);
        const u=m.stagger(2-i,.52,.2,.39);
        group(ctx,{opacity:2*u-1},()=>{
          label(ctx,counts[2-i]+" · "+weights[i],x,321,opt(37,rust));
        });
      }
    }};
}

export function triads(text,{key,explain}={}){
  const table=forestTable();
  const read=r=>key?readDigits(r.values[key]):text;
  return {paper:"linen",duration:3.8,requireAnswer:true,explain,
    alt:r=>"Stellentafel von Billionen bis zu den Einern. "+(read(r)??"Die fünf Gruppen sind noch leer."),
    paint({ctx,model,m}){
      table(ctx);
      box(ctx,28,47,704,306,"#fff4d8",14);
      const raw=read(model),digits=raw&&raw.length<=15?raw:"";
      label(ctx,"Von rechts in Dreiergruppen",380,98,{...opt(32),face:"Fraunces"});
      for(let i=4;i>=0;i--){
        const x=right(i),s=digits.padStart(15," ").slice((4-i)*3,(5-i)*3).trim();
        box(ctx,x-64,153,128,98,i%2?"#f1dab9":"#deebd8",8,ink);
        label(ctx,s||"·",x,201,{...opt(47,i===4?rust:ink),max:116});
        label(ctx,groups[4-i],x,286,{...opt(26),max:131});
        if(model.show&&s)group(ctx,{opacity:m.stagger(i,.5,.08,.28)},()=>{
          line(ctx,[[x-48,236],[x+48,236]],rust,4);
        });
      }
    }};
}
