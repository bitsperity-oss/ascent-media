import { turned } from "./turned.js";
import { maple } from "../material/lathe.js";

const tau=2*Math.PI;
const polar=(r,a,z)=>[r*Math.cos(a),r*Math.sin(a),z];
// Add wood OUTSIDE the given cavity. At height zero the interior
// terminates on the axis. The annular rim, exposed face and foot are
// meshed separately so closing the cut never caps the mouth.
export function turnedShell(mesh,cup,{turn=0,sweep=Math.PI,start=0,wall=.17,foot=.66,base=.19,
  rings=32,columns=80,material=maple(turn),cut,water}={}){
  if(!(wall>0&&foot>0&&base>0&&sweep>0&&sweep<=tau))throw RangeError("Holzstärke und Ausschnitt prüfen");
  const {c,vertex,quad,triangle}=mesh;
  const outer=z=>Math.hypot(cup.radius(z),foot)+wall;
  const count=Math.max(1,Math.ceil(columns*sweep/tau));
  const angles=Array.from({length:count+1},(_,i)=>start+sweep*i/count);
  const surface=(q,n,key)=>vertex(q,material(q,n,key,c.normal));
  const wood={...cup,radius:outer,point:(z,a)=>polar(outer(z),a,z),
    normal(z,a){
      const [u,v,w]=cup.normal(z,a),r=cup.radius(z);
      const nz=w*r/Math.hypot(r,foot),length=Math.hypot(u,v,nz);
      return length?[u/length,v/length,nz/length]:[Math.cos(a),Math.sin(a),0];
    }};
  const part={start,sweep,columns,rings,lower:false,upper:false,walls:false};
  turned(mesh,wood,{...part,material});
  turned(mesh,cup,{...part,material:(q,n,_,eye)=>{
    const col=material(q,n.map(x=>-x),"inner",eye);
    const shade=.69+.31*q[2]/cup.h;
    return col.map((v,i)=>v*shade+[18,6,0][i]);
  }});
  function join(a,b){
    for(let i=1;i<a.length;i++)quad(a[i-1],a[i],b[i],b[i-1]);
  }
  const cap=(r,z,n,key)=>angles.map(a=>surface(polar(r,a,z),typeof n==="function"?n(a):n,key));
  const up=[0,0,1],side=a=>polar(1,a,0),bottom=[0,0,-1];
  join(cap(cup.r,cup.h,up,"rim"),cap(outer(cup.h),cup.h,up,"rim"));
  const seat=outer(0);
  join(cap(seat,0,side,"side"),cap(seat,-base,side,"side"));
  const disk=(r,z,n,part,color)=>{
    const make=pt=>color?vertex(pt,color):surface(pt,n,part);
    const center=make([0,0,z]),ring=angles.map(a=>make(polar(r,a,z)));
    for(let i=1;i<=count;i++)triangle(center,ring[i-1],ring[i]);
  };
  disk(seat,-base,bottom,"base");
  if(sweep<tau)for(const d of [-1,1]){
    const a=angles[d<0?0:count],n=[-d*Math.sin(a),d*Math.cos(a),0];
    const face=(z,r)=>{
      const q=polar(r,a,z);
      return cut?vertex(q,cut):surface(q,n,d<0?"front":"back");
    };
    const Z=Array.from({length:rings+1},(_,i)=>cup.level(i/rings));
    join([face(-base,0),...Z.map(z=>face(z,cup.radius(z)))],
      [face(-base,seat),...Z.map(z=>face(z,outer(z)))]);
  }
  if(water>0)disk(cup.radius(water),water,up,"section",[99,222,203]);
}
