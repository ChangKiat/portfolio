import React, { useEffect, useRef } from 'react';

const MAX_PEAKS = 10;

const VERT = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;      // css pixels
uniform float uDpr;
uniform float uTime;
uniform vec3 uPointer;  // x, y, height
uniform vec4 uPeaks[${MAX_PEAKS}]; // x, y, height, radius
out vec4 color;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float bump(vec2 p, vec2 c, float r) {
  vec2 d = (p - c) / r;
  return exp(-dot(d, d));
}
void main() {
  vec2 p = gl_FragCoord.xy / uDpr;
  vec2 q = p / 300.0 + vec2(uTime * 0.012, uTime * 0.007);
  float h = noise(q) * 0.62 + noise(q * 2.1 + 7.3) * 0.24 + noise(q * 4.3 + 2.1) * 0.05;
  // Wobble the bumps so raised peaks look like terrain, not circles.
  vec2 w = p + (vec2(noise(p / 90.0), noise(p / 90.0 + 31.0)) - 0.5) * 46.0;
  h += uPointer.z * bump(w, uPointer.xy, 150.0);
  for (int i = 0; i < ${MAX_PEAKS}; i++) {
    if (uPeaks[i].z > 0.001) h += uPeaks[i].z * bump(w, uPeaks[i].xy, uPeaks[i].w);
  }
  float lv = h * 15.0;
  float px = max(fwidth(lv), 1e-4);
  float f = fract(lv);
  float d = min(f, 1.0 - f) / px / uDpr;
  float major = step(mod(floor(lv + 0.5), 5.0), 0.5);
  float line = 1.0 - smoothstep(0.35 + 0.4 * major, 1.1 + 0.5 * major, d);
  vec3 c = mix(vec3(0.16, 0.33, 0.38), vec3(0.24, 0.84, 0.78), smoothstep(0.35, 0.95, h));
  c = mix(c, vec3(0.96, 0.65, 0.14), smoothstep(1.05, 1.4, h));
  float a = line * (0.42 + 0.3 * major + 0.28 * smoothstep(0.6, 1.2, h));
  float fill = smoothstep(0.4, 1.5, h) * 0.1;
  float alpha = max(a, fill);
  color = vec4(c * alpha, alpha);
}`;

interface Peak { x: number; y: number; h: number; target: number }

interface Props {
  /** Element that sits on a permanent summit. */
  anchorRef: React.RefObject<HTMLElement | null>;
}

/** Live topographic map. Fills its parent and listens to the parent's pointer. */
const ContourField: React.FC<Props> = ({ anchorRef }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const host = canvas.parentElement!;
    const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false });
    if (!gl) return; // plain background is a fine fallback

    const program = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Contour shader:', gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(program, name);
    const uni = { res: u('uRes'), dpr: u('uDpr'), time: u('uTime'), pointer: u('uPointer'), peaks: u('uPeaks') };

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, h: 0, target: 0 };
    let peaks: Peak[] = [];
    let anchor = { x: 0, y: 0, r: 0 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let time = 20;

    const draw = (now: number) => {
      frame = 0;
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      const ease = still ? 1 : 1 - Math.exp(-dt * 6);
      if (!still) time += dt;
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      pointer.h += (pointer.target - pointer.h) * ease;
      peaks.forEach((p) => { p.h += (p.target - p.h) * ease; });
      peaks = peaks.filter((p) => p.target > 0 || p.h > 0.01);

      const data = new Float32Array(MAX_PEAKS * 4);
      data.set([anchor.x, height - anchor.y, 0.75, anchor.r]);
      peaks.slice(-(MAX_PEAKS - 1)).forEach((p, i) => data.set([p.x, height - p.y, p.h, 120], (i + 1) * 4));
      gl.uniform2f(uni.res, width, height);
      gl.uniform1f(uni.dpr, dpr);
      gl.uniform1f(uni.time, time);
      gl.uniform3f(uni.pointer, pointer.x, height - pointer.y, pointer.h);
      gl.uniform4fv(uni.peaks, data);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still && visible) schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const box = host.getBoundingClientRect();
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const a = anchorRef.current?.getBoundingClientRect();
      if (a) anchor = { x: a.left - box.left + a.width / 2, y: a.top - box.top + a.height / 2, r: a.width * 0.85 };
      schedule();
    };

    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = 0;
      if (visible) schedule();
    });
    observer.observe(host);
    const sizer = new ResizeObserver(resize);
    sizer.observe(host);

    const at = (e: MouseEvent) => {
      const box = host.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const onMove = (e: PointerEvent) => {
      if (still || e.pointerType !== 'mouse') return;
      const { x, y } = at(e);
      if (pointer.target === 0 && pointer.h < 0.02) Object.assign(pointer, { x, y });
      Object.assign(pointer, { tx: x, ty: y, target: 0.38 });
    };
    const onLeave = () => { pointer.target = 0; };
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest('a, button')) return;
      const alive = peaks.filter((p) => p.target > 0);
      if (alive.length >= MAX_PEAKS - 2) alive[0].target = 0;
      peaks.push({ ...at(e), h: 0, target: 0.8 });
      schedule();
    };
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    host.addEventListener('click', onClick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizer.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('click', onClick);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [anchorRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />;
};

export default ContourField;
