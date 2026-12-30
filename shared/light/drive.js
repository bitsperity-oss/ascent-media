import { T, V, U, group, mesh, plane, shoot, foundry, palette, enamel, random, tau, pi, soft, mix } from "./scene.js";
import { night, ether } from "./sky.js";
import { cog } from "./mechanics.js";

const {brass,gold,iron,ivory,teal,ink,silver}=palette;

// Three teeth leave the escapement on the same frame the tracking motor
// slips. Drawings in Horizon are made from the unbroken 42-tooth wheel.
export function drive(root){
  const bg=night(root);
  const goldWheel=cog(root),broken=cog(root,42,true);
  const box=group(root);
  const pinion=cog(box,21,false,"#8595b3",true),aux=cog(box,28,false,brass,true);
  pinion.position.x=1.439;pinion.scale.setScalar(.5);
  aux.position.set(-1.28,-.968,-.027);aux.scale.setScalar(.667);
  const plate=foundry(box);
  for(const [x,y,z,rad] of [[0,0,0,.153],[1.439,0,0,.079],[-1.28,-.968,0,.102]]){
    plate.rod([x,y,z-.98],[x,y,z-.106],rad,iron,.77,.1,18);
    plate.rod([x,y,z-.37],[x,y,z-.312],rad*1.6,brass,.71,.18,18);
  }
  for(const side of [-1,1]){
    for(let i=0;i<6;i++){
      const y=side*(.84+i*.119);
      plate.rod([-4,y,-.46],[4,y,-.46],.053,side>0?iron:teal,.74,.07,12);
      for(const x of [-1.45,-1.31,1.56,1.79])
        plate.rod([x,y,-.46],[x+.045,y,-.46],.069,brass,.83,.09,18);
    }
    for(const x of [-2.346,2.218]){
      plate.rod([x,-3,-.88],[x,3,-.88],.197,brass,.79,.095);
      for(const z of [-.39,.38])plate.box(x,.83*side,z,.67,.23,.09,iron,.73,.11);
    }
  }
  for(const [x,y,r] of [[-1.11,1.06,1.22],[.47,-1.26,.94],[1.56,1.12,.82]]){
    plate.ring(x,y,-.855,r,.057,brass,.8,.046);
    for(let i=0;i<33;i++){
      const a=i/33*tau;
      plate.box(x+r*Math.cos(a),y+r*Math.sin(a),-.858,.211,.098,.094,iron,.78,.057,[0,0,a]);
    }
  }
  plate.join();
  const chips=Array.from({length:3},(_,i)=>{
    const g=group(root),casting=foundry(g);
    casting.bevel(0,0,0,.101,.063,.099,brass,.81,.068);
    casting.box(-.023,0,0,.062,.083,.086,gold,.78,.116,[0,0,(i-1)*.067]);
    casting.join();return g;
  });
  const seed=random(820);
  const sparks=group(root),g=new T.BufferGeometry(),pts=[],glow=U(0);
  for(let i=0;i<269;i++)pts.push(seed(),seed(),seed());
  g.setAttribute("position",new T.Float32BufferAttribute(pts,3));
  const streaks=new T.Points(g,new T.ShaderMaterial({
    uniforms:{glow},blending:T.AdditiveBlending,transparent:true,depthWrite:false,
    vertexShader:`
      uniform float glow;
      varying vec3 energy;
      void main(){
        float t=glow*(.21+position.z);
        vec3 p=vec3(.943,.01,.095)+t*vec3(position.x*1.83-.75,position.y*4.2-1.967-2.734*t,position.z);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=3.+position.x*5.;
        energy=vec3(3.9,1.42,.127)*(1.-smoothstep(.07,.96,glow))*(1.-t*.21);
      }`,
    fragmentShader:`
      varying vec3 energy;
      void main(){
        vec2 st=(gl_PointCoord-.5)*vec2(1.,.55);
        gl_FragColor=vec4(energy*exp(-dot(st,st)*34.),1.);
      }`
  }));
  streaks.frustumCulled=false;sparks.add(streaks);
  return ({x=.5,y=.449,r=.31,angle=.31,slip=-1,solo=true,fault=false,
    yaw=-.19,tilt=.12,roll=0,aim=[0,0,0],calm=false,bright=0}={})=>{
    bg({x,y,amount:solo?.56:.19,color:solo?"#633823":"#151e34",glint:bright});
    const dist=1/(2*r*Math.tan(15*pi/180));
    const dx=Math.cos(tilt)*Math.sin(yaw),dy=Math.sin(tilt),dz=Math.cos(tilt)*Math.cos(yaw);
    shoot([aim[0]+dist*dx,aim[1]+dist*dy,aim[2]+dist*dz],aim,30,x,y,roll);
    box.visible=!solo;
    goldWheel.visible=!(fault||slip>=0);broken.visible=!goldWheel.visible;
    goldWheel.rotation.z=broken.rotation.z=angle;
    pinion.rotation.z=pi-angle*2+pi/21;
    aux.rotation.z=.461-angle*1.5;
    sparks.visible=slip>=0&&slip<1&&!calm;glow.value=slip;
    for(const [i,piece] of chips.entries()){
      piece.visible=slip>=0&&slip<1.416&&!calm;
      if(!piece.visible)continue;
      const a=(i-1)*tau/42+angle;
      piece.position.set(.946*Math.cos(a)+slip*(.32-.433*i),
        .946*Math.sin(a)+(.774*i-.46)*slip-1.94*slip**2,.044+slip*(.92+.19*i));
      piece.rotation.set(3.44*slip,6.17*slip,a+2.34*slip*(i-2));
    }
  };
}

