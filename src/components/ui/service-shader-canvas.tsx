"use client";

import React, { useEffect, useRef } from "react";

export type ServiceShaderMode =
  | "silk"
  | "metaballs"
  | "interference"
  | "vortex"
  | "solar"
  | "ripple"
  | "velvet";

export interface ServiceShaderCanvasProps {
  mode: ServiceShaderMode;
  colors: [string, string, string];
  active?: boolean;
  className?: string;
}

function hexToVec3(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

const VERT = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG = `
  precision highp float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_res;
  uniform vec3 u_c1;
  uniform vec3 u_c2;
  uniform vec3 u_c3;
  uniform int u_mode;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.9 + vec2(1.4, 7.3);
      a *= 0.5;
    }
    return v;
  }

  // Smooth iOS-style glowing orb
  float softOrb(vec2 p, vec2 c, float radius) {
    float d = length(p - c) / radius;
    return exp(-d * d * 2.2);
  }

  void main() {
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 p = (v_uv - 0.5) * aspect * 2.0;
    float t = u_time * 0.28;

    // Soft base gradient inspired by iOS 17/18 dynamic wallpapers
    vec3 deepBase = mix(u_c1 * 0.85, u_c2 * 0.65, smoothstep(-1.1, 1.1, p.y * 0.7 + p.x * 0.3));
    vec3 col = deepBase;

    if (u_mode == 0) {
      // iOS Sonoma Silk Waves — sweeping translucent ribbons
      vec2 q = vec2(fbm(p * 0.9 + t * 0.3), fbm(p * 0.9 + vec2(4.1, 2.7) - t * 0.25));
      float wave1 = sin(p.x * 1.4 + p.y * 1.1 + q.x * 2.6 + t * 0.9);
      float wave2 = cos(p.y * 1.6 - p.x * 0.9 + q.y * 2.4 - t * 0.7);
      float ribbon1 = smoothstep(-0.35, 0.85, wave1);
      float ribbon2 = smoothstep(-0.2, 0.95, wave2);
      float sheen = pow(max(0.0, 0.5 + 0.5 * sin(q.x * 4.0 + wave1 * 1.5)), 3.0);
      col = mix(deepBase, u_c2, ribbon1 * 0.82);
      col = mix(col, u_c3, ribbon2 * 0.55);
      col += mix(u_c3, vec3(1.0), 0.5) * sheen * 0.28;
    } else if (u_mode == 1) {
      // iOS Breathing Mesh Orbs — silky floating color spheres
      float o1 = softOrb(p, vec2(sin(t * 0.9) * 0.55, cos(t * 0.7) * 0.45), 0.95);
      float o2 = softOrb(p, vec2(cos(t * 0.8 + 2.1) * 0.6, sin(t * 0.6 + 1.2) * 0.55), 0.85);
      float o3 = softOrb(p, vec2(sin(t * 0.5 + 4.0) * 0.4, cos(t * 0.95 + 3.2) * 0.4), 0.75);
      col = mix(deepBase, u_c2, clamp(o1 * 0.9 + o2 * 0.6, 0.0, 1.0));
      col = mix(col, u_c3, clamp(o3 * 0.85 + o1 * o2 * 0.4, 0.0, 1.0));
      col += vec3(1.0) * pow(o3, 2.5) * 0.16;
    } else if (u_mode == 2) {
      // iOS Iridescent Glass Petals — layered translucent arcs
      vec2 w = p + 0.25 * vec2(fbm(p * 1.1 + t * 0.2), fbm(p * 1.1 - t * 0.2));
      float d1 = length(w - vec2(-0.35, 0.25));
      float d2 = length(w - vec2(0.4, -0.3));
      float arc1 = smoothstep(0.95, 0.2, abs(d1 - 0.55 - 0.12 * sin(t)));
      float arc2 = smoothstep(0.9, 0.15, abs(d2 - 0.65 - 0.12 * cos(t * 0.8)));
      float glow = softOrb(p, vec2(0.0, 0.0), 1.1);
      col = mix(deepBase, u_c2, clamp(arc1 * 0.75 + glow * 0.35, 0.0, 1.0));
      col = mix(col, u_c3, clamp(arc2 * 0.78 + arc1 * arc2 * 0.3, 0.0, 1.0));
      col += mix(u_c3, vec3(1.0), 0.6) * pow(arc1 * arc2, 1.5) * 0.35;
    } else if (u_mode == 3) {
      // iOS 18 Halo Bloom — luminous radial breathing ring
      float r = length(p);
      float a = atan(p.y, p.x);
      float breath = 0.58 + 0.08 * sin(t * 1.4 + a * 2.0);
      float ring = exp(-pow((r - breath) * 3.4, 2.0));
      float mist = fbm(vec2(cos(a) * 1.2 + t * 0.25, sin(a) * 1.2 + r));
      float inner = softOrb(p, vec2(0.0, 0.0), 0.75);
      col = mix(deepBase, u_c2, clamp(inner * 0.75 + mist * 0.35, 0.0, 1.0));
      col = mix(col, u_c3, clamp(ring * 0.92, 0.0, 1.0));
      col += vec3(1.0) * ring * 0.18;
    } else if (u_mode == 4) {
      // iOS Sunset Glow — warm horizon gradient & soft lens bloom
      float horizon = smoothstep(-0.9, 0.85, p.y + 0.18 * sin(p.x * 1.6 + t));
      float sun = softOrb(p, vec2(sin(t * 0.6) * 0.35, 0.15 + cos(t * 0.5) * 0.12), 0.85);
      float haze = fbm(p * 1.1 + vec2(t * 0.2, 0.0));
      col = mix(u_c1, u_c2, horizon * 0.85 + haze * 0.2);
      col = mix(col, u_c3, clamp(sun * 0.95, 0.0, 1.0));
      col += vec3(1.0, 0.96, 0.9) * pow(sun, 2.2) * 0.22;
    } else if (u_mode == 5) {
      // iOS Liquid Pearls — smooth fluid caustics & pearlescent sheen
      vec2 q = p + 0.35 * vec2(sin(p.y * 1.8 + t), cos(p.x * 1.8 - t));
      float f = fbm(q * 1.25 + t * 0.25);
      float pearl = smoothstep(0.35, 0.78, f);
      float highlight = pow(smoothstep(0.55, 0.92, f), 2.4);
      col = mix(deepBase, u_c2, pearl * 0.85);
      col = mix(col, u_c3, highlight * 0.9);
      col += vec3(1.0) * pow(highlight, 2.0) * 0.2;
    } else {
      // iOS Velvet Aurora — soft vertical curtains of light
      float n = fbm(vec2(p.x * 1.3 + t * 0.25, p.y * 0.6 - t * 0.15));
      float curtain = smoothstep(0.2, 0.85, 0.5 + 0.5 * sin(p.x * 2.1 + n * 3.0 + t * 0.6));
      float glow = softOrb(p, vec2(0.0, -0.1), 1.15);
      col = mix(deepBase, u_c2, clamp(curtain * 0.78 + glow * 0.3, 0.0, 1.0));
      col = mix(col, u_c3, pow(curtain, 2.0) * 0.78);
      col += mix(u_c3, vec3(1.0), 0.4) * pow(curtain, 3.5) * 0.2;
    }

    // Ultra-fine dithering to prevent gradient banding (authentic iOS OLED smoothness)
    float dither = (hash(v_uv * u_res + fract(u_time)) - 0.5) * 0.015;
    float vig = 1.0 - smoothstep(0.65, 1.55, length(v_uv - 0.5) * 1.35);
    col = col * (0.88 + 0.16 * vig) + dither;
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

const MODE_MAP: Record<ServiceShaderMode, number> = {
  silk: 0,
  metaballs: 1,
  interference: 2,
  vortex: 3,
  solar: 4,
  ripple: 5,
  velvet: 6,
};

export function ServiceShaderCanvas({
  mode,
  colors,
  active = true,
  className = "",
}: ServiceShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_pos");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_res");
    const c1Loc = gl.getUniformLocation(program, "u_c1");
    const c2Loc = gl.getUniformLocation(program, "u_c2");
    const c3Loc = gl.getUniformLocation(program, "u_c3");
    const modeLoc = gl.getUniformLocation(program, "u_mode");

    const c1 = hexToVec3(colors[0]);
    const c2 = hexToVec3(colors[1]);
    const c3 = hexToVec3(colors[2]);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(canvas);

    let rafId = 0;
    const start = performance.now();

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      if (!visible || !activeRef.current) return;
      resize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(timeLoc, (now - start) * 0.001);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform3f(c1Loc, c1[0], c1[1], c1[2]);
      gl.uniform3f(c2Loc, c2[0], c2[1], c2[2]);
      gl.uniform3f(c3Loc, c3[0], c3[1], c3[2]);
      gl.uniform1i(modeLoc, MODE_MAP[mode]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [mode, colors]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
      style={{
        background: `linear-gradient(135deg, ${colors[0]} 0%, ${colors[1]} 55%, ${colors[2]} 100%)`,
      }}
    />
  );
}
