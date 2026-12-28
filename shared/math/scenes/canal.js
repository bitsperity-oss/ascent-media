import { random } from "../core/numbers.js";
import { group,line } from "../view/draw.js";
import { layer } from "../view/surface.js";
import { grove,meadowFloor,watercourse } from "../material/terrain.js";
import { footbridge,gravel } from "../material/plan-view.js";

// East and west edges are fixed planning lines. Timber between the two
// points, the line drawing and the quoted span all use the same metre.
export function canal(){
  const unit=26,bank=3*unit,left=380-bank,right=380+bank;
  const r=random(673),grass=meadowFloor(386),trees=grove(442);
  const channel=layer(760,400,g=>{
    group(g,{x:380,y:200,sx:unit},()=>{
      grass(g,{halfWidth:15,halfHeight:8});
      watercourse(g,()=>0,()=>6,-10,10);
      gravel(g,[[[[-16,-3],[-11,-2.5],[-8,-4],[-3,-4]],1.25],
        [[[3,4],[7,4],[10,2],[16,2]],1.25]]);
      for(const x of [-3,3]){
        line(g,[[x,-8],[x,8]],"#482f1d",.21);
        line(g,[[x-.045,-8],[x-.045,8]],"#cbaf74",.11);
      }
      trees(g,Array.from({length:123},(_,id)=>{
        const x=(id%2?1:-1)*(6.1+r()*10),y=-9+r()*18;
        return {id,x,y,r:.47+r()*1.45,kind:id%5};
      }).filter(t=>t.x>0?t.y<.2||t.y>5.85:t.y<-6||t.y>-.6));
    });
  },1.65);
  function paint(ctx,t){
    ctx.drawImage(channel,0,0,760,400);
    for(let i=0;i<69;i++){
      const q=(i*.61803399+t*.071)%1,x=380+Math.sin(4.751*i)*61,y=-21+q*442;
      line(ctx,[[x,y],[x,y+3+i%13]],i%4?"#faffed50":"#95e4bf70",1.3);
    }
  }
  function span(from,to){
    const a=[left,from],b=[right,to],d=Math.hypot(right-left,to-from);
    function bridge(ctx){
      group(ctx,{x:380,y:(from+to)/2,sx:unit},()=>
        footbridge(ctx,0,0,d/unit,1.35,Math.atan2(to-from,right-left)));
    }
    return {a,b,length:d/unit,bridge};
  }
  function approach(ctx){
    group(ctx,{x:380,y:200,sx:unit},()=>gravel(ctx,[[[[3,-4],[4.3,-4],[5,4]],1.25]],52));
  }
  return {paint,span,unit,left,right,approach};
}
