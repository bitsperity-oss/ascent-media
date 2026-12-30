import { T, U, uniforms, functions, mesh, plane, shoot, random } from "../../shared/light/scene.js";
import { ether } from "../../shared/light/sky.js";

// The section of the breaker closes over a hollow, leaving a thinning
// sheet of backlit water. The lip and every airborne droplet share the
// same moving 3D surface. 'lift' changes the depth of the barrel.
const profile=`
  uniform float lift;
  vec2 bez(vec2 a,vec2 b,vec2 c,vec2 d,float t){
    float s=1.-t;
    return a*s*s*s+3.*b*s*s*t+3.*c*s*t*t+d*t*t*t;
  }
  vec2 section(float u){
    if(u<0.)return vec2(5.-u*14.,-.125-.061*cos(u*5.)+.271*min(1.,-u));
    if(u<1.)return bez(vec2(5.,-.186),vec2(2.07,-.186),vec2(-1.29,.31),vec2(-1.29,2.52),u);
    if(u<2.)return bez(vec2(-1.29,2.52),vec2(-1.29,4.157),vec2(1.047,4.95),vec2(2.181,3.407),u-1.);
    if(u<3.)return bez(vec2(2.181,3.407),vec2(1.494,5.522),vec2(-1.373,5.986),vec2(-3.079,3.563),u-2.);
    if(u<4.)return bez(vec2(-3.079,3.563),vec2(-4.149,2.043),vec2(-4.581,.061),vec2(-8.819,.061),u-3.);
    return vec2(-8.819-10.*(u-4.),.061);
  }
  vec3 surface(float u,float z){
    float k=time;
    float fold=exp(-abs(u-2.)*5.17);
    vec2 h=section(u);
    float coast=sin(z*.387+k*.375);
    float right=sin(z*1.261+k*.696);
    float edge=sin(z*3.298-k*1.431);
    float spray=sin(z*8.46+k*3.694);
    float front=1.-smoothstep(.634,7.27,z);
    float back=smoothstep(-18.,-3.,z);
    float tall=lift*front*back;
    float swell=tall*(1.+.037*right+.06*coast);
    float curve=1.-smoothstep(3.,11.,abs(h.x));
    float flow=u*6.79-2.342*k;
    vec2 granules=texture2D(noise,vec2(u*.043-.079*k,z*.31)).rg-.51;
    h.y+=fold*(.168*right+.119*edge+.059*spray+.223*granules.x);
    h.x+=.125*coast+.067*edge+.112*fold*(edge+spray)+.137*granules.y*fold;
    h.y=mix(.077*cos(z*1.37+u*2.9-k),h.y,swell);
    h.x=mix(4.5-2.9*u,h.x,tall*.98)*curve+h.x*(1.-curve);
    h.x+=curve*(.32*sin(z*.44-k*.613)+.16*coast+.239*(1.-front)+.15*right);
    h.y+=.079*sin(.834*z+h.x*1.323-k*2.367)+.039*sin(3.34*z+2.67*h.x-k*3.4);
    h.y+=.04*curve*sin(flow)*cos(z*2.113+k*.8)+.052*granules.y;
    return vec3(h.x,h.y,z);
  }
`;

