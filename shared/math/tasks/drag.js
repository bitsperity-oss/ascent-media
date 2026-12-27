// Add direct, continuous repositioning to a slider-backed instrument.
// The matching slider remains visible and receives the same input event.
export function drag(build,{index=0,axis="x",toValue,width=760,height=400}){
  return args=>{
    const view=build(args),canvas=args.container.querySelector("canvas");
    const slider=args.container.querySelectorAll('input[type="range"]')[index];
    canvas.style.touchAction=axis==="x"?"pan-y":"pan-x";
    canvas.style.cursor=axis==="x"?"ew-resize":"ns-resize";
    function move(e){
      if(e.type!=="pointerdown"&&!canvas.hasPointerCapture(e.pointerId))return;
      const b=canvas.getBoundingClientRect();
      const scale=Math.min(b.width/width,b.height/height);
      const n=toValue(width/2+(e.clientX-b.left-b.width/2)/scale,height/2+(e.clientY-b.top-b.height/2)/scale);
      if(!Number.isFinite(n))return;
      const before=slider.value;
      slider.value=String(Math.round(n));
      if(slider.value!==before)slider.dispatchEvent(new Event("input",{bubbles:true}));
    }
    canvas.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      canvas.setPointerCapture(e.pointerId);move(e);
    };
    canvas.onpointermove=move;
    return view;
  };
}
