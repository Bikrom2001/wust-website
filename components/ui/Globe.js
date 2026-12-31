"use client";

import { useEffect, useRef } from "react";

// The pictures are NASA's Blue Marble and Black Marble (public domain).
const vertex = `#version 300 es
in vec2 at; out vec2 p; void main() { p = at; gl_Position = vec4(at, 0., 1.); }`;

const fragment = `#version 300 es
precision highp float;
in vec2 p; out vec4 color;
uniform sampler2D day, lights; uniform vec2 view; uniform float px;
const float PI = 3.14159265;
void main() {
  vec2 q = p * 1.012;
  float r = length(q), edge = 1. - smoothstep(1. - px * 1.5, 1., r);
  if (edge <= 0.) { color = vec4(0.); return; }
  float z = sqrt(max(0., 1. - r * r));
  float lat = asin(clamp(q.y * cos(view.y) + z * sin(view.y), -1., 1.));
  float lon = view.x + atan(q.x, z * cos(view.y) - q.y * sin(view.y));
  vec2 uv = vec2(lon / (2. * PI) + .5, .5 - lat / PI);
  // The longitude jumps from one end of the picture to the other in the Pacific; take the smaller step there.
  float u2 = fract(uv.x) , u3 = fract(uv.x + .5);
  vec2 dx = vec2(abs(dFdx(u2)) < abs(dFdx(u3)) ? dFdx(u2) : dFdx(u3), dFdx(uv.y));
  vec2 dy = vec2(abs(dFdy(u2)) < abs(dFdy(u3)) ? dFdy(u2) : dFdy(u3), dFdy(uv.y));
  vec3 land = textureGrad(day, uv, dx, dy).rgb;
  float city = textureGrad(lights, uv, dx, dy).r;
  vec3 n = vec3(q, z);
  float sun = dot(n, normalize(vec3(.62, .34, .72)));
  float lit = smoothstep(-.12, .62, sun);
  vec3 bright = pow(land, vec3(.74)) * 1.22 + vec3(.0, .018, .06);
  vec3 dark = land * .28 + vec3(.012, .026, .085) + vec3(1., .78, .42) * city * 1.5;
  vec3 c = mix(dark, bright, lit);
  // Air: a thin light blue band toward the rim, stronger on the sunny side.
  c = mix(c, vec3(.56, .75, 1.), pow(1. - z, 3.2) * (.18 + .62 * lit));
  c += vec3(1., .96, .86) * pow(max(0., dot(reflect(-normalize(vec3(.62, .34, .72)), n), vec3(0., 0., 1.))), 22.) * .09;
  color = vec4(c * edge, edge);
}`;

const rad = Math.PI / 180;
const speed = 3.2; // degrees a second

/** The view that brings a place to rest beside the figures, not under them: 17% in from the left of the area the globe lies in. */
function facing({ lon, lat }, globe) {
  const half = globe.offsetWidth / 2; // offsetLeft is the middle of the globe, because it is pulled back by half its size
  const x = Math.max(-0.6, Math.min(0.3, (globe.offsetParent.offsetWidth * 0.17 - globe.offsetLeft) / half));
  const y = 0.03, z = Math.sqrt(1 - x * x - y * y);
  const tilt = Math.asin(Math.max(-1, Math.min(1, Math.sin(lat * rad) / Math.hypot(y, z)))) - Math.atan2(y, z);
  return { lon: lon - Math.atan2(x, z * Math.cos(tilt) - y * Math.sin(tilt)) / rad, lat: tilt / rad };
}

function start(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, "at");
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const uniform = (name) => gl.getUniformLocation(program, name);
  gl.uniform1i(uniform("day"), 0);
  gl.uniform1i(uniform("lights"), 1);
  return { view: uniform("view"), px: uniform("px") };
}

async function texture(gl, unit, src) {
  const image = new Image();
  image.src = src;
  await image.decode();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const sharp = gl.getExtension("EXT_texture_filter_anisotropic");
  if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);
}

/**
 * The Earth, turning slowly while `moving`. `home` is always marked; `place` turns the globe to a place and marks it.
 * It can be dragged. Until it is ready, or without WebGL, a still picture of it shows.
 */
