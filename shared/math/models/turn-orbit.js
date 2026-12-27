import { gcd,clamp } from "../core/numbers.js";
import { rotate } from "./rotation.js";

// Angles are whole degrees. Detect a genuine return arithmetically,
// even for a near-unit stretch or a point very close to the origin.
export function periodDegrees(degrees){
  if(!Number.isSafeInteger(degrees))throw RangeError("Ganze Gradzahl benötigt");
  return 360/Number(gcd(360,degrees));
}

export function quarterTurn([x,y],quarters){
  if(!Number.isSafeInteger(quarters))throw RangeError("Ganze Vierteldrehungen erwartet");
  const q=(quarters%4+4)%4;
  return [[x,y],[-y,x],[-x,-y],[y,-x]][q].map(t=>t===0?0:t);
}
export function rotateDegrees(z,degrees){
  if(!Number.isFinite(degrees))throw RangeError("Winkel prüfen");
  const a=degrees%360;
  if(a%90===0)return quarterTurn(z,a/90);
  return rotate(z,a*Math.PI/180);
}

// Only integer indices are iterates. Fractional time is a continuous
// interpolation for animation with constant angular and log radial speed.
export function turnOrbit(start,degrees,factor=1){
  if(!Array.isArray(start)||start.length!==2||!start.every(Number.isFinite)||
    !(Number.isFinite(factor)&&factor>0&&factor<=100)||!Number.isSafeInteger(degrees)||Math.abs(degrees)>360000)
    throw RangeError("Zahlenpaar, Drehung und positiven Streckfaktor prüfen");
  const radius=Math.hypot(...start);
  const cycle=periodDegrees(degrees),period=radius===0?1:factor===1?cycle:null;
  const z=start.slice();
  function at(t){
    if(!(Number.isFinite(t)&&t>=0&&t<=10000))throw RangeError("Schritt prüfen");
    const scale=factor**t;
    if(radius===0)return [0,0];
    if(!Number.isFinite(radius*scale)||!scale)throw RangeError("Maßstab nicht darstellbar");
    return rotateDegrees(z,(t%cycle)*degrees).map(v=>v*scale);
  }
  const returns=k=>Number.isSafeInteger(k)&&k>0&&period!==null&&k%period===0;
  return {start:z.slice(),degrees,factor,radius,cycle,period,returns,at};
}

// Use the same length for one unit on each axis. A changing zoom
// preserves the origin and aspect ratio and is independent of the drag.
export function orbitFrame(center,unit,{zoom=1,span=3,parts=10}={}){
  if(!Array.isArray(center)||center.length!==2||!center.every(Number.isFinite)||
    ![unit,zoom,span].every(v=>v>0&&Number.isFinite(v))||!Number.isSafeInteger(parts)||parts<1)
    throw RangeError("Zeichenebene prüfen");
  const scale=unit/zoom,[u,v]=center;
  const screen=([x,y])=>[u+x*scale,v-y*scale];
  const local=(x,y)=>[(x-u)/scale,(v-y)/scale];
  const snap=(x,y)=>local(x,y).map(t=>Math.round(clamp(t,-span,span)*parts)/parts).map(t=>t===0?0:t);
  return {unit:scale,screen,local,snap};
}
