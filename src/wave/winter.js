import { COUNT, DATA, DRIFT } from "../../shared/together/valley/stars.js";
import { T, V, U, uniforms, isCalm, camera, tau, fragment } from "./stage.js";

// New York at a sidereal time of 5h36. Alnilam is on the meridian, at
// about 48 degrees altitude. The screen looks south, with east to its left.
// Undo the precession used for the valley a millennium before this scene.
export function winterSky(root) {
  const b = Uint8Array.from(atob(DATA), c=>c.charCodeAt(0));
  const coords = new Int16Array(b.buffer,0,COUNT*3);
  const a = 40.75*tau/360, h = 5.604*tau/24;
  const s=Math.sin(a), c=Math.cos(a), t=Math.sin(h), u=Math.cos(h);
  const place = new T.Matrix3().set(t,-u,0, c*u,c*t,s, -s*u,-s*t,c);
  place.multiply(new T.Matrix3().set(...DRIFT.flat()).transpose());
  const points=[], appearance=[], belt=[];
  const data = new T.BufferGeometry();
  for(let i=0;i<COUNT;i++){
    const p=V().fromArray(coords,3*i).normalize().applyMatrix3(place);
    const magnitude=b[COUNT*6+i]/30-1.5, colour=b[COUNT*7+i]/100-.4;
    if (p.y<0 || magnitude>5.5) continue;
    const onBelt = [53,28,68].includes(i);
    if (onBelt) belt.push(p);
    points.push(...p.toArray());
    appearance.push(magnitude,colour,onBelt?1:0,i);
  }
  data.setAttribute("position",new T.Float32BufferAttribute(points,3));
  data.setAttribute("star",new T.Float32BufferAttribute(appearance,4));
  const sky={...uniforms, read:U(0), eye:U(0), shimmer:U(isCalm?0:1)};
  const stars=new T.Points(data,new T.ShaderMaterial({
    uniforms:sky,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`
      attribute vec4 star;
      uniform float time, eye, read, density, shimmer;
      varying vec3 colour;
      varying float radiance;
      void main(){
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
        gl_Position.z = gl_Position.w*.999995;
        float m=star.x, warmth=star.y, mark=star.z*read;
        float bright=pow(10.,-.26*(m-1.));
        float low=smoothstep(.04,.63,position.y);
        float visible=1.-smoothstep(-.4,1.1,mix(m+.58, m-3.98,eye)+.95*(1.-low));
        gl_PointSize=density*mix(6.,12.,eye)*(1.+min(1.7,bright)*.53+mark*.48);
        colour=mix(vec3(.39,.66,1.),vec3(.98,.96,.93),smoothstep(-.3,.32,warmth));
        colour=mix(colour,vec3(1.,.51,.19),smoothstep(.35,1.75,warmth));
        float glint=1.+shimmer*(.11*sin(1.3*time+star.w*1.72)+.05*sin(time*4.51+star.w));
        radiance=(.19+.81*eye)*glint*min(5.,bright*3.7)*visible*(1.+mark*1.5);
      }`,
    fragmentShader:`
      varying vec3 colour; varying float radiance;
      void main(){
        vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p);
        float rays=exp(-abs(p.x*p.y)*190.)*pow(max(0.,1.-r),4.);
        gl_FragColor=vec4(colour*radiance*(exp(-r*36.)+.085*exp(-r*4.5)+rays*.20),1.);
      }`,
  }));
  stars.frustumCulled=false;
  root.add(stars);
  const skyDome=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    depthWrite:false, uniforms:sky,
    vertexShader:`
      varying vec3 ray;
      void main(){
        gl_Position=vec4(position.xy,1.,1.);
        ray=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      }`,
    fragmentShader: fragment+`
      uniform float eye;
      varying vec3 ray;
      void main(){
        vec3 d=normalize(ray);
        float h=clamp(d.y,0.,1.);
        vec3 zenith = mix(vec3(.013,.029,.081),vec3(.0009,.003,.014),eye);
        vec3 horizon = mix(vec3(.358,.162,.115),vec3(.054,.028,.056),eye);
        vec3 twilight = mix(vec3(.056,.067,.135),vec3(.003,.019,.062),eye);
        vec3 c=mix(zenith,twilight,exp(-h*3.));
        c=mix(c,horizon,exp(-h*10.));
        vec2 p = d.xz/(.12+h);
        p += vec2(time*.0013,0.);
        float n=texture2D(noise,p*.056+.16).b;
        float w=texture2D(noise,p*.035+n*.04).r;
        float wisps=texture2D(noise,p*.092).a;
        c+= (.75*w+.25*n)*vec3(.004,.006,.02);
        c+=smoothstep(.47,.86,n*.48+w*.35+wisps*.17)*(.1+.9*exp(-h*2.7))*
           mix(vec3(.14,.08,.066),vec3(.009,.011,.028),eye);
        gl_FragColor=vec4(c,1.);
      }`,
  }));
  skyDome.frustumCulled=false; skyDome.renderOrder=-15; root.add(skyDome);
  return {
    alnilam:belt[0],
    set(eye,read=0){ sky.eye.value=eye; sky.read.value=read; },
    projection(w,h){
      return belt.map(p=>{
        const q=camera.position.clone().add(p).project(camera);
        return {x:w*(1+q.x)/2,y:h*(1-q.y)/2};
      });
    },
  };
}
