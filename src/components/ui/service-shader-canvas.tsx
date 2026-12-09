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

  void main() {
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 p = (v_uv - 0.5) * aspect * 2.0;
    float t = u_time * 0.55;
    vec3 col = u_c1;

    if (u_mode == 0) {
      // Liquid silk ribbons
      vec2 q = p;
      for (int i = 1; i <= 4; i++) {
        float fi = float(i);
        q.x += 0.35 / fi * sin(fi * 2.2 * q.y + t * (0.6 + fi * 0.1));
        q.y += 0.35 / fi * cos(fi * 2.0 * q.x - t * (0.5 + fi * 0.12));
      }
      float sheen = 0.5 + 0.5 * sin(q.x * 2.4 + q.y * 1.8);
      col = mix(u_c1, u_c2, smoothstep(0.15, 0.85, sheen));
      col = mix(col, u_c3, pow(sheen, 3.0) * 0.85);
    } else if (u_mode == 1) {
      // Organic glowing metaballs
      float field = 0.0;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        vec2 center = vec2(
          sin(t * (0.5 + fi * 0.13) + fi * 1.7) * 0.65,
          cos(t * (0.42 + fi * 0.11) + fi * 2.3) * 0.7
        );
        field += 0.16 / (length(p - center) + 0.18);
      }
      float glow = smoothstep(0.9, 2.3, field);
      col = mix(u_c1, u_c2, clamp(field * 0.42, 0.0, 1.0));
      col = mix(col, u_c3, glow * 0.9);
    } else if (u_mode == 2) {
      // Harmonic wave interference
      float w1 = sin(length(p - vec2(-0.5, 0.3)) * 8.0 - t * 1.6);
      float w2 = sin(length(p - vec2(0.55, -0.35)) * 8.0 - t * 1.3);
      float w3 = sin((p.x + p.y) * 5.0 + t);
      float m = (w1 + w2 + w3) / 3.0;
      col = mix(u_c1, u_c2, 0.5 + 0.5 * m);
      col += u_c3 * pow(max(0.0, m), 2.2) * 0.85;
    } else if (u_mode == 3) {
      // 360° spherical horizon vortex
      float r = length(p);
      float a = atan(p.y, p.x);
      float spiral = sin(a * 4.0 + r * 5.5 - t * 1.6) * 0.5 + 0.5;
      float ring = exp(-abs(r - 0.58 - 0.1 * sin(a * 3.0 + t)) * 5.0);
      col = mix(u_c1, u_c2, spiral * 0.75);
      col = mix(col, u_c3, clamp(ring + spiral * 0.25, 0.0, 1.0));
    } else if (u_mode == 4) {
      // Radiant solar corona
      float r = length(p);
      float a = atan(p.y, p.x);
      float rays = 0.5 + 0.5 * sin(a * 7.0 + sin(r * 4.0 - t) * 2.0 + t * 0.8);
      float core = exp(-r * 1.7);
      col = mix(u_c1, u_c2, clamp(core * 1.15, 0.0, 1.0));
      col += u_c3 * (rays * core * 0.95 + exp(-r * 3.2) * 0.4);
    } else if (u_mode == 5) {
      // Concentric glass ripples
      float r = length(p);
      float wave = sin(r * 12.0 - t * 2.1 + sin(p.x * 3.0) * 0.8);
      float band = smoothstep(-0.2, 0.9, wave);
      col = mix(u_c1, u_c2, clamp(1.0 - r * 0.55, 0.0, 1.0));
      col = mix(col, u_c3, band * 0.65 * exp(-r * 0.45));
    } else {
      // Velvet diagonal light folds
      float fold = sin(p.x * 3.2 + sin(p.y * 2.4 + t * 0.9) * 1.4 - t * 0.7);
      float highlight = pow(0.5 + 0.5 * fold, 2.4);
      float mist = 0.5 + 0.5 * cos(p.y * 2.8 - p.x * 1.5 + t * 0.6);
      col = mix(u_c1, u_c2, mist * 0.85);
      col = mix(col, u_c3, highlight * 0.8);
    }

    float vig = 1.0 - smoothstep(0.5, 1.45, length(v_uv - 0.5) * 1.45);
    col *= 0.8 + 0.25 * vig;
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
