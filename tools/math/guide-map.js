import { mapWindow } from "../../shared/math/models/map-window.js";
import { catchmentMap } from "../../shared/math/scenes/catchment-map.js";
import { mapTile } from "../../shared/math/view/map-layers.js";

export function renderMap({size,resolution,margin}){
  const camera=mapWindow(size),paint=catchmentMap();
  return key=>mapTile(camera,paint,key,{resolution,margin});
}

// Only the drawing runs in the worker. No user or progress data is sent.
if(typeof document==="undefined"&&typeof self!=="undefined"){
  let paint;
  self.onmessage=({data})=>{
    paint??=renderMap(data);
    const image=paint(data.key).transferToImageBitmap();
    self.postMessage({image,key:data.key},[image]);
  };
}
