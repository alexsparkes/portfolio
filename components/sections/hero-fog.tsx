"use client";

import { useEffect, useRef } from "react";

/**
 * Drifting fog over the hero, drawn by a small fragment shader.
 * The pointer is a lantern: it clears a soft pocket of fog around it.
 * With no pointer the lantern wanders slowly, so touch screens still move.
 *
 * Cheap by design: rendered at a fraction of the CSS resolution, paused
 * when the hero is offscreen or the tab is hidden, a single still frame
 * under reduced motion, and nothing at all if WebGL is unavailable.
 */

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform vec2 u_lamp;
uniform float u_radius;
uniform float u_time;
uniform vec3 u_fog;
uniform float u_density;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = r * p * 2.03; a *= 0.5; }
  return v;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / u_res.y;
  float t = u_time * 0.035;

  // Domain-warped fbm: slow banks of fog rolling sideways.
  vec2 q = vec2(fbm(uv * 1.4 + vec2(t, 0.0)), fbm(uv * 1.4 + vec2(-t * 0.7, 3.1)));
  float f = fbm(uv * 1.8 + q * 1.6 + vec2(t * 1.6, t * 0.4));
  float fog = smoothstep(0.32, 0.88, f);

  // Thicker low down, like ground fog.
  float ground = mix(1.0, 0.55, smoothstep(0.0, 1.0, frag.y / u_res.y));
  fog *= ground;

  // The lantern clears a soft pocket.
  float d = distance(frag, u_lamp);
  float lamp = smoothstep(u_radius, u_radius * 0.15, d);
  fog *= 1.0 - 0.92 * lamp;

  gl_FragColor = vec4(u_fog * fog * u_density, fog * u_density);
}
`;

const SCALE = 0.5; // render at half the CSS resolution; fog is soft anyway

const readFog = (): { rgb: [number, number, number]; density: number } => {
  const dark = document.documentElement.classList.contains("dark");
  // Dark: a cool grey haze over black. Light: soft ink-grey banks over the
  // overcast paper, thin enough that the ink name stays crisp through them.
  return dark
    ? { rgb: [0.62, 0.64, 0.63], density: 0.66 }
    : { rgb: [0.24, 0.27, 0.25], density: 0.3 };
};

export const HeroFog = ({
  hostRef,
}: {
  /** The element whose pointer events steer the lantern (the hero section). */
  hostRef: React.RefObject<HTMLElement | null>;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = {
      res: gl.getUniformLocation(prog, "u_res"),
      lamp: gl.getUniformLocation(prog, "u_lamp"),
      radius: gl.getUniformLocation(prog, "u_radius"),
      time: gl.getUniformLocation(prog, "u_time"),
      fog: gl.getUniformLocation(prog, "u_fog"),
      density: gl.getUniformLocation(prog, "u_density"),
    };
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let fogStyle = readFog();
    const themeObs = new MutationObserver(() => {
      fogStyle = readFog();
      if (!raf) draw(performance.now());
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * SCALE));
      canvas.height = Math.max(1, Math.round(h * SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (!raf) draw(performance.now());
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Lantern position in CSS px, measured from the canvas' top left.
    let lx = w * 0.3;
    let ly = h * 0.45;
    let pointer: { x: number; y: number } | null = null;
    const t0 = performance.now();
    let last = t0;
    let raf = 0;
    let visible = true;

    const draw = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const secs = (now - t0) / 1000;
      const tx = pointer ? pointer.x : w * (0.38 + 0.26 * Math.sin(secs * 0.21));
      const ty = pointer ? pointer.y : h * (0.48 + 0.14 * Math.sin(secs * 0.17 + 1.1));
      const k = reduce && !pointer ? 1 : 1 - Math.exp(-dt / (pointer ? 110 : 600));
      lx += (tx - lx) * k;
      ly += (ty - ly) * k;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(u.res, canvas.width, canvas.height);
      // GL's origin is bottom left; flip y and scale to the render size.
      gl.uniform2f(u.lamp, lx * SCALE, (h - ly) * SCALE);
      gl.uniform1f(u.radius, Math.min(340, Math.max(180, w * 0.22)) * SCALE);
      gl.uniform1f(u.time, reduce ? 12 : secs);
      gl.uniform3f(u.fog, ...fogStyle.rgb);
      gl.uniform1f(u.density, fogStyle.density);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      draw(now);
      if (reduce) return; // one frame; pointer moves redraw
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      kick();
    });
    io.observe(host);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", kick);

    resize();
    kick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObs.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", kick);
      // Free resources but never lose the context: the canvas outlives this
      // effect (React may re-run it), and a lost context paints solid white.
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [hostRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
};
