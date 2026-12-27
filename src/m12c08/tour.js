import { worksheet } from "../../tools/math/worksheet.js";
export default async function tour(context){
  await worksheet(context,[
  {
    "mistake": {
      "t": "3+12u",
      "rule": "(2x³-5)/(3x²)"
    },
    "answer": {
      "t": "12u-21",
      "rule": "(3x³-x³+5)/(3x^2)"
    }
  },
  {
    "mistake": {
      "one": "1/4",
      "two": "1,71",
      "three": "1,70997595"
    },
    "answer": {
      "one": "7/4",
      "two": "503/294",
      "three": "1,70997643"
    }
  },
  {
    "mistake": {
      "value": "0,0000042",
      "test": "a"
    },
    "answer": {
      "value": "1000000*(1.70997643^3-5)",
      "test": "b"
    }
  },
  {
    "mistake": {
      "low": "0,41",
      "high": "0,47",
      "digits": 8,
      "why": "sign"
    },
    "answer": {
      "low": "-0,41",
      "high": "0,47",
      "digits": 6,
      "why": "proof"
    }
  }
  ]);
  await context.page.emulateMedia({reducedMotion:"reduce"});
  await context.frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await context.snap("grenzen");
}
