import { T, V, U, uniforms, functions, mesh, group, plane } from "./scene.js";

export function water(root){
  const lamps=U([new T.Vector4(),new T.Vector4(),new T.Vector4()]);
  const sea=new T.ShaderMaterial({
    uniforms:{...uniforms,lamps},side:T.DoubleSide,
    vertexShader:`
      uniform float time;
      varying vec3 p;
      vec3 swell(vec2 st,vec2 wind,float frequency,float height,float speed){
        vec2 d=normalize(wind);
        float a=frequency*dot(st,d)-time*speed;
        return vec3(.473*d.x*cos(a),sin(a),.473*d.y*cos(a))*height;
      }
      void main(){
        float z=uv.y*uv.y;
        vec2 st=vec2((uv.x-.5)*(66.+z*380.),18.-uv.y*36.-z*z*235.);
        vec3 q=vec3(st.x,0.,st.y);
        q+=swell(st,vec2(.13,1.),.86,.137,1.27);
        q+=swell(st,vec2(-.57,.82),1.71,.105,1.97);
        q+=swell(st,vec2(.83,.51),2.308,.061,2.273);
        q+=swell(st,vec2(.42,.91),4.197,.033,2.832);
        q+=swell(st,vec2(-.236,.653),6.234,.024,3.63);
        p=(modelMatrix*vec4(q,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:functions+`
      uniform vec4 lamps[3];
      varying vec3 p;
      vec2 derivative(vec2 wind,float k,float h,float speed) {
        vec2 d=normalize(wind);
        return d*(h*k*cos(k*dot(p.xz,d)-speed*time));
      }
      vec3 crest(vec3 n,vec2 uv){
        vec3 a=texture2D(noise,uv+.0053*time).rgb;
        vec3 b=texture2D(noise,uv*.56+vec2(-time*.0034,time*.0071)).rgb;
        vec2 wave=(a.rg+b.gb-1.)*.189;
        return normalize(n+vec3(wave.x,.0,wave.y));
      }
      void main(){
        vec2 grad=derivative(vec2(.13,1.),.86,.137,1.27)+derivative(vec2(-.57,.82),1.71,.105,1.97)
          +derivative(vec2(.83,.51),2.308,.061,2.273)+derivative(vec2(.42,.91),4.197,.033,2.832)
          +derivative(vec2(-.236,.653),6.234,.024,3.63);
        vec3 n=normalize(vec3(-grad.x,1.,-grad.y));
        vec3 E=normalize(cameraPosition-p);
        vec2 uv=p.xz*vec2(.311,.546);
        vec3 normal=crest(n,uv*.73);
        vec3 reflection=reflect(-E,normal);
        float dist=length(cameraPosition-p);
        float mirror=pow(1.-sat(dot(E,normal)),3.1);
        float up=sat(reflection.y*.97);
        vec3 c=mix(vec3(.001,.019,.042),vec3(.002,.059,.096),sat(p.y*1.3+.32));
        c+=mix(vec3(.034,.063,.105),vec3(.026,.06,.147),up)*mirror;
        float foam=0.;
        for(int i=0;i<3;i++){
          vec3 q=lamps[i].xyz-p;
          vec3 delta=normalize(q);
          float angle=sat(dot(delta,reflection));
          float d=length(q.xz);
          float align=sat(dot(normalize(q.xz),-normalize(E.xz)));
          float radial=exp(-d*.054);
          float pin=pow(angle,178.)*.93+pow(angle,39.)*.37;
          float road=pow(align,147.)*smoothstep(-2.,3.,p.z-lamps[i].z);
          vec3 color=mix(vec3(.051,.896,.871),vec3(1.,.53,.152),road);
          float ray=(.048*road+pin*1.42)*radial;
          c+=color*lamps[i].w*ray*(.8+.849*mirror);
          vec3 tint=vec3(.037,.662,.685);
          c+=tint*lamps[i].w*pow(sat(dot(normalize(q-vec3(0.,q.y*.63,0.)),reflection)),53.)*radial*.259;
          float radius=i==2?1.67:2.41;
          foam+=exp(-abs(d-radius)*1.6)*(.39+sat(.14+1.972*p.y))*smoothstep(.38,.69,grit(uv+.036*time));
          c*=1.-.72*(1.-smoothstep(radius-.13,radius+.51,d));
        }
        float moonpath=pow(sat(dot(reflection,normalize(vec3(-.69,.363,-1.)))),62.);
        c+=vec3(.31,.433,.571)*moonpath*(.15+.93*mirror);
        c+=vec3(.45,.711,.863)*foam;
        c=mix(c,vec3(.051,.086,.129),1.-exp(-dist*.006));
        gl_FragColor=vec4(clamp(c,.0,7.),1.);
      }`
  });
  const seaMesh=mesh(root,new T.PlaneGeometry(1,1,289,173),sea);
  seaMesh.frustumCulled=false;
  return values=>{for(let i=0;i<3;i++)lamps.value[i].set(...values[i])};
}
