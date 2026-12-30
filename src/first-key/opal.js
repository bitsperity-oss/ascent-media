import { T,V,U,mesh,group,foundry,palette,tau,pi,shoot,uniforms,functions,soft } from "../../shared/light/scene.js";
import { night, ether } from "../../shared/light/sky.js";

function key(parent){
  const g=group(parent),f=foundry(g);
  const {gold,brass,ivory,iron,silver}=palette;
  const cross=[0,pi/2,0];
  f.rod([-.452,0,0],[.872,0,0],.061,brass,.81,.21,24);
  f.rod([-.452,.018,.036],[.872,.018,.036],.021,gold,.78,.26,16);
  f.rod([.857,0,0],[.963,0,0],.071,gold,.87,.24,16,.174);
  f.ring(-.644,0,0,.309,.056,brass,.88,.19);
  f.ring(-.644,0,0,.253,.016,gold,.91,.26);
  f.ring(-.644,0,0,.344,.014,gold,.89,.16);
  for(let i=0;i<4;i++){
    const a=pi*.5*i;
    f.rod([-.644,0,0],[-.644+.312*Math.cos(a),.312*Math.sin(a),0],.074,gold,.83,.117,8,.112);
    f.ball(-.644+.295*Math.cos(a),.295*Math.sin(a),.034,.043,gold,.72,.167);
  }
  for(const x of [-.334,-.296,-.143,.43,.469,.824]){
    f.ring(x,0,0,.079,.023,gold,.84,.221,cross,36);
  }
  for(const [x,h,w] of [[.56,.237,.086],[.643,.13,.087],[.74,.286,.063],[.794,.226,.074]]){
    f.bevel(x,-h*.5,0,w,h,.101,brass,.84,.121);
    f.bevel(x,-h*.5,.054,w*.82,h*.89,.021,gold,.71,.12);
  }
  f.ball(-.644,0,0,.077,"#67baff",.687,.68);
  f.join();return g;
}

export function opalSet(parent){
  const bg=night(parent),stone=group(parent),token=key(parent);
  const light=U(.3),clock=U(.1),clarity=U(1);
  const g=new T.SphereGeometry(1,159,92),pos=g.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    const a=Math.atan2(y,x);
    const l=Math.hypot(x,y);
    const shape=1+.101*Math.cos(3*a-1.812)*l*l-.08*Math.cos(2.*a+.872)*l;
    pos.setXYZ(i,1.04*x*shape+.149*y,y*shape*.826+.069*x+.078*(1-l),z*.644*shape);
  }
  g.computeVertexNormals();
  const material=new T.ShaderMaterial({
    uniforms:{...uniforms,light,clock,clarity},transparent:true,side:T.FrontSide,depthWrite:false,
    vertexShader:`
      varying vec3 v,n,o;
      void main(){
        o=position;v=(modelMatrix*vec4(position,1.)).xyz;
        n=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);
      }`,
    fragmentShader:functions+ether+`
      varying vec3 v,n,o;
      uniform float light,clock,clarity;
      float plume(vec2 p,float slide,float pulse,float spread){
        float latitude=p.y-.387*p.x-.262*p.x*p.x+.074+slide;
        float angle=latitude+.052*sin(5.2*p.x+pulse);
        float fine=texture2D(noise,vec2(p.x*.22+pulse*.034,angle*2.7)).a;
        float wide=texture2D(noise,vec2(p.x*.086+.27,angle*.813)).r;
        float wave=angle+.072*(wide-.48);
        float thread=exp(-abs(wave)*spread);
        float iris=.38+.61*fine+.42*wide;
        return (.36*thread+.62*exp(-abs(wave)*7.42))*iris;
      }
      void main(){
        vec3 N=normalize(n),eye=normalize(cameraPosition-v);
        vec3 R=reflect(-eye,N);
        float strength=sat(dot(eye,N));
        vec3 thru=refract(-eye,N,.729);
        vec2 st=o.xy+thru.xy*.186;
        float frost=mist(.269*st+vec2(.21,clock*.021));
        float vein=plume(st,.059,clock*.59,77.);
        float vein2=plume(st,-.11,clock*.381,48.);
        float fringe=plume(st,.243,clock*.77,68.);
        float veil=vein*.86+vein2*.66+.35*fringe;
        vec3 ground=mix(vec3(.002,.006,.034),vec3(.014,.059,.209),frost*sat(1.-o.y));
        vec3 azul=vec3(.039,.226,.89);
        vec3 c=ground*(.56+.64*strength)+azul*veil*.65;
        c+=vec3(.205,.394,.985)*pow(vein2,3.)+vec3(.058,.313,.814)*pow(fringe,2.);
        c+=vec3(.22,.067,.407)*.49*fringe;
        c*=.14+.91*smoothstep(.03,.46,strength);
        c+=vec3(.171,.473,1.)*pow(1.-strength,4.7);
        c+=vec3(.153,.416,1.)*pow(1.-strength,2.)*sat(-n.y)*frost;
        float gleam=safePow(sat(dot(normalize(vec3(-.72,.49,.42)),R)),73.);
        float rail=exp(-abs(R.y-.721)*52.)*smoothstep(.0,.44,-R.x);
        c+=vec3(.743,.91,1.)*(1.67*gleam+.212*rail+.42*pow(1.-strength,7.));
        vec2 d=st-vec2(.174+.091*sin(clock*.75),.019+.061*sin(clock*.943));
        c+=flare(d*5.36,vec3(1.,.693,.287),light*10.91);
        c+=vec3(.246,.108,.056)*light*exp(-length(d)*4.);
        c+=clusters(st.xy*.43+.001*clock,43.,.917)*(.139+veil*.541);
        gl_FragColor=vec4(c,clarity);
      }`
  });
  mesh(stone,g,material);
  return ({r=.276,x=.5,y=.457,twist=.056,yaw=.17,pitch=.061,lit=.737,t=0,
    shown=1,tokenSize=0,tokenAngle=.46,tokenYaw=.26,fade=1,amount=.56}={})=>{
    bg({x,y,amount,color:"#193579",glint:0});
    shoot([0,0,6],[0,0,0],31,x,y);
    const onscreen=12*Math.tan(15.5*pi/180)*r;
    stone.rotation.set(pitch,yaw,twist);clock.value=t;
    stone.visible=shown>.001;stone.scale.setScalar(Math.max(.001,onscreen*shown));
    light.value=lit;clarity.value=fade;
    token.visible=tokenSize>.003;
    token.rotation.set(.16,tokenYaw,tokenAngle);token.scale.setScalar(tokenSize*onscreen);
  };
}
