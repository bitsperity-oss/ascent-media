import { T, V, U, group, mesh, enamel, foundry, palette, uniforms, functions, tau, pi } from "./scene.js";

const {brass,gold,silver,iron,teal,ink,ivory,wood,cyan}=palette;
const side=[0,pi/2,0],up=[pi/2,0,0];

function milled(teeth, missing) {
  const shape=new T.Shape(),step=tau/teeth;
  const point=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r];
  shape.moveTo(...point(-step*.5,.92));
  for(let i=0;i<teeth;i++){
    const a=step*i;
    if(missing && (i<2||i===teeth-1)){
      for(const [u,r] of [[-.36,.892],[-.27,.91],[-.14,.86],[.1,.895],[.29,.879],[.45,.916]])
        shape.lineTo(...point(a+u*step,r));
    }else{
      for(const [u,r] of [[-.36,.92],[-.29,.926],[-.17,.992],[-.125,1],[.125,1],[.17,.992],[.29,.926],[.36,.92]])
        shape.lineTo(...point(a+u*step,r));
    }
  }
  shape.closePath();
  const centre=new T.Path();
  centre.absarc(0,0,.082,0,tau,true);shape.holes.push(centre);
  for(let i=0;i<6;i++){
    const a=i*pi/3,b=(i+1)*pi/3;
    const h=new T.Path();
    h.moveTo(...point(a+.255,.285));
    h.bezierCurveTo(...point(a+.18,.29),...point(a+.086,.57),...point(a+.079,.708));
    h.quadraticCurveTo(...point(a+.074,.787),...point(a+.157,.789));
    for(let j=1;j<=16;j++)h.lineTo(...point(a+.157+(pi/3-.314)*j/16,.789));
    h.quadraticCurveTo(...point(b-.074,.787),...point(b-.079,.708));
    h.bezierCurveTo(...point(b-.086,.57),...point(b-.18,.29),...point(b-.255,.285));
    h.quadraticCurveTo(...point((a+b)*.5,.251),...point(a+.255,.285));
    h.closePath();shape.holes.push(h);
  }
  return new T.ExtrudeGeometry(shape,{depth:.097,steps:1,bevelThickness:.008,bevelSize:.006,bevelSegments:2,curveSegments:9})
    .translate(0,0,-.0485);
}

export function cog(parent,teeth=42,broken=false,tone=brass,small=false){
  const wheel=group(parent),f=foundry(wheel,enamel(`
    float azimuth=atan(local.y,local.x);
    float bands=.24+.37*safePow(.5+.5*cos(azimuth*2.+eye.y*7.),3.8);
    float grain=texture2D(noise,vec2(length(local.xy)*41.,.36)).a;
    float turn=azimuth*2.4-eye.x*3.71;
    c*=.567+.77*bands+grain*.19;
    c+=metal*metal*ink*(.18+grain*.29)*(.096+1.12*safePow(.5+.5*sin(turn),19.));
    c+=pow(.5+.5*cos(turn+.86),11.)*vec3(.039,.088,.155)*grain;
  `));
  f.cast("cog"+teeth+broken,()=>milled(teeth,broken),0,0,0,1,1,1,tone,.83,.03);
  f.rod([0,0,-.09],[0,0,.086],.227,ink,.68,0,48);
  f.rod([0,0,-.125],[0,0,.112],.171,tone,.79,.09,48);
  f.rod([0,0,-.135],[0,0,.133],.089,silver,.84,.12,16);
  f.rod([0,0,.135],[0,0,.145],.053,iron,.77,0,6);
  f.box(0,0,.15,.082,.017,.007,ink,.4,.06,[0,0,.62]);
  for(const z of [-1,1]){
    f.ring(0,0,z*.055,.845,.009,gold,.88,.13);
    f.ring(0,0,z*.057,.858,.004,iron,.84);
    f.ring(0,0,z*.089,.203,.009,gold,.85,.13);
    f.ring(0,0,z*.111,.124,.006,gold,.9,.03);
  }
  if(!small){
    for(let j=0;j<teeth*3;j++){
      const a=j*tau/(teeth*3),r=.89;
      if(broken && Math.cos(a)>.93)continue;
      f.box(Math.cos(a)*r,Math.sin(a)*r,.057,j%3===0?.025:.009,.004,.002,iron,.41,.09,[0,0,a]);
    }
    for(let i=0;i<6;i++){
      const a=i*pi/3;
      f.rod([.265*Math.cos(a),.265*Math.sin(a),.056],[.772*Math.cos(a),.772*Math.sin(a),.056],.009,gold,.66,.03,8);
      for(const r of [.246,.819]){
        f.ball(r*Math.cos(a),r*Math.sin(a),.057,[.018,.018,.008],iron,.77,.1,8);
        f.box(r*Math.cos(a),r*Math.sin(a),.065,.024,.004,.002,silver,.65,.16,[0,0,a+.8]);
      }
    }
  }
  f.join();
  return wheel;
}

