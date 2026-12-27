// The same signed difference quotient works for a left or a right
// approach. A zero denominator must not silently become a derivative.
export function secant(f,a,b){
  const u=f(a),v=f(b);
  if(![a,b,u,v].every(Number.isFinite)||a===b)throw RangeError("Zwei verschiedene Stellen im Definitionsbereich wählen.");
  const dx=b-a,dy=v-u,slope=dy/dx;
  return {a,b,u,v,dx,dy,slope,at:x=>u+slope*(x-a)};
}
export function journey(points){
  if(points.length<2||points.some(([x,y],i)=>![x,y].every(Number.isFinite)||i&&x<=points[i-1][0]))
    throw RangeError("Aufsteigende Zeiten und endliche Orte erwartet.");
  const legs=points.slice(1).map(([b,v],i)=>{
    const [a,u]=points[i],dt=b-a,ds=v-u;
    return {a,b,u,v,dt,ds,velocity:ds/dt};
  });
  const duration=legs.at(-1).b-legs[0].a;
  const displacement=legs.at(-1).v-legs[0].u;
  const distance=legs.reduce((s,v)=>s+Math.abs(v.ds),0);
  return {legs,duration,displacement,distance,velocity:displacement/duration,speed:distance/duration};
}

// Integrate each constant-control interval exactly up to the next tick.
// A long frame cannot skip samples. A latch at the end preserves the strip.
export function drift({speed=1,seconds=8}={}){
  if(!(speed>=0&&Number.isFinite(speed)&&Number.isSafeInteger(seconds)&&seconds>0&&seconds<=1000))
    throw RangeError("Laufparameter prüfen.");
  let time=0,place=0,rate=speed;
  const samples=[[0,0]];
  return {
    get rate(){return rate;},
    get time(){return time;},
    get place(){return place;},
    get marks(){return samples.map(a=>[...a]);},
    get end(){return time===seconds;},
    set(v){
      if(!Number.isFinite(v)||v<0)throw RangeError("Strömung prüfen.");
      rate=v;
    },
    advance(dt){
      if(!(dt>=0&&Number.isFinite(dt)))throw RangeError("Zeitschritt prüfen.");
      const end=Math.min(seconds,time+dt);
      const target=Math.abs(Math.round(end)-end)<1e-10?Math.round(end):end;
      while(time<target){
        const next=Math.min(samples.length,target);
        place+=(next-time)*rate;
        time=next;
        if(time===samples.length)samples.push([time,place]);
      }
    }
  };
}
