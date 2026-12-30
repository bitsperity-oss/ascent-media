import score from "./score.json";
import { play } from "../../shared/light/player.js";
import { saturnSet } from "../../shared/light/saturn.js";
import { library } from "../../shared/light/library.js";
import { drive, horizonSet } from "../../shared/light/drive.js";
import { mix, clamp, ease, soft, out, tau, pi } from "../../shared/light/scene.js";
import { dim, blue, gold, ice, milk, sunset, life, signature } from "../../shared/light/ink.js";
import { mark, wordmark, check, halo, action, lineBetween } from "../../shared/light/marks.js";
import { bitcoin, blueprint } from "../../shared/light/drawing.js";

function driveFailure(f,p,show){
  const {tall,t,local:s,word,travel,calm}=f;
  if(f.key==="gear"){
    if(t<2.256){
      const slip=t-1.397;
      const a=calm?0:Math.min(0,slip)*.71;
      show("drive",{solo:false,angle:a,r:calm?.691:.613+.32*ease(0,2.1,s),yaw:-.57+.32*travel,
        tilt:.453,roll:.121-.139*travel,aim:[.785,.04,.027],slip,calm,y:.428},{bloom:.396});
      p.gradient([[0,.53],[.31,0],[.73,0],[1,.64]]);
    }else{
      const k=calm?.49:soft(2.42,4.16,t);
      show("saturn",{r:.184,x:.5-.914*k*Math.min(1,1/f.a),y:.5+.16*k,eye:.457,
        tilt:.358,roll:.29,phase:.329,drift:k,reticle:.589},{light:.896,bloom:.32});
      p.label(.5,tall?.187:.108,"Tracking lost",{color:sunset,size:tall?.037:.027});
    }
    mark(f,p);
  }else{
    const zoom=soft(.0,.68,travel);
    show("roof",{pos:[mix(-.748,-2.613,zoom),mix(3.841,4.37,zoom),mix(3.165,8.48,zoom)],
      angle:32,open:1,yaw:-.042,dark:.95,alt:.451,target:[0,3.951,0],
      sparks:.09,rise:1,lamp:.09,y:tall?.436:.44,roll:mix(-.244,0,zoom)},{light:.876,bloom:.42});
    p.gradient([[0,.44],[.286,0],[.559,0],[.82,.73],[1,.75]]);
    p.layer(soft(-.18,.19,word(3)),()=>{
      p.label(.5,.71,"Telescope drive  /  42 teeth",{size:tall?.032:.03});
    });
    mark(f,p);
  }
}

function heading(f,p,t,sub){
  const {tall}=f,x=tall?.5:.704;
  p.type(x,tall?.546:.343,t,tall?.069:.072,{max:tall?.889:.433});
  p.prose(x,tall?.612:.455,sub,tall?.043:.036,{color:dim,max:tall?.838:.406});
}

function post(f,p,show){
  const {tall,key,word,calm,travel,local:s}=f;
  const x=tall?.5:.267,y=tall?.302:.46;
  if(key==="work"){
    const edit=soft(1.39,2.142,s);
    show("drive",{fault:true,r:mix(.384,tall?.259:.282,edit),x:mix(.5,x,edit),y:mix(.462,y,edit),
      angle:mix(.362,.847,travel),tilt:.266,yaw:-.36+travel*.41});
    p.layer(edit,()=>{
      p.label(tall?.5:.704,tall?.144:.192,"Economy",{color:gold,alpha:edit});
      heading(f,p,"Tracking gear","Machine a replacement in brass.");
      action(p,tall?.5:.704,tall?.711:.612,"Post a job",gold,1,tall?.59:.31,tall?.043:.035);
    });
    mark(f,p);
  }else if(key==="fund"){
    const offer=soft(-.16,.386,word(7));
    show("aperture",{r:tall?.195:.254,x,y,t:f.motion,angle:.27-.14*travel,tilt:.222},{bloom:.123,radius:.4,light:.87});
    mark(f,p);
    p.layer(1-soft(0,.492,offer),()=>{
      heading(f,p,"Fund the job","Contribute directly to the team.");
      const xx=tall?.5:.704,w=tall?.519:.269,k=soft(.22,2.35,s);
      const yy=tall?.716:.622;
      p.line([[xx-w*.5,yy],[xx+w*.5,yy]],blue,.008,.37);
      p.line([[xx-w*.5,yy],[xx+w*(k*.73-.5),yy]],gold,.008,.9);
      p.star(xx+w*(k*.73-.5),yy,.019);
      for(let j=0;j<3;j++){
        const a=soft(.37*j,1.41+.38*j,s);
        lineBetween(p,tall?[.241+j*.231,.788]:[x+(j-1)*.142,y+.103],[xx+w*(a*.73-.5),yy],a,gold,
          {arc:tall?.008:.065,trail:.45,alpha:.74*(1-soft(.84,1,a))});
      }
    });
    p.layer(soft(.507,1,offer),()=>{
      heading(f,p,"New offer","Lea  ·  Machinist");
      action(p,tall?.5:.704,tall?.716:.615,"View terms",ice,1,tall?.56:.35,tall?.043:.034);
    });
  }else{
    const checkIn=soft(-.29,.35,word(7));
    const cut=calm?Number(word(4)>0):ease(.062,3.717,s);
    const signed=soft(-.197,.48,word(4));
    show("drive",{x,y,r:tall?.209:.28,yaw:mix(.012,.43,cut),tilt:.18*cut,angle:mix(.095,1.369,cut),
      bright:checkIn*.32},{light:1.04});
    const rr=tall?.161:.235,edge=x+(cut-.5)*3*rr*p.M/p.W;
    p.layer(1-soft(.81,1,cut),()=>{
      p.c.beginPath();p.c.rect(edge*p.W,0,p.W,p.H);p.c.clip();
      blueprint(p,x,y,rr,"Lea  /  42 teeth");
    });
    if(cut>.01&&cut<.96){
      const dy=rr*1.364*p.M/p.H;
      p.line([[edge,y-dy],[edge,y+dy]],gold,.002,.91);
      p.star(edge,y+Math.sin(f.motion*6.28)*dy*.82,.027,gold);
    }
    p.layer(1-soft(0,.492,checkIn),()=>{
      heading(f,p,"Lea’s offer","Brass gear + drawing  ·  7 days");
      const cx=tall?.5:.704,cy=tall?.703:.626;
      p.prose(cx,cy,signed>.5?"Both parties signed":"Encrypted messages",tall?.039:.032,{color:signed>.5?ice:gold});
      if(signed>.03)check(p,cx+(tall?.218:.126),cy,.024,signed);
    });
    p.layer(soft(.507,1,checkIn),()=>{
      heading(f,p,"Delivery","1 gear  ·  1 public drawing");
      p.label(tall?.5:.704,tall?.695:.598,"42 teeth  /  Fit verified",{color:ice});
    });
    mark(f,p);
  }
}

