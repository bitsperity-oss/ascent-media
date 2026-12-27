import { random } from "../core/numbers.js";
import { ellipse, gradient, layer } from "../view/surface.js";
import { grain } from "./fibre.js";

const rock = [
  ["#b2bdaf", "#718984", "#364b4b", "#182d30"],
  ["#ffedcb", "#debe9f", "#9d7152", "#574232"],
  ["#bbbab0", "#74766c", "#424644", "#212323"],
  ["#fbf8e9", "#d9d4bf", "#a4a08d", "#716453"],
  ["#e6b18b", "#bd7952", "#7d422a", "#4b2619"],
  ["#cdd3c1", "#aab69d", "#607263", "#2f443b"],
  ["#aebac7", "#626f80", "#3b4151", "#1a222f"],
  ["#e4d7ba", "#c5a577", "#806045", "#432c22"],
];

function shape(ctx, rng) {
  const pts = [];
  const n = 9, first = rng()*Math.PI, skew = rng() * 0.18 - 0.09;
  for (let j=0; j<n; j++) {
    const t = first + Math.PI*2*j/n, r = 0.92 + rng()*0.15;
    pts.push([r*Math.cos(t), r*0.89*Math.sin(t)+skew*Math.cos(t)]);
  }
  ctx.beginPath();
  const half = (i,k) => (pts[i][k]+pts[(i+1)%n][k])/2;
  ctx.moveTo(half(n-1,0), half(n-1,1));
  for (let j=0; j<n; j++) ctx.quadraticCurveTo(...pts[j],half(j,0),half(j,1));
  ctx.closePath();
}

function makePebble(id) {
  const rng = random(7109 + 173*id), colors = rock[(id*5+Math.floor(id/8))%rock.length];
  const tex = layer(220,220, ctx => {
    ctx.save();
    ctx.translate(110,110);
    ctx.scale(99,99);
    shape(ctx,rng);
    ctx.clip();
    ctx.fillStyle = gradient(ctx.createRadialGradient(-0.49,-0.5,0.02,-0.16,-0.22,1.22),...colors);
    ctx.fillRect(-2,-2,4,4);
    // Mottled inclusions and grains in the stone, underneath the water-polished surface.
    for (let j=0; j<1650; j++) {
      ctx.fillStyle = rng()<0.45 ? "#fff7e6" : "#1c1410";
      const r = 0.002 + rng()**5 * (j<160 ? 0.24 : 0.032);
      ctx.globalAlpha = r > 0.04 ? rng()*0.07 : rng()*0.27;
      ellipse(ctx, rng()*2-1, rng()*2-1, r, r*0.7);
      ctx.fill();
    }
    ctx.save();
    ctx.rotate(rng()*2.9);
    const band = rng()*0.9-0.45;
    for (let i=0; i<(id%3 === 1 ? 0 : 4); i++) {
      ctx.strokeStyle = i===0 ? "#fffcea" : "#f7e7c2";
      ctx.globalAlpha = (id%4===0 ? 0.47 : 0.22)/(i+1);
      const h = band + i*0.078;
      ctx.lineWidth = i===0 ? 0.03+rng()*0.048 : 0.008+rng()*0.02;
      ctx.beginPath();
      ctx.moveTo(-1.5,h-0.46);
      ctx.bezierCurveTo(-0.54,h+0.12,0.33,h-0.14,1.4,h+0.18);
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
    ctx.fillStyle = gradient(ctx.createRadialGradient(-0.36,-0.4,0,-0.36,-0.4,0.53),"#fffdeb7d","#fffef013","#ffffff00");
    ctx.fillRect(-1,-1,2,2);
    ctx.restore();
    grain(ctx, 21, 784+id);
  });
  return tex;
}

const cache = new Map();
export function pebble(ctx,id,x,y,r,lift=0) {
  const key = id%35;
  if (!cache.has(key)) cache.set(key,makePebble(key));
  const stone = cache.get(key);
  ctx.save();
  ctx.translate(x,y);
  ctx.fillStyle = gradient(ctx.createRadialGradient(0,0,r*0.42,0,0,r*1.12),"#2d1209af","#29140774","#20140800");
  ctx.save();
  ctx.translate(r*0.12+lift*6,r*0.21+lift*11);
  ctx.scale(1,0.89);
  ctx.fillRect(-1.3*r,-1.3*r,2.6*r,2.6*r);
  ctx.restore();
  ctx.rotate(Math.sin(id*217)*0.45);
  const size = r*(1+0.075*lift);
  ctx.drawImage(stone,-size,-size,2*size,2*size);
  ctx.restore();
}
