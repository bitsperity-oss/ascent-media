import { figurePoint } from "./stroke.js";

// A scroll, even one that returns to the start, cannot move the marker.
// The detail pane already captures a mouse drag and lets touch scroll
// natively. Follow the same pointer without asking for a second capture.
export function tapInPicture(port,canvas,choose,{width=760,height=400}={}){
  let candidate;
  function cancel(){candidate=undefined;}
  function far(e){
    return Math.hypot(candidate.x-e.clientX,candidate.y-e.clientY)>6||
      candidate.left!==port.scrollLeft||candidate.top!==port.scrollTop;
  }
  function down(e){
    cancel();
    if(e.isPrimary&&e.button===0&&e.target===canvas){
      candidate={id:e.pointerId,x:e.clientX,y:e.clientY,left:port.scrollLeft,top:port.scrollTop};
    }
  }
  function move(e){if(candidate?.id===e.pointerId&&far(e))cancel();}
  function up(e){
    if(candidate?.id!==e.pointerId)return;
    const valid=!far(e);
    cancel();
    if(valid)choose(figurePoint(canvas.getBoundingClientRect(),e,width,height));
  }
  const events={pointerdown:down,pointermove:move,pointerup:up,pointercancel:cancel,lostpointercapture:cancel};
  for(const [name,fn] of Object.entries(events))port.addEventListener(name,fn);
  return ()=>{
    cancel();
    for(const [name,fn] of Object.entries(events))port.removeEventListener(name,fn);
  };
}
