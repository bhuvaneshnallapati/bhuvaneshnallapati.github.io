(() => {
  const canvas = document.querySelector('[data-sine-wave]');
  if (!canvas) return;

  const context = canvas.getContext('2d');
  if (!context) return;

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let lastFrame = 0;
  let animationId = 0;

  function draw(time) {
    context.clearRect(0, 0, width, height);

    const gradient = context.createLinearGradient(0, 0, width, 0);
    const colorShift = motionPreference.matches ? 0 : time * 0.025;
    for (let stop = 0; stop <= 12; stop += 1) {
      const position = stop / 12;
      const hue = (position * 360 + colorShift) % 360;
      gradient.addColorStop(position, `hsl(${hue} 100% 62%)`);
    }

    const amplitude = Math.min(105, height * 0.15);
    const travel = motionPreference.matches ? 0 : (time * 0.0007) % (Math.PI * 2);
    context.beginPath();
    for (let x = 0; x <= width + 3; x += 3) {
      const y = height / 2 + amplitude * Math.sin((x / width) * Math.PI * 2 + Math.PI / 2 - travel);
      if (x === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }

    context.strokeStyle = gradient;
    context.globalAlpha = 0.15;
    context.lineWidth = 14;
    context.stroke();
    context.globalAlpha = 0.68;
    context.lineWidth = 2;
    context.stroke();
    context.globalAlpha = 1;
  }

  function resize() {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    draw(performance.now());
  }

  function animate(time) {
    if (time - lastFrame >= 33) {
      draw(time);
      lastFrame = time;
    }
    animationId = requestAnimationFrame(animate);
  }

  function updateMotion() {
    cancelAnimationFrame(animationId);
    resize();
    if (!motionPreference.matches) animationId = requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  motionPreference.addEventListener('change', updateMotion);
  updateMotion();
})();
