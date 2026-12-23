/* The opening picture: a real diffusion sampler.
   The data are points on the SAIL mark. For a finite set of points the score of the noised data is known exactly,
   so each dot follows the probability-flow ODE from Gaussian noise back to the mark, with no neural network.
   A dot's colour is the posterior probability, given where it is now, that it ends on the red sail. */
{
  const canvas = document.getElementById('sail-canvas');
  const dial = document.getElementById('sail-dial');
  const again = document.getElementById('sail-again');
  const ctx = canvas && canvas.getContext('2d');
  const data = window.SAIL_POINTS;
  if (ctx && data) {
    const M = data.length / 3;
    const span = k => { const v = data.filter((_, i) => i % 3 === k); return (Math.min(...v) + Math.max(...v)) / 2; };
    const midX = span(0), midY = span(1);
    const small = Math.min(innerWidth, innerHeight) < 600;
    const N = small ? 1300 : 2200;
    const STEPS = 56, HIGH = 8, LOW = 0.016, RHO = 5;
    const sigma = Array.from({ length: STEPS + 1 }, (_, i) =>
      (HIGH ** (1 / RHO) + (i / STEPS) * (LOW ** (1 / RHO) - HIGH ** (1 / RHO))) ** RHO);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let path = [], red = [], shown = 0, playing = true;

    const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());

    // The exact denoiser: the posterior mean of the data, and of its colour, given x at noise level s.
    function denoise(x, s) {
      const mean = new Float32Array(2 * N), tint = new Float32Array(N), d = new Float64Array(M), k = 0.5 / (s * s);
      for (let i = 0; i < N; i++) {
        const px = x[2 * i], py = x[2 * i + 1];
        let best = Infinity;
        for (let j = 0; j < M; j++) {
          const u = px - data[3 * j], v = py - data[3 * j + 1];
          d[j] = u * u + v * v;
          if (d[j] < best) best = d[j];
        }
        let w = 0, a = 0, b = 0, c = 0;
        for (let j = 0; j < M; j++) {
          const e = (d[j] - best) * k;
          if (e > 16) continue;
          const q = Math.exp(-e);
          w += q; a += q * data[3 * j]; b += q * data[3 * j + 1]; c += q * data[3 * j + 2];
        }
        mean[2 * i] = a / w; mean[2 * i + 1] = b / w; tint[i] = c / w;
      }
      return { mean, tint };
    }

    function start() {
      const x = new Float32Array(2 * N);
      for (let i = 0; i < x.length; i++) x[i] = HIGH * gauss();
      path = [x]; red = []; shown = 0; playing = true;
    }

    function advance() {
      const i = path.length - 1, x = path[i], { mean, tint } = denoise(x, sigma[i]);
      red.push(tint);
      if (i === STEPS) return;
      const next = new Float32Array(2 * N), r = sigma[i + 1] / sigma[i];
      for (let j = 0; j < next.length; j++) next[j] = mean[j] + r * (x[j] - mean[j]);
      path.push(next);
    }

    function draw() {
      const i = Math.min(Math.round(shown), red.length - 1);
      if (i < 0) return;
      const w = canvas.width, h = canvas.height, x = path[i], c = red[i];
      const unit = Math.min(w / 5.5, h / 4.6), shrink = 1 / Math.sqrt(1 + sigma[i] ** 2);
      // Between the noise and the data the cloud keeps unit variance, as in a variance-preserving diffusion.
      const size = unit * 0.03;
      ctx.clearRect(0, 0, w, h);
      for (let j = 0; j < N; j++) {
        const q = c[j];
        ctx.fillStyle = `rgb(${51 + 100 * q | 0},${59 - 57 * q | 0},${69 - 52 * q | 0})`;
        ctx.beginPath();
        ctx.arc(w / 2 + unit * shrink * (x[2 * j] - midX), h / 2 + unit * shrink * (x[2 * j + 1] - midY), size, 0, 7);
        ctx.fill();
      }
    }

    function fit() {
      const r = Math.min(devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * r; canvas.height = canvas.clientHeight * r;
      draw();
    }

    let hold = 0;
    function frame() {
      if (red.length <= STEPS) advance();
      if (playing) {
        if (hold < 22) hold++;               // let the noise be seen first
        else shown = Math.min(shown + 0.5, STEPS, red.length - 1);
        dial.value = shown / STEPS * 100;
        draw();
        if (shown >= STEPS) playing = false;
      }
      if (playing || red.length <= STEPS) requestAnimationFrame(frame);
    }

    function run() {
      start(); hold = 0;
      if (still) {
        while (red.length <= STEPS) advance();
        shown = STEPS; playing = false; dial.value = 100; draw();
      } else requestAnimationFrame(frame);
    }

    dial.addEventListener('input', () => { playing = false; shown = dial.value / 100 * STEPS; draw(); });
    again.addEventListener('click', () => { if (!playing && red.length > STEPS) run(); });
    const size = new ResizeObserver(fit);
    size.observe(canvas);
    run();
  }
}
