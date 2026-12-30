(() => {
  const stops = [...document.querySelectorAll("#contact-cloud-rgb stop")];
  if (!stops.length) return;

  const originalColors = stops.map((stop) => stop.getAttribute("stop-color"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let animationFrame;
  let lastPaint = 0;

  function colorAt(hue) {
    const lightness = 0.56;
    const amplitude = 0.9 * Math.min(lightness, 1 - lightness);
    const channel = (n) => {
      const k = (n + hue / 30) % 12;
      return Math.round(255 * (lightness - amplitude * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
    };
    return `#${[channel(0), channel(8), channel(4)]
      .map((value) => value.toString(16).padStart(2, "0"))
      .join("")}`;
  }

  function paint(time) {
    const rotation = (time / 3000 * 360) % 360;
    stops.forEach((stop, index) => {
      stop.setAttribute("stop-color", colorAt((index * 72 + rotation) % 360));
    });
  }

  function tick(time) {
    if (time - lastPaint >= 32) {
      paint(time);
      lastPaint = time;
    }
    animationFrame = requestAnimationFrame(tick);
  }

  function syncMotion() {
    cancelAnimationFrame(animationFrame);
    if (reducedMotion.matches) {
      stops.forEach((stop, index) => stop.setAttribute("stop-color", originalColors[index]));
    } else {
      animationFrame = requestAnimationFrame(tick);
    }
  }

  reducedMotion.addEventListener("change", syncMotion);
  syncMotion();
})();
