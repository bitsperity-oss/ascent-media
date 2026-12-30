import { T, plane, U } from "./scene.js";
import { ether } from "./sky.js";

// Viewed along +Z from above the ring plane. Solve the oblate globe and the
// plane independently so that the planet eclipses its rings, the rings cast
// narrow shadows on the globe, and the Cassini gap actually lets light through.
const saturn = ether + `
  uniform vec2 centre;
  uniform float radius,roll,tilt,phase,eye,reticle,drift,frost;
  const vec3 cream=vec3(1.,.823,.568);
  float mask(float x,float a,float b,float w){
    return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));
  }
  float thread(float x,float scale,float width) {
    return sin(x*scale)*exp(-width*width*scale*scale*.23);
  }
  vec2 rings(float d,float w){
    float pale=mask(d,1.228,1.526,w);
    float dense=mask(d,1.53,1.947,w);
    float outer=mask(d,2.025,2.266,w);
    float rim=mask(d,2.317,2.324,w);
    float dust=mask(d,1.131,2.31,w)*.019;
    float broad=texture2D(noise,vec2(.24,d*1.05)).r;
    float f=texture2D(noise,vec2(.8,d*8.6)).b;
    float hair=texture2D(noise,vec2(.15,d*24.)).a;
    float lines=thread(d,475.,w)+thread(d+f*.001,875.,w)+thread(d,2110.,w);
    float material=pale*.22+dense+outer*.78+rim*.36+dust;
    material*=.8+(.44*broad+.5*f+.33*hair-.56)+.055*lines;
    material*=1.-.94*mask(d,2.208,2.217,max(w,.0017));
    material*=1.-.87*mask(d,2.258,2.261,w);
    material*=1.-.5*mask(d,1.811,1.818,w);
    material+=.13*mask(d,1.991,2.003,w);
    return vec2(sat(material),.57*broad+.33*f+.1*hair);
  }
  vec3 clouds(vec3 P,vec3 ax) {
    float lat=dot(P,ax)*1.103;
    vec3 side=cross(vec3(1.,0.,0.),ax);
    vec2 l=vec2(atan(P.x,dot(P,side))*.159155,lat);
    l.x+=.013*time*sign(cos(lat*16.))*.17;
    vec3 k=texture2D(noise,l*vec2(1.7,5.1)+time*.0009).rgb;
    float wave=.13*(mist(l*vec2(.67,1.63)+.005)-.45);
    float u=lat+.015*(k.g-.5)+.0018*sin(l.x*32.+lat*36.+time*.35)+.03*wave;
    vec3 jet=texture2D(noise,vec2(.28,u*.81+.84)).rgb;
    float f=texture2D(noise,vec2(.7,u*3.1)).r;
    float h=texture2D(noise,vec2(.11,u*14.1)).b;
    vec3 ochre=vec3(.66,.411,.208);
    vec3 ice=vec3(1.06,.96,.78);
    vec3 c=mix(ochre,ice,sat(.58+1.1*(jet.g-.54)+.33*(k.r-.5)+.19*sin(u*34.)+.2*f));
    c=mix(c,vec3(1.25,1.05,.81),.79*exp(-abs(lat)*5.));
    c=mix(c,vec3(.38,.435,.473),smoothstep(.42,.98,abs(lat))*.81);
    c*=.77+.2*jet.r+.17*f+.07*h+.055*(k.g-.5);
    c+=vec3(.089,.07,.054)*sin(u*172.+k.b)*(.41+.41*jet.g);
    return c;
  }
  vec3 globe(vec2 p,vec3 stars){
    vec3 axis=vec3(0.,cos(tilt),sin(tilt));
    vec3 sun=normalize(vec3(-.84,.456,phase));
    float pixel=1./(min(screen.x,screen.y)*radius);
    float k=.225;
    float a=1.+k*axis.z*axis.z;
    float b=k*p.y*axis.y*axis.z;
    float c=dot(p,p)+k*p.y*p.y*axis.y*axis.y-1.;
    float h=b*b-a*c;
    float z=(sqrt(max(0.,h))-b)/a;
    float limb=smoothstep(-pixel*1.65,pixel*1.65,h);
    vec3 P=vec3(p,z);
    vec3 N=normalize(P+k*axis*dot(axis,P));
    float light=dot(N,sun);
    float air=1.-sat(N.z);
    float rp=-p.y*axis.y/axis.z;
    float rd=length(vec3(p,rp));
    float width=clamp(fwidth(rd)*.65,.0001,.02);
    vec2 dust=rings(rd,width);
    float rs=-dot(axis,P)/dot(axis,sun);
    float shadow=rs>0.?rings(length(P+sun*rs),.005).x:0.;
    vec3 projected=vec3(1.)-shadow*vec3(.76,.815,.8);
    vec3 skyGlow=vec3(.274,.539,.985);
    vec3 lit=clouds(P,axis)*(safePow(sat(light+.03),.66)*1.14+.025)*projected;
    lit+=skyGlow*(.014+.043*air*air)*(.51+.49*sat(-p.y));
    lit+=vec3(1.22,.64,.19)*exp(-abs(light)*12.)*.083*limb;
    lit+=skyGlow*safePow(air,3.)*.28;
    float edge=exp(-abs(h)*51.);
    float halo=exp(-abs(h)*11.);
    vec3 glow=mix(vec3(.103,.246,.64),vec3(1.31,.91,.52),smoothstep(-.47,.65,light));
    vec3 col=mix(stars,lit,limb)+glow*(.48*edge+.1*halo)*(.24+sat(light+.28));
    vec3 ringP=vec3(p,rp);
    float offset=-dot(ringP,sun);
    float unlit=offset<0.?0.:1.-smoothstep(.962,1.015,length(ringP+offset*sun));
    float cosview=abs(dot(axis,sun));
    vec3 dye=mix(vec3(.41,.289,.207),vec3(1.,.925,.781),dust.y);
    vec3 ice=mix(dye*(.82+cosview*.6),vec3(.016,.039,.096)*(.39+dust.y),unlit);
    float alpha=dust.x*(1.-limb*step(rp,z));
    ice*=.56+.61*dust.x;
    col=mix(col,ice,alpha);
    col+=vec3(.17,.10,.043)*exp(-abs(rd-1.947)*66.)*(1.-unlit)*(1.-limb*step(rp,z));
    return col;
  }
  // Focus markings and the finely stepped retaining rings inside the eyepiece.
  vec3 lens(vec2 p,vec3 c,float d){
    float r=length(p);
    float a=atan(p.y,p.x);
    float px=1./min(screen.x,screen.y);
    float limit=d-r;
    vec3 glass=vec3(.017,.051,.098)*exp(-abs(limit)*11.);
    glass+=vec3(.137,.279,.47)*smoothstep(.08,.75,p.y+.51*p.x)*exp(-abs(limit)*34.);
    float ridge=pow(.5+.5*cos(limit*440.),6.);
    float rg=abs(limit+.063);
    float spec=safePow(.5+.5*cos(a-2.37),20.)+.39*safePow(.5+.5*cos(a+.83),51.);
    vec3 metal=vec3(.004,.005,.012)+(.056+spec)*mix(cream,vec3(.243,.589,1.),smoothstep(-.44,1.,p.x))*
      (ridge*.37+.01+1.13*exp(-rg*166.)+1.88*exp(-abs(limit+.083)*326.));
    float tick=abs(fract(a*18.4619+.07)-.5);
    metal+=cream*(spec+.08)*mask(rg,.033,.048,px)*(1.-smoothstep(.07,.14,tick))*.61;
    float crosshair=(1.-smoothstep(px*.6,px*1.9,min(abs(p.x),abs(p.y))))*smoothstep(.025,.056,r);
    c+=vec3(.41,.67,.95)*reticle*(crosshair*.6+.34*exp(-abs(r-.127)/px));
    return mix(c+glass,metal,smoothstep(-px,px,-limit));
  }
  void main(){
    vec2 dims=vec2(aspect,1.)/min(aspect,1.);
    vec2 p=(uv0-centre)*dims;
    vec2 background=(uv0-.5)*dims;
    vec3 s=sky(rotate(-.27*roll)*background+vec2(.19*drift,.016*drift),drift,.76);
    vec3 c=globe(rotate(-roll)*p/radius,s);
    if(eye>0.) c=lens(background,c,eye);
    c+=flare((p-rotate(roll)*vec2(-.794,.49)*radius)*5.,vec3(1.,.69,.31),frost);
    gl_FragColor=vec4(c,1.);
  }`;

export function saturnSet(parent) {
  const values={centre:U(new T.Vector2())};
  for(const key of ["radius","roll","tilt","phase","eye","reticle","drift","frost"])values[key]=U(0);
  plane(parent,saturn,values);
  return ({x=.5,y=.48,r=.34,roll=.267,tilt=.34,phase=.33,eye=0,reticle=0,drift=0,frost=0}={})=>{
    values.centre.value.set(x,1-y);
    for(const [key,v] of Object.entries({roll,tilt,phase,eye,reticle,drift,frost,radius:r}))values[key].value=v;
  };
}
