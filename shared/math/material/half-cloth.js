import { forestTable } from "./bark.js";
import { box,line,group } from "../view/draw.js";
import { gradient,layer } from "../view/surface.js";
import { clamp,mix } from "../core/numbers.js";

// One square metre in plan. Vertical lines mark decimetres and then
// centimetres. Rows remain decimetres throughout. Reassembling the
// right column uses rigid translations of four equal pieces.
export function halfCloth(){
  const table=forestTable(),s=300,a=s/4,h=s/10;
  const ivory="#ffefbc",ink="#133931";
  const cloth=(w,h,colors)=>layer(w,h,g=>{
    box(g,0,0,w,h,gradient(g.createLinearGradient(0,0,w,h),...colors));
    for(let i=1;i<w;i+=3)line(g,[[i,0],[i,h]],"#ffe6ac37",.8);
    for(let j=2;j<h;j+=3)line(g,[[0,j],[w,j]],"#07262137",.8);
  },2);
  const gold=cloth(a,h,["#fdc55b","#cd7538","#ffb65c"]);
  const green=cloth(s,h,["#278471","#1b6152","#548e64"]);
  return (ctx,{column=0,row=0,fine=0,square=0,extend=0,parts=[]}={})=>{
    table(ctx);
    const x=56,y=53;
    box(ctx,x+2,y+5,s+4,s+4,"#221605a1",5);
    box(ctx,x,y,s,s,"#fff1c8",2);
    group(ctx,{opacity:square},()=>{
      ctx.drawImage(gold,x,y,h,h);
    });
    const grid=(steps,u,vertical)=>{
      for(let i=1;i<steps;i++)group(ctx,{opacity:clamp(u*steps-i+1)},()=>{
        line(ctx,vertical?[[x+i*h,y],[x+i*h,y+s]]:[[x,y+i*h],[x+s,y+i*h]],"#805331",1.6);
      });
    };
    grid(10,column,true);grid(10,row,false);
    box(ctx,x,y,s,s,null,1,ink);
    function piece(u,v,w,bitmap){
      const on=w===a;
      const strokes=on?25:100;
      ctx.drawImage(bitmap,u,v,w,h);
      if(fine>0)group(ctx,{opacity:fine},()=>{
        for(let j=1;j<strokes;j++){
          const z=u+j*w/strokes;
          line(ctx,[[z,v],[z,v+h]],j%10?ivory+"ad":ink,j%10?.85:1.55);
        }
      });
      if(!on)for(let k=1;k<10;k++)line(ctx,[[u+k*h,v],[u+k*h,v+h]],ivory,1.65);
      box(ctx,u,v,w,h,null,1,ink);
    }
    const moving=[];
    for(let i=0;i<4;i++){
      group(ctx,{opacity:clamp(4*extend-i)},()=>{
        piece(x,y+i*h,s,green);
        const t=parts[i]??0;
        if(t===0||t===1)piece(t?x+i*a:x+s,t?y+4*h:y+i*h,a,gold);
        else moving.push([i,t]);
      });
    }
    for(const [i,t] of moving){
      const u=mix(x+s,x+i*a,t),v=mix(y+i*h,y+4*h,t)+t*(1-t)*95;
      box(ctx,u+3,v+7,a,h,"#3d210878",1);
      piece(u,v,a,gold);
    }
    return {x,y,s};
  };
}
