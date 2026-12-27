import { adjust } from "./adjust.js";

// Add touch and mouse to the same exact, keyboard-operable controls. The handle
// chooses its variables once on press, even when two handles later cross.
export function handles({points,width=760,height=400,axes="xy",...options}){
  const build=adjust({...options,width,height});
  return args=>{
    const view=build(args);
    const canvas=args.container.querySelector("canvas");
    const inputs=[...args.container.querySelectorAll('input[type="range"]')];
    const fields=Object.fromEntries(options.controls.map(({key},i)=>[key,inputs[i]]));
    const read=()=>Object.fromEntries(Object.entries(fields).map(([k,input])=>[k,input.valueAsNumber]));
    const local=e=>{
      const b=canvas.getBoundingClientRect();
      const scale=Math.min(b.width/width,b.height/height);
      return [width/2+(e.clientX-b.left-b.width/2)/scale,height/2+(e.clientY-b.top-b.height/2)/scale];
    };
    let active,release,pointer;
    canvas.style.touchAction=axes==="x"?"pan-y":axes==="y"?"pan-x":"none";
    canvas.style.cursor=axes==="x"?"ew-resize":axes==="y"?"ns-resize":"crosshair";
    function move(e){
      // Apply a tap even if the pointer was released before the browser
      // could grant capture. Only a continuing drag requires capture.
      if(!active||pointer!==e.pointerId||(e.type==="pointermove"&&!canvas.hasPointerCapture(pointer)))return;
      const coords=active.pick(...local(e),read());
      for(const [key,n] of Object.entries(coords)){
        const field=fields[key];
        if(!field||!Number.isFinite(n))continue;
        const before=field.value;
        field.value=String(Math.round(n));
        if(before!==field.value)field.dispatchEvent(new Event("input",{bubbles:true}));
      }
    }
    canvas.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      release?.();
      const [x,y]=local(e);
      const distance=({at})=>Math.hypot(at[0]-x,at[1]-y);
      active=points(read()).sort((a,b)=>distance(a)-distance(b))[0];
      if(!active)return;
      pointer=e.pointerId;
      canvas.setPointerCapture(pointer);
      // Editing clears the feedback below the form. If the reader has
      // scrolled to that message, a shorter document can move the canvas
      // by the entire feedback height in the middle of a pointer stroke.
      const pane=args.container.closest(".content");
      const previous=pane?.style.minHeight;
      if(pane)pane.style.minHeight=pane.getBoundingClientRect().height+"px";
      release=event=>{
        if(event&&event.pointerId!==pointer)return;
        if(pane)pane.style.minHeight=previous;
        active=null;
        release=null;
      };
      move(e);
    };
    canvas.onpointermove=move;
    // A quick stroke can be delivered without a final move event.
    canvas.onpointerup=e=>{move(e);release?.(e);};
    canvas.onpointercancel=canvas.onlostpointercapture=e=>release?.(e);
    return {...view,destroy(){release?.();view.destroy();}};
  };
}