// All distances on the roof are in metres. The pivot of the optical tube
// stays on the altitude shaft while it tracks the planet.
export function telescope(parent,compact=false) {
  const foot=group(parent),stand=foundry(foot);
  const pivot=group(foot,0,2.24,0);
  const base=(y,h,r,tone,metal=.6,taper=1)=>stand.rod([0,y,0],[0,y+h,0],r,tone,metal,.03,48,taper);
  base(0,.15,.87,iron);
  base(.15,.16,.815,brass,.8,.82);
  base(.31,.09,.638,iron);
  base(.39,1.14,.467,teal,.68,.74);
  base(1.48,.21,.492,iron,.81,.94);
  for(const [h,r] of [[.118,.855],[.227,.731],[.38,.627],[.48,.47],[1.35,.395],[1.55,.492],[1.66,.47]])
    stand.ring(0,h,0,r,.028,gold,.86,.06,up);
  for(const z of [-1,1]){
    stand.bevel(0,1.84,z*.568,.49,.87,.151,iron,.72,.07);
    stand.rod([0,2.24,z*.395],[0,2.24,z*.716],.317,brass,.82,.08,48);
    stand.rod([0,2.24,z*.716],[0,2.24,z*.797],.24,iron,.7,.07,48);
    stand.ring(0,2.24,z*.81,.199,.018,gold,.84,.08);
    stand.rod([0,2.24,z*.812],[0,2.24,z*.898],.129,gold,.87,.06,12);
    stand.bevel(0,1.47,z*.427,.46,.13,.45,iron,.66,.04);
  }
  if(!compact){
    for(let i=0;i<18;i++){
      const a=tau*i/18;
      stand.rod([.465*Math.cos(a),.48,.465*Math.sin(a)],[.36*Math.cos(a),1.396,.36*Math.sin(a)],.016,brass,.77,.05,8);
      stand.ball(.779*Math.cos(a),.194,.779*Math.sin(a),.032,silver,.78,.08,8);
    }
    const drive=cog(pivot,42,false,brass,true);
    drive.scale.setScalar(.374);drive.position.z=.733;
  }

  const tube=foundry(pivot);
  const pipe=(a,b,r,tone,m=.7,taper=1,y=0,z=0)=>tube.rod([a,y,z],[b,y,z],r,tone,m,.054,56,taper);
  pipe(-1.61,1.63,.406,"#28506a",.8);
  pipe(1.62,1.94,.415,brass,.8,1.25);
  pipe(1.93,2.58,.535,iron,.78);
  pipe(2.5,2.61,.547,gold,.88);
  pipe(2.606,2.617,.501,ink);
  pipe(-1.77,-1.47,.367,gold,.75,1.15);
  pipe(-2.01,-1.77,.223,teal,.72,1.57);
  pipe(-2.286,-1.99,.148,brass);
  pipe(-2.462,-2.265,.085,iron);
  pipe(-2.52,-2.447,.127,ink);
  for(const x of [-1.486,-.614,.63,1.57]){
    pipe(x-.064,x+.064,.445,brass,.89);
    tube.ring(x,0,0,.452,.012,ink,.56,.11,side);
    for(const z of [-.055,.055])tube.ring(x+z,0,0,.445,.024,gold,.83,.12,side);
  }
  for(const x of [1.971,2.355,2.496,2.586])
    tube.ring(x,0,0,.54,.022,brass,.8,.14,side);
  tube.ring(2.624,0,0,.47,.018,gold,.84,.14,side);
  tube.ring(2.627,0,0,.432,.014,teal,.8,.12,side);
  if(!compact){
    // Finder, focuser, brass drawtube and baffles.
    pipe(-1.82,-.16,.093,teal,.67,1,.67);
    for(const x of [-1.59,-.41]){
      tube.box(x,.512,0,.086,.165,.083,brass,.9,.12);
      tube.ring(x,.67,0,.097,.019,gold,.8,.065,side);
    }
    pipe(-.18,-.07,.116,brass,.83,1,.67);
    pipe(-2.03,-1.8,.062,ink,.65,1,.67);
    tube.rod([-1.89,0,-.404],[-1.89,0,.406],.041,brass,.81,.07,18);
    for(let i=0;i<32;i++){
      const a=tau*i/32;
      tube.ball(2.628,.492*Math.cos(a),.492*Math.sin(a),.017,iron,.83,.057,8);
      for(const x of [-.602,.64])
        tube.ball(x,.452*Math.cos(a),.452*Math.sin(a),.015,gold,.81,.13,8);
    }
    for(const s of [-1,1]){
      tube.rod([-1.89,0,s*.389],[-1.89,0,s*.476],.148,iron,.74,.12,32);
      tube.ring(-1.89,0,s*.478,.141,.014,brass,.84,.12);
    }
    for(let i=0;i<12;i++)
      tube.ring(-2.262+i*.018,0,0,.152,.004,gold,.74,.04,side,48);
  }
  tube.join();stand.join();
  const light=U(.12);
  const glass=mesh(pivot,new T.SphereGeometry(1,48,20),new T.ShaderMaterial({
    uniforms:{...uniforms,light},
    vertexShader:`
      varying vec3 local,eye;
      void main(){
        local=position;eye=normalize(mat3(viewMatrix*modelMatrix)*vec3(1.,0.,0.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:functions+`
      uniform float light;
      varying vec3 local,eye;
      void main(){
        vec2 st=local.yz;
        vec2 d=st+vec2(.34,-.235)+eye.xy*.283;
        vec3 c=vec3(.008,.025,.089)+vec3(.025,.236,.51)*pow(length(st),3.);
        c+=vec3(.128,.427,.84)*exp(-abs(length(d)-.76)*22.);
        c+=vec3(.32,.23,.47)*exp(-abs(length(d+.39)-.96)*38.);
        c+=vec3(1.,.693,.28)*light*(.42+.73*exp(-length(d)*3.)+9.*exp(-length(d)*14.));
        c+=vec3(.3,.57,.97)*1.85*exp(-length(d-vec2(.37,-.07))*14.);
        gl_FragColor=vec4(c,1.);
      }`
  }),2.645,0,0);
  glass.scale.set(.047,.422,.422);
  return {foot,pivot,light,glass};
}
