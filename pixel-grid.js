// ===================== PIXEL GRID BACKGROUND =====================
// A self-contained, dependency-free canvas animation: a fine grid of
// square pixels with a soft diagonal band of light that sweeps and
// "breathes" across it. No video file, no libraries — pure JS + canvas.

(function () {
  const canvas = document.getElementById("pixelGrid");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const CELL = 13;        // pixel cell size in px
  const GAP = 3;           // gap between cells
  const STEP = CELL + GAP;

  let width, height, cols, rows;
  let time = 0;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * devicePixelRatio;
    canvas.height = height * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    cols = Math.ceil(width / STEP) + 1;
    rows = Math.ceil(height / STEP) + 1;
  }

  window.addEventListener("resize", resize);
  resize();

  // Diagonal band parameters
  const bandAngle = -0.55;       // radians, direction of the sweeping band
  const bandWidth = 0.38;        // relative width of the bright band
  const bandSpeed = 0.00009;     // how fast the band drifts across

  function draw(ts) {
    time = ts || 0;
    ctx.clearRect(0, 0, width, height);

    const dx = Math.cos(bandAngle);
    const dy = Math.sin(bandAngle);
    const diag = width * Math.abs(dx) + height * Math.abs(dy);
    const bandPos = ((time * bandSpeed) % 1.6) - 0.3; // travels through -0.3..1.3

    for (let cy = 0; cy < rows; cy++) {
      for (let cx = 0; cx < cols; cx++) {
        const px = cx * STEP;
        const py = cy * STEP;

        // Project this cell's position onto the band's axis, normalized 0..1
        const proj = (px * dx + py * dy) / diag;
        const dist = Math.abs(proj - bandPos);
        let intensity = Math.max(0, 1 - dist / bandWidth);
        intensity = Math.pow(intensity, 1.6);

        // Per-cell organic "breathing" flicker
        const flicker = 0.75 + 0.25 * Math.sin(time * 0.0018 + cx * 0.7 + cy * 0.5);
        intensity *= flicker;

        if (intensity < 0.02) continue;

        // Cyan → blue gradient based on intensity
        const r = Math.round(80 + intensity * 40);
        const g = Math.round(180 + intensity * 75);
        const b = Math.round(255);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${intensity})`;
        ctx.fillRect(px, py, CELL, CELL);

        // Faint base grid dot so the structure reads even where dark
        if (intensity < 0.15) {
          ctx.fillStyle = "rgba(120, 150, 180, 0.06)";
          ctx.fillRect(px, py, CELL, CELL);
        }
      }
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
})();