// Author tool only. Repaint the same paused shot with black, then white
// glyphs. A later opaque layer erases their difference, even if its colour
// happens to match the real text. Colour measurement remains independent.
export function layerProbe(){
  const marks=new WeakMap();
  function remember(ctx,label,args,{left,top,w,h,mask,opacity}){
    if(opacity<.98)return;
    const points=[];
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const level=mask[(y*w+x)*4+3];
      if(level<160)continue;
      points.push(4*((top+y)*ctx.canvas.width+left+x),level);
    }
    if(!points.length)return;
    marks.set(label,{points,left,top,right:left+w,bottom:top+h,key:stamp(ctx,args)});
  }
  function stamp(ctx,args){
    const {a,b,c,d,e,f}=ctx.getTransform();
    return JSON.stringify([args,ctx.font,ctx.textBaseline,ctx.textAlign,a,b,c,d,e,f]);
  }
  function count(dark,light,points){
    if(dark.length!==light.length||points.length%2)throw RangeError("Prüfbilder vergleichen");
    let lost=0;
    for(let k=0;k<points.length;k+=2){
      const i=points[k],weight=points[k+1];
      if(i<0||i+3>=dark.length)throw RangeError("Messpunkt außerhalb des Bildes");
      // Half of the expected difference must survive. Ignore alpha
      // fringes entirely rather than assuming a fully filled pixel.
      const change=light[i]-dark[i]+light[i+1]-dark[i+1]+light[i+2]-dark[i+2];
      if(2*change<3*weight)lost++;
    }
    return {lost,core:points.length/2};
  }
  function groups(boxes){
    const result=[];
    const separate=(a,b)=>a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top;
    // Intersecting labels go on separate passes. In particular, two
    // equal strings printed over each other cannot rescue the lower one.
    for(const box of boxes){
      const group=result.find(set=>set.every(b=>separate(b,box)));
      if(group)group.push(box);else result.push([box]);
    }
    return result;
  }
  async function compare(canvas,ink,replay){
    const boxes=ink.map(label=>marks.get(label)).filter(Boolean);
    if(!boxes.length)return;
    const {width:w,height:h}=canvas,ctx=canvas.getContext("2d");
    const plan=groups(boxes);
    async function layer(pass,color){
      let number=0,changed=false;
      await replay((g,fill,args)=>{
        const id=number++,label=ink[id],mark=marks.get(label);
        if(label?.text!==String(args[0])||mark&&mark.key!==stamp(g,args))changed=true;
        if(!mark||!pass.includes(mark))return fill.apply(g,args);
        const initial=g.fillStyle;
        try{g.fillStyle=color;return fill.apply(g,args);}
        finally{g.fillStyle=initial;}
      });
      if(changed||number!==ink.length||canvas.width!==w||canvas.height!==h)
        throw Error("Der Bildaufbau hat sich beim erneuten Zeichnen geändert");
      return ctx.getImageData(0,0,w,h).data;
    }
    try{
      for(const pass of plan){
        const dark=await layer(pass,"#000"),light=await layer(pass,"#fff");
        for(const label of ink){
          const mark=marks.get(label);
          if(mark&&pass.includes(mark))label.layers=count(dark,light,mark.points);
        }
      }
    }finally{
      await replay((g,fill,args)=>fill.apply(g,args));
    }
  }
  return {remember,compare,count,groups};
}
