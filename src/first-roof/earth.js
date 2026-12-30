import { plane, U } from "../../shared/light/scene.js";
import { ether } from "../../shared/light/sky.js";

// In the match cut the bright point from the ring passes behind a
// blue atmospheric limb. The lights on the ground resolve into streets.
export function earth(root){
  const approach=U(1);
  plane(root,ether+`
    uniform float approach;
    float scattered(vec2 p,float m){
      vec2 s=p*m;
      float rnd=hash(floor(s));
      float size=m/min(screen.x,screen.y);
      vec2 inside=fract(s)-.5;
      float rad=.135+.343*size;
      return smoothstep(.521,.986,rnd)*exp(-dot(inside,inside)/(rad*rad))*(.15/(.15+size*size));
    }
    void main(){
      vec2 s=(uv0-.5)*vec2(max(aspect,1.),max(1.,1./aspect));
      float k=approach;
      vec2 q=rotate(mix(-.29,-.063,k))*s;
      float R=mix(1.11,4.23,k);
      q.y+=R-.13*k+.181;
      float h=length(q)-R;
      float a=atan(q.x,q.y);
      vec3 star=sky(rotate(-.33)*s+vec2(.01*k,.13),.42,1.);
      vec2 lightPos=vec2(-.087-.149*k,.278-.23*k);
      float glare=length(lightPos-s);
      vec3 air=vec3(.061,.32,1.)*(1.569*exp(-abs(h)*95.)+.36*exp(-abs(h)*25.));
      air+=vec3(.411,.85,1.31)*exp(-abs(h-.006)*167.);
      air+=vec3(.032,.114,.45)*exp(-abs(h)*9.81)*(.411+3.*exp(-abs(a+.071)*3.94));
      air+=vec3(1.,.51,.069)*exp(-abs(h-.006)*69.)*exp(-abs(a+.071)*7.);
      vec3 c=star;
      if(h<.011){
        float z=sqrt(max(0.,1.-pow(max(.0001,length(q)/R),2.)));
        vec2 st=vec2(a*.811,z*2.)*vec2(1.557,1.);
        st+=vec2(.331+.064*k,.136+.077*k);
        vec2 df=texture2D(noise,st*.35).gr-.5;
        float g=mist(st*.617+df*.18)*.683+mist(st*1.417)*.317;
        float fjord=mist(st*4.4+.12*df);
        float land=smoothstep(.454,.493,g*.71+.19*fjord+.1*mist(st*10.));
        float near=.457*mist(st*.734)+.257*mist(st*2.9)+.286*mist(st*11.);
        float cities=pow(sat(near*1.409-.094),4.6)*land;
        vec2 map=rotate(.478)*st+df*.147;
        float one=scattered(map,89.)+.33*scattered(map,171.);
        float rd=exp(-abs(fjord-.571)*93.)*smoothstep(.19,.62,near);
        float bright=one*6.37+.18+.56*rd;
        vec3 ocean=vec3(.002,.011,.033)*(.66+1.94*g);
        vec3 street=mix(vec3(.701,.243,.027),vec3(1.63,.843,.251),sat(1.049*one));
        vec3 terrain=ocean+street*cities*bright;
        terrain+=vec3(.121,.43,.89)*(1.-land)*.19*smoothstep(.37,.84,g);
        float wind=texture2D(noise,st*.678+df*.13+.006*time).r;
        float cloud=mist(st*vec2(1.631,2.1)+wind*.248+df*.213);
        float w=smoothstep(.446,.757,.78*cloud+.22*mist(st*9.));
        terrain=mix(terrain,vec3(.089,.223,.434)*(.31+wind*.19),w*.833);
        terrain*=.566+.372*k+.346*exp(-abs(a+.08)*6.);
        c=mix(terrain,c,smoothstep(-.003,.011,h));
      }
      c+=air+vec3(1.,.44,.083)*.36*exp(-glare*3.1);
      c+=flare((s-lightPos)*6.,vec3(1.,.799,.457),3.369);
      gl_FragColor=vec4(c,1.);
    }`,{approach});
  return ({k=.5}={})=>{approach.value=k};
}
