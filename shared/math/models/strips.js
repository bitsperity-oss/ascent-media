import { clamp,mix } from "../core/numbers.js";

// Continuous width control. The last slice ends at b, even if its width
// is smaller. Ignore roundoff at a whole number of steps.
export function stripEdges(a,b,width){
  if(![a,b,width].every(Number.isFinite)||a>=b||width<=0)throw RangeError("Intervall oder Breite prüfen");
  const count=(b-a)/width;
  if(count>4096)throw RangeError("Zu viele Streifen für die Ansicht");
  const n=Math.max(1,Math.ceil(count-8*Number.EPSILON*count));
  const edges=Array.from({length:n},(_,i)=>a+i*width);
  edges.push(b);
  if(edges.some((x,i)=>i&&x<=edges[i-1]))throw RangeError("Auflösung zu fein");
  return edges;
}

// Positive and negative contributions remain separate. The extremal
// sample positions 0 and 1 mean left and right, not lower and upper.
export function strips(f,edges,position=.5){
  if(edges.length<2||!edges.every(Number.isFinite)||!(position>=0&&position<=1))
    throw RangeError("Teilung und Stützstelle prüfen");
  let gain=0,loss=0;
  const cells=edges.slice(1).map((b,i)=>{
    const a=edges[i],dx=b-a;
    if(!(dx>0))throw RangeError("Aufsteigende Grenzen erwartet");
    const x=position===1?b:mix(a,b,position),height=f(x),amount=dx*height;
    if(!Number.isFinite(amount))throw RangeError("Endliche Fläche erwartet");
    const prior=gain-loss;
    if(amount>0)gain+=amount;else loss-=amount;
    return {i,a,b,dx,x,height,amount,prior};
  });
  return {cells,gain,loss,balance:gain-loss,total:gain+loss};
}

// Editing and integrating the same piecewise linear interpolant prevents
// the brush resolution from changing when the strip width changes.
export function sampledTrace(input,a,b){
  const values=Array.from(input),n=values.length-1,spacing=(b-a)/n;
  if(n<1||!values.every(Number.isFinite)||!Number.isFinite(spacing)||!(spacing>0))
    throw RangeError("Messreihe prüfen");
  const knots=values.map((y,i)=>[i===n?b:a+spacing*i,y]);
  const value=x=>{
    if(!Number.isFinite(x)||x<a||x>b)throw RangeError("Außerhalb der Messreihe");
    const k=clamp((x-a)/spacing,0,n),i=Math.min(n-1,Math.floor(k));
    return mix(values[i],values[i+1],k-i);
  };
  const balance=values.slice(1).reduce((s,y,i)=>s+(y+values[i])*spacing/2,0);
  return {value,knots,balance,spacing};
}

export function paintSamples(values,from,to){
  if(![from,to].every(([i,h])=>Number.isSafeInteger(i)&&i>=0&&i<values.length&&Number.isFinite(h)))
    throw RangeError("Stützstelle prüfen");
  const [a,u]=from,[b,v]=to,d=Math.abs(b-a);
  const next=values.slice();
  for(let j=0;j<=d;j++)next[a+j*Math.sign(b-a)]=j===d?v:mix(u,v,j/d);
  return next;
}
