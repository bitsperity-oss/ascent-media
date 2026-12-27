import { reservoir } from "./water.js";
import { rational } from "./triple.js";

// q(t) = a − t on [0,T]. No transport delay. The time of first contact
// is not a test for positive lost volume (a tangent contact loses none).
// Use rational arithmetic for the event decisions, floats for the clock.
export function overflowRun({initial=5,a=4,capacity=12,end=6}={}){
  const [I,A,C,T]=[initial,a,capacity,end].map(rational);
  if(I.n<0n||A.n<0n||C.n<=0n||C.sub(I).n<0n||T.n<=0n)throw RangeError("Anfang, Zufluss, Kapazität und Zeit prüfen");
  const peakAt=A.sub(T).n>0n?T:A;
  const gain=t=>t.mul(A.sub(t.div(2)));
  const peak=I.add(gain(peakAt)),head=C.sub(I);
  const touches=peak.sub(C).n>=0n,spills=peak.sub(C).n>0n;
  const radicand=A.mul(A).sub(head.mul(2));
  const first=!touches?null:!head.n?0:head.mul(2).number()/(A.number()+Math.sqrt(radicand.number()));
  const zero=rational(0),limit=C.number(),turn=A.number(),start=I.number(),last=T.number();
  function exact(time){
    const t=rational(time);
    if(t.n<0n||t.sub(T).n>0n)throw RangeError("Zeit außerhalb des Modellfensters");
    const q=A.sub(t),up=q.n<0n?A:t;
    const added=gain(up),extra=added.sub(head);
    const lost=extra.n>0n?extra:zero,available=I.add(added).sub(lost);
    const demand=t.sub(up).mul(t.sub(up)).div(2);
    const removed=demand.sub(available).n>0n?available:demand;
    const missing=demand.sub(removed);
    return {t,q,added,removed,lost,missing,volume:available.sub(removed),free:I.add(gain(t))};
  }
  function at(t){
    if(!(Number.isFinite(t)&&0<=t&&t<=last))throw RangeError("Zeit außerhalb des Modellfensters");
    const out=reservoir(t,start,turn,limit);
    const q=turn-t;
    const spill=first!=null&&t>=first&&spills?Math.max(0,q):0;
    const drain=out.volume>0?Math.max(0,-q):0;
    return {...out,t,q,spill,drain,growth:Math.max(q,0)-spill-drain,free:start+t*(turn-t/2)};
  }
  return {I,A,C,T,peakAt,peak,head,radicand,first,touches,spills,exact,at,final:exact(T)};
}