function reward(f,p,show){
  const {tall,key,calm,travel,word,local:s}=f;
  const x=tall?.5:.261,y=tall?.302:.451;
  if(key==="build"){
    show("saturn",{eye:calm?.452:mix(.442,1.167,ease(.38,2.32,s)),reticle:.49*(1-soft(0,.873,s)),
      r:mix(.169,tall?.252:.301,travel),roll:.255,tilt:.315,frost:1,y:.484},{light:.875,bloom:.314});
    p.label(.5,tall?.703:.772,"Tracking restored",{color:ice});
  }else if(key==="later"){
    show("aperture",{x:.443,y:.59,r:.459,t:f.motion,tilt:.327},{light:.32,bloom:.075});
    p.veil(.53);mark(f,p);
    const q=calm?1:out(.41,1.453,s);
    blueprint(p,x,y,tall?.151:.197,"Gear by Lea",q);
    p.layer(soft(.0,.447,s),()=>{
      p.type(tall?.5:.71,tall?.552:.383,"One month later",tall?.067:.07,{max:tall?.877:.385});
      p.prose(tall?.5:.71,tall?.623:.507,"A second observatory",tall?.044:.039,{color:gold,alpha:soft(.75,1.27,s)});
      p.prose(tall?.5:.71,tall?.692:.599,"Same drawing. Another fix.",tall?.041:.036,{color:milk,alpha:soft(2.16,2.84,s)});
    });
  }else if(key==="value"){
    const pay=soft(-.28,.431,word(10)),done=soft(.092,.527,word(-1));
    show("drive",{x,y,r:tall?.212:.28,angle:1.58+.509*travel,tilt:.137,yaw:-.391+.6*travel,
      bright:done*.349},{light:.64,bloom:.33});
    p.veil(.181);mark(f,p);
    p.layer(1-soft(1.38,2.127,s),()=>blueprint(p,x,y,tall?.167:.224,"Original post  /  Lea"));
    const cx=tall?.5:.707;
    p.type(cx,tall?.54:.294,"Reward Lea",tall?.067:.073,{max:tall?.88:.38});
    p.prose(cx,tall?.607:.407,"Original drawing  ·  Tracking gear",tall?.041:.036,{max:tall?.82:.401,color:dim});
    const choose=soft(-.28,.147,word(5));
    p.layer(choose,()=>{
      p.type(cx,tall?.68:.54,"2,100 sats",tall?.071:.076,{color:gold});
      p.label(cx,tall?.743:.641,done>.5?"Sent over Lightning":"A sat is a unit of bitcoin",
        {color:done>.5?ice:milk,size:tall?.031:.026});
      if(done>.02)check(p,cx+(tall?.257:.153),tall?.68:.54,.026,done);
    });
    if(pay>0){
      const slide=calm?1:out(.0,1.86,word(10));
      const xx=mix(x,cx,slide);
      const yy=mix(y,tall?.41:.134,slide)-Math.sin(slide*pi)*.152;
      lineBetween(p,[x,y],[cx,tall?.41:.134],slide,gold,{trail:.38,alpha:.74*(1-done),arc:.152});
      bitcoin(p,xx,yy,.074-.035*slide,pay);
    }
  }else{
    const x=tall?.5:.689,y=tall?.351:.462;
    show("aperture",{x,y,r:tall?.238:.301,t:f.motion,angle:.175+.193*travel,tilt:.189,
      power:Math.exp(-((s-.981)**2)*1.8)},{light:.89,bloom:.123,radius:.372});
    p.layer(soft(3.42,4,f.left),()=>{
      p.headline(tall?.5:.241,tall?.644:.436,tall?["Value for value"]:["Value for","value"],{size:tall?.081:.091,max:tall?.9:.383});
      p.prose(tall?.5:.241,tall?.722:.62,"You choose what to give.",tall?.043:.039,{color:gold,alpha:soft(1.462,2.056,s),max:tall?.9:.38});
      mark(f,p);
    });
    signature(f,p,{rest:3.85});
  }
}
function direct(f,p,show){
  if(["gear","drift"].includes(f.key))driveFailure(f,p,show);
  else if(["work","fund","deal"].includes(f.key))post(f,p,show);
  else reward(f,p,show);
}

await play(score,{drive,roof:library,saturn:saturnSet,aperture:horizonSet},direct,{
  notes:"The gear, job, names and payment are illustrative. Offers are encrypted. The parties and contract history are public, and either party may publish both signed offers. Funding goes straight to the recipients, even if a goal is missed. A voluntary reward for a contribution is separate from paying for a job. Check every recipient and amount.",
});
