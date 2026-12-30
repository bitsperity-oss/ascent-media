// The same lens, halation and final print as the paper mountain. No second WebGL context.
import { THREE, camera, fit, noise, print, renderer, samples, show, world } from "../dont-read/film/stage.js";
import { clamp, isCalm, smooth, smoother, mix } from "../../shared/together/film.js";
import { random, tau } from "../../shared/together/print.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export { THREE as T, camera, noise, renderer, world, isCalm, smooth, smoother, clamp, random, tau, mix };
export const scene = new THREE.Scene();
export const V = (x=0, y=0, z=0) => new THREE.Vector3(x, y, z);
export const U = value => ({ value });
export const uniforms = {
  ...world, density: U(1), screen: U(new THREE.Vector2()), taxi: U(V()), course: U(0),
  switchOff: U(0), shopsOff: U(0), appear: U(1), haze: U(1),
};
export const fragment = `
  uniform float time, switchOff, shopsOff, appear, haze;
  uniform sampler2D noise;
  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx)*.1031);
    q += dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  vec3 air(vec3 p, vec3 c) {
    vec3 d = p - cameraPosition;
    float l = length(d);
    float h = clamp(d.y/max(l, .01), -.4, 1.);
    float low = exp(-.007*max(0.,p.y));
    float glow = (1.-.77*switchOff) * (1.-smoothstep(.0,.32,abs(h)));
    vec3 fog = vec3(.024,.043,.095) + vec3(.106,.049,.015)*glow + vec3(.032,.024,.044)*low;
    float m = 1.-exp(-max(0.,l-26.)*.00083*haze*(.63+low*.66));
    return mix(c, fog, m);
  }`;
export function resize({W,H,ratio}) {
  samples(W*H*ratio*ratio > 2300000 ? 0 : 2);
  fit(W,H,ratio);
  print.mend.value = 1;
  print.shade.value = .74;
  print.grain.value = .018;
  uniforms.density.value = ratio * clamp((H + Math.min(W,H)) / 1460, .72, 1.65);
  uniforms.screen.value.set(W*ratio,H*ratio);
}
export function expose({ gain = 1, bloom=.62, veil=0 }) {
  print.light.value = gain * Math.pow(1-veil,2.4);
  show(scene,bloom,.76);
}
// Rounded rectangular beams, trim, steel, glass and lamps. A group has one draw
// per shape, even when there are hundreds of glowing bulbs and banister spindles.
export function workshop(root,shade,rounded=false) {
  const batches = new Map();
  function begin(name, shape, colour, power, group, centre, scale, rot) {
    if (!batches.has(name)) batches.set(name,{ geometry: shape(), rows:[] });
    const ink = typeof colour === "string" ? new THREE.Color(colour) : new THREE.Color(...colour);
    const q = rot?.isQuaternion ? rot : new THREE.Quaternion().setFromEuler(new THREE.Euler(...(rot ?? [0,0,0])));
    const mat = new THREE.Matrix4().compose(V(...centre), q, V(...scale));
    batches.get(name).rows.push({mat, ink, power, group});
  }
  function box(x,y,z,w,h,d, colour, power=1, group=0, rot) {
    begin("box",()=>rounded ? new RoundedBoxGeometry(1,1,1,2,.095) : new THREE.BoxGeometry(),colour,power,group,[x,y,z],[w,h,d],rot);
  }
  function ball(x,y,z,r, colour, power=1, group=0) {
    begin("bulb",()=>new THREE.SphereGeometry(1,10,7),colour,power,group,[x,y,z],Array.isArray(r)?r:[r,r,r]);
  }
  function rod(a,b,r,colour,power=1,group=0,n=10) {
    const v=V(...a),w=V(...b),dir=w.clone().sub(v),len=dir.length();
    const q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize());
    begin("rod"+n,()=>new THREE.CylinderGeometry(1,1,1,n),colour,power,group,v.lerp(w,.5).toArray(),[r,len,r],q);
  }
  function join() {
    for(const {geometry,rows} of batches.values()){
      const mesh = new THREE.InstancedMesh(geometry,shade,rows.length);
      const values = [];
      rows.forEach(({mat,ink,power,group},i)=>{
        mesh.setMatrixAt(i,mat); mesh.setColorAt(i,ink); values.push(power,group);
      });
      geometry.setAttribute("light",new THREE.InstancedBufferAttribute(new Float32Array(values),2));
      root.add(mesh);
    }
    batches.clear();
  }
  return {box,ball,rod,join};
}

export function fittings(frag,extra={}) {
  return new THREE.ShaderMaterial({
    uniforms:{...uniforms,...extra},
    vertexShader:`
      attribute vec2 light;
      varying vec3 p,n,ink;
      varying vec2 bulb;
      void main(){
        p = (modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        mat3 basis=mat3(modelMatrix*instanceMatrix);
        vec3 scales=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
        n = normalize(basis*(normal/max(scales,vec3(.0000001))));
        ink=instanceColor; bulb=light;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: fragment+`
      varying vec3 p,n,ink;
      varying vec2 bulb;
      void main(){
        vec3 view = normalize(cameraPosition-p);
        float rim = pow(1.-clamp(dot(view,n),0.,1.),3.);
        vec3 c=ink*bulb.x;
        ${frag}
        gl_FragColor=vec4(c,1.);
      }`,
  });
}
