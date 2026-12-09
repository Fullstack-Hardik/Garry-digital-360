"use client";

import React, { useEffect, useRef } from "react";

export interface CloudAtlasProps {
  className?: string;
  style?: React.CSSProperties;
  /** Cloud coverage/bank thickness: 0 to 1 */
  coverage?: number;
  /** Cloud base density: 0 to 1 */
  density?: number;
  /** Cloud scale multiplier */
  scale?: number;
  /** Opacity of the cloud layer */
  opacity?: number;
  /** Sideways drift / wind speed */
  wind?: number;
  /** Rate at which puffs churn and billow */
  billow?: number;
  /** Overall animation speed */
  speed?: number;
  /** Resolution downscaling for peak 60fps performance (0.25 to 1.0) */
  resolution?: number;
  /** Pointer interaction where mouse pushes clouds */
  interactive?: boolean;
  /** Color tint for cloud illumination (default: sky blue to soft indigo) */
  skyColor?: [number, number, number];
  cloudColor?: [number, number, number];
}

const VS_SOURCE = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = (position + 1.0) * 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

// Procedural 3D fractional Brownian motion cloud shader with pointer wind impulse
const FS_SOURCE = `
precision highp float;
varying vec2 vUv;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uCoverage;
uniform float uDensity;
uniform float uScale;
uniform float uOpacity;
uniform float uWind;
uniform float uBillow;
uniform vec3 uSkyColor;
uniform vec3 uCloudColor;

// Hash functions
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// 2D Value Noise
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * u);

  float a = hash(i + vec2(0.0, 0.0));
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// 5-Octave Fractional Brownian Motion for soft billowing cumulus clouds
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  vec2 shift = vec2(100.0);
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.50));
  
  for (int i = 0; i < 5; ++i) {
    v += a * noise(p);
    p = rot * p * 2.05 + shift;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float aspect = uResolution.x / uResolution.y;
  vec2 p = uv;
  p.x *= aspect;

  // Pointer wind displacement: push clouds away smoothly from cursor
  vec2 m = uMouse;
  m.x *= aspect;
  float d = length(p - m);
  float mousePush = smoothstep(0.4, 0.0, d) * 0.18;
  vec2 pushDir = normalize(p - m + 0.0001) * mousePush;

  // Procedural wind drift & billow churn
  float t = uTime * 0.15;
  vec2 drift = vec2(t * uWind, t * 0.04);
  vec2 coord = (p * 2.2 * uScale) + drift + pushDir;

  // Multi-layered billow distortion
  vec2 q = vec2(fbm(coord + vec2(0.0, 0.0)), fbm(coord + vec2(5.2, 1.3)));
  vec2 r = vec2(fbm(coord + 3.0 * q + vec2(1.7, 9.2) + t * uBillow * 0.1),
                fbm(coord + 3.0 * q + vec2(8.3, 2.8) - t * uBillow * 0.08));

  float f = fbm(coord + 3.5 * r);

  // Soft density shaping
  float cloudDensity = smoothstep(1.0 - uCoverage, 1.15, f * uDensity * 1.5);
  
  // Sunlight diffusion rim lighting
  vec3 lightColor = vec3(1.0, 1.0, 1.0);
  vec3 baseColor = uCloudColor;
  vec3 col = mix(baseColor, lightColor, f * f);

  // Vertical atmospheric fade to seamlessly blend into container background
  float vertFade = smoothstep(0.0, 0.25, uv.y) * smoothstep(1.0, 0.75, uv.y);
  float alpha = cloudDensity * uOpacity * vertFade;

  gl_FragColor = vec4(col, alpha);
}
`;

export function CloudAtlas({
  className = "",
  style,
  coverage = 0.52,
  density = 0.65,
  scale = 1.0,
  opacity = 0.45,
  wind = 0.12,
  billow = 1.0,
  speed = 1.0,
  resolution = 0.45,
  interactive = true,
  skyColor = [0.94, 0.96, 1.0],
  cloudColor = [0.85, 0.89, 0.98],
}: CloudAtlasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; tx: number; ty: number }>({
    x: 0.5,
    y: 0.5,
    tx: 0.5,
    ty: 0.5,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      premultipliedAlpha: true,
    });
    if (!gl) return;

    // Compile shader helper
    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = createShader(gl.VERTEX_SHADER, VS_SOURCE);
    const fs = createShader(gl.FRAGMENT_SHADER, FS_SOURCE);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    // Quad geometry
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posAttr = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(posAttr);
    gl.vertexAttribPointer(posAttr, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uTimeLoc = gl.getUniformLocation(program, "uTime");
    const uResLoc = gl.getUniformLocation(program, "uResolution");
    const uMouseLoc = gl.getUniformLocation(program, "uMouse");
    const uCoverageLoc = gl.getUniformLocation(program, "uCoverage");
    const uDensityLoc = gl.getUniformLocation(program, "uDensity");
    const uScaleLoc = gl.getUniformLocation(program, "uScale");
    const uOpacityLoc = gl.getUniformLocation(program, "uOpacity");
    const uWindLoc = gl.getUniformLocation(program, "uWind");
    const uBillowLoc = gl.getUniformLocation(program, "uBillow");
    const uSkyColorLoc = gl.getUniformLocation(program, "uSkyColor");
    const uCloudColorLoc = gl.getUniformLocation(program, "uCloudColor");

    let animationId = 0;
    let startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2) * resolution;
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    // Mouse tracking for wind disturbance
    const onMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouseRef.current.tx = (e.clientX - rect.left) / rect.width;
        mouseRef.current.ty = 1.0 - (e.clientY - rect.top) / rect.height;
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Enable soft blending
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const render = (now: number) => {
      const elapsed = ((now - startTime) / 1000) * speed;

      // Smooth mouse follow interpolation
      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.08;
      m.y += (m.ty - m.y) * 0.08;

      gl.uniform1f(uTimeLoc, elapsed);
      gl.uniform2f(uResLoc, canvas.width, canvas.height);
      gl.uniform2f(uMouseLoc, m.x, m.y);
      gl.uniform1f(uCoverageLoc, coverage);
      gl.uniform1f(uDensityLoc, density);
      gl.uniform1f(uScaleLoc, scale);
      gl.uniform1f(uOpacityLoc, opacity);
      gl.uniform1f(uWindLoc, wind);
      gl.uniform1f(uBillowLoc, billow);
      gl.uniform3f(uSkyColorLoc, skyColor[0], skyColor[1], skyColor[2]);
      gl.uniform3f(uCloudColorLoc, cloudColor[0], cloudColor[1], cloudColor[2]);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [
    coverage,
    density,
    scale,
    opacity,
    wind,
    billow,
    speed,
    resolution,
    interactive,
    skyColor,
    cloudColor,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 h-full w-full pointer-events-none ${className}`}
      style={style}
    />
  );
}

export default CloudAtlas;

