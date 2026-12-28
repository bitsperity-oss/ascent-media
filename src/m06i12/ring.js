// A postcard of 148 mm by 105 mm, folded along its long side. All lengths in millimetres.
export const LONG=148,HALF=52.5,strips=20,PITCH=LONG/strips,RIM=6;
const run=HALF-RIM;
// Middle line of the upper half. u=0 is the cut card, u=1 the open ring. Every strip keeps its length.
export function ring(u){
  const pts=[[0,0]];let x=0,y=0;
  const go=(length,angle)=>{x+=length*Math.cos(angle);y-=length*Math.sin(angle);pts.push([x,y]);};
  for(let i=0;i<strips;i++){
    const at=(i+.5)/strips,sign=i%2?-1:1;
    go(run,u*Math.PI*(.5-at)+sign*(1-u)*Math.PI/2);
    if(i<strips-1)go(PITCH,u*Math.PI*(.5-(i+1)/strips));
  }
  const middle=x/2;
  return pts.map(([a,b])=>[a-middle,b-(1-u)*RIM/2]);
}
export const around=()=>2*(strips*run+(strips-1)*PITCH);
