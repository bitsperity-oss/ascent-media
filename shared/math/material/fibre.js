import { random } from "../core/numbers.js";
import { layer } from "../view/surface.js";

// Raster textures are made once in the local coordinates of the material.
export function grain(ctx, strength, seed, streak = 0) {
  const {width, height} = ctx.canvas;
  const pixels = ctx.getImageData(0,0,width,height);
  const bytes = pixels.data, rng = random(seed);
  for (let y = 0; y < height; y++) {
    let v = 0;
    for (let x = 0; x < width; x++) {
      const i = 4*(x+y*width);
      v = v*0.9 + (rng()-0.5)*streak;
      const n = Math.round(v + (rng() + rng() - 1) * strength);
      bytes[i] += n;
      bytes[i+1] += n;
      bytes[i+2] += n;
    }
  }
  ctx.putImageData(pixels, 0,0);
}

export function paper() {
  const tile = layer(300,300,ctx => {
    ctx.fillStyle = "#f8f5eb";
    ctx.fillRect(0,0,300,300);
    grain(ctx, 10, 312);
    const rng = random(179);
    for (let i=0; i<270; i++) {
      const x = rng()*300, y = rng()*300;
      ctx.strokeStyle = "rgba(89,65,21," + (0.015+rng()*0.09) + ")";
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.lineTo(x + rng()*4 - 2,y+rng()*4-2);
      ctx.stroke();
    }
  });
  document.documentElement.style.setProperty("--paper-grain", "url(" + tile.toDataURL() + ")");
}
