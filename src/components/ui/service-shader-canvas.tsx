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

  // 3D Simplex-like gradient noise inspired by shadergradient.co
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // Sculptural 3D heightfield per ShaderGradient preset
  float heightField(vec2 p, float t, int mode) {
    if (mode == 0) {
      // waterPlane: silky sweeping 3D waves
      float n1 = snoise(vec3(p * 1.15, t * 0.32));
      float n2 = snoise(vec3(p * 2.1 + vec2(n1 * 0.65), t * 0.24));
      return n1 * 0.65 + n2 * 0.35;
    } else if (mode == 1) {
      // sphere: sculptural organic metaball folds
      float r = length(p);
      float n = snoise(vec3(p * 1.45, t * 0.35));
      float bulb = exp(-r * r * 0.9) * 0.85;
      return n * 0.6 + bulb;
    } else if (mode == 2) {
      // sphere + swirl: signature shadergradient.co 3D twist
      float a = atan(p.y, p.x);
      float r = length(p);
      vec2 rotP = vec2(p.x * cos(r * 0.8 + t * 0.2) - p.y * sin(r * 0.8 + t * 0.2),
                       p.x * sin(r * 0.8 + t * 0.2) + p.y * cos(r * 0.8 + t * 0.2));
      return snoise(vec3(rotP * 1.35 + vec2(sin(a) * 0.25), t * 0.3));
    } else if (mode == 3) {
      // waterPlane warm solar ridges
      float n = snoise(vec3(p.x * 1.2 + t * 0.18, p.y * 1.5 - t * 0.12, t * 0.28));
      return sin(p.y * 2.2 + n * 2.6) * 0.45 + n * 0.55;
    } else if (mode == 4) {
      // plane: crisp diagonal topographic cloth
      float n1 = snoise(vec3(p * 1.3, t * 0.26));
      float n2 = snoise(vec3(p * 2.5 - n1 * 0.5, t * 0.2));
      return n1 * 0.7 + n2 * 0.3;
    } else {
      // velvet waterPlane: deep flowing satin folds
      float n = snoise(vec3(p * 1.1, t * 0.25));
      return cos(p.x * 1.8 - p.y * 1.2 + n * 3.0) * 0.5 + n * 0.5;
    }
  }

  void main() {
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 p = (v_uv - 0.5) * aspect * 2.0;
    float t = u_time * 0.55;

    // Sample heightfield & compute 3D surface normal via finite differences
    float e = 0.015;
    float h  = heightField(p, t, u_mode);
    float hx = heightField(p + vec2(e, 0.0), t, u_mode);
    float hy = heightField(p + vec2(0.0, e), t, u_mode);
    vec3 N = normalize(vec3((h - hx) * 14.0, (h - hy) * 14.0, 1.0));

    // 3D Lighting (ShaderGradient.co lightType="3d" style)
    vec3 V = vec3(0.0, 0.0, 1.0);
    vec3 L1 = normalize(vec3(0.65, 0.75, 0.85));
    vec3 L2 = normalize(vec3(-0.7, -0.4, 0.6));
    vec3 H1 = normalize(L1 + V);

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    float spec = pow(max(dot(N, H1), 0.0), 26.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);

    // 3-stop smooth color blending driven by 3D height & normal orientation
    float mix1 = smoothstep(-0.65, 0.75, h + N.x * 0.28);
    float mix2 = smoothstep(-0.2, 0.95, diff1 * 0.65 + h * 0.55 + N.y * 0.2);
    vec3 baseCol = mix(u_c1, u_c2, mix1);
    baseCol = mix(baseCol, u_c3, mix2 * 0.85);

    // Apply 3D shading + glossy specular + Fresnel rim
    vec3 col = baseCol * (0.68 + 0.42 * diff1 + 0.18 * diff2);
    col += mix(u_c3, vec3(1.0), 0.55) * spec * 0.42;
    col += mix(u_c2, u_c3, 0.5) * fresnel * 0.28;

    // Signature ShaderGradient subtle film grain
    float grain = (hash(v_uv * u_res + fract(u_time)) - 0.5) * 0.032;
    col = clamp(col + grain, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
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
      const dpr = Math.min(window.devicePixelRatio || 1, 1.15);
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
