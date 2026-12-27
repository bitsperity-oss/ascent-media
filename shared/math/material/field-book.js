import { forestTable } from "./bark.js";
import { grain } from "./fibre.js";
import { group,line,dot,box } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";

// Keep ink live so measured points, models and pointers share a projection.
export function fieldBook({seed=342,ruled=false}={}){
  const desk=forestTable();
  const page=layer(760,400,g=>{
    desk(g);
    group(g,{x:385,y:200,angle:-.019},()=>{
      box(g,-324,-178,666,374,"#32170566",9);
      box(g,-331,-190,661,378,"#1b4137",9,"#d6a757");
    });
    for(const k of [3,2,1,0]){
      const paper=gradient(g.createLinearGradient(81,0,707,301),"#d4c195","#f6f1dc","#fff9e9","#f6e5bb");
      box(g,79+k,18+k*2,627,356,paper,4,"#9c7d52");
    }
    if(ruled)for(let y=88;y<358;y+=43)line(g,[[122,y],[687,y]],"#0c574f40",1.3);
    line(g,[[127,22],[127,371]],"#b64a273d",1.6);
    for(let i=0;i<12;i++){
      const y=43+i*28;
      dot(g,101,y,6,"#392212","#fcdda2",2);
      for(const [dy,c,w] of [[3,"#43230e6e",8],[0,"#553c1f",7],[0,"#daa865",4],[-1,"#fff1c8",1.7]]){
        line(g,[[62,y+dy+4],[72,y+dy],[101,y+dy]],c,w);
      }
    }
    grain(g,13,seed,.8);
  },1.7);
  return ctx=>ctx.drawImage(page,0,0,760,400);
}
