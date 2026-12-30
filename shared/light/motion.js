// A test particle in a fixed, spherical gravitational field. Set GM and the
// launch radius to one. Speeds are in units of the local circular speed.
// Draw from the same trajectory on a phone, in the interactive experiment
// and in a print, even when frames are dropped or requested out of order.
export const planetRadius=.354;
export const moonRadius=.046;
export const speedOfEscape=Math.SQRT2;

export function launch(speed,seconds=13,step=1/240){
  let x=0,y=1,u=speed,v=0,t=0;
  let r=1,crash=false;
  const path=[[x,y]];
  const touch=planetRadius+moonRadius;
  for(let i=1;i<=Math.ceil(seconds/step);i++){
    const a=step*.5/r**3;
    u-=a*x;v-=a*y;
    x+=u*step;y+=v*step;
    r=Math.hypot(x,y);
    const b=step*.5/r**3;
    u-=b*x;v-=b*y;
    t=i*step;
    if(r<=touch){x*=touch/r;y*=touch/r;crash=true}
    path.push([x,y]);
    if(crash||r>5)break;
  }
  return {path,time:t,step,crash,free:speed>=speedOfEscape,
    result:crash?"collision":speed>=speedOfEscape?"escape":Math.abs(speed-1)<.001?"circle":"ellipse"};
}
export function sample(run,t){
  const progress=Math.max(0,Math.min(run.time,t))/run.step;
  const i=Math.min(Math.floor(progress),run.path.length-2);
  const a=run.path[i],b=run.path[i+1],q=progress-i;
  return [a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q];
}
