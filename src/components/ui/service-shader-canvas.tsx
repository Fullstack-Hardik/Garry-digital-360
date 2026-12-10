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
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 p = (v_uv - 0.5) * aspect * 2.0;
    float t = u_time * 0.42;
    vec3 col = u_c1;

    if (u_mode == 0) {
      // Domain-warped liquid silk with iridescent specular ridges
      vec2 q = vec2(fbm(p * 1.4 + t * 0.35), fbm(p * 1.4 + vec2(5.2, 1.3) - t * 0.28));
      vec2 r = vec2(fbm(p * 1.8 + 2.2 * q + vec2(1.7, 9.2) + t * 0.22), fbm(p * 1.8 + 2.2 * q + vec2(8.3, 2.8) - t * 0.18));
      float f = fbm(p * 1.5 + 1.8 * r);
      float ridge = pow(smoothstep(0.32, 0.85, f), 1.6);
      float spec = pow(max(0.0, sin(r.x * 6.0 + r.y * 4.0 + t)), 4.0);
      col = mix(u_c1, u_c2, smoothstep(0.18, 0.78, f));
      col = mix(col, u_c3, ridge * 0.88);
      col += mix(u_c2, vec3(1.0), 0.45) * spec * 0.22;
    } else if (u_mode == 1) {
      // Luminous glass metaballs with soft chromatic halo
      float field = 0.0;
      float halo = 0.0;
      for (int i = 0; i < 6; i++) {
        float fi = float(i);
        vec2 center = vec2(
          sin(t * (0.48 + fi * 0.11) + fi * 1.65) * 0.68,
          cos(t * (0.39 + fi * 0.09) + fi * 2.15) * 0.72
        );
        float d = length(p - center);
        field += 0.15 / (d + 0.14);
        halo += exp(-d * 3.1) * 0.35;
      }
      float warp = fbm(p * 2.2 + t * 0.25) * 0.25;
      float core = smoothstep(1.05, 2.45, field + warp);
      float rim = smoothstep(0.75, 1.35, field) - smoothstep(1.35, 2.1, field);
      col = mix(u_c1, u_c2, clamp(field * 0.38 + halo * 0.4, 0.0, 1.0));
      col = mix(col, u_c3, core * 0.92);
      col += mix(u_c3, vec3(1.0), 0.35) * rim * 0.45;
    } else if (u_mode == 2) {
      // Refracted caustic wave interference
      vec2 w = p + 0.22 * vec2(sin(p.y * 3.0 + t), cos(p.x * 3.0 - t));
      float w1 = sin(length(w - vec2(-0.55, 0.35)) * 7.5 - t * 1.9);
      float w2 = sin(length(w - vec2(0.55, -0.35)) * 7.5 - t * 1.5);
      float w3 = fbm(w * 2.4 + t * 0.3) * 2.0 - 1.0;
      float m = (w1 + w2 + w3 * 0.85) / 2.85;
      float caustic = pow(max(0.0, 1.0 - abs(m) * 2.2), 3.0);
      col = mix(u_c1, u_c2, smoothstep(-0.6, 0.65, m));
      col = mix(col, u_c3, caustic * 0.85 + pow(max(0.0, m), 2.0) * 0.45);
    } else if (u_mode == 3) {
      // 360° spherical portal vortex with depth rings
      float r = length(p);
      float a = atan(p.y, p.x);
      float n = fbm(vec2(r * 3.0 - t * 0.6, a * 1.5 + t * 0.3));
      float spiral = 0.5 + 0.5 * sin(a * 3.0 + r * 5.0 - t * 1.5 + n * 2.2);
      float ring = exp(-abs(r - 0.54 - 0.09 * sin(a * 3.0 + t * 1.2)) * 6.5);
      float innerGlow = exp(-r * 2.1);
      col = mix(u_c1, u_c2, smoothstep(0.15, 0.85, spiral * 0.7 + n * 0.4));
      col = mix(col, u_c3, clamp(ring * 0.9 + innerGlow * 0.55, 0.0, 1.0));
      col += vec3(1.0) * ring * 0.16;
    } else if (u_mode == 4) {
      // Radiant solar aura with volumetric rays
      float r = length(p);
      float a = atan(p.y, p.x);
      float turb = fbm(vec2(cos(a) * 2.0 + t * 0.3, sin(a) * 2.0 + r * 1.6));
      float rays = 0.5 + 0.5 * sin(a * 6.0 + turb * 3.5 - t * 0.9);
      float core = exp(-r * 1.55);
      col = mix(u_c1, u_c2, clamp(core * 1.15 + turb * 0.25, 0.0, 1.0));
      col += u_c3 * (rays * core * 0.95 + exp(-r * 2.8) * 0.45);
    } else if (u_mode == 5) {
      // Silk-smooth concentric glass ripples
      float r = length(p);
      float n = fbm(p * 2.0 + t * 0.2);
      float wave = sin(r * 10.5 - t * 2.0 + n * 2.4);
      float band = smoothstep(-0.15, 0.92, wave);
      col = mix(u_c1, u_c2, clamp(1.0 - r * 0.48 + n * 0.18, 0.0, 1.0));
      col = mix(col, u_c3, band * 0.72 * exp(-r * 0.35));
    } else {
      // Velvet aurora light folds
      float n = fbm(p * 1.6 + vec2(t * 0.2, -t * 0.15));
      float fold = sin(p.x * 2.8 + sin(p.y * 2.1 + t * 0.8) * 1.3 + n * 2.5 - t * 0.65);
      float highlight = pow(0.5 + 0.5 * fold, 2.2);
      float mist = 0.5 + 0.5 * cos(p.y * 2.4 - p.x * 1.3 + t * 0.5 + n);
      col = mix(u_c1, u_c2, smoothstep(0.1, 0.9, mist * 0.85));
      col = mix(col, u_c3, highlight * 0.86);
    }

    // Subtle film grain + soft vignette for depth
    float grain = (hash(v_uv * u_res + fract(u_time)) - 0.5) * 0.025;
    float vig = 1.0 - smoothstep(0.55, 1.5, length(v_uv - 0.5) * 1.42);
    col = col * (0.82 + 0.24 * vig) + grain;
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
