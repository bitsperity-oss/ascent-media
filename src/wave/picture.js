import { camera, expose, renderer, resize, uniforms, world, clamp, smooth, smoother, isCalm, mix } from "./stage.js";
import { lettering } from "./lettering.js";
import { manhattan } from "./manhattan.js";
import { theatre } from "./marquee.js";
import { orbit } from "./orbit.js";

const crossing=(k,a,b)=>smooth((k-a)/(b-a));
const still=(a,b,k)=>isCalm?b:mix(a,b,k);

export async function picture() {
  const [universe,type] = await Promise.all([orbit(),lettering()]);
  const city = manhattan(), cinema = theatre();
  const photo=document.createElement("canvas");
  photo.width=966;photo.height=493;
  let printed=false;
  function fit(size) {
    resize(size);
    type.fit(size);
  }
  function stage({key,k,t,crew,travel,...part},film){
    const tall=film.isTall;
    let planet, lens={}, alpha=1;
    const rise=(a,b)=>crossing(k,a,b);
    const sec=(a,b)=>crossing(t,a,b);
    const globe=(params)=>{
      planet=universe.frame(params,film);
      if(universe.root.visible && params.spread>=1)city.town.visible=false;
    };
    const atHome={x:tall?.5:.704,y:tall?.275:.43,r:tall?.36:.335,longitude:-64,latitude:34,sun:-.14};
    const detail=isCalm?atHome:{x:tall?.5:.683,y:tall?.264:.422,r:tall?.47:.519,longitude:-64,latitude:37,sun:-.28};
    const night={x:.5,y:tall?.443:.468,r:tall?.416:.359,longitude:-62,latitude:34,sun:-.42};
    const resting={...atHome,longitude:-34,latitude:39,sun:night.sun};
    const onTheDoor=(args)=>{
      cinema.house.visible=true;
      if(!isCalm)return cinema.frame(args,renderer);
      let light=1;
      for(const field of ["aside","stair","store","wide"]){
        const shift=args[field]??0;
        light=Math.min(light,Math.abs(shift-.5)*2);
        args[field]=Math.round(shift);
      }
      const lens=cinema.frame(args,renderer);
      lens.veil=1-smooth(light*2.7);
      return lens;
    };
    city.town.visible=cinema.house.visible=universe.root.visible=false;
    world.time.value=isCalm?0:film.time;
    if(key==="report" && !printed) {
      // Make the report from this production's actual 3D doorway. Render once even
      // when a tour seeks straight to the report without drawing the midnight cue.
      const current=camera.aspect;
      camera.aspect=photo.width/photo.height;
      expose(onTheDoor({drift:.49,dim:1,detail:.37}));
      photo.getContext("2d").drawImage(renderer.domElement,0,0,photo.width,photo.height);
      camera.aspect=current;
      cinema.house.visible=false;
      printed=true;
    }
    if(["stars","turn","cab","up","city"].includes(key)){
      lens=city.frame({key,k,...part});
    }else if(key==="plan"){
      const a=rise(.245,.682);
      if(a<1)lens=city.frame({key:"city",k:1});
      globe({...atHome, x:still(.5,atHome.x,a),y:still(.49,atHome.y,a),spread:a,
        r:isCalm?atHome.r:mix(.60,atHome.r,rise(.25,.97)),
        longitude:isCalm?atHome.longitude:mix(-81,-64,rise(.25,1)),progress:k*.125});
    }else if(key==="wave"||key==="first"){
      const a=key==="first"?1:rise(.34,1);
      const b=key==="first"?k:0;
      globe({...detail,x:mix(atHome.x,detail.x,a),y:mix(atHome.y,detail.y,a),latitude:mix(atHome.latitude,detail.latitude,a),
        r:mix(atHome.r,detail.r,a),spread:1,progress:.125+(key==="first"?1+b:k)*.084,sun:mix(atHome.sun,detail.sun,a)});
    }else if(key==="door"){
      lens=onTheDoor({drift:.06+.21*k,aside:1});
      if(k<.29)globe({...detail,spread:1-rise(.026,.29),progress:.293});
    }else if(key==="steps"||key==="anchor"){
      const read=key==="anchor";
      const stair=read?1-rise(.36,.95):rise(.061,.722);
      lens=onTheDoor({drift:read?.58+.17*k:.27+.31*k,stair,aside:1});
    }else if(key==="edit"||key==="agree"){
      const agree=key==="agree", val=agree?1-rise(.62,1):rise(.1,.81);
      lens=onTheDoor({drift:agree?.42-.35*k:.75-.33*k,detail:isCalm?0:.41*val,aside:agree?1-rise(.7,1):1});
    }else if(key==="promise"){
      lens=onTheDoor({drift:.07+.45*k,wide:rise(0,.83)});
    }else if(key==="hands"){
      const arrive=rise(0,.26), leave=rise(crew-.134,crew+.156);
      lens=onTheDoor({drift:.52+.31*k,wide:1-arrive,store:arrive*(1-leave),aside:arrive*(1-rise(.86,1))});
    }else if(key==="midnight"){
      if(t<6.45){
        lens=onTheDoor({drift:.83-.38*sec(0,6.45),dim:sec(2.48,3.54),shops:sec(4.05,4.78),
          wide:isCalm?sec(3.12,3.98):sec(2.79,5.36)});
        lens.veil=Math.max(lens.veil??0,sec(6.,6.45));
      }else{
        const pull=sec(9.78,17.41), space=sec(13.3,15.03);
        if(space<1)lens=city.frame({key:"lift",k:pull,dim:sec(6.78,11.86),eye:sec(6.78,11.86)*.88});
        lens.veil=1-sec(6.45,7.035);
        const zoom=isCalm?1:smoother((t-13.29)/6.7);
        if(space>0)globe(isCalm?{...resting,spread:space}
          :{...night,r:night.r*(13**(1-zoom)),longitude:mix(-73.985,-62,zoom),
            latitude:mix(40.758,34,zoom),spread:space,progress:.36+.25*zoom,
            depart:t>=16.88?undefined:(t-13.3)/3.58});
      }
    }else if(key==="report"){
      const m=rise(0,.23);
      globe(isCalm?{...resting,spread:1}
        :{...night,x:mix(night.x,atHome.x,m),y:mix(night.y,atHome.y,m),r:mix(night.r,atHome.r,m),
          longitude:mix(-62,-54,m),spread:1,progress:.61+.06*k});
    }else if(key==="elsewhere"){
      const a=rise(0,.87);
      globe({...atHome,longitude:isCalm?resting.longitude:mix(-54,-24,a),latitude:still(34,39,a),sun:mix(-.42,.022,a),spread:1,progress:.67+.095*k});
    }else if(key==="choice"){
      const a=smoother((k-travel+.28)/.56);
      const spin=isCalm?Number(k>=travel):a;
      const dip=isCalm?1:1-.23*Math.sin(Math.PI*spin);
      globe({...atHome,longitude:mix(isCalm?resting.longitude:-24,135,spin),latitude:mix(39,-24,spin),
        sun:mix(.022,.31,spin),r:atHome.r*dip,spread:1,progress:.765+.19*k});
      lens.veil=Math.max(isCalm?1-smooth(Math.abs(k-travel)/.14):0,rise(.917,1));
      alpha=1-lens.veil;
    }else if(key==="back"||key==="three"||key==="again"){
      // Give the picture the first three seconds of the pan, then ask the
      // question. All three stars should be on screen before the voice.
      const returning=key==="back";
      const reach=returning?rise(.45,1)*.605:key==="three"?.605+.395*k:1;
      const pointing=returning&&k<=.45;
      lens=city.frame({key:pointing?"back":returning?"three":key,k:pointing?k/.45:reach,dim:1,eye:1});
      if(returning){
        if(pointing)lens.veil=1-rise(0,.135);
        if(isCalm)lens.veil=pointing?Math.max(lens.veil,rise(.32,.45)):1-rise(.45,.58);
      }
    }
    expose(lens);
    type.draw({key,k,t,alpha,crew,travel,planet,image:photo,...part});
    return {key,k,dim:uniforms.switchOff.value,shops:uniforms.shopsOff.value,planet};
  }
  return {fit,stage,city};
}
