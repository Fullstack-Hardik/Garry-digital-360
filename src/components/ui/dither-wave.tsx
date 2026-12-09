"use client";

import React, { useEffect, useRef } from "react";

export interface DitherWaveProps {
  colors?: [string, string, string];
  pixelSize?: number;
  speed?: number;
  waveScale?: number;
  mouseInteraction?: boolean;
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
  uniform vec2 u_mouse;
  uniform float u_pixel;
  uniform float u_scale;
  uniform vec3 u_c0;
  uniform vec3 u_c1;
  uniform vec3 u_c2;

  float bayer4(vec2 p) {
    int x = int(mod(p.x, 4.0));
    int y = int(mod(p.y, 4.0));
    int idx = x + y * 4;
    if (idx == 0) return 0.0 / 16.0;
    if (idx == 1) return 8.0 / 16.0;
    if (idx == 2) return 2.0 / 16.0;
    if (idx == 3) return 10.0 / 16.0;
    if (idx == 4) return 12.0 / 16.0;
    if (idx == 5) return 4.0 / 16.0;
    if (idx == 6) return 14.0 / 16.0;
    if (idx == 7) return 6.0 / 16.0;
    if (idx == 8) return 3.0 / 16.0;
    if (idx == 9) return 11.0 / 16.0;
    if (idx == 10) return 1.0 / 16.0;
    if (idx == 11) return 9.0 / 16.0;
    if (idx == 12) return 15.0 / 16.0;
    if (idx == 13) return 7.0 / 16.0;
    if (idx == 14) return 13.0 / 16.0;
    return 5.0 / 16.0;
  }

  void main() {
    vec2 pxCoord = floor(gl_FragCoord.xy / max(u_pixel, 1.0));
    vec2 uv = (pxCoord * max(u_pixel, 1.0)) / max(u_res, vec2(1.0));
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * u_scale;

    float t = u_time;
    float md = length((uv - u_mouse) * vec2(aspect, 1.0));
    float ripple = sin(md * 18.0 - t * 4.0) * exp(-md * 3.5) * 0.22;

    float w1 = sin(p.x * 2.4 + t * 0.9 + sin(p.y * 1.8 - t * 0.5) * 0.8);
    float w2 = cos(p.y * 3.1 - t * 0.7 + sin(p.x * 2.1 + t * 0.6) * 0.7);
    float w3 = sin((p.x + p.y) * 2.2 - t * 0.85);
    float field = (w1 * 0.42 + w2 * 0.35 + w3 * 0.23) * 0.5 + 0.5 + ripple;
    field = clamp(field, 0.0, 1.0);

    // Subtle vertical horizon falloff so top & bottom stay atmospheric
    float edgeFade = 1.0 - smoothstep(0.3, 0.95, abs(uv.y - 0.5) * 1.35);
    field *= 0.62 + 0.48 * edgeFade;

    // Retro ordered Bayer dithering across 3 tonal bands
    float threshold = bayer4(pxCoord) - 0.5;
    float quantized = clamp(field + threshold * 0.28, 0.0, 1.0);

    vec3 col;
    if (quantized < 0.48) {
      col = mix(u_c0, u_c1, smoothstep(0.08, 0.48, quantized));
    } else {
      col = mix(u_c1, u_c2, smoothstep(0.48, 0.92, quantized));
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function DitherWave({
  colors = ["#040714", "#1d4ed8", "#38bdf8"],
  pixelSize = 3,
  speed = 0.75,
  waveScale = 1.35,
  mouseInteraction = true,
  className = "",
}: DitherWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, "a_pos");
    const timeLoc = gl.getUniformLocation(prog, "u_time");
    const resLoc = gl.getUniformLocation(prog, "u_res");
    const mouseLoc = gl.getUniformLocation(prog, "u_mouse");
    const pixelLoc = gl.getUniformLocation(prog, "u_pixel");
    const scaleLoc = gl.getUniformLocation(prog, "u_scale");
    const c0Loc = gl.getUniformLocation(prog, "u_c0");
    const c1Loc = gl.getUniformLocation(prog, "u_c1");
    const c2Loc = gl.getUniformLocation(prog, "u_c2");

    const c0 = hexToVec3(colors[0]);
    const c1 = hexToVec3(colors[1]);
    const c2 = hexToVec3(colors[2]);

    const mouse = { x: 0.5, y: 0.5 };
    const onMove = (e: PointerEvent) => {
      if (!mouseInteraction) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / Math.max(1, rect.width);
      mouse.y = 1 - (e.clientY - rect.top) / Math.max(1, rect.height);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = () => {
      const w = Math.max(1, Math.floor(canvas.clientWidth));
      const h = Math.max(1, Math.floor(canvas.clientHeight));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rafId = 0;
    let lastDraw = 0;
    const start = performance.now();

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (now - lastDraw < 33) return;
      lastDraw = now;
      resize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(timeLoc, (now - start) * 0.001 * speed);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform2f(mouseLoc, mouse.x, mouse.y);
      gl.uniform1f(pixelLoc, pixelSize);
      gl.uniform1f(scaleLoc, waveScale);
      gl.uniform3f(c0Loc, c0[0], c0[1], c0[2]);
      gl.uniform3f(c1Loc, c1[0], c1[1], c1[2]);
      gl.uniform3f(c2Loc, c2[0], c2[1], c2[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [colors, pixelSize, speed, waveScale, mouseInteraction]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
      style={{ background: colors[0] }}
    />
  );
}

export default DitherWave;
