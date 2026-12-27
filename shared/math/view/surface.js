// CSS owns layout. Paint in CSS pixels and redraw only on demand.
export function surface(canvas, draw) {
  const ctx = canvas.getContext("2d");
  let width = 0, height = 0, ratio = 1, frame;
  function paint(time) {
    frame = undefined;
    if (width <= 0 || height <= 0) return;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    const again = draw(ctx, width, height, time, ratio);
    ctx.restore();
    if (again) request();
  }
  function request() { frame ??= requestAnimationFrame(paint); }
  function resize() {
    const box = canvas.getBoundingClientRect();
    width = box.width;
    height = box.height;
    ratio = Math.min(2.5, window.devicePixelRatio || 1, 4096 / Math.max(1,width,height));
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    request();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  document.fonts.ready.then(request);
  return { request, destroy() { observer.disconnect(); cancelAnimationFrame(frame); } };
}

export function layer(width, height, draw, ratio = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * ratio));
  canvas.height = Math.max(1, Math.round(height * ratio));
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  draw(ctx, width, height);
  return canvas;
}

export function ellipse(ctx, x, y, rx, ry = rx, angle = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
}

export function gradient(paint, ...colors) {
  colors.forEach((c, i) => paint.addColorStop(i / (colors.length - 1), c));
  return paint;
}