export default function Globe({ home, place, moving, className = "" }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const pins = useRef([]);
  const view = useRef(null);
  const held = useRef(null);
  const live = useRef({}); // what the running loop reads: the latest place and moving
  const wake = useRef(() => {});

  useEffect(() => {
    live.current = { place, moving };
    wake.current();
  }, [place, moving]);

  useEffect(() => {
    const el = canvas.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    view.current = facing(home, root.current);
    let gl, uniforms, ready = false, loading = false, seen = false, gone = false, frame = 0, last = 0;

    const draw = () => {
      const { lon, lat } = view.current;
      gl.uniform2f(uniforms.view, lon * rad, lat * rad);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      pins.current.forEach((pin) => {
        if (!pin) return;
        const dl = (pin.dataset.lon - lon) * rad, f = pin.dataset.lat * rad, t = lat * rad;
        const x = Math.cos(f) * Math.sin(dl), y = Math.cos(t) * Math.sin(f) - Math.sin(t) * Math.cos(f) * Math.cos(dl);
        const z = Math.sin(t) * Math.sin(f) + Math.cos(t) * Math.cos(f) * Math.cos(dl);
        pin.style.left = `${50 + (x / 1.012) * 50}%`;
        pin.style.top = `${50 - (y / 1.012) * 50}%`;
        pin.style.opacity = Math.max(0, Math.min(1, (z - 0.12) * 6));
      });
    };

    const tick = (now) => {
      const dt = Math.min(now - last, 60) / 1000;
      last = now;
      frame = 0;
      const { place, moving } = live.current, v = view.current;
      let more = false;
      if (held.current) more = true;
      else if (place) {
        const to = facing(place, root.current);
        const dLon = ((((to.lon - v.lon) % 360) + 540) % 360) - 180, dLat = to.lat - v.lat;
        const k = calm ? 1 : 1 - Math.exp(-dt * 3.2);
        v.lon += dLon * k;
        v.lat += dLat * k;
        more = Math.abs(dLon) + Math.abs(dLat) > 0.02;
      } else if (moving && !calm) { v.lon -= speed * dt; more = true; }
      draw();
      if (more && seen) frame = requestAnimationFrame(tick);
    };
    const run = () => {
      if (!ready || !seen || frame || gone) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    wake.current = run;

    const size = () => {
      if (!ready) return;
      const side = Math.min(2048, Math.round(el.clientWidth * Math.min(window.devicePixelRatio, 2)));
      if (!side) return;
      el.width = el.height = side;
      gl.viewport(0, 0, side, side);
      gl.uniform1f(uniforms.px, 2 / side);
      draw();
    };

    const load = async () => {
      if (loading) return;
      loading = true;
      gl = el.getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: true });
      uniforms = gl && start(gl);
      if (!uniforms) return;
      const small = window.innerWidth < 640 || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 4096;
      try {
        await Promise.all([texture(gl, 0, `/global/earth-day${small ? "-small" : ""}.webp`), texture(gl, 1, "/global/earth-lights.webp")]);
      } catch { return; }
      if (gone) return;
      ready = true;
      size();
      root.current.dataset.ready = "";
      run();
    };

    // The pictures load when the section comes near; the globe turns only while it is in view.
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); load(); } }, { rootMargin: "500px" });
    const inView = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) run(); });
    const resized = new ResizeObserver(size);
    near.observe(el);
    inView.observe(el);
    resized.observe(el);
    return () => { gone = true; cancelAnimationFrame(frame); near.disconnect(); inView.disconnect(); resized.disconnect(); wake.current = () => {}; };
  }, [home]);

  const release = (e) => { held.current = null; delete e.currentTarget.dataset.held; };

  return (
    <div
      ref={root}
      className={`globe ${className}`}
      onPointerDown={(e) => {
        if (e.button) return;
        held.current = { x: e.clientX, y: e.clientY, ...view.current };
        e.currentTarget.dataset.held = "";
        e.currentTarget.setPointerCapture(e.pointerId);
        wake.current();
      }}
      onPointerMove={(e) => {
        const h = held.current;
        if (!h) return;
        const turn = 115 / e.currentTarget.clientWidth;
        view.current.lon = h.lon - (e.clientX - h.x) * turn;
        view.current.lat = Math.max(-50, Math.min(50, h.lat + (e.clientY - h.y) * turn));
      }}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
      {[home, place].map((spot, i) => spot && (
        <span key={spot.name} ref={(el) => { pins.current[i] = el; }} data-lon={spot.lon} data-lat={spot.lat} aria-hidden="true" className="globe-pin" style={{ opacity: 0 }}>
          <span className="globe-label"><b>{spot.name}</b><span className="max-sm:hidden">{spot.note}</span></span>
        </span>
      ))}
    </div>
  );
}
