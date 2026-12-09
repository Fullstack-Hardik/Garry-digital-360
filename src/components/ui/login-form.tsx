"use client";

import React, { useEffect, useRef, useState } from "react";
import { User, Lock, ArrowRight } from "lucide-react";

// Vertex shader source code
const vertexSmokeySource = `
  attribute vec4 a_position;
  void main() {
    gl_Position = a_position;
  }
`;

// Fragment shader source code for the smokey background effect
const fragmentSmokeySource = `
precision mediump float;

uniform vec2 iResolution;
uniform float iTime;
uniform vec2 iMouse;
uniform vec3 u_color;

void mainImage(out vec4 fragColor, in vec2 fragCoord){
    vec2 uv = fragCoord / iResolution;
    vec2 centeredUV = (2.0 * fragCoord - iResolution.xy) / min(iResolution.x, iResolution.y);

    float time = iTime * 0.5;

    // Normalize mouse input (0.0 - 1.0) and remap to -1.0 ~ 1.0
    vec2 mouse = iMouse / iResolution;
    vec2 rippleCenter = 2.0 * mouse - 1.0;

    vec2 distortion = centeredUV;
    // Apply distortion for a wavy, smokey effect
    for (float i = 1.0; i < 8.0; i++) {
        distortion.x += 0.5 / i * cos(i * 2.0 * distortion.y + time + rippleCenter.x * 3.1415);
        distortion.y += 0.5 / i * cos(i * 2.0 * distortion.x + time + rippleCenter.y * 3.1415);
    }

    // Create a glowing wave pattern
    float wave = abs(sin(distortion.x + distortion.y + time));
    float glow = smoothstep(0.9, 0.2, wave);

    fragColor = vec4(u_color * glow, 1.0);
}

void main() {
    mainImage(gl_FragColor, gl_FragCoord.xy);
}
`;

// Fragment shader source code for translucent plasma rays (alpha blended so clouds behind remain visible)
const fragmentPlasmaRaysSource = `
precision mediump float;

uniform vec2 iResolution;
uniform float iTime;
uniform vec2 iMouse;

void main() {
    vec2 p = (2.0 * gl_FragCoord.xy - iResolution.xy) / min(iResolution.x, iResolution.y);
    vec2 mouse = (2.0 * iMouse / iResolution) - 1.0;

    vec2 origin = vec2(-0.32 + mouse.x * 0.18, 0.72 + mouse.y * 0.12);
    vec2 d = p - origin;
    float angle = atan(d.y, d.x);
    float dist = length(d);

    float t = iTime * 0.42;

    float ray1 = pow(max(0.0, sin(angle * 7.0 + t * 1.1 + sin(dist * 3.2 - t))), 3.0);
    float ray2 = pow(max(0.0, cos(angle * 11.0 - t * 0.8 + cos(dist * 4.5 + t))), 4.0);
    float ray3 = pow(max(0.0, sin(angle * 4.0 + t * 0.6)), 2.5);

    float plasma = 0.5 + 0.5 * sin(p.x * 3.2 + t + sin(p.y * 2.4 - t * 0.7));
    float beams = (ray1 * 0.58 + ray2 * 0.48 + ray3 * 0.36) * exp(-dist * 0.52);

    vec3 cyan = vec3(0.24, 0.82, 1.0);
    vec3 indigo = vec3(0.42, 0.38, 1.0);
    vec3 violet = vec3(0.76, 0.38, 0.98);

    vec3 col = mix(indigo, cyan, plasma);
    col = mix(col, violet, ray2 * 0.65);

    float alpha = clamp(beams * 0.58 + 0.08 * exp(-dist * 0.8), 0.0, 0.52);
    gl_FragColor = vec4(col * alpha, alpha);
}
`;

type BlurSize = "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";

interface SmokeyBackgroundProps {
  backdropBlurAmount?: string;
  color?: string;
  className?: string;
}

