// Detached raster, usable on the main thread and in a render worker.
// The worker can pass the result back with transferToImageBitmap().
export function raster(width,height,paint){
  const canvas=typeof OffscreenCanvas==="function"
    ?new OffscreenCanvas(width,height)
    :Object.assign(document.createElement("canvas"),{width,height});
  paint(canvas.getContext("2d"),width,height);
  return canvas;
}
