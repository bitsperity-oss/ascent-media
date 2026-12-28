// Invert the transform of picture(), including unused space around a
// letterboxed figure. Coordinates outside the picture are intentional.
// Individual instruments decide whether to clamp them to their scale.
export function figurePoint(rect,event,width=760,height=400){
  const scale=Math.min(rect.width/width,rect.height/height);
  if(!(scale>0&&Number.isFinite(scale)))return;
  return [width/2+(event.clientX-rect.left-rect.width/2)/scale,
    height/2+(event.clientY-rect.top-rect.height/2)/scale];
}

// A tap and the final pointer position count even if the device coalesces
// the entire movement. Losing capture or cancelling must not invent a
// final point. Return nothing from begin() to allow native touch scrolling.
export function captureDrag(node,begin){
  let held;
  function release(e){
    if(!held||e&&e.pointerId!==held.id)return;
    const {end}=held;
    held=undefined;
    end?.();
  }
  function down(e){
    if(held||!e.isPrimary||e.button!==0)return;
    const gesture=begin(e);
    if(!gesture)return;
    held={id:e.pointerId,...gesture};
    try{
      node.setPointerCapture(e.pointerId);
      held.write(e);
    }catch(error){
      release();
      throw error;
    }
  }
  function move(e){
    if(held?.id===e.pointerId&&node.hasPointerCapture(e.pointerId))held.write(e);
  }
  function up(e){
    if(e.pointerId!==held?.id)return;
    try{held.write(e);}finally{release(e);}
  }
  const events={pointerdown:down,pointermove:move,pointerup:up,
    pointercancel:release,lostpointercapture:release};
  for(const [name,fn] of Object.entries(events))node.addEventListener(name,fn);
  return ()=>{
    release();
    for(const [name,fn] of Object.entries(events))node.removeEventListener(name,fn);
  };
}

// Editing can remove feedback on a scrolled page. It can also add a line
// below a centred drawing. In both cases the pointer must keep the same
// origin until release. Let the footer move if the remark needs more room.
function holdOrigin(pane){
  if(!pane)return;
  const stage=pane.closest?.(".stage"),head=stage?.querySelector(":scope > header");
  const minHeight=pane.style.minHeight;
  const height=pane.getBoundingClientRect().height;
  const top=stage?.style.paddingTop,align=stage?.style.justifyContent;
  if(head){
    const space=head.getBoundingClientRect().top-stage.getBoundingClientRect().top;
    stage.style.justifyContent="flex-start";
    stage.style.paddingTop=space+"px";
  }
  pane.style.minHeight=height+"px";
  return ()=>{
    pane.style.minHeight=minHeight;
    if(head){
      stage.style.justifyContent=align;
      stage.style.paddingTop=top;
    }
  };
}

// Pick one writer at press time. Crossing handles must not switch writer
// halfway through a stroke.
export function withStroke(canvas,view,select,{width=760,height=400}={}){
  const pane=canvas.closest(".content");
  const point=e=>figurePoint(canvas.getBoundingClientRect(),e,width,height);
  const destroy=captureDrag(canvas,start=>{
    const first=point(start);
    if(!first)return;
    const apply=select(...first);
    if(!apply)return;
    const end=holdOrigin(pane);
    return {
      write(e){
        const position=e===start?first:point(e);
        if(position)apply(...position);
      },
      end
    };
  });
  return {...view,destroy(){destroy();view.destroy?.();}};
}

// Update integer sliders through the same input path as the keyboard.
// The native control applies its bounds before any dependent fields run.
export function setTick(input,value){
  if(!input||!Number.isFinite(value))return;
  const before=input.value;
  input.value=String(Math.round(value));
  if(before!==input.value)input.dispatchEvent(new Event("input",{bubbles:true}));
}
