// Play one or more attempts per step. A step may end in automatic success or a self-check.
export async function attempt(frame,answers) {
  const panel=frame.locator(".workpad:visible");
  for (const [id,value] of Object.entries(answers)) {
    const field=panel.locator('[name$="-'+id+'"]');
    if(await field.first().getAttribute("type")==="radio"){
      await panel.locator('[name$="-'+id+'"][value="'+value+'"]').check();
    } else if(Array.isArray(value)){
      // An answer is the complete selection. A correction can retract a
      // distractor from the preceding attempt as well as add a missing item.
      for(const option of await field.all()){
        if(await option.isChecked()&&!value.includes(await option.getAttribute("value")))await option.uncheck();
      }
      for(const v of value) await panel.locator('[name$="-'+id+'"][value="'+v+'"]').check();
    } else await field.fill(String(value));
  }
  await panel.locator('[type="submit"]').click();
}
export async function proceed(frame) {
  const panel=frame.locator(".workpad:visible");
  await panel.locator(".result .continue").click();
}
export async function selfCheck(frame) {
  const panel=frame.locator(".workpad:visible");
  const checks=panel.locator(".result input[type=checkbox]");
  for(const c of await checks.all()) await c.check();
  await panel.locator(".result .actions .primary").click();
}
export async function worksheet({frame,assert,snap,page,bounds},steps) {
  for(const [i,s] of steps.entries()){
    await bounds();
    if(s.mistake){
      await attempt(frame,s.mistake);
      assert.ok(await frame.locator(".workpad:visible [data-check=retry],.workpad:visible [data-check=syntax]").count()>0);
      await snap("versuch"+i);
      if(await frame.getByRole("button",{name:"Noch einmal ansehen"}).count()){
        await page.emulateMedia({reducedMotion:"reduce"});
        const pane=frame.locator(".illustration");
        await pane.scrollIntoViewIfNeeded();
        await frame.getByRole("button",{name:"Noch einmal ansehen"}).waitFor({state:"hidden"});
        await snap("erklaerung"+i);
        await page.emulateMedia({reducedMotion:"no-preference"});
      }
    }
    await attempt(frame,s.answer);
    if(s.self) await selfCheck(frame);
    const result=frame.locator(".workpad:visible .result:visible");
    await result.waitFor();
    assert.match(await result.innerText(),/gezeigt|Selbst geprüft/);
    await bounds();
    if(i===steps.length-1) await snap("beleg");
    else await proceed(frame);
  }
}
