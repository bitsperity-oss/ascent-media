export const tau=2*Math.PI;
export function rotate([x,y],angle){
  const c=Math.cos(angle),s=Math.sin(angle);
  return [c*x-s*y,s*x+c*y];
}
export const polar=(r,a)=>rotate([r,0],a);

// A moving strip passes the pen at constant speed. Changing the drive
// affects only future angles. A relocated pen starts another stroke.
// Coordinates are mathematical (positive y points up), phase in radians.
export function drum(pens,{speed=1,angle=0,span=8}={}){
  if(!(Number.isFinite(span)&&span>0&&Number.isFinite(speed)&&Number.isFinite(angle)))throw RangeError("Zeit oder Drehzahl prüfen");
  const valid=([x,y])=>Number.isFinite(x)&&Number.isFinite(y);
  if(!pens.length||!pens.every(valid))throw RangeError("Zapfen prüfen");
  const history=[{t:-span,speed,angle:angle-span*speed,points:pens.map(p=>[...p])}];
  let now=0;
  const phase=(row,t)=>row.angle+row.speed*(t-row.t);
  function read(t=now){
    if(!(t<=now&&t>=now-span))throw RangeError("Außerhalb des Papierstreifens");
    const row=history.findLast(s=>s.t<=t);
    const a=phase(row,t);
    return {t,angle:a,speed:row.speed,points:row.points.map(point=>rotate(point,a))};
  }
  function advance(dt){
    if(!(Number.isFinite(dt)&&dt>=0))throw RangeError("Die Uhr darf nicht zurücklaufen");
    now+=dt;
    while(history[1]?.t<=now-span)history.shift();
  }
  function write(speed,points){
    const row={t:now,angle:phase(history.at(-1),now),speed,points};
    if(history.at(-1).t===now)history.pop();
    history.push(row);
  }
  function drive(speed){
    if(!Number.isFinite(speed))throw RangeError("Drehzahl prüfen");
    write(speed,history.at(-1).points);
  }
  function place(i,point){
    const last=history.at(-1);
    if(!Number.isInteger(i)||!last.points[i]||!valid(point))throw RangeError("Zapfen prüfen");
    const points=last.points.slice();
    points[i]=rotate(point,-phase(last,now));
    write(last.speed,points);
  }
  // Sample each stretch separately. Append the exact endpoint on both
  // sides of a change, so the pen never jumps across a repositioning.
  function traces(count=256){
    if(!Number.isSafeInteger(count)||count<=0||count>16384)throw RangeError("Auflösung prüfen");
    const output=pens.map(()=>[]);
    for(const [j,row] of history.entries()){
      const a=Math.max(now-span,row.t),b=history[j+1]?.t??now;
      const n=Math.max(1,Math.ceil(count*(b-a)/span));
      for(const [i,p] of row.points.entries()){
        const curve=[];
        for(let k=0;k<=n;k++){
          const t=k===n?b:a+(b-a)*k/n;
          const [,y]=rotate(p,phase(row,t));
          curve.push([(now-t)/span,y]);
        }
        output[i].push(curve);
      }
    }
    return output;
  }
  return {advance,read,drive,place,traces,span};
}
