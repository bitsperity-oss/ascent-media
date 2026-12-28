// Measure a single frozen paint in the same model coordinates as the
// artwork. Outside that paint a box has its original draw function.
// Nested or interrupted reads cannot affect the next frame.
const observing=new WeakMap();

export function formulaAreas(ctx,paint,{width=760,height=400}={}){
  const outer=observing.get(ctx);
  const state={inverse:ctx.getTransform().inverse(),items:[],width,height};
  observing.set(ctx,state);
  try{
    paint();
    return state.items;
  }finally{
    if(outer)observing.set(ctx,outer);
    else observing.delete(ctx);
  }
}

export const observingFormula=ctx=>observing.get(ctx);
