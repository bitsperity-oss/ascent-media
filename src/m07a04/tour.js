// An invisible separator can turn the remainder r and the next line's
// lower bound 0 into an apparent product. Measure the rendered ink gap.
export default async function({assert,frame,jump,snap}) {
  await jump(111);
  const formula=frame.locator(".symbol");
  await snap("rest");
  const sideBySide=async node=>node.evaluate(el=>{
    const text=el.firstChild;
    const i=text.data.indexOf("r ");
    const j=text.data.indexOf("0 ≤");
    if(i===-1||j===-1)return false;
    function letter(at){
      const segment=document.createRange();
      segment.setStart(text,at);segment.setEnd(text,at+1);
      return segment.getBoundingClientRect();
    }
    const a=letter(i),b=letter(j);
    return b.top>a.top+5||b.left-a.right>=parseFloat(getComputedStyle(el).fontSize)*.85;
  });
  assert.ok(await sideBySide(formula),"Division und Restbedingung in der Formel trennen");
  await frame.locator(".script summary").click();
  assert.ok(await sideBySide(frame.locator(".script [aria-current] strong")),"Auch im Lesetext beide Formeln trennen");
  await frame.locator(".script summary").click();
}
