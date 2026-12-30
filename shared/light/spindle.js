import { T, V, U, group, mesh, plane, shoot, uniforms, functions, random, tau, pi } from "./scene.js";
import { ether } from "./sky.js";

// The four cusps of the bitsperity mark are an astroid. Front and back
// have different depths, so a moving highlight crosses the internal facets.
function starBody(){
  const data=[],fins=[];
  const point=(i,j,face)=>{
    const a=tau*i/192;
    const c=Math.cos(a),s=Math.sin(a),q=(j/14)**.79;
    const u=q*(.937*c**3+.063*c),v=q*(.937*s**3+.063*s);
    const z=(1-q)*(.206-.117*q*Math.abs(Math.sin(a*2)));
    return {p:[u,v,face*z],st:[q,Math.abs(Math.sin(a*2)),a]};
  };
  const emit=(...vertices)=>{for(const g of vertices){data.push(...g.p);fins.push(...g.st)}};
  for(let i=0;i<192;i++)for(let j=0;j<14;j++)for(const face of [-1,1]){
    const a=point(i,j,face),b=point(i+1,j,face),c=point(i+1,j+1,face),d=point(i,j+1,face);
    if(j)emit(a,c,b);emit(a,d,c);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute("position",new T.Float32BufferAttribute(data,3));
  geo.setAttribute("spine",new T.Float32BufferAttribute(fins,3));
  return geo;
}

const fieldVertex=`
  attribute vec3 spine;
  varying vec3 v,p,n;
  uniform float focus;
  void main(){
    v=spine;
    vec3 a=position;
    a.z*=1.+.167*sin(spine.x*31.+spine.z*2.);
    vec4 P=modelMatrix*vec4(a,1.);
    n=position;p=P.xyz;
    gl_Position=projectionMatrix*viewMatrix*P;
  }`;
const fieldFragment=functions+ether+`
  varying vec3 p,v,n;
  uniform float focus,hot;
  void main(){
    vec3 eye=normalize(cameraPosition-p);
    vec3 norm=normalize(cross(dFdx(p),dFdy(p))+vec3(0.,0.,.00000001));
    if(dot(norm,eye)<0.)norm=-norm;
    vec3 refl=reflect(-eye,norm);
    float facets=pow(sat(dot(normalize(vec3(.53,.64,.36)),refl)),21.);
    vec2 d=abs(n.xy);
    float top=exp(-abs(refl.y-.21)*14.);
    float band=exp(-abs(refl.x+.61)*11.);
    vec3 lapis=vec3(.017,.129,.563);
    vec3 honey=vec3(1.,.471,.073);
    float vein=exp(-min(d.x,d.y)*37.);
    float silver=pow(1.-sat(dot(norm,eye)),4.);
    float colour=smoothstep(-.19,.084,n.x-n.y-(n.y*n.x)*6.+.22*refl.x);
    vec3 c=mix(lapis,honey,colour)*(.093+.406*top+.312*vein+.5*band);
    c+=mix(vec3(.235,.614,1.),vec3(1.,.84,.536),colour)*
      (.27*band+.31*facets+.45*silver+.062*v.y*vein);
    c+=vec3(.973,.713,.39)*(.87*exp(-abs(v.x-1.)*47.)+.69*exp(-abs(v.x-.94)*49.));
    c+=honey*(.53*exp(-abs(n.x*n.y)*144.)*exp(-length(d)*3.2));
    c+=flare(n.xy*4.74,vec3(1.,.634,.151),7.2*hot);
    c+=vec3(.119,.373,1.)*exp(-abs(v.x-focus)*28.);
    gl_FragColor=vec4(clamp(c,.001,8.),1.);
  }`;

export function spindle(root){
  const hot=U(1),focus=U(1),outside=U(0),phase=U(0),trail=U(1),glow=U(1),center=U(new T.Vector2());
  const controls={...uniforms,hot,focus,outside,phase,trail,glow,center};
  plane(root,ether+`
    uniform vec2 center;
    uniform float phase,glow;
    void main(){
      vec2 p=(uv0-.5)*vec2(aspect,1.)/min(aspect,1.);
      vec2 d=(uv0-center)*vec2(aspect,1.)/min(aspect,1.);
      vec3 c=sky(p+vec2(.1,.0),time*.16,.69)*.71;
      c+=glow*vec3(.056,.136,.37)*exp(-length(d)*5.75);
      c+=glow*vec3(.171,.094,.038)*exp(-length(d)*9.);
      gl_FragColor=vec4(c,1.);
    }`,{center,phase,glow});
  const body=mesh(root,starBody(),new T.ShaderMaterial({
    uniforms:controls,side:T.DoubleSide,vertexShader:fieldVertex,fragmentShader:fieldFragment
  }));
  const r=random(244),count=8800;
  const g=new T.BufferGeometry(),pts=[];
  for(let i=0;i<count;i++)pts.push(r(),r(),r());
  g.setAttribute("position",new T.Float32BufferAttribute(pts,3));
  const sh=new T.ShaderMaterial({
    uniforms:controls,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`
      uniform float phase,hot,outside,trail;
      uniform vec2 screen;
      varying vec3 col;
      void main(){
        float arm=floor(position.y*5.);
        float z=fract(position.x+phase*.046);
        float seed=fract(position.y*5.)-.5;
        float progress=smoothstep(.0,1.,z);
        float sweep=6.2831853*arm/5.+phase*.26;
        float angle=sweep+(2.*z+seed*.15)*3.14159265;
        float R=.47+z*2.56+sin(angle*3.)*.075+position.z*.19;
        vec3 p=vec3(R*cos(angle),R*sin(angle),.65*sin(angle*2.31+phase)+seed*.87);
        p.xy+=sin(angle*6.66+phase)*vec2(seed,.17-seed)*.131;
        float s=position.x*6.2831853;
        vec2 q=vec2(cos(s),sin(s));
        vec3 form=vec3(q*q*q*.937+.063*q,seed*.21);
        form+=seed*.017;
        p=mix(p,form,outside);
        float tail=smoothstep(.0,.11,z)*(1.-smoothstep(.76,1.,z));
        float energy=(.16+.84*pow(position.z,3.8))*tail;
        vec4 u=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*u;
        gl_PointSize=clamp(min(screen.x,screen.y)*(.003+.0072*energy)/max(.2,-u.z)*5.,1.,31.);
        col=mix(vec3(.133,.434,1.),vec3(1.,.512,.113),step(.51,position.y))*trail*energy;
      }`,
    fragmentShader:`
      varying vec3 col;
      void main(){
        vec2 d=gl_PointCoord-.5;
        gl_FragColor=vec4(col*(exp(-dot(d,d)*75.)+.063*exp(-dot(d,d)*12.)),1.);
      }`
  });
  const points=new T.Points(g,sh);root.add(points);points.frustumCulled=false;
  return ({t=0,x=.5,y=.457,r=.231,yaw=0,spin=0,twist=.03,strength=1,
    sparks=.5,form=.0,light=.75,ring=1.6}={})=>{
    shoot([0,0,6],[0,0,0],34,x,y);
    center.value.set(x,1-y);glow.value=light;
    hot.value=strength;phase.value=t;focus.value=ring;
    trail.value=sparks;outside.value=form;points.visible=sparks>.001;
    body.rotation.set(twist,yaw,spin);
    body.visible=r>0;
    body.scale.setScalar(12*Math.tan(17*pi/180)*r);
    points.scale.setScalar(12*Math.tan(17*pi/180)*Math.max(r,.216));
    points.rotation.copy(body.rotation);
  };
}
