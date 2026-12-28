import {ropeTable} from "../../../shared/math/scenes/rope-table.js";
import {lampStudy} from "../../../shared/math/scenes/lamp-study.js";
import {shadeStudy} from "../../../shared/math/scenes/shade-study.js";
import {spillStudy} from "../../../shared/math/scenes/spill-study.js";
import {paintShot} from "../../../shared/math/view/picture.js";
import {primerClip} from "../primer/clip.js";

const scenes={"6D12":ropeTable,"6F12":lampStudy,"6I13":shadeStudy,"6L11":spillStudy};

// Keep one set for the active sheet only. Thumbnails keep just the small
// canvas. A different sheet can always re-create its own stationary layer.
export function studio(){
  let use,key;
  function figure({code,sheet,step}){
    const place=code+"/"+sheet;
    if(key!==place){
      use=scenes[code](sheet);
      key=place;
    }
    return use(step.q??step);
  }
  function thumbnail(card,canvas){
    const shot=primerClip(figure(card)).frame({done:false},0,true);
    paintShot(canvas.getContext("2d"),shot,canvas.width,canvas.height);
  }
  return {figure,thumbnail,clear(){use=key=undefined;}};
}