const blurClassMap: Record<BlurSize, string> = {
  none: "backdrop-blur-none",
  sm: "backdrop-blur-sm",
  md: "backdrop-blur-md",
  lg: "backdrop-blur-lg",
  xl: "backdrop-blur-xl",
  "2xl": "backdrop-blur-2xl",
  "3xl": "backdrop-blur-3xl",
};

/**
 * Interactive WebGL shader background rendering a smokey wave pattern.
 */
export function SmokeyBackground({
  backdropBlurAmount = "sm",
  color = "#1E40AF",
  className = "",
}: SmokeyBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, hovering: false });

  const hexToRgb = (hex: string): [number, number, number] => {
    const clean = hex.replace("#", "");
    const r = parseInt(clean.substring(0, 2), 16) / 255;
    const g = parseInt(clean.substring(2, 4), 16) / 255;
    const b = parseInt(clean.substring(4, 6), 16) / 255;
    return [isNaN(r) ? 0.12 : r, isNaN(g) ? 0.25 : g, isNaN(b) ? 0.69 : b];
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl");
    if (!gl) return;

    const compileShader = (type: number, source: string): WebGLShader | null => {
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

    const vertexShader = compileShader(gl.VERTEX_SHADER, vertexSmokeySource);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentSmokeySource);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const iResolutionLocation = gl.getUniformLocation(program, "iResolution");
    const iTimeLocation = gl.getUniformLocation(program, "iTime");
    const iMouseLocation = gl.getUniformLocation(program, "iMouse");
    const uColorLocation = gl.getUniformLocation(program, "u_color");

    const startTime = Date.now();
    const [r, g, b] = hexToRgb(color);
    gl.uniform3f(uColorLocation, r, g, b);

    let raf = 0;
    const render = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      gl.viewport(0, 0, width, height);

      const currentTime = (Date.now() - startTime) / 1000;
      const { x, y, hovering } = mouseRef.current;

      gl.uniform2f(iResolutionLocation, width, height);
      gl.uniform1f(iTimeLocation, currentTime);
      gl.uniform2f(iMouseLocation, hovering ? x : width / 2, hovering ? height - y : height / 2);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      raf = requestAnimationFrame(render);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = event.clientX - rect.left;
      mouseRef.current.y = event.clientY - rect.top;
    };
    const handleMouseEnter = () => {
      mouseRef.current.hovering = true;
    };
    const handleMouseLeave = () => {
      mouseRef.current.hovering = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseenter", handleMouseEnter);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    render();

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseenter", handleMouseEnter);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.deleteBuffer(positionBuffer);
    };
  }, [color]);

  const finalBlurClass = blurClassMap[backdropBlurAmount as BlurSize] || blurClassMap["sm"];

  return (
    <div className={`absolute inset-0 w-full h-full overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className={`absolute inset-0 ${finalBlurClass}`} />
    </div>
  );
}

/**
 * Translucent WebGL plasma rays layer — allows clouds behind the form to show cleanly.
 */
export function PlasmaRaysBackground({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, hovering: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
    if (!gl) return;

    const compileShader = (type: number, source: string): WebGLShader | null => {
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

    const vertexShader = compileShader(gl.VERTEX_SHADER, vertexSmokeySource);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentPlasmaRaysSource);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);
    gl.clearColor(0, 0, 0, 0);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const iResolutionLocation = gl.getUniformLocation(program, "iResolution");
    const iTimeLocation = gl.getUniformLocation(program, "iTime");
    const iMouseLocation = gl.getUniformLocation(program, "iMouse");

    const startTime = Date.now();
    let raf = 0;

    const render = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const currentTime = (Date.now() - startTime) / 1000;
      const { x, y, hovering } = mouseRef.current;

      gl.uniform2f(iResolutionLocation, width, height);
      gl.uniform1f(iTimeLocation, currentTime);
      gl.uniform2f(iMouseLocation, hovering ? x : width * 0.5, hovering ? height - y : height * 0.5);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      raf = requestAnimationFrame(render);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = event.clientX - rect.left;
      mouseRef.current.y = event.clientY - rect.top;
    };
    const handleMouseEnter = () => {
      mouseRef.current.hovering = true;
    };
    const handleMouseLeave = () => {
      mouseRef.current.hovering = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseenter", handleMouseEnter);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    render();

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseenter", handleMouseEnter);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.deleteBuffer(positionBuffer);
    };
  }, []);

  return (
    <div className={`pointer-events-none absolute inset-0 w-full h-full overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}

/**
 * Glassmorphism login form component with animated floating labels.
 */
export function LoginForm() {
  return (
    <div className="w-full max-w-sm p-8 space-y-6 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
        <p className="mt-2 text-sm text-gray-300">Sign in to continue</p>
      </div>
      <form className="space-y-8">
        <div className="relative z-0">
          <input
            type="email"
            id="floating_email"
            className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-500 peer"
            placeholder=" "
            required
          />
          <label
            htmlFor="floating_email"
            className="absolute text-sm text-gray-300 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-blue-400 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            <User className="inline-block mr-2 -mt-1" size={16} />
            Email Address
          </label>
        </div>
        <div className="relative z-0">
          <input
            type="password"
            id="floating_password"
            className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-500 peer"
            placeholder=" "
            required
          />
          <label
            htmlFor="floating_password"
            className="absolute text-sm text-gray-300 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-blue-400 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            <Lock className="inline-block mr-2 -mt-1" size={16} />
            Password
          </label>
        </div>

        <div className="flex items-center justify-between">
          <a href="#" className="text-xs text-gray-300 hover:text-white transition">
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          className="group w-full flex items-center justify-center py-3 px-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 transition-all duration-300"
        >
          Sign In
          <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </div>
  );
}

export interface WhatsAppContactFormProps {
  whatsappNumber?: string;
}

const EYE_CLOSE_CSS = `
@keyframes gd-eye-blink {
  0%, 84% { transform: scaleY(0); }
  91% { transform: scaleY(1); }
  100% { transform: scaleY(0); }
}
.gd-eyelid-top {
  transform-origin: top center;
  animation: gd-eye-blink 7.5s cubic-bezier(0.45, 0, 0.25, 1) infinite;
}
.gd-eyelid-bottom {
  transform-origin: bottom center;
  animation: gd-eye-blink 7.5s cubic-bezier(0.45, 0, 0.25, 1) infinite;
}
.gd-eyelid-closed {
  animation: none !important;
  transform: scaleY(1) !important;
  transition: transform 0.7s cubic-bezier(0.45, 0, 0.25, 1);
}
@media (prefers-reduced-motion: reduce) {
  .gd-eyelid-top, .gd-eyelid-bottom {
    animation: none;
    transform: scaleY(0);
  }
}
`;

/**
 * Translucent glassmorphic WhatsApp inquiry form with plasma ray shader inside,
 * detailed project fields, and a single eyelid-close ("eyes close") animation.
 */
export function WhatsAppContactForm({ whatsappNumber = "919740044911" }: WhatsAppContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("Website Development & Custom Software");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("₹15,000 – ₹40,000");
  const [timeline, setTimeline] = useState("2–4 Weeks");
  const [details, setDetails] = useState("");
  const [eyesClosed, setEyesClosed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const lines = [
      `Hello Garry Digital 360! New Project Brief:`,
      ``,
      `*Name:* ${name.trim()}`,
      `*Phone / WhatsApp:* ${phone.trim()}`,
      email.trim() ? `*Email:* ${email.trim()}` : null,
      `*Service / Reason:* ${reason}`,
      company.trim() ? `*Business / Brand:* ${company.trim()}` : null,
      location.trim() ? `*City / Location:* ${location.trim()}` : null,
      budget ? `*Estimated Budget:* ${budget}` : null,
      timeline ? `*Preferred Timeline:* ${timeline}` : null,
      details.trim() ? `*Requirements:* ${details.trim()}` : null,
    ].filter(Boolean);

    setEyesClosed(true);
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-[0_24px_80px_-20px_rgba(15,23,42,0.22)] border border-white/50 bg-slate-950/30 backdrop-blur-2xl">
      <style>{EYE_CLOSE_CSS}</style>

      {/* Translucent Plasma Rays Shader inside the glass form */}
      <PlasmaRaysBackground className="opacity-95" />

      {/* Subtle frosted layer so clouds behind remain visible while keeping text crisp */}
      <div className="relative z-10 p-7 sm:p-11 bg-slate-950/25">
        <div className="text-left mb-8 border-b border-white/15 pb-5">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-200/90 mb-2">
            Direct Consultation · WhatsApp Brief
          </p>
          <h2 className="font-changa text-3xl sm:text-4xl font-normal tracking-wide text-white">
            Tell Us About Your Project
          </h2>
          <p className="mt-1.5 text-sm text-slate-100/85 max-w-xl">
            Fill in your project requirements — once submitted, your complete brief opens directly on WhatsApp with our team.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Row 1: Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="gd_name" className="block text-xs font-medium uppercase tracking-wider text-slate-100/85 mb-2">
                Full Name *
              </label>
              <input
                id="gd_name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                required
                className="w-full rounded-xl bg-white/12 border border-white/25 px-4 py-2.5 text-sm text-white placeholder:text-slate-200/55 focus:outline-none focus:border-cyan-300"
              />
            </div>

            <div>
              <label htmlFor="gd_phone" className="block text-xs font-medium uppercase tracking-wider text-slate-100/85 mb-2">
                Phone / WhatsApp Number *
              </label>
              <input
                id="gd_phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                required
                className="w-full rounded-xl bg-white/12 border border-white/25 px-4 py-2.5 text-sm text-white placeholder:text-slate-200/55 focus:outline-none focus:border-cyan-300"
              />
            </div>
          </div>

          {/* Row 2: Email & Reason */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="gd_email" className="block text-xs font-medium uppercase tracking-wider text-slate-100/85 mb-2">
                Email Address
              </label>
              <input
                id="gd_email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl bg-white/12 border border-white/25 px-4 py-2.5 text-sm text-white placeholder:text-slate-200/55 focus:outline-none focus:border-cyan-300"
              />
            </div>

            <div>
              <label htmlFor="gd_reason" className="block text-xs font-medium uppercase tracking-wider text-slate-100/85 mb-2">
                Reason / Service Needed *
              </label>
              <select
                id="gd_reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                required
                className="w-full rounded-xl bg-white/12 border border-white/25 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-300 cursor-pointer [&>option]:bg-slate-900 [&>option]:text-white"
              >
                <option value="Website Development & Custom Software">Website Development &amp; Custom Software</option>
                <option value="SEO & Google Maps Ranking">SEO &amp; Google Maps Ranking</option>
                <option value="360° Virtual Tour Shoot">360° Virtual Tour Camera Shoot</option>
                <option value="Digital Marketing & Video Ads">Digital Marketing, Reels &amp; Video Ads</option>
                <option value="Complete 360° Brand Package">Complete 360° Growth Package</option>
              </select>
            </div>
          </div>

          {/* Row 3: Business Name & City */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="gd_company" className="block text-xs font-medium uppercase tracking-wider text-slate-100/85 mb-2">
                Business / Showroom Name
              </label>
              <input
                id="gd_company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Your store, clinic, hotel, or brand"
                className="w-full rounded-xl bg-white/12 border border-white/25 px-4 py-2.5 text-sm text-white placeholder:text-slate-200/55 focus:outline-none focus:border-cyan-300"
              />
            </div>

            <div>
              <label htmlFor="gd_location" className="block text-xs font-medium uppercase tracking-wider text-slate-100/85 mb-2">
                City / Shoot Location
              </label>
              <input
                id="gd_location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Meerut, Delhi NCR, Pune"
                className="w-full rounded-xl bg-white/12 border border-white/25 px-4 py-2.5 text-sm text-white placeholder:text-slate-200/55 focus:outline-none focus:border-cyan-300"
              />
            </div>
          </div>

          {/* Row 4: Budget & Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="gd_budget" className="block text-xs font-medium uppercase tracking-wider text-slate-100/85 mb-2">
                Estimated Budget
              </label>
              <select
                id="gd_budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl bg-white/12 border border-white/25 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-300 cursor-pointer [&>option]:bg-slate-900 [&>option]:text-white"
              >
                <option value="Under ₹15,000">Under ₹15,000</option>
                <option value="₹15,000 – ₹40,000">₹15,000 – ₹40,000</option>
                <option value="₹40,000 – ₹1,00,000">₹40,000 – ₹1,00,000</option>
                <option value="₹1,00,000+ / Enterprise">₹1,00,000+ / Custom Enterprise</option>
              </select>
            </div>

            <div>
              <label htmlFor="gd_timeline" className="block text-xs font-medium uppercase tracking-wider text-slate-100/85 mb-2">
                Target Timeline
              </label>
              <select
                id="gd_timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full rounded-xl bg-white/12 border border-white/25 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-300 cursor-pointer [&>option]:bg-slate-900 [&>option]:text-white"
              >
                <option value="Immediate (This Week)">Immediate (This Week)</option>
                <option value="2–4 Weeks">2–4 Weeks</option>
                <option value="1–2 Months">1–2 Months</option>
                <option value="Flexible / Exploring">Flexible / Exploring Options</option>
              </select>
            </div>
          </div>

          {/* Row 5: Detailed Message */}
          <div>
            <label htmlFor="gd_details" className="block text-xs font-medium uppercase tracking-wider text-slate-100/85 mb-2">
              Project Goals &amp; Specific Details
            </label>
            <textarea
              id="gd_details"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Share key pages, features, square footage for 360° shoot, or target keywords..."
              className="w-full rounded-xl bg-white/12 border border-white/25 px-4 py-2.5 text-sm text-white placeholder:text-slate-200/55 focus:outline-none focus:border-cyan-300 resize-none"
            />
          </div>

          {/* Submit */}
          <div className="pt-1">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-white/90 hover:bg-white text-slate-950 text-sm font-semibold tracking-wide shadow-lg cursor-pointer"
            >
              <span>Send Complete Brief to WhatsApp</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>

      {/* ONLY ANIMATION ON FORM: Eyelid-close ("eyes close") upper & lower curved curtains */}
      <div
        aria-hidden={!eyesClosed}
        className={`absolute inset-x-0 top-0 h-1/2 z-20 bg-slate-950/90 backdrop-blur-2xl border-b border-white/20 ${
          eyesClosed ? "gd-eyelid-closed pointer-events-auto" : "gd-eyelid-top pointer-events-none"
        }`}
      />
      <div
        aria-hidden={!eyesClosed}
        className={`absolute inset-x-0 bottom-0 h-1/2 z-20 bg-slate-950/90 backdrop-blur-2xl border-t border-white/20 ${
          eyesClosed ? "gd-eyelid-closed pointer-events-auto" : "gd-eyelid-bottom pointer-events-none"
        }`}
      />

      {eyesClosed ? (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-6 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-300 mb-2">
            Inquiry Prepared
          </p>
          <h3 className="font-changa text-3xl text-white">Opening WhatsApp Chat</h3>
          <p className="mt-2 text-sm text-slate-300 max-w-sm">
            Your project brief has been formatted for +91 97400 44911.
          </p>
          <button
            type="button"
            onClick={() => setEyesClosed(false)}
            className="mt-6 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-white cursor-pointer"
          >
            Reopen Form
          </button>
        </div>
      ) : null}
    </div>
  );
}
