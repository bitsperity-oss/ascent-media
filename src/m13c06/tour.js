import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[{mistake:{first:50,slope:"-8e^(-t/5)",gap:"-40e^(-t/5)",test:"meet"},
  answer:{first:10,slope:"0,2(50-(50-40exp(-t/5)))",gap:"40/e^(0.2t)",test:"yes"}}]),
  {mistake:{path:"50-48e^(-t/4)",rate:12,factor:"0.25",side:"under"},
    answer:{path:"50+48exp(-t/4)",rate:-12,factor:"1/e",side:"above"}});
