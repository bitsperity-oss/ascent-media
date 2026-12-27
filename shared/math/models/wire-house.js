import { tube,marble } from "./wire.js";
import { tau } from "./rotation.js";
import { shadow3 } from "./space-frame.js";

export const tablePoint=[2,1,0];
export const onThread=h=>[tablePoint[0],tablePoint[1],h];
export const tableShadow=q=>shadow3(q,2);
const eave=2.65,N=12;
const ring=(j,z,k=1)=>[2+3.18*k*Math.sin(j*tau/N),3-2*k*Math.cos(j*tau/N),z];

export function wireHouse(){
  const shell=[];
  function bar(path,r=.035,alloy="gold",closed=false){
    shell.push({shape:tube(path,r,{closed}),alloy});
  }
  function bead(q,r=.073,alloy="gold"){
    shell.push({shape:marble(q,r),alloy});
  }
  function hoop(z,k,r=.032,alloy="gold"){
    bar(Array.from({length:60},(_,j)=>ring(j/5,z,k)),r,alloy,true);
  }
  for(const z of [.085,.19,eave,eave-.135])hoop(z,1,.041,z===eave?"copper":"gold");
  hoop(eave+(3.76-eave)*.5,1-.83*(1-Math.cos(Math.PI/6)),.026);
  hoop(3.76,.17,.036,"copper");
  hoop(3.85,.13,.025);
  for(let j=0;j<N;j++){
    if(j){
      bar([ring(j,.12),ring(j,eave)],.047);
      for(const z of [.16,.34,eave-.26,eave-.14])bead(ring(j,z),.07);
    }
    bead(ring(j,.1),.093,"copper");
    bead(ring(j,eave),.104);
    const roof=Array.from({length:13},(_,i)=>{
      const t=i/12;
      return ring(j,eave+(3.76-eave)*Math.sin(t*Math.PI/2),1-.83*(1-Math.cos(t*Math.PI/2)));
    });
    bar(roof,.039);
    if(j!==0&&j!==N-1){
      const scallop=Array.from({length:13},(_,k)=>{
        const t=k*Math.PI/12;
        return ring(j+.5-.5*Math.cos(t),1.81+.69*Math.sin(t));
      });
      bar(scallop,.023,"copper");
      bar([ring(j,.32),ring(j+.5,.94),ring(j+1,.32)],.018);
      bead(ring(j+.5,.94),.055,"teal");
    }
  }
  for(let i=0;i<4;i++)bar([ring(i*3,3.8,.15),[2,3,4.06]],.03);
  bead([2,3,4.08],.14,"copper");bead([2,3,4.24],.065);
  const thread={shape:tube([onThread(.1),onThread(eave)],.018),alloy:"silk"};
  function at(low=.68,high=2){
    if(!(low>=.37&&high<=eave-.19&&high-low>=.32))throw RangeError("Abstand und Höhe der Perlen prüfen");
    const beads=[low,high].map((h,i)=>({shape:marble(onThread(h),.155),alloy:i?"teal":"scarlet"}));
    return {shell,thread,beads,foot:tableShadow(onThread(low))};
  }
  return {at};
}