// A stylised orange accretion disc. Light from its far edge bends into
// a pair of arcs above and below the shadow, as in the Horizon mark.
export function horizonSet(root){
  const center=U(new T.Vector2()),size=U(.345),pitch=U(.21),roll=U(.237),flash=U(0),phase=U(0);
  plane(root,ether+`
    uniform vec2 center;
    uniform float size,pitch,roll,flash,phase;
    vec3 current(float distance,float theta,float focus){
      float a=sin(theta-.96+distance)*.5+.5;
      float passage=phase*.33/(distance+.1);
      vec2 uv=vec2(cos(theta+passage+distance*2.7),sin(theta+passage+distance*2.7));
      float layer=texture2D(noise,vec2(distance*1.31,.15+passage*.098)+uv*.081).r;
      float grain=texture2D(noise,vec2(.31+uv.x*.082,distance*6.4)).g;
      float trace=pow(sat(.5+.5*sin(distance*276.+layer*19.)),6.);
      float intensity=.21+layer*.73+grain*.69+trace*.269;
      vec3 lava=mix(vec3(1.,.116,.012),vec3(1.71,.756,.19),a);
      float heat=exp(-abs(distance-.995)*5.89);
      float jet=.221*exp(-abs(distance-.995)*1.3);
      float density=smoothstep(.967,1.039,distance)*exp(-max(0.,distance-1.)*1.05);
      float filaments=.81+.32*sin(81.*distance+layer*7.)+.277*sin(137.*distance+.34*theta+layer*2.7);
      return (lava*(heat*2.51+jet*1.6)*intensity*filaments+vec3(.42,.053,.011)*.39)*focus*density;
    }
    void main(){
      vec2 p=(uv0-center)*vec2(aspect,1.)/(min(1.,aspect)*size);
      p=rotate(-roll)*p;
      float r=max(.001,length(p)),a=atan(p.y,p.x);
      float theta=atan(p.y/max(.1,pitch),p.x);
      float h=length(vec2(p.x,p.y/pitch));
      vec2 bent=p*(1.-.711/max(.72,r*r));
      vec3 c=sky(bent*size,phase*.24,.617)*.37;
      c+=vec3(.114,.018,.00137)*exp(-abs(r-.987)*2.1);
      float side=smoothstep(-.17,.73,p.y);
      float ring=max(.1,(r-.693)*3.21-side*.143);
      c+=current(ring,a,.22+.388*side);
      c+=current(h,theta,.37)*smoothstep(-.12,.04,p.y);
      float rim=exp(-abs(r-1.)*119.);
      c+=vec3(1.,.52,.087)*rim*1.89;
      c*=smoothstep(.976,1.,r);
      float tilt=p.y-pitch*.18*(p.x*p.x-1.);
      float beam=exp(-abs(tilt)*31.)*(1.-smoothstep(1.17,4.85,abs(p.x)));
      float back=length(vec2(p.x,1.089+.5*abs(tilt)));
      c+=current(back,theta,.456)*beam*1.63;
      c+=beam*vec3(1.2,.217,.024)*(.57+.6*flash);
      c+=vec3(.76,.11,.031)*exp(-abs(tilt)*8.4)*exp(-abs(p.x)*.46)*.15;
      c+=current(h,theta,.63)*(1.-smoothstep(-.21,.06,p.y))*smoothstep(.68,1.12,abs(p.x));
      c+=flare((p-vec2(1.22,.922))*5.16,vec3(1.,.496,.136),8.+flash*5.);
      gl_FragColor=vec4(min(c,vec3(12.)),1.);
    }`,{center,size,pitch,roll,flash,phase});
  return ({x=.5,y=.42,r=.247,tilt=.18,angle=.17,t=0,power=0}={})=>{
    center.value.set(x,1-y);size.value=r;pitch.value=tilt;roll.value=angle;phase.value=t;flash.value=power;
  };
}
