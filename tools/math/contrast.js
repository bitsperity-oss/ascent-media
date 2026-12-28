// Author tool only. sRGB and contrast from https://www.w3.org/TR/WCAG22/
// #dfn-relative-luminance and #dfn-contrast-ratio. A sampled drawing does
// not establish conformance. Gradients, filters and later paint need review.
export function contrastMeter({publish=false,layers}={}){
  const rgb=Float64Array.from({length:256},(_,i)=>{
    const x=i/255;
    return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;
  });
  const luminance=(r,g,b)=>.2126*rgb[r]+.7152*rgb[g]+.0722*rgb[b];
  const ratio=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
  const target=(px,bold)=>px>=(bold?14:18)*4/3?3:4.5;
  function sample(background,mask,ink,opacity){
    if(background.length!==mask.length||mask.length%4)throw RangeError("Maske und Bild vergleichen");
    const scores=[];
    // Use the glyph mask to locate the background under the ink, not
    // anti-aliased edge colours as a substitute for the nominal foreground.
    const a=ink[3]/255*opacity;
    const channel=(foreground,back)=>Math.round(back+(foreground-back)*a);
    for(let i=0;i<mask.length;i+=4){
      if(mask[i+3]<64||background[i+3]!==255)continue;
      const r=background[i],g=background[i+1],b=background[i+2];
      const light=luminance(channel(ink[0],r),channel(ink[1],g),channel(ink[2],b));
      scores.push(ratio(light,luminance(r,g,b)));
    }
    if(!scores.length)return;
    scores.sort((a,b)=>a-b);
    const at=q=>scores[Math.floor((scores.length-1)*q)];
    return {pixels:scores.length,min:scores[0],low:at(.1),median:at(.5)};
  }
  let color,mask;
  const colors=new Map();
  function surface(){
    return document.createElement("canvas").getContext("2d",{willReadFrequently:true});
  }
  function rgba(style){
    if(!colors.has(style)){
      color??=surface();
      color.clearRect(0,0,1,1);
      color.fillStyle=style;color.fillRect(0,0,1,1);
      colors.set(style,color.getImageData(0,0,1,1).data);
    }
    return colors.get(style);
  }
  // Sample just before fillText. Figure transforms, including rotation
  // and letterboxing, apply equally to the mask and the real label.
  function read(ctx,bounds,args){
    if(typeof ctx.fillStyle!=="string"||ctx.globalAlpha<.98||ctx.globalCompositeOperation!=="source-over"||
      ctx.filter&&ctx.filter!=="none")return;
    const left=Math.max(0,Math.floor(bounds.l)-1),top=Math.max(0,Math.floor(bounds.t)-1);
    const w=Math.min(ctx.canvas.width,Math.ceil(bounds.r)+1)-left;
    const h=Math.min(ctx.canvas.height,Math.ceil(bounds.b)+1)-top;
    if(!(w>0&&h>0&&w*h<=2000000))return;
    mask??=surface();
    // Preserve the global origin. Subtracting the integer crop from a
    // transform before rasterisation can shift a bar of a formula by
    // one pixel when Chromium rounds the fractional baseline. Only read
    // and clear the small rectangle, even though the surface is larger.
    if(mask.canvas.width<ctx.canvas.width)mask.canvas.width=ctx.canvas.width;
    if(mask.canvas.height<ctx.canvas.height)mask.canvas.height=ctx.canvas.height;
    mask.resetTransform();mask.clearRect(left,top,w,h);
    const m=ctx.getTransform();
    mask.setTransform(m.a,m.b,m.c,m.d,m.e,m.f);
    for(const key of ["font","textAlign","textBaseline","direction","fontKerning","letterSpacing","wordSpacing","fontStretch","fontVariantCaps","textRendering"]){
      if(key in ctx)mask[key]=ctx[key];
    }
    mask.fillStyle="#fff";mask.fillText(...args);
    const glyphs=mask.getImageData(left,top,w,h).data,ink=rgba(ctx.fillStyle);
    const result=sample(ctx.getImageData(left,top,w,h).data,glyphs,ink,ctx.globalAlpha);
    if(result&&layers)layers.remember(ctx,bounds,args,{left,top,w,h,mask:glyphs,opacity:ink[3]/255*ctx.globalAlpha});
    if(!result)return;
    return {...result,ink:ctx.fillStyle,bold:/\b(bold|[789]\d\d)\b/.test(ctx.font)};
  }
  const meter={luminance,ratio,target,sample,read};
  if(publish)globalThis[Symbol.for("ascent.look.contrast")]=meter;
  return meter;
}
