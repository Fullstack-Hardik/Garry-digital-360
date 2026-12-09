"use client";

import React, { useEffect, useRef } from "react";

export type ShaderVariant =
  | "aurora"
  | "plasma"
  | "caustics"
  | "nebula"
  | "topography"
  | "prism";

export interface ShaderThumbnailProps {
  variant?: ShaderVariant;
  colors?: [string, string, string];
  seed?: number;
  className?: string;
}

const DEFAULT_PALETTES: Record<ShaderVariant, [string, string, string]> = {
  aurora: ["#0f172a", "#2563eb", "#38bdf8"],
  plasma: ["#1e1b4b", "#7c3aed", "#ec4899"],
  caustics: ["#042f2e", "#0d9488", "#5eead4"],
  nebula: ["#090d16", "#4f46e5", "#c084fc"],
  topography: ["#18181b", "#ea580c", "#fbbf24"],
  prism: ["#0c0a09", "#0284c7", "#a5f3fc"],
};

function hexToVec3(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0");
  const num = parseInt(full, 16);
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;

  uniform float u_time;
  uniform vec2 u_res;
  uniform vec3 u_c1;
  uniform vec3 u_c2;
  uniform vec3 u_c3;
  uniform float u_seed;
  uniform int u_mode;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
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
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 uv = (v_uv - 0.5) * aspect;
    float t = u_time * 0.45 + u_seed * 7.13;
    vec3 col = u_c1;

    if (u_mode == 0) {
      // Aurora: silky domain-warped ribbons
      vec2 q = vec2(fbm(uv * 2.1 + t * 0.25), fbm(uv * 2.1 + vec2(5.2, 1.3) - t * 0.2));
      float f = fbm(uv * 2.6 + 2.2 * q + t * 0.12);
      float ribbon = smoothstep(0.25, 0.85, f);
      col = mix(u_c1, u_c2, ribbon);
      col = mix(col, u_c3, smoothstep(0.55, 0.98, f + 0.15 * sin(uv.x * 3.0 + t)));
    } else if (u_mode == 1) {
      // Plasma: iridescent fluid waves
      vec2 p = uv * 3.2;
      float v = sin(p.x + t) + sin(p.y * 1.4 - t * 0.8) + sin((p.x + p.y) * 1.2 + t * 0.6);
      v += 1.5 * sin(length(p) * 2.2 - t * 1.1);
      float m = 0.5 + 0.5 * sin(v * 0.9);
      float n = 0.5 + 0.5 * cos(v * 1.3 + 1.4);
      col = mix(u_c1, u_c2, m);
      col = mix(col, u_c3, pow(n, 1.6));
    } else if (u_mode == 2) {
      // Caustics: shimmering refractive light mesh
      vec2 p = uv * 3.6;
      float c = 0.0;
      for (int i = 0; i < 3; i++) {
        float fi = float(i) + 1.0;
        vec2 q = p + vec2(sin(t * 0.6 * fi + p.y * 1.7), cos(t * 0.5 * fi + p.x * 1.5)) * 0.65;
        c += abs(sin(q.x * 2.0) + cos(q.y * 2.0));
      }
      float glow = pow(clamp(1.15 - c * 0.28, 0.0, 1.0), 2.2);
      col = mix(u_c1, u_c2, clamp(c * 0.22, 0.0, 1.0));
      col += u_c3 * glow * 1.15;
    } else if (u_mode == 3) {
      // Nebula: volumetric clouds + soft radial core
      float d = length(uv);
      float n1 = fbm(uv * 2.4 + vec2(t * 0.15, -t * 0.1));
      float n2 = fbm(uv * 4.5 - vec2(t * 0.2, t * 0.18) + n1);
      float core = exp(-d * 2.2);
      col = mix(u_c1, u_c2, smoothstep(0.2, 0.85, n1));
      col = mix(col, u_c3, smoothstep(0.35, 0.9, n2) * 0.85 + core * 0.4);
    } else if (u_mode == 4) {
      // Topography: luminous flowing contour waves
      float n = fbm(uv * 2.2 + vec2(t * 0.14, t * 0.09));
      float lines = abs(fract(n * 9.0 - t * 0.12) - 0.5);
      float contour = 1.0 - smoothstep(0.02, 0.14, lines);
      col = mix(u_c1, u_c2, smoothstep(0.15, 0.85, n));
      col = mix(col, u_c3, contour * 0.9);
    } else {
      // Prism: angular chromatic light fold
      float angle = atan(uv.y, uv.x);
      float r = length(uv);
      float wave = sin(r * 6.0 - t * 1.1 + sin(angle * 3.0 + t * 0.6) * 1.4);
      float f = fbm(uv * 2.8 + t * 0.2);
      col = mix(u_c1, u_c2, 0.5 + 0.5 * wave);
      col = mix(col, u_c3, smoothstep(0.3, 0.9, f) * (0.55 + 0.45 * cos(angle + t)));
    }

    // Subtle film vignette + highlight sheen
    float vig = 1.0 - smoothstep(0.45, 1.25, length(v_uv - 0.5) * 1.35);
    col *= 0.82 + 0.25 * vig;
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

const VARIANT_MODE: Record<ShaderVariant, number> = {
  aurora: 0,
  plasma: 1,
  caustics: 2,
  nebula: 3,
  topography: 4,
  prism: 5,
};

export function ShaderThumbnail({
  variant = "aurora",
  colors,
  seed = 1,
  className = "",
}: ShaderThumbnailProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const palette = colors ?? DEFAULT_PALETTES[variant];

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

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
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

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_res");
    const c1Loc = gl.getUniformLocation(program, "u_c1");
    const c2Loc = gl.getUniformLocation(program, "u_c2");
    const c3Loc = gl.getUniformLocation(program, "u_c3");
    const seedLoc = gl.getUniformLocation(program, "u_seed");
    const modeLoc = gl.getUniformLocation(program, "u_mode");

    const c1 = hexToVec3(palette[0]);
    const c2 = hexToVec3(palette[1]);
    const c3 = hexToVec3(palette[2]);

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

    let rafId = 0;
    let visible = true;
    const start = performance.now();

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!visible) return;
      resize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(timeLoc, (now - start) * 0.001);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform3f(c1Loc, c1[0], c1[1], c1[2]);
      gl.uniform3f(c2Loc, c2[0], c2[1], c2[2]);
      gl.uniform3f(c3Loc, c3[0], c3[1], c3[2]);
      gl.uniform1f(seedLoc, seed);
      gl.uniform1i(modeLoc, VARIANT_MODE[variant]);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [variant, palette, seed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
      style={{
        background: `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 55%, ${palette[2]} 100%)`,
      }}
    />
  );
}