function breaker(root,lift){
  const sea=new T.ShaderMaterial({
    uniforms:{...uniforms,lift},side:T.DoubleSide,
    vertexShader:functions+profile+`
      varying vec3 p,n;
      varying vec2 st;
      void main(){
        float q=uv.x*2.-1.;
        float u=2.+q*(2.63+q*q*q*q*2.81);
        float g=uv.y*2.-1.;
        float z=g*9.68-1.719-62.*pow(max(-g,0.),4.)+9.84*pow(max(g,0.),6.);
        st=vec2(u,z);
        p=surface(u,z);
        vec3 dx=surface(u+.008,z)-surface(u-.008,z);
        vec3 dz=surface(u,z+.023)-surface(u,z-.023);
        n=normalize(cross(dx,dz));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:functions+`
      varying vec3 p,n;
      varying vec2 st;
      void main(){
        vec3 E=normalize(cameraPosition-p);
        float u=st.x,z=st.y;
        vec2 st0=vec2(u*.426-time*.106,z*.454);
        vec3 sm=texture2D(noise,st0*vec2(.341,.393)+.17*vec2(0.,-.13*time)).rgb;
        vec3 st1=texture2D(noise,st0*vec2(.426,1.34)+sm.bg*.172).rgb;
        float stripes=sin(st1.g*13.+sm.b*17.+u*2.);
        vec3 st2=texture2D(noise,st0*vec2(2.33,5.33)+st1.gr*.166).rgb;
        float height=sat((p.y+.13)*.215);
        float top=exp(-abs(u-2.)*7.);
        float lip=top*smoothstep(1.37,3.61,p.y);
        vec3 detail=mix(st1,st2,.39);
        vec3 N=normalize(n);
        N=dot(E,N)<0.?-N:N;
        vec3 L=normalize(vec3(.39,.66,-.46));
        vec3 normal=normalize(N+(detail-.506)*vec3(.243,.15,.371)*(.67+1.6*top));
        vec3 R=reflect(-E,normal);
        float glancing=pow(1.-sat(dot(E,normal)),3.3);
        float ridge=smoothstep(.33,.86,height);
        float fresnel=pow(1.-sat(dot(N,E)),2.41);
        float deep=.054+pow(sat(height),1.479)*.646;
        float bright=pow(sat(dot(normal,L)),2.136);
        float vein=exp(-abs(st1.r*.764+st2.g*.236-.511)*29.)*(1.-abs(stripes));
        float scatter=.537+sm.g*.76+.53*st1.b+.31*stripes;
        float band=exp(-abs(sm.r-.613)*32.)*.566+exp(-abs(st1.g-.432)*39.)*.31;
        vec3 turquoise=vec3(.003,.684,.758),cyan=vec3(.012,.691,1.173);
        vec3 c=mix(vec3(.002,.021,.063),vec3(.002,.141,.174),ridge);
        c+=turquoise*deep*scatter*(.42+.742*bright);
        c+=vec3(.004,.13,.31)*(.56*bright+.625*glancing);
        c+=cyan*band*(.19+height*.516);
        c+=vec3(.057,.752,.714)*(vein*.69+.041)*(.306+ridge);
        c+=vec3(.116,.694,.927)*pow(sat(dot(R,L)),42.)*(.383+st2.b);
        c+=vec3(.119,.566,.97)*pow(sat(dot(R,normalize(vec3(-.72,.437,.15)))),39.);
        c+=vec3(.142,.859,1.17)*fresnel*(.255+.32*height+.74*lip);
        float spray=smoothstep(.535,.816,st2.r*.4+st2.g*.241+st1.b*.359);
        float cover=sat(2.31*lip+.3*ridge);
        c+=mix(vec3(.16,.71,1.),vec3(.869,1.34,1.527),sm.g)*(cover*spray*2.88+.502*lip);
        float glint=pow(sat(dot(R,normalize(vec3(.119,.49,-.968)))),154.);
        c+=vec3(1.,.616,.223)*(glint*1.151+.48*lip*lip);
        c*=.263+.518*smoothstep(-8.,.181,z);
        c=mix(c,vec3(.011,.041,.082),smoothstep(16.,40.,length(cameraPosition-p)));
        gl_FragColor=vec4(clamp(c,.0,7.),1.);
      }`
  });
  const body=mesh(root,new T.PlaneGeometry(1,1,266,201),sea);
  body.frustumCulled=false;
}

function airborne(root,lift){
  const count=9736;
  const r=random(10452);
  const position=new Float32Array(count*3);
  for(let i=0;i<position.length;i++)position[i]=r();
  const geometry=new T.BufferGeometry();
  geometry.setAttribute("position",new T.BufferAttribute(position,3));
  const drops=new T.ShaderMaterial({
    uniforms:{...uniforms,lift},transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:functions+profile+`
      varying vec3 colour;
      varying float point;
      void main(){
        float z=position.x*11.46-8.42;
        float life=fract(position.y+time*(.478+position.z*.363));
        float a=position.z;
        float b=hash(position.xy+1.);
        float c=hash(position.xy-23.48);
        float glimmer=step(.867,b);
        float u=2.+pow(c,2.)*.929;
        vec3 p=surface(u,z);
        vec3 velocity=vec3((.77+1.569*b)*(1.56-.7*u*.5),.413+1.634*a+1.53*glimmer,1.64*(c-.5));
        p+=velocity*life;
        p.y-=life*life*(2.142+glimmer*1.711);
        p.x+=.162*sin(z+6.283*life)*life;
        float k=sat(life*7.)*(1.-smoothstep(.336,1.,life));
        k*=.48+.519*cos(time*2.7+position.z*141.);
        vec3 cyan=vec3(.183,.88,1.32);
        colour=mix(cyan,vec3(2.634,1.395,.294),glimmer)*k*(.79+1.46*a);
        vec4 mv=viewMatrix*vec4(p,1.);
        float scale=(1.87+2.123*a+glimmer*1.638)*min(screen.x,screen.y)/720.;
        point=clamp(scale*9.67/(-mv.z),1.,37.);
        gl_PointSize=point;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      varying vec3 colour;
      varying float point;
      void main(){
        vec2 st=(gl_PointCoord-.5)*2.;
        float d=dot(st,st);
        float a=exp(-6.*d)+.14*exp(-2.*d);
        gl_FragColor=vec4(colour*a,1.);
      }`
  });
  const drift=new T.Points(geometry,drops);
  drift.frustumCulled=false;root.add(drift);
}

export function swell(root){
  const lift=U(1);
  plane(root,ether+`
    void main(){
      vec2 s=(uv0-.5)*vec2(max(aspect,1.),max(1.,1./aspect));
      vec3 c=sky(s*.647,.28*time,1.3);
      c+=vec3(.001,.043,.051)*exp(-abs(s.y+.15)*4.529);
      c*=.663+smoothstep(-.4,.85,s.y);
      gl_FragColor=vec4(c,1.);
    }`);
  breaker(root,lift);
  airborne(root,lift);
  return ({pos=[3.09,2.073,10.367],aim=[0,2.33,0],angle=41,x=.5,y=.52,
    roll=0,rise=1}={})=>{
    shoot(pos,aim,angle,x,y,roll);
    lift.value=rise;
  };
}
