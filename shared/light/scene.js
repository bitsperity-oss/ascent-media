// The films share one lens with the paper mountain in Greif hinein.
// All coordinates for the camera refer to the unletterboxed work.
import { THREE as T, canvas, camera, fit, renderer, noise, print, samples, show, world } from "../../src/dont-read/film/stage.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { random, tau } from "../together/print.js";

export { T, camera, canvas, renderer, noise, world, random, tau };
export const V = (x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const U = value=>({value});
export const pi=Math.PI;
export const clamp=(a,b=0,c=1)=>Math.min(c,Math.max(b,a));
export const mix=(a,b,t)=>a+(b-a)*t;
export const ramp=(a,b,t)=>clamp((t-a)/(b-a));
export const soft=(a,b,t)=>{const u=ramp(a,b,t);return u*u*(3-2*u)};
export const ease=(a,b,t)=>{const u=ramp(a,b,t);return u*u*u*(10+u*(6*u-15))};
export const out=(a,b,t)=>1-(1-ramp(a,b,t))**3;
export const scene = new T.Scene();
export const uniforms={time:world.time, noise:world.noise, aspect:U(1), screen:U(new T.Vector2())};
export function group(parent=scene,x=0,y=0,z=0){
  const g=new T.Group();
  parent.add(g);g.position.set(x,y,z);
  return g;
}
export function mesh(parent,geometry,material,x=0,y=0,z=0) {
  const part=new T.Mesh(geometry,material);
  parent.add(part);part.position.set(x,y,z);
  return part;
}
export const flat=`
  varying vec2 uv0;
  void main(){ uv0=uv; gl_Position=vec4(position.xy,1.,1.); }`;
export const functions=`
  uniform float time, aspect;
  uniform sampler2D noise;
  uniform vec2 screen;
  float sat(float x){return clamp(x,0.,1.);}
  float hash(vec2 p){
    vec3 q=fract(vec3(p.xyx)*.1031);
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  mat2 rotate(float a){float s=sin(a), c=cos(a);return mat2(c,s,-s,c);}
  float mist(vec2 st) {
    vec4 h=texture2D(noise,st);
    return dot(h,vec4(.55,.28,.13,.04));
  }
  float grit(vec2 p){
    return texture2D(noise,p).a*.4+texture2D(noise,p*2.7).g*.6;
  }
  float safePow(float x,float n){return pow(max(x,.00001),n);}
`;
// A full aperture background. HDR layers are composed before bloom.
export function plane(parent,body,uniformSet={},order=-30,extra={}){
  const material=new T.ShaderMaterial({depthWrite:false,depthTest:false,
    uniforms:{...uniforms,...uniformSet}, vertexShader:flat,
    fragmentShader:"varying vec2 uv0;\n"+functions+body,...extra});
  const m=mesh(parent,new T.PlaneGeometry(2,2),material);
  m.renderOrder=order;m.frustumCulled=false;return m;
}
export function setSize(w,h,ratio,high=false){
  const pixels=w*h*ratio*ratio;
  samples(high?4:pixels<1250000?2:0);
  fit(w,h,ratio);uniforms.aspect.value=w/h;
  renderer.getDrawingBufferSize(uniforms.screen.value);
  print.shade.value=.76;print.grain.value=.015;print.mend.value=1;
}
export function shoot(pos,focus,angle=36,x=.5,y=.5,roll=0,far=800){
  camera.up.set(0,1,0);camera.position.set(...pos);
  camera.lookAt(...focus);
  if(roll)camera.rotateZ(roll);
  camera.fov=Math.atan(Math.tan(angle*pi/360)/Math.min(1,camera.aspect))*360/pi;
  camera.near=far>1000?.09:.022;camera.far=far;
  camera.updateProjectionMatrix();camera.updateMatrixWorld();
  // Optical shift leaves vertical lines straight even with a subject off centre.
  camera.projectionMatrix.elements[8]=1-2*x;
  camera.projectionMatrix.elements[9]=2*y-1;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
}
export function project(p){
  const q=p.clone().project(camera);
  return {x:q.x*.5+.5,y:.5-q.y*.5,z:q.z};
}
export function expose({light=1,bloom=.46,radius=.689,white=0,shade=.76}={}){
  print.white.value=white;print.light.value=light;print.shade.value=shade;
  show(scene,bloom,radius);
}

// A small metal and glass workshop. Each set of identical solids travels in
// one instanced draw. Colour, roughness and emission vary per casting.
const coatedVertex=`
  attribute vec2 finish;
  varying vec3 p,n,ink,local;
  varying vec2 coat;
  void main(){
    vec4 v=instanceMatrix*vec4(position,1.);
    vec4 w=modelMatrix*v;
    p=w.xyz;local=v.xyz;
    mat3 m=mat3(modelMatrix*instanceMatrix);
    vec3 s=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
    n=normalize(m*(normal/max(s,vec3(.0000001))));
    ink=instanceColor;coat=finish;
    gl_Position=projectionMatrix*viewMatrix*w;
  }`;
export function enamel(extra="",controls={}){
  return new T.ShaderMaterial({
    uniforms:{...uniforms,...controls},side:T.DoubleSide,
    vertexShader:coatedVertex,fragmentShader:functions+
    Object.keys(controls).map(name=>"uniform float "+name+";\n").join("")+`
    varying vec3 p,n,ink,local;
    varying vec2 coat;
    float lobe(vec3 q,vec3 a,float e){return pow(clamp(dot(q,normalize(a)),0.,1.),e);}
    void main(){
      vec3 eye=normalize(cameraPosition-p);
      vec3 normal=normalize(n);
      if(!gl_FrontFacing)normal*=-1.;
      vec2 uv=local.xy+local.z*vec2(.31,.67);
      float patina=texture2D(noise,uv*.131).r;
      float brush=texture2D(noise,uv*vec2(.055,1.43)).a-.5;
      float metal=clamp(coat.x,0.,1.),rough=1.-metal;
      vec3 r=reflect(-eye,normal);
      float grazing=safePow(1.-clamp(dot(eye,normal),0.,1.),3.8);
      float warm=sat(dot(normal,normalize(vec3(-.57,.79,.53))));
      float blue=sat(dot(normal,normalize(vec3(.8,.3,-.56))));
      vec3 sun=vec3(1.,.624,.298);
      vec3 moon=vec3(.22,.51,.98);
      vec3 ambient=vec3(.089,.138,.235)*(.87+.43*normal.y);
      vec3 diff=ambient+sun*(warm*.89)+moon*(blue*.61);
      float height=r.y*.5+.5;
      float s=smoothstep(.33,.56,height);
      vec3 studio=mix(vec3(.061,.026,.016),vec3(.12,.22,.46),s);
      studio+=sun*(.14+.72*patina)*safePow(1.-abs(r.y+.163),15.);
      studio+=sun*4.5*lobe(r,vec3(-.42,.73,.77),mix(6.,43.,metal));
      studio+=vec3(.46,.79,1.)*4.3*lobe(r,vec3(.76,.38,-.31),mix(4.,62.,metal));
      studio+=vec3(.89,.94,1.)*2.3*exp(-abs(r.x+.51)*31.)*smoothstep(.2,.48,r.y);
      studio+=sun*2.95*exp(-abs(r.x-.713)*70.)*smoothstep(-.4,.15,r.z);
      vec3 c=ink*diff*(1.-metal*.65);
      c+=studio*mix(vec3(.029),ink,metal)*(.34+.82*metal+grazing*.33);
      c+=grazing*(vec3(.064,.12,.199)+studio*.091);
      c*=.93+patina*.136+brush*.186;
      c+=ink*coat.y;
      `+extra+`
      gl_FragColor=vec4(clamp(c,0.,14.),1.);
    }`});
}

const shapes=new Map();
export function foundry(parent,mat=enamel()){
  const lots=new Map();
  function cast(id,make,x,y,z,w,h,d,color,shine=.2,lit=0,turn){
    if(!lots.has(id)){
      if(!shapes.has(id))shapes.set(id,make());
      lots.set(id,[]);
    }
    const rot=turn?.isQuaternion?turn:new T.Quaternion().setFromEuler(new T.Euler(...(turn??[0,0,0])));
    lots.get(id).push({matrix:new T.Matrix4().compose(V(x,y,z),rot,V(w,h,d)),shine,lit,color});
  }
  const box=(x,y,z,w,h,d,color,metal,light,rot)=>
    cast("box",()=>new T.BoxGeometry(1,1,1),x,y,z,w,h,d,color,metal,light,rot);
  const bevel=(x,y,z,w,h,d,color,metal,light,rot)=>
    cast("round",()=>new RoundedBoxGeometry(1,1,1,2,.074),x,y,z,w,h,d,color,metal,light,rot);
  const ball=(x,y,z,r,color,metal,light,detail=16)=>
    cast("sphere"+detail,()=>new T.SphereGeometry(1,detail,Math.max(6,detail/2)),x,y,z,...(Array.isArray(r)?r:[r,r,r]),color,metal,light);
  function rod(a,b,r,color,metal,light,count=16,taper=1){
    const from=V(...a),d=V(...b).sub(from),m=from.addScaledVector(d,.5);
    const len=d.length(),rot=new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize());
    cast("pipe"+count+"x"+taper,()=>new T.CylinderGeometry(taper,1,1,count),m.x,m.y,m.z,r,len,r,color,metal,light,rot);
  }
  function ring(x,y,z,r,wire,tone,metal,lit,rot,count=112){
    const q=Math.max(.001,Math.round(1000*wire/r)/1000);
    cast("ring"+count+"x"+q,()=>new T.TorusGeometry(1,q,9,count),x,y,z,r,r,r,tone,metal,lit,rot);
  }
  function join(){
    for(const [id,items] of lots){
      const shape=shapes.get(id).clone(), finish=[];
      const item=new T.InstancedMesh(shape,mat,items.length);
      for(const [i,row] of items.entries()){
        item.setMatrixAt(i,row.matrix);
        item.setColorAt(i,typeof row.color==="string"?new T.Color(row.color):new T.Color(...row.color));
        finish.push(row.shine,row.lit);
      }
      shape.setAttribute("finish",new T.InstancedBufferAttribute(new Float32Array(finish),2));
      parent.add(item);
    }
    lots.clear();
    return parent;
  }
  return {box,bevel,ball,rod,ring,cast,join};
}

export const palette={
  brass:"#d39747",gold:"#ffd187",silver:"#c4d2ec",iron:"#243151",teal:"#246078",
  ink:"#0b1223",ivory:"#fff4d9",wood:"#a25736",cyan:"#68ceff",ruby:"#ba3226"
};
export function painted(w,h,fn,linear=false){
  const page=document.createElement("canvas");
  page.width=w;page.height=h;
  const c=page.getContext("2d");fn(c,w,h);
  const map=new T.CanvasTexture(page);
  if(!linear)map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  return map;
}
