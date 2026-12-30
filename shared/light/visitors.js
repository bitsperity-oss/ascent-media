import { pi, tau, group, enamel, foundry, palette, random } from "./scene.js";

const {gold,brass,ink,ivory,teal,iron}=palette;
const up=[pi/2,0,0];

export function deck(parent){
  const g=group(parent),f=foundry(g);
  f.rod([0,1.695,0],[0,1.732,0],3.765,"#192536",.22,.024,112);
  for(const r of [.88,1.13,1.16,2.095,2.151,2.255,3.407,3.46,3.688])
    f.ring(0,1.732,0,r,r>3?.017:.009,brass,.81,.24,up,112);
  for(let i=0;i<120;i++){
    const a=tau*i/120;
    const r=i%5?2.185:2.156;
    f.box(Math.sin(a)*r,1.737,Math.cos(a)*r,.014,.006,i%5?.038:.146,gold,.75,.45,[0,a,0]);
    if(i%5===0){
      f.box(Math.sin(a)*2.87,1.734,Math.cos(a)*2.87,.016,.005,1.143,brass,.53,.133,[0,a,0]);
      const h=i%15===0;
      f.rod([Math.sin(a)*.95,1.734,Math.cos(a)*.95],
        [Math.sin(a)*(h?2.06:1.75),1.734,Math.cos(a)*(h?2.06:1.75)],h?.089:.032,brass,.56,.14,4,.013);
    }
  }
  f.join();
}

function stairs(parent){
  const f=foundry(parent);
  for(let j=0;j<10;j++){
    const height=1.727*(1-j/10);
    f.box(-3.999-j*.306,height*.5,0,.313,height,1.49,iron,.6,.046);
    f.box(-4.123-j*.306,height-.014,0,.047,.038,1.482,gold,.56,.76);
    if(j%2===0||j===9)for(const s of [-1,1]){
      f.rod([-4.026-j*.306,height,s*.721],[-4.026-j*.306,height+1.014,s*.721],.025,brass,.8,.18,10);
    }
  }
  for(const z of [-.721,.721]){
    f.rod([-3.99,2.761,z],[-6.94,1.099,z],.042,brass,.84,.21);
    f.rod([-3.99,2.792,z],[-6.94,1.13,z],.015,gold,.26,1.69);
  }
  f.join();
}

// The figures are built to be seen from across the roof. Coats, collars and
// pom-poms give each silhouette its own colour and scale in the wide shots.
function figure(f,x,y,z,yaw,height,coat,scarf,skin,hat,pose){
  const c=Math.cos(yaw),s=Math.sin(yaw),h=height/1.76;
  const at=(u,v,w=0)=>[x+h*(u*c+w*s),y+h*v,z+h*(-u*s+w*c)];
  function sphere(u,v,w,r,tone,m=.03,e=.013){
    const axes=Array.isArray(r)?r.map(k=>h*k):r*h;
    f.ball(...at(u,v,w),axes,tone,m,e,12);
  }
  const link=(a,b,r,tone,taper=1,m=.067)=>f.rod(at(...a),at(...b),h*r,tone,m,.028,12,taper);
  for(const i of [-1,1]){
    const stride=(pose===2?.153:.057)*i;
    const ankle=[stride,.103,i*.138];
    const knee=[stride*.53+.033,.489,i*.108];
    const hip=[-.018,.929,i*.112];
    link(hip,knee,.107,ink,.88);
    sphere(...knee,.091,ink);
    link(knee,ankle,.092,iron,.77);
    f.bevel(...at(.038+stride,.070,i*.138),.271*h,.124*h,.139*h,"#111627",.23,.016,[0,yaw,0]);
    f.bevel(...at(.038+stride,.019,i*.138),.267*h,.037*h,.136*h,"#744233",.16,.045,[0,yaw,0]);
  }
  link([-.012,.764,0],[.003,1.351,0],.236,coat,.868);
  sphere(.009,1.335,0,[.187,.123,.216],coat);
  sphere(-.02,.785,0,[.224,.073,.237],coat);
  for(const i of [-1,1]){
    const a=[.006,1.331,.192*i];
    const b=[pose===1?.147:.035,1.071,i*.253];
    const d=pose===1?[.34,1.22,.098*i]:pose===2?[.07-i*.161,.872,.25*i]:[.182,.931,.13*i];
    sphere(...a,.092,coat);
    link(a,b,.09,coat,.97);
    sphere(...b,.085,coat);
    link(b,d,.088,coat,.735);
    sphere(...d,.068,scarf);
  }
  link([.014,1.353],[.034,1.556],.085,skin);
  sphere(.032,1.57,0,[.119,.157,.115],skin);
  sphere(.135,1.57,0,[.034,.035,.025],skin);
  sphere(-.017,1.63,0,[.125,.129,.124],"#211727");
  link([0,1.39],[.016,1.468],.162,scarf,.935);
  link([-.068,1.446,-.087],[-.194,1.203,-.13],.047,scarf,.81);
  if(hat){
    sphere(.008,1.679,0,[.145,.128,.139],scarf);
    link([.012,1.626],[.012,1.681],.147,scarf,1.036);
    sphere(-.029,1.817,0,.056,ivory);
  }else if(pose===0){
    sphere(-.117,1.562,0,[.079,.163,.095],"#211727");
    sphere(-.142,1.693,0,.084,"#211727");
  }
}

