import { stickRow } from "../models/stick-row.js";
import { group } from "../view/draw.js";
import { rod } from "../material/rod.js";

// Separate owners without duplicating a single common side. Recolouring
// keeps the count legible even when the learner has disabled movement.
export function stickFence(ctx,n,{x=380,y=122,max=662,split=0,kind="first"}={}){
  const u=Math.min(137,max/(n+.19*(n+1))),w=Math.min(18,.145*u);
  const a=x-n*u/2;
  for(const s of stickRow(n)){
    const start=s.vertical&&s.i===0;
    let dx=0,dy=0,index=0;
    if(kind==="shared")index=s.shared?1:0;
    if(kind==="first"||kind==="single"){
      const k=kind==="single"&&!start?s.owner+1:s.owner;
      index=k;
      dx=(k-(n-(kind==="single"?0:1))*.5)*u*.17*split;
    }
    if(kind==="lines"){
      dy=s.vertical?0:(s.j===0?-1:1)*.23*u*split;
      index=s.vertical?2:s.j;
    }
    const ink=["#c5803a","#257464","#ae4521"];
    const fill=kind==="lines"?ink[index]:index===0?ink[0]:ink[1+(index+1)%2];
    const px=a+u*(s.i+(s.vertical?0:.5)),py=y+u*(s.j-(s.vertical?0:.5));
    group(ctx,{x:px+dx,y:py+dy,angle:s.vertical?Math.PI/2:0},()=>{
      rod(ctx,-(u-w)/2,-w/2,u-w,w,{fill,edge:"#55361b",offset:s.i*29});
    });
  }
}
