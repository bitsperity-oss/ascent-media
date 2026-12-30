import { T, plane, U } from "./scene.js";

// The same four-point diffraction pattern as the little star inside the opal.
// Stars live on three planes. They change size with the optics, never with
// pixel density. The diffusion in the print handles the very brightest ones.
export const ether = `
  vec3 flare(vec2 d,vec3 tone,float energy){
    d=abs(d);
    float r=length(d);
    float spokes=min(d.x,d.y);
    float f=.85*exp(-12.*r)+.064*exp(-r*1.36);
    f+=(.46*exp(-spokes*82.)+.2*exp(-spokes*19.))*exp(-r*1.81);
    return tone*energy*f;
  }
  vec3 clusters(vec2 st,float count,float radius){
    vec2 ux = st*count;
    vec2 i=floor(ux);
    vec2 q=fract(ux)-.5;
    float h=hash(i+5.25);
    vec2 o=(vec2(hash(i+31.14),hash(i+241.8))-.5)*.8;
    float bright=h*h*h*h;
    float rad=(radius+.6*bright)*count/924.;
    float pixel=count*max(1./screen.y,1./screen.x);
    float s=max(rad,pixel*.51);
    float d=length(q-o)/s;
    vec3 temp=mix(vec3(.48,.69,1.),vec3(1.,.79,.56),hash(i+89.6));
    float l=exp(-d*d)*min(1.,rad*rad/(s*s));
    return temp*l*(.12+bright*1.75)*smoothstep(.2,.8,h);
  }
  vec3 sky(vec2 p,float m,float richness){
    vec2 q=rotate(-.47)*p+vec2(.13,.01);
    vec2 w=q*vec2(.23,.66)+vec2(.01*m,.33);
    vec2 bend=texture2D(noise,w*.52).rg-.5;
    vec3 f=texture2D(noise,w*.68+bend*.262).rgb;
    float n=mist(w*1.7+.05*bend);
    float smog=mist(w*3.1+.024*f.rb);
    float gas=.1+1.12*safePow(sat(.25*f.r+.33*f.b+.22*n+.20*smog),3.7);
    float arc=exp(-abs(q.y-.29*bend.x+.09-.17*cos(q.x*2.7+.35))*3.6);
    float r=sat(1.03-length(p)*.46);
    vec3 c=vec3(.001,.002,.008)+vec3(.005,.011,.029)*r;
    vec3 milk=mix(vec3(.03,.143,.54),vec3(.167,.37,.74),f.g);
    c+=milk*(.025+gas)*arc*(.43+.75*f.r)*richness;
    c+=vec3(.36,.165,.075)*safePow(sat((f.b*.6+.34*n+.14*smog)*1.13),4.3)*arc*richness;
    c*=1.-.77*safePow(1.-f.r*.94,2.)*richness;
    c+=clusters(p+vec2(.009*m,.1),74.,.39)*(.21+arc*.75);
    c+=clusters(p*.94-.09+vec2(.014*m,0.),37.,.46)*.74;
    c+=clusters(rotate(.32)*p+vec2(.019*m,.054),14.7,.73)*1.17;
    c+=flare((p-vec2(-.73-.017*m,.205))*24.,vec3(.46,.79,1.),8.);
    c+=flare((p-vec2(.65-.017*m,-.283))*33.,vec3(1.,.66,.35),7.);
    c+=flare((p-vec2(.251-.017*m,.53))*36.,vec3(.49,.65,1.),5.);
    return c;
  }
`;

export function night(parent) {
  const centre=U(new T.Vector2()),power=U(1),spark=U(0),temp=U(new T.Color());
  plane(parent, ether+`
    uniform vec2 centre;
    uniform vec3 temp;
    uniform float power,spark;
    void main(){
      vec2 p=(uv0-.5)*vec2(aspect,1.)/min(aspect,1.);
      vec3 c=sky(p,time*.23,power)*power;
      vec2 off=(uv0-centre)*vec2(aspect,1.)/min(aspect,1.);
      c+=temp*(.75*exp(-length(off)*3.3)+.21*exp(-length(off)));
      c+=flare(off*2.,vec3(1.,.62,.2),spark);
      gl_FragColor=vec4(c,1.);
    }`,{centre,power,temp,spark});
  return ({x=.5,y=.48,amount=.49,color="#173455",glint=0}={})=>{
    centre.value.set(x,1-y); power.value=amount;
    temp.value.set(color);spark.value=glint;
  };
}
