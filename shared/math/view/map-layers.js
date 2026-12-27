import { mapTiles } from "../models/map-window.js";
import { raster } from "./raster.js";

// Paint in the original metric frame. Overscan stops the edge of a tile
// from appearing while the next resolution fades in.
export function mapTile(windowAt,paint,key,{resolution=1620,margin=1.16}={}){
  if(!Number.isInteger(resolution)||resolution<=0||!Number.isFinite(margin)||margin<=1)
    throw new RangeError("Kartenauflösung prüfen");
  const frame=windowAt(key),pw=resolution,ph=Math.ceil(pw*frame.height/frame.width);
  const meters=frame.width*margin/pw;
  return raster(pw,ph,c=>{
    c.translate(pw/2,ph/2);
    c.scale(1/meters,1/meters);
    c.lineCap=c.lineJoin="round";
    paint(c,{...frame,meters,halfWidth:pw*meters/2,halfHeight:ph*meters/2});
  });
}

// Read from local drawings, asynchronously prepared bitmaps or photographs.
// A missing tile returns false before touching any pixel.
export function showMap(ctx,w,h,frame,tile,{last,margin=1.16}){
  const layers=mapTiles(frame.level,last,frame.factor,margin).map(spec=>({...spec,image:tile(spec.key)}));
  if(layers.some(layer=>!layer.image))return false;
  const width=Math.min(w,h*frame.width/frame.height);
  const height=width*frame.height/frame.width;
  ctx.save();
  ctx.translate(w/2,h/2);
  ctx.beginPath();ctx.rect(-width/2,-height/2,width,height);ctx.clip();
  const opacity=ctx.globalAlpha;
  for(const {size,alpha,image} of layers){
    ctx.globalAlpha=opacity*alpha;
    const dw=size*width,dh=dw*image.height/image.width;
    ctx.drawImage(image,-dw/2,-dh/2,dw,dh);
  }
  ctx.restore();
  return true;
}

// Small synchronous cache for scenes with inexpensive tiles.
export function mapLayers(windowAt,paint,options) {
  const {cache=3}=options;
  if(!Number.isInteger(cache)||cache<2)throw new RangeError("Kartenspeicher prüfen");
  const tiles=new Map();
  function tile(key){
    if(tiles.has(key)){
      const previous=tiles.get(key);
      tiles.delete(key);tiles.set(key,previous);return previous;
    }
    const value=mapTile(windowAt,paint,key,options);
    tiles.set(key,value);
    if(tiles.size>cache)tiles.delete(tiles.keys().next().value);
    return value;
  }
  return {
    draw:(ctx,w,h,level)=>showMap(ctx,w,h,windowAt(level),tile,options),
    clear:()=>tiles.clear()
  };
}
