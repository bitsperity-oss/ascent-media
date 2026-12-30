import { T, camera, plane, U } from "./scene.js";
import { ether } from "./sky.js";

// Invert the actual lens, including the optical shift. When the crane
// descends the sun, the horizon and the distant stars stay in their sky.
export function dusk(parent){
  const after=U(.3),sun=U(new T.Vector3()),sunset=U(1),glow=U(1);
  plane(parent,ether+`
    uniform mat4 inverseLens,orientation;
    uniform vec3 sun;
    uniform float after,sunset,glow;
    void main(){
      vec4 v=inverseLens*vec4(uv0*2.-1.,1.,1.);
      vec3 ray=normalize(mat3(orientation)*v.xyz);
      float y=ray.y;
      float horizon=exp(-abs(y)*5.);
      vec2 p=ray.xz/(.37+max(y,-.11));
      vec3 field=sky(ray.xy*1.14+ray.z*.46,.0,.82);
      vec3 evening=mix(vec3(.029,.078,.175),vec3(.454,.256,.143),horizon);
      evening=mix(evening,vec3(.023,.037,.14),smoothstep(.08,.57,y));
      vec3 air=mix(evening*(1.+.38*horizon),vec3(.008,.025,.089)+vec3(.094,.048,.042)*horizon,after);
      float wide=length(ray-sun);
      vec3 yellow=vec3(1.,.51,.167),red=vec3(.93,.263,.083);
      air+=sunset*glow*(yellow*(.77*exp(-wide*4.8)+2.4*exp(-wide*22.))+red*exp(-wide*2.7)*.4);
      vec2 st=(p+vec2(-.008*time,-.007))*.162;
      float q=texture2D(noise,st).g;
      vec2 w=st*1.17+.032*q;
      float v0=texture2D(noise,w).r;
      float v1=texture2D(noise,w*2.6+.014*q).b;
      float v2=mist(w*4.6+.055*v1);
      float detail=grit(w*4.7);
      float depth=.52*v0+.27*v1+.17*v2+.04*detail;
      float f=smoothstep(.35,.68,depth)*smoothstep(-.072,.05,y);
      float line=exp(-abs(depth-.49)*20.);
      vec3 cloud=mix(vec3(.067,.093,.162),vec3(.53,.342,.223),sat(.21+horizon-.7*f));
      cloud=mix(cloud,vec3(.021,.036,.087),after);
      cloud+=sunset*yellow*(1.15*line+.54)*exp(-wide*3.);
      air=mix(air,cloud*(1.28-.62*f),f*.85);
      float disk=1.-smoothstep(.017,.0184,wide);
      air+=sunset*glow*(1.-f*.79)*disk*vec3(8.,6.,3.8);
      air+=field*(.105+.88*after)*(.28+.86*smoothstep(.01,.37,y))*(1.-f*.74);
      gl_FragColor=vec4(air,1.);
    }`,{after,sun,sunset,glow,inverseLens:U(camera.projectionMatrixInverse),orientation:U(camera.matrixWorld)});
  return ({dark=.67,direction=[-.52,.158,-1],power=1}={})=>{
    after.value=dark;sun.value.set(...direction).normalize();sunset.value=(1-dark)**1.43;glow.value=power;
  };
}
