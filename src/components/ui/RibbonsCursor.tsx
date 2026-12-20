"use client";

/**
 * Ribbons cursor — springy WebGL ribbons trailing the mouse.
 * Adapted from the React Bits "Ribbons" component
 * (https://reactbits.dev/animations/ribbons, MIT + Commons Clause),
 * tuned to Tamal's chosen settings and the site's violet palette.
 * Public site only; fine-pointer devices without reduced-motion.
 */

import { useEffect, useRef } from "react";

/* Tamal's exact settings from the React Bits URL he sent. */
const SETTINGS = {
  colors: ["#6a45f5", "#7c5cff", "#b7a6ff"], // back → front
  thickness: 9,
  stiffness: 0.45,
  bounce: 0.4,
  softness: 0.45,
  length: 0.65,
  fade: true,
  wave: 0.4,
  spread: 12,
  opacity: 0.9,
};

const POINTS = 50;
const DETAIL = 4;
const SAMPLES = (POINTS - 1) * DETAIL + 1;
const STRIDE = 6;
const STEP = 1 / 120;

const VERTEX = `#version 300 es
in vec2 a_position;
in vec4 a_shape;
uniform vec2 u_resolution;
out vec4 v_shape;
void main() {
  v_shape = a_shape;
  vec2 clip = a_position / u_resolution * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}
`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec3 u_color;
uniform float u_opacity;
uniform float u_fade;
uniform float u_softness;
in vec4 v_shape;
out vec4 outColor;
void main() {
  float halfWidth = v_shape.y;
  float dist = abs(v_shape.x) * v_shape.z;
  float edge = max(halfWidth, 0.5);
  float soft = u_softness * edge;
  float alpha = 1.0 - smoothstep(edge - soft - 0.6, edge + 0.6, dist);
  alpha *= clamp(halfWidth / 0.5, 0.0, 1.0);
  alpha *= mix(1.0, 1.0 - smoothstep(0.0, 1.0, v_shape.w), u_fade);
  alpha *= u_opacity;
  if (alpha <= 0.002) discard;
  outColor = vec4(u_color * alpha, alpha);
}
`;

const clamp = (v: number, min: number, max: number) =>
  Math.min(Math.max(v, min), max);
const smoothstep = (e0: number, e1: number, v: number) => {
  const t = clamp((v - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
const hash = (v: number) => {
  const s = Math.sin(v * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const hexRgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
/* lens profile: swells in the middle (React Bits default shape) */
const profile = (u: number) => {
  const d = (u - 0.5) * 2;
  return 1 - 0.9 * d * d;
};

interface Ribbon {
  x: number; y: number; vx: number; vy: number;
  points: Float32Array;
  pull: number; drag: number; width: number;
  lift: number; nudge: number; phase: number;
}

function createRibbon(index: number, x: number, y: number): Ribbon {
  const points = new Float32Array(POINTS * 2);
  for (let i = 0; i < POINTS; i++) {
    points[i * 2] = x;
    points[i * 2 + 1] = y;
  }
  return {
    x, y, vx: 0, vy: 0, points,
    pull: 0.35 + 1.3 * hash(index + 3),
    drag: 0.9 + 0.2 * hash(index + 5),
    width: 0.95 + 0.1 * hash(index + 7),
    lift: hash(index + 13) - 0.5,
    nudge: hash(index + 17) - 0.5,
    phase: hash(index + 19) * Math.PI * 2,
  };
}

export default function RibbonsCursor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const canvas = canvasRef.current;
    const dot = dotRef.current;
    if (!canvas || !dot) return;
    const gl = canvas.getContext("webgl2", {
      alpha: true, premultipliedAlpha: true, antialias: false,
    });
    if (!gl) return; // no WebGL2 → native cursor stays, nothing breaks

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const vertex = compile(gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const uniforms: Record<string, WebGLUniformLocation | null> = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const info = gl.getActiveUniform(program, i);
      if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
    }
    const vao = gl.createVertexArray();
    const buffer = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    const posLoc = gl.getAttribLocation(program, "a_position");
    const shapeLoc = gl.getAttribLocation(program, "a_shape");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, STRIDE * 4, 0);
    gl.enableVertexAttribArray(shapeLoc);
    gl.vertexAttribPointer(shapeLoc, 4, gl.FLOAT, false, STRIDE * 4, 8);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const colors = SETTINGS.colors.map(hexRgb);
    const pointX = new Float32Array(POINTS);
    const pointY = new Float32Array(POINTS);
    const spacing = new Float32Array(POINTS);
    const sampleX = new Float32Array(SAMPLES);
    const sampleY = new Float32Array(SAMPLES);
    const sampleSpacing = new Float32Array(SAMPLES);
    let vertices = new Float32Array(0);

    const state = {
      alive: true, raf: 0, last: 0, time: 0, visible: true,
      width: 1, height: 1,
      ribbons: [] as Ribbon[],
      mouseX: window.innerWidth / 2, mouseY: window.innerHeight / 2,
      placed: false, accumulator: 0,
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5); // cap DPR
      state.width = Math.max(1, window.innerWidth);
      state.height = Math.max(1, window.innerHeight);
      const pw = Math.round(state.width * ratio);
      const ph = Math.round(state.height * ratio);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
    };

    const syncRibbons = () => {
      while (state.ribbons.length < colors.length) {
        const anchor = state.ribbons[state.ribbons.length - 1];
        state.ribbons.push(
          createRibbon(state.ribbons.length, anchor?.x ?? state.mouseX, anchor?.y ?? state.mouseY),
        );
      }
      state.ribbons.length = colors.length;
    };

    const simulate = (dt: number) => {
      const spring = 0.03 * 4 ** (2 * SETTINGS.stiffness - 1);
      const zeta = clamp(0.3 ** (2 * SETTINGS.bounce), 0.05, 1);
      const follow = 1 - 0.183 ** ((1 / SETTINGS.length) * dt * 60);
      const center = (state.ribbons.length - 1) / 2;
      state.ribbons.forEach((ribbon, i) => {
        const omega = 60 * Math.sqrt(spring * ribbon.pull);
        const damping = 2 * zeta * 60 * Math.sqrt(spring) * ribbon.drag;
        const tx = state.mouseX + (i - center + ribbon.nudge * 0.2) * SETTINGS.spread;
        const ty = state.mouseY + ribbon.lift * SETTINGS.spread;
        ribbon.vx += (omega * omega * (tx - ribbon.x) - damping * ribbon.vx) * dt;
        ribbon.vy += (omega * omega * (ty - ribbon.y) - damping * ribbon.vy) * dt;
        ribbon.x += ribbon.vx * dt;
        ribbon.y += ribbon.vy * dt;
        const { points } = ribbon;
        points[0] = ribbon.x;
        points[1] = ribbon.y;
        for (let j = 1; j < POINTS; j++) {
          const p = j * 2;
          points[p] += (points[p - 2] - points[p]) * follow;
          points[p + 1] += (points[p - 1] - points[p + 1]) * follow;
        }
      });
    };

    const build = (ribbon: Ribbon, out: Float32Array, offset: number) => {
      const { points } = ribbon;
      let total = 0;
      for (let j = 0; j < POINTS; j++) {
        pointX[j] = points[j * 2];
        pointY[j] = points[j * 2 + 1];
        if (j > 0) total += Math.hypot(pointX[j] - pointX[j - 1], pointY[j] - pointY[j - 1]);
      }
      if (total < 0.5) return 0;
      for (let j = 0; j < POINTS; j++) {
        const prev = Math.max(j - 1, 0);
        const next = Math.min(j + 1, POINTS - 1);
        spacing[j] = Math.hypot(pointX[next] - pointX[prev], pointY[next] - pointY[prev]);
      }
      if (SETTINGS.wave > 0) {
        const amplitude = SETTINGS.wave * Math.min(SETTINGS.thickness * 0.8, total * 0.07);
        let nx = 0, ny = 0;
        for (let j = 0; j < POINTS; j++) {
          const prev = Math.max(j - 1, 0);
          const next = Math.min(j + 1, POINTS - 1);
          const dx = pointX[next] - pointX[prev];
          const dy = pointY[next] - pointY[prev];
          const len = Math.hypot(dx, dy);
          if (len > 1e-3) { nx = -dy / len; ny = dx / len; }
          const u = j / (POINTS - 1);
          const swing =
            Math.sin(u * Math.PI * 3 - state.time * 3.2 + ribbon.phase) *
            Math.sin(Math.PI * u) * amplitude;
          pointX[j] += nx * swing;
          pointY[j] += ny * swing;
        }
      }
      let k = 0;
      for (let j = 0; j < POINTS - 1; j++) {
        const a = Math.max(j - 1, 0), b = j, c = j + 1, d = Math.min(j + 2, POINTS - 1);
        for (let step = 0; step < DETAIL; step++) {
          const t = step / DETAIL, t2 = t * t, t3 = t2 * t;
          sampleX[k] = 0.5 * (2 * pointX[b] + (pointX[c] - pointX[a]) * t +
            (2 * pointX[a] - 5 * pointX[b] + 4 * pointX[c] - pointX[d]) * t2 +
            (3 * pointX[b] - pointX[a] - 3 * pointX[c] + pointX[d]) * t3);
          sampleY[k] = 0.5 * (2 * pointY[b] + (pointY[c] - pointY[a]) * t +
            (2 * pointY[a] - 5 * pointY[b] + 4 * pointY[c] - pointY[d]) * t2 +
            (3 * pointY[b] - pointY[a] - 3 * pointY[c] + pointY[d]) * t3);
          sampleSpacing[k] = spacing[j] + (spacing[j + 1] - spacing[j]) * t;
          k++;
        }
      }
      sampleX[k] = pointX[POINTS - 1];
      sampleY[k] = pointY[POINTS - 1];
      sampleSpacing[k] = spacing[POINTS - 1];

      const half = SETTINGS.thickness * 0.5 * ribbon.width *
        smoothstep(0, SETTINGS.thickness * 1.5, total);
      let normalX = 0, normalY = 1, cursor = offset;
      for (let i = SAMPLES - 1; i >= 0; i--) {
        const prev = Math.max(i - 1, 0);
        const next = Math.min(i + 1, SAMPLES - 1);
        const dx = sampleX[next] - sampleX[prev];
        const dy = sampleY[next] - sampleY[prev];
        const len = Math.hypot(dx, dy);
        if (len > 1e-4) { normalX = -dy / len; normalY = dx / len; }
        const u = i / (SAMPLES - 1);
        const width = half * profile(u) * smoothstep(0, 1.5, sampleSpacing[i]);
        const reach = width + 1.5;
        for (let side = -1; side <= 1; side += 2) {
          out[cursor++] = sampleX[i] + normalX * reach * side;
          out[cursor++] = sampleY[i] + normalY * reach * side;
          out[cursor++] = side;
          out[cursor++] = width;
          out[cursor++] = reach;
          out[cursor++] = u;
        }
      }
      return SAMPLES * 2;
    };

    const draw = () => {
      resize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      syncRibbons();
      const needed = state.ribbons.length * SAMPLES * 2 * STRIDE;
      if (vertices.length < needed) vertices = new Float32Array(needed);
      const ranges: [number, number][] = state.ribbons.map((ribbon, i) => {
        const offset = i * SAMPLES * 2 * STRIDE;
        return [offset / STRIDE, build(ribbon, vertices, offset)];
      });
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, vertices.subarray(0, needed), gl.DYNAMIC_DRAW);
      gl.uniform2f(uniforms.u_resolution, state.width, state.height);
      gl.uniform1f(uniforms.u_opacity, SETTINGS.opacity);
      gl.uniform1f(uniforms.u_fade, SETTINGS.fade ? 1 : 0);
      gl.uniform1f(uniforms.u_softness, SETTINGS.softness);
      ranges.forEach(([first, size], i) => {
        if (!size) return;
        gl.uniform3fv(uniforms.u_color, colors[i]);
        gl.drawArrays(gl.TRIANGLE_STRIP, first, size);
      });
    };

    const frame = (now: number) => {
      state.raf = 0;
      if (!state.alive) return;
      const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 1 / 60;
      state.last = now;
      state.time += dt;
      syncRibbons();
      state.accumulator += dt;
      while (state.accumulator >= STEP) {
        simulate(STEP);
        state.accumulator -= STEP;
      }
      draw();
      if (state.visible) state.raf = requestAnimationFrame(frame);
      else state.last = 0;
    };
    const wake = () => {
      if (!state.raf && state.alive && state.visible) {
        state.raf = requestAnimationFrame(frame);
      }
    };

    const onMove = (event: PointerEvent) => {
      state.mouseX = event.clientX;
      state.mouseY = event.clientY;
      if (!state.placed) {
        state.placed = true;
        state.ribbons.forEach((r) => {
          r.x = event.clientX; r.y = event.clientY;
          for (let i = 0; i < POINTS; i++) {
            r.points[i * 2] = event.clientX;
            r.points[i * 2 + 1] = event.clientY;
          }
        });
      }
      dot.style.transform =
        `translate(${event.clientX}px, ${event.clientY}px)`;
      wake();
    };
    const onVisibility = () => {
      state.visible = !document.hidden;
      if (state.visible) wake();
      else cancelAnimationFrame(state.raf), (state.raf = 0), (state.last = 0);
    };
    const onLost = (event: Event) => {
      event.preventDefault();
      state.alive = false;
      cancelAnimationFrame(state.raf);
      document.body.classList.remove("ribbons-on");
    };

    document.body.classList.add("ribbons-on");
    canvas.addEventListener("webglcontextlost", onLost);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    syncRibbons();
    wake();

    return () => {
      state.alive = false;
      cancelAnimationFrame(state.raf);
      document.body.classList.remove("ribbons-on");
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <>
      <div ref={wrapRef} className="ribbons-cursor" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
      <div ref={dotRef} className="cursor-arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M0.6 0.6 L16.6 10.6 L9.1 12.1 L12.6 19.6 L9.4 21 L6 13.4 L0.6 17.6 Z"
            fill="#7C5CFF"
            stroke="#B7A6FF"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
