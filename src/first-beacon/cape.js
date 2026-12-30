import { T,V,U,group,mesh,enamel,foundry,palette,tau,pi,shoot,uniforms,functions,random,project } from "../../shared/light/scene.js";
import { dusk } from "../../shared/light/dusk.js";
import { water } from "../../shared/light/water.js";
import { ether } from "../../shared/light/sky.js";

const {brass,gold,iron,ivory,teal,ink}=palette;
const up=[pi/2,0,0];

function cape(root,seed){
  const on=U(1),glow=U(1),g=group(root);
  const base=foundry(g,enamel(`
    c*=.216+.853*smoothstep(-.21,1.661,local.y);
    float weather=texture2D(noise,local.xy*vec2(.397,.913)).g;
    c*=.734+.434*weather;
    if(local.y<1.46){
      float wet=exp(-abs(local.y-.146)*1.916);
      c+=vec3(.006,.026,.067)*wet;
    }
  `));
  const r=random(seed);
  // A rocky outcrop with a small keeper's cottage.
  const rock=()=>new T.DodecahedronGeometry(1,0);
  for(let i=0;i<122;i++){
    const a=i/122*tau,d=Math.sqrt(r())*2.186;
    const h=(.237+.612*r())*(2.851-d)*.61;
    const s=.291+.491*r();
    const stone=["#14303b","#152438","#252a38","#35415a","#213649"][i%5];
    base.cast("stone",rock,d*Math.cos(a),.041+.3*h,d*Math.sin(a),s,h*1.41,.844*s,stone,.27,.12,
      [r()*.81,r()*pi,r()*.31]);
  }
  base.rod([0,.631,0],[0,1.357,0],1.173,iron,.45,.057,36,.869);
  base.rod([0,1.312,0],[0,1.471,0],1.153,brass,.79,.124,56);
  base.rod([0,1.462,0],[0,1.637,0],.948,"#0c2940",.76,.11,56);
  for(let i=0;i<28;i++){
    const a=i/28*tau,x=1.061*Math.cos(a),z=1.061*Math.sin(a);
    base.rod([x,1.389,z],[x,1.862,z],.017,iron,.82,.04,8);
  }
  for(const y of [1.681,1.85])base.ring(0,y,0,1.063,.018,brass,.75,.059,up);
  const cottage=group(root,-1.47,.964,.34);
  const hut=foundry(cottage);
  hut.bevel(0,0,0,1.152,.746,.742,"#48566b",.14,.104);
  for(const side of [-1,1]){
    hut.box(0,.468,side*.206,1.27,.087,.548,"#73352f",.429,.04,[side*.576,0,0]);
    hut.box(side*.316,-.019,.389,.166,.223,.022,"#f89d51",.13,1.59);
  }
  hut.box(0,-.116,.38,.246,.527,.065,iron);
  hut.box(-.384,.578,-.17,.145,.559,.138,"#274055");
  hut.join();
  const body=new T.ShaderMaterial({
    uniforms:{...uniforms,on},side:T.DoubleSide,
    vertexShader:`
      varying vec3 local,p,n;
      varying vec2 st;
      void main(){
        st=uv;local=position;
        p=(modelMatrix*vec4(position,1.)).xyz;
        n=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:functions+`
      varying vec3 p,n,local;
      varying vec2 st;
      uniform float on;
      void main(){
        vec3 E=normalize(cameraPosition-p);
        vec3 R=reflect(-E,n);
        float edge=pow(1.-sat(dot(n,E)),2.61);
        float day=sat(dot(n,normalize(vec3(-.69,.266,.59))));
        float glass=exp(-abs(R.x+.47)*8.);
        float rough=texture2D(noise,st*3.).b;
        vec3 c=vec3(.01,.054,.107)*(.54+day+.484*rough);
        float spiral=abs(fract(st.x-1.071*st.y+.117)-.5);
        float wake=exp(-spiral*9.);
        float rim=exp(-spiral*119.);
        float grid=exp(-abs(fract(st.x*14.)-.5)*53.);
        vec3 tint=vec3(.012,.729,.742);
        c+=tint*(.025+on)*(.162*edge+.211*wake+.036*grid+.717*rim);
        c+=tint*on*pow(edge,4.)*2.13;
        c+=vec3(.196,.589,.81)*glass*.22;
        c+=tint*.34*(.2+on)*exp(-abs(st.y-.994)*25.);
        gl_FragColor=vec4(c,1.);
      }`
  });
  mesh(g,new T.CylinderGeometry(.397,.882,3.546,96,1,true),body,0,3.393,0);
  for(const [h,rad] of [[1.625,.869],[1.783,.863],[3.173,.658],[5.075,.445],[5.191,.527]])
    base.ring(0,h,0,rad,.033,brass,.816,.112,up);
  for(const [i,y] of [1.939,3.52,4.538].entries()){
    const z=.871-(y-1.621)*.137;
    base.bevel(0,y,z,i?.148:.294,i?.314:.589,.074,iron,.83,.116);
    base.bevel(0,y,z+.04,i?.077:.173,i?.187:.474,.047,i?"#fabb66":ink,.23,i?1.87:.16);
  }
  base.rod([0,5.121,0],[0,5.355,0],.57,teal,.68,.069,56,1.622);
  base.rod([0,5.331,0],[0,5.476,0],.998,iron,.787,.094,64);
  base.ring(0,5.36,0,1.003,.027,gold,.847,.156,up);
  base.ring(0,5.475,0,.974,.038,brass,.793,.226,up);
  for(let i=0;i<27;i++){
    const a=i*tau/27,x=.909*Math.cos(a),z=.909*Math.sin(a);
    base.rod([x,5.447,z],[x,5.927,z],.014,brass,.819,.13,8);
    if(i%3===0)base.ball(x,5.324,z,[.041,.051,.041],"#ffc36a",.073,3.4,8);
  }
  for(const y of [5.711,5.913])base.ring(0,y,0,.91,.016,brass,.848,.11,up);
  for(let i=0;i<8;i++){
    const a=i*tau/8+.227,x=.559*Math.cos(a),z=.559*Math.sin(a);
    base.rod([x,5.443,z],[x,6.45,z],.023,brass,.83,.221,8);
  }
  base.rod([0,6.449,0],[0,6.537,0],.682,iron,.67,.134,64);
  base.ring(0,6.505,0,.691,.027,gold,.87,.073,up);
  base.cast("halfLantern",()=>new T.SphereGeometry(1,48,20,0,tau,0,pi/2),0,6.509,0,.59,.671,.59,"#107076",.83,.061);
  for(let i=0;i<9;i++){
    const a=i*tau/9;
    for(let j=0;j<12;j++){
      const pt=k=>[Math.cos(a)*.602*Math.cos(k*pi/24),6.519+.677*Math.sin(k*pi/24),Math.sin(a)*.602*Math.cos(k*pi/24)];
      base.rod(pt(j),pt(j+1),.012,brass,.833,.082,6);
    }
  }
  base.rod([0,7.144,0],[0,7.536,0],.031,brass,.71,.216,10);
  base.ball(0,7.233,0,.092,gold,.839,.111);
  base.join();

  const optics=group(root,0,5.993,0);
  const refraction=enamel("c *= glow;",{glow});
  const lens=foundry(optics,refraction);
  lens.rod([0,-.484,0],[0,.481,0],.126,gold,.34,4.7,36);
  lens.ball(0,0,0,[.311,.41,.311],"#ffcb71",.22,4.481,24);
  for(let i=-5;i<=5;i++)lens.ring(0,i*.068,0,.353-.0041*i*i,.019,ivory,.718,1.313,up,48);
  lens.join();
  const volume=group(optics);
  for(const side of [-1,1]){
    // A fan cut through a shallow cone. Additive light, tested against the
    // real tower, cliffs and rail so the beam vanishes behind architecture.
    const material=new T.ShaderMaterial({
      uniforms:{...uniforms,glow},blending:T.AdditiveBlending,transparent:true,side:T.DoubleSide,
      depthWrite:false,
      vertexShader:`
        varying vec2 q;
        void main(){
          float t=uv.x;
          q=vec2(t,(uv.y-.5)*2.);
          vec3 pos=vec3(t*25.,q.y*(.147+2.041*t),0.);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
        }`,
      fragmentShader:functions+`
        uniform float glow;
        varying vec2 q;
        void main(){
          float fog=texture2D(noise,vec2(q.x*1.42+.009*time,q.y*.087)).g;
          float y=abs(q.y);
          float beam=exp(-y*y*1.31)*(1.-smoothstep(.936,1.,y));
          float edge=exp(-abs(y-.929)*116.);
          vec3 tint=vec3(1.,.51,.086);
          vec3 c=tint*(beam*(.71+.48*fog)+edge*.29)*exp(-q.x*5.676)*(1.-q.x)*glow;
          gl_FragColor=vec4(c,1.);
        }`
    });
    const pane=mesh(volume,new T.PlaneGeometry(1,1),material);
    pane.scale.x=side;pane.frustumCulled=false;
  }
  const lamp=mesh(optics,new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    uniforms:{...uniforms,glow},transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`
      varying vec2 q;
      void main(){
        q=uv-.5;
        vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xyz+=vec3(position.xy*5.4,.51);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:functions+ether+`
      varying vec2 q;
      uniform float glow;
      void main(){
        gl_FragColor=vec4(flare(q*9.,vec3(1.,.68,.189),8.47*glow),1.);
      }`
  }));
  lamp.frustumCulled=false;
  return (value,azimuth)=>{
    on.value=value;optics.visible=value>.008;
    volume.rotation.y=azimuth;
    glow.value=value*(.711+.513*Math.sin(azimuth)**4);
  };
}

export function coastline(parent){
  const sea=water(parent),sky=dusk(parent);
  const coords=[[-5.48,0,-.61],[5.48,0,-.61],[-.43,-.14,-16.31]];
  const towers=coords.map(([x,y,z],i)=>{
    const g=group(parent,x,y,z);
    if(i===2)g.scale.setScalar(.594);
    return cape(g,37+i);
  });
  return ({pos=[0,5.3,19],aim=[0,4.0,0],angle=36,x=.5,y=.52,roll=0,
     lights=[1,1,.28],t=0,dark=.732}={})=>{
    shoot(pos,aim,angle,x,y,roll);
    sky({dark,direction:[.33,.217,-1],power:.77});
    sea(coords.map(([u,v,w],i)=>[u,i===2?3.5:5.991,w,lights[i]]));
    for(let i=0;i<3;i++)towers[i](lights[i],Math.sin(t*.914+i*1.671)*1.197);
  };
}

export const shorePoint=i=>project(V(i?5.48:-5.48,5.993,-.61));
