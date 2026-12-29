// The same scene can run a fraction longer when it is restaged for a
// phone. The tall calling card gives the grains a longer fall. The teller
// at the shore follows a different neighbour before returning to the group.
// Rehearse on the 25 fps clock. Give the performers time to arrive on
// their cues in the wide score. Never move a voice or splice out frames.
export function direction(name, language) {
  if (name === "switch" && language === "en") return { hold: "messages" };
  if (name === "dont-read") return { hold: "page" };
  if (name === "number") return { fall: 4, hold: "pick" };
  if (name === "sand" && language === "en") return { hold: "writing" };
  if (name === "seabed" && language === "de") return { hold: "news" };
}

export function stagePortrait({ fps, lines, plan }) {
  const cue = key => Math.round(lines.find(line => line.key === key).begin * fps);
  const here = () => Math.round(film.time * fps);
  const notes = [];
  if (plan.hold === "page") {
    // The tall page travels slightly further when it turns. Keep the rustle
    // and the entire turn. Ease into focus over the remaining fraction
    // of a second, landing on the first syllable of the question.
    const during = film.during;
    film.during = (seconds, action) => {
      if (film.state.act !== "page" || !film.state.isTurned || !action || seconds !== .9) return during(seconds, action);
      const end = cue("ask");
      const length = end - here();
      if (length < .7 * fps || length > 1.1 * fps) throw new Error("Rehearse the blank page");
      notes.push({ shot: "page", start: here(), end, correction: length - Math.ceil(seconds * fps) });
      return during((length - .5) / fps, action);
    };
  }
  if (plan.hold === "writing") {
    // “High water” takes one extra frame on the narrow beach. Start a
    // frame earlier. Leave the last stroke, the lift and the wave intact.
    const during = film.during;
    film.during = (seconds, action) => {
      if (film.act.name !== "open" || action || seconds !== 2) return during(seconds, action);
      const start = here(), end = start + 2 * fps - 1;
      if (start !== cue("photos")) throw new Error("Rehearse the writing in the sand");
      notes.push({ shot: plan.hold, start, end, correction: -1 });
      return during((end - start - .5) / fps);
    };
  }
  if (plan.fall) {
    // Ease the dust through the last four seconds of its descent.
    // The animation's native gravity, paths and resting places still
    // govern each grain. All velocities meet the original clock at
    // both ends. At most six percent faster for a 4-frame correction.
    const end = cue("wish") - 2;
    const start = end - 4 * fps;
    let applied = 0;
    void film.during(end / fps + 1 / fps, () => {
      if (!film.card.isFalling || here() <= start) return;
      const t = Math.min(1, (here() - start) / (end - start));
      const next = plan.fall * t * t * (3 - 2 * t);
      film.card.time += (next - applied) / fps;
      applied = next;
    });
    notes.push({ shot: "fall", start, end, correction: -plan.fall });
  }

  // Keep the entire spoken passage and the camera move after it.
  // Time the quiet hold on the masked number or the open ledgers.
  const wait = film.wait;
  film.wait = seconds => {
    // A tall valley has two speech bubbles. On the wide stage the third
    // arrives on the last wooden note. Let the last visible message in
    // portrait land on that same note, just as the first question begins.
    if (plan.hold === "messages" && globalThis.stage?.state.act === "outage" && seconds === 4.2) {
      const stop = cue("question");
      const length = stop - here();
      if (length < 4.2 * fps || length > 5.2 * fps) throw new Error("Rehearse the lights in the valley");
      notes.push({ shot: plan.hold, start: here(), end: stop, correction: length - Math.round(seconds * fps) });
      return wait((length - .5) / fps);
    }
    const pick = plan.hold === "pick" && film.act === "pick" && seconds === 2.2;
    const news = plan.hold === "news" && film.state?.act === "news" && seconds === 2.4;
    if (!pick && !news) return wait(seconds);
    const stop = pick ? cue("stepTwo") : cue("stepThree") - Math.ceil(.7 * fps);
    const length = stop - here();
    if (length < 1.6 * fps || length > 3.2 * fps) throw new Error("Rehearse the hold on " + plan.hold);
    notes.push({ shot: plan.hold, start: here(), end: stop, correction: length - Math.round(seconds * fps) });
    return wait((length - .5) / fps);
  };
  globalThis.portraitNotes = notes;
}
