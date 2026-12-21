import sky from "./sky.frag?raw";
import land from "./land.frag?raw";
import vertex from "./land.vert?raw";

const fullscreen = `#version 300 es
void main(){
 vec2 xy=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 gl_Position=vec4(xy,1.,1.);
}`;

function random(i: number) {
  const x = Math.sin(i * 32.11 + 13.2) * 43758.545;
  return x - Math.floor(x);
}
function terrain(gl: WebGL2RenderingContext) {
  const cols = 170,
    rows = 68;
  const points = new Float32Array(cols * rows * 3),
    indices = new Uint32Array((cols - 1) * (rows - 1) * 6);
  const mix = (a: number, b: number, f: number) => a + (b - a) * f;
  function noise(x: number, y: number) {
    const i = Math.floor(x),
      j = Math.floor(y),
      k = i + 7919 * j;
    return mix(
      mix(random(k), random(k + 1), x - i),
      mix(random(k + 7919), random(k + 7920), x - i),
      y - j,
    );
  }
  let k = 0;
  for (let i = 0; i < rows; i++) {
    const z = 0.64 * Math.pow(10, i / (rows - 1));
    for (let j = 0; j < cols; j++) {
      const idx = i * cols + j;
      const u = (j / (cols - 1) - 0.5) * 3.7;
      let h = 0;
      for (let f = 1; f < 120; f *= 2)
        h +=
          (0.5 -
            Math.abs(noise((u * 4.9 + 3.3) * f, (z * 0.81 + 1) * f) - 0.5)) /
          Math.pow(f, 0.86);
      const crest = 0.052 * Math.cos(Math.log(z) * 8.4 - 1.5);
      const y =
        -0.58 +
        (0.26 * Math.log(z + 0.5)) / 1.93 +
        crest +
        0.226 * h +
        0.12 * Math.min(1, Math.abs(u - 0.21) * 2.4);
      points.set([z * u, z * (i === 0 ? -1.1 : y - 0.225), z], 3 * idx);
      if (i && j) {
        indices.set(
          [idx - cols - 1, idx - cols, idx, idx, idx - 1, idx - cols - 1],
          k,
        );
        k += 6;
      }
    }
  }
  const vertices = gl.createBuffer(),
    elements = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elements);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  return { vertices, elements, count: k };
}
export function run(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    powerPreference: "low-power",
  });
  if (!context) return;
  const gl = context;
  const program = (vs: string, fs: string) => {
    const p = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vs],
      [gl.FRAGMENT_SHADER, fs],
    ] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        throw new Error(gl.getShaderInfoLog(s)!);
      gl.attachShader(p, s);
      gl.deleteShader(s);
    }
    gl.bindAttribLocation(p, 0, "pos");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS))
      throw new Error(gl.getProgramInfoLog(p)!);
    const loc = (name: string) => gl.getUniformLocation(p, name);
    return {
      p,
      size: loc("size"),
      mouse: loc("mouse"),
      time: loc("t"),
      travel: loc("travel"),
      mode: loc("mode"),
    };
  };
  const space = program(fullscreen, sky),
    mountains = program(vertex, land);
  const mesh = terrain(gl);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.R8,
    256,
    256,
    0,
    gl.RED,
    gl.UNSIGNED_BYTE,
    Uint8Array.from({ length: 65536 }, (_, i) => random(i) * 256),
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const root = canvas.parentElement!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  // Give the foreground priority on slower GPUs. Keep a stable cadence
  // independent of whether the display refreshes at 60, 90 or 120 Hz.
  let scrollingUntil = 0;
  const scrolling = () => { scrollingUntil = performance.now() + 140; };
  window.addEventListener("scroll", scrolling, { passive: true });
  let deadline = 0;
  let interval = 1000 / 30;
  let expensiveFrames = 0;
  let t = 0,
    last = 0,
    raf = 0,
    visible = false;
  function start() {
    cancelAnimationFrame(raf);
    deadline = 0;
    last = 0;
    if (visible && !document.hidden) raf = requestAnimationFrame(paint);
  }
  const observer = new IntersectionObserver(
    ([e]) => {
      visible = e.intersectionRatio > 0.001;
      start();
    },
    { threshold: [0, 0.001] },
  );
  observer.observe(root);
  function paint(now: number) {
    const dt = Math.min(0.08, (now - last) / 1000);
    const paused = motion.matches;
    if (!paused) raf = requestAnimationFrame(paint);
    if (!paused && now + 0.8 < deadline) return;
    if (!paused && last && now > scrollingUntil && interval < 50) {
      expensiveFrames = dt > 0.05 ? expensiveFrames + 1 : Math.max(0, expensiveFrames - 1);
      if (expensiveFrames >= 5) interval = 1000 / 15;
    }
    const cadence = now < scrollingUntil ? 1000 / 15 : interval;
    deadline = now - deadline > cadence ? now + cadence : deadline + cadence;
    last = now;
    if (!paused) t += dt;
    const budget = (innerWidth < 700 ? 185000 : 365000) * (interval > 50 ? 0.65 : 1);
    const scale = Math.min(
      devicePixelRatio,
      1.5,
      Math.sqrt(budget / (root.clientWidth * root.clientHeight)),
    );
    const w = Math.round(root.clientWidth * scale),
      h = Math.round(root.clientHeight * scale);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    for (const uniforms of [space, mountains]) {
      gl.useProgram(uniforms.p);
      gl.uniform2f(uniforms.size, w, h);
      gl.uniform2f(uniforms.mouse, 0, 0);
      gl.uniform1f(uniforms.time, t);
      gl.uniform1f(uniforms.mode, 0);
      gl.uniform1f(uniforms.travel, 0);
      if (uniforms === space) {
        gl.disable(gl.DEPTH_TEST);
        gl.disableVertexAttribArray(0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else {
        gl.enable(gl.DEPTH_TEST);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
        gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_INT, 0);
      }
    }
    if (!canvas.classList.contains("ready")) canvas.classList.add("ready");
  }
  const resize = new ResizeObserver(start);
  resize.observe(root);
  motion.addEventListener("change", start);

  document.addEventListener("visibilitychange", start);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", scrolling);
    observer.disconnect();
    resize.disconnect();

    motion.removeEventListener("change", start);

    document.removeEventListener("visibilitychange", start);
    gl.deleteProgram(space.p);
    gl.deleteProgram(mountains.p);
    gl.deleteBuffer(mesh.vertices);
    gl.deleteBuffer(mesh.elements);
    gl.deleteTexture(texture);
  };
}
