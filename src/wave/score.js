// The dry taxi swish overlaps the first view of the street. The full room
// comes back on the roof. Only the city plays under the last question.
import { sound, THEME, ANSWER } from "../../shared/together/sound.js";

const hum=sound.bed({ frequency:213, q:.4, breath:.28, wet:.17 });
const roof=sound.bed({ frequency:722, q:.42, breath:.16, wet:.22 });
const room=sound.bed({ frequency:640, q:.86, type:"bandpass", breath:.18, wet:.19 });
const pad=(key,loud,open,seconds=1.8)=>sound.mood(key,{loud,open,seconds});
const note=(voice,key,loud,late,pan=0,long=2.7)=>sound.note(voice,key,{late,loud,long,pan,wet:.76});
const cue=(piece,level,extra)=>void sound.cue(piece,{level,...extra});

function lever(late){
  sound.air({from:2800,to:440,seconds:.145,loud:.245,q:1.55,attack:.002,wet:.28,late});
  sound.thump({note:40,seconds:.29,loud:.38,late:late+.023});
  sound.air({from:1900,to:5050,seconds:.058,loud:.21,attack:.002,wet:.18,late:late+.044});
}

export function hear(key,cues,span) {
  switch(key){
    case "stars":
      pad("alone",.38,455);
      hum.set({loud:.034},2);
      note("glass",81,.14,.12,-.17);
      note("glass",86,.085,1.82,.38);
      break;
    case "turn":
      cue("corner",.57,{late:Math.max(0,cues.bend*span-1.11),fade:.71,pan:-.21});
      hum.set({loud:.062},1.6);
      pad("night",.39,641);
      break;
    case "cab":
      sound.air({from:390,to:1180,seconds:2.2,attack:.49,loud:.15,q:.59,pan:-.41});
      cue("avenue",.50,{fade:3.26});
      break;
    case "up":
      pad("open",.43,931);
      hum.set({loud:.017},1.9);roof.set({loud:.028},1.44);
      note("bowl",64,.087,.58,.21);
      break;
    case "city":
      pad("warm",.29,770);
      note("piano",59,.14,.38); note("piano",62,.098,2.1);
      break;
    case "plan":
      roof.set({loud:0},2);pad("lift",.43,1260,3.8);
      cue("meridian",.53,{late:span*.31,duration:13.6,fade:2.16});
      for(const [i,n] of [52,59,64,69].entries())note("string",n,.105,span*.42+.59*i,i*.2-.3,5.1);
      break;
    case "wave":
      note("glass",83,.13,.14,.34);
      pad("open",.39,1150);
      break;
    case "first":
      pad("night",.44,821);
      note("piano",54,.16,.03,-.31);
      break;
    case "door":
      note("bell",76,.073,span*cues.select,.22);
      cue("avenue",.31,{offset:10,duration:12,fade:2.46});
      room.set({loud:.009},1.75);
      break;
    case "steps":
      pad("tense",.37,524);
      for(let i=0;i<5;i++){
        const late=.38+i*.471;
        sound.thump({note:48-2*(i%2),seconds:.12,loud:.106,late});
        sound.air({from:1581,to:932,seconds:.108,attack:.009,loud:.078,q:.81,pan:.18,late});
      }
      break;
    case "anchor":
      pad("night",.37,643);
      note("bowl",59,.103,.25);
      break;
    case "edit":
      pad("warm",.43,958);
      note("paper",69,.19,span*.21,-.19);
      note("paper",74,.14,span*.65,.18);
      break;
    case "agree":
      pad("open",.35,750);
      note("piano",62,.185,.9,-.26);
      note("piano",69,.11,1.58,.26);
      break;
    case "promise":
      pad("alone",.16,476,1.32);
      room.set({loud:.003},1.5);
      break;
    case "hands":
      cue("avenue",.32,{offset:4.7,duration:span+1.94,fade:2.07});
      pad("night",.23,743);
      note("wood",64,.13,span*.3,-.17);
      note("wood",69,.1,span*cues.crew,.23);
      break;
    case "midnight":
      pad("alone",.013,314,.57);
      room.set({loud:0},1);
      hum.set({loud:0},1.4);
      lever(2.58);
      for (const [pan,late] of [[-.58,4.27],[.58,4.4]]){
        sound.air({from:2300,to:410,seconds:.102,loud:.124,q:1.55,attack:.002,wet:.37,pan,late});
      }
      // The strings come forward on the first roof and the harp breaks
      // over the blue limb at about 17 seconds. Let the recording breathe.
      cue("meridian",1.08,{offset:13.9,late:1.48,fade:2.18});
      sound.air({from:183,to:1425,seconds:8.7,attack:3.85,loud:.057,q:.5,late:9.4,wet:.81});
      break;
    case "report":
      note("wood",54,.088,.72);
      break;
    case "elsewhere":
      pad("lift",.27,861,3.7);
      note("glass",81,.104,1.32,.42);
      break;
    case "choice":
      pad("hope",.39,1016);
      note("glass",78,.095,span*cues.travel,-.24);
      break;
    case "back":
      cue("avenue",.32,{offset:10,duration:9,fade:3.1});
      pad("home",.38,743);
      roof.set({loud:.022},1.75);
      break;
    case "three":
      pad("home",.22,621,2.61);
      for(const [i,n] of [...THEME,...ANSWER].entries()){
        note(i<4?"glass":"bowl",n+12,.116-i*.004,span*.39+[0,.61,1.38,2.11,3.56,4.23,4.85,5.74][i],Math.sin(i*1.1)*.36);
      }
      break;
    case "again":
      roof.set({loud:0},1.42);pad("alone",.115,380);
  }
}
