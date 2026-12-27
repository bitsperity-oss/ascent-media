import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(async ctx=>{
  await worksheet(ctx,[{mistake:{h:80,claim:"proof",bias:"safe"},
    answer:{h:"4/5",claim:"estimate",bias:"risk"}}]);
  ctx.assert.match(await ctx.frame.locator(".illustration canvas").getAttribute("aria-label"),/23 von 200.*11 von 200/);
},{mistake:{h:"0,36",possible:"no",next:"b"},answer:{h:"0,4",possible:"yes",next:"a"}});
