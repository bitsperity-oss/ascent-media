// Bookmarks are public chapter names. Student work never crosses the host boundary.
export function connection(ascent = globalThis.ascent) {
  let finished = false, last = "";
  return {
    get embedded() { return !!ascent; },
    async finish() {
      if (finished) return false;
      finished = true;
      try {
        await ascent?.finished();
        return true;
      } catch {
        finished = false;
        return false;
      }
    },
    restart() { finished = false; },
    mark(index) {
      const spot = "bild-" + (index + 1);
      if (!Number.isSafeInteger(index) || index < 0 || !ascent || last === spot) return;
      last = spot;
      ascent.bookmark(spot).catch(() => { if (last === spot) last = ""; });
    },
    listen(visit) {
      ascent?.onSpot(spot => {
        if (/^bild-[1-9]\d{0,3}$/.test(spot)) visit(Number(spot.slice(5)) - 1);
      });
    },
  };
}