export function crowd(parent,rig){
  const publicFloor=group(parent),guests=group(rig),arrival=group(rig);
  stairs(arrival);
  const scatter=random(5463);
  const amber="#db6328",red="#ba3933",pine="#208082",cyan="#599fb7",linen="#d9af7c";
  const coats=[pine,red,cyan,linen,iron,teal,"#512357",amber];
  const skins=["#39201b","#784538","#a36a4e","#cf8156","#e5a682"];
  function dress(i){return [coats[i%8],coats[(i+3)%8],skins[Math.floor(scatter()*5)],i%3!==0,i%3]}
  const m=enamel(`
    float edgeLight=smoothstep(.15,.83,dot(normal,normalize(vec3(.29,.64,-.42))));
    c+=edgeLight*(ink*vec3(.5,.32,.13)+vec3(.109,.041,.018));
    c*=.77+patina*.27;`);
  const queue=foundry(guests,m);
  const child=group(guests),first=foundry(child,m);
  figure(first,0,0,0,0,1.269,amber,"#9ae6ff","#ab6545",true,1);first.join();
  figure(queue,-3.22,1.744,.39,.17,1.734,"#26457a","#ffbd58","#b26747",false,0);
  for(let j=0;j<4;j++)figure(queue,-4.022-j*.883,1.73-.1727*3*j,
    j%2?.171:-.108,-.04,1.39+.459*scatter(),...dress(j+2));
  queue.join();
  const floor=foundry(publicFloor,m);
  for(const [x,z,n,yaw] of [[-8.389,-2.36,3,-.59],[7.98,5.87,5,2.56],[6.71,-3.2,4,3.13],[-9.31,5.52,4,.7]]){
    for(let j=0;j<n;j++){
      const a=j*tau/n,d=1.05+scatter()*.31;
      figure(floor,x+d*Math.cos(a),.018,z+d*Math.sin(a),yaw+scatter()-.5,1.299+.58*scatter(),...dress(j+Math.floor(scatter()*5)));
    }
  }
  for(const s of [-1,1]){
    const x=10*s;
    for(let i=-1;i<=1;i++)floor.rod([x,0,6.8*i],[x,3.375,6.8*i],.042,iron,.78,.04);
    for(let i=0;i<2;i++){
      const pt=t=>[x,3.375-.57*Math.sin(t*pi),(t+i-1)*6.8];
      for(let j=0;j<15;j++){
        floor.rod(pt(j/15),pt((j+1)/15),.012,iron,.55,.09,6);
        const [u,v,w]=pt(j/15);
        floor.ball(u,v-.063,w,[.045,.067,.045],"#ffd28c",.15,5.8,8);
      }
    }
  }
  floor.join();
  return (filled,alt)=>{
    publicFloor.visible=guests.visible=arrival.visible=filled;
    child.position.set(-2.526*Math.cos(alt)-.135,1.737,0);
  };
}
