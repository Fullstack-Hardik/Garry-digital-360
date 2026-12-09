"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type SpinModelKind = "camera360" | "pavilion" | "lens" | "globe" | "crystal";

export interface SpinPinNote {
  id: string;
  label: string;
  detail: string;
  position: [number, number, number];
}

export interface SpinViewerProps {
  model: SpinModelKind;
  accent?: string;
  notes?: SpinPinNote[];
  autoSpin?: boolean;
  className?: string;
}

function buildModelGroup(kind: SpinModelKind, accentHex: string): THREE.Group {
  const group = new THREE.Group();
  const accentColor = new THREE.Color(accentHex);

  const darkMetal = new THREE.MeshStandardMaterial({
    color: 0x111827,
    metalness: 0.85,
    roughness: 0.25,
  });
  const silverMetal = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.9,
    roughness: 0.18,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: accentColor,
    metalness: 0.15,
    roughness: 0.08,
    transmission: 0.55,
    thickness: 0.6,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 0.55,
    roughness: 0.25,
    metalness: 0.4,
  });

  if (kind === "camera360") {
    // 8K Dual-Lens 360° Camera Body + Tripod Collar
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.85, 0.52), darkMetal);
    const frontLensRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.06, 20, 48), silverMetal);
    frontLensRing.position.set(0, 0.36, 0.27);
    const frontGlass = new THREE.Mesh(new THREE.SphereGeometry(0.32, 32, 24), glassMat);
    frontGlass.scale.set(1, 1, 0.55);
    frontGlass.position.set(0, 0.36, 0.26);

    const backLensRing = frontLensRing.clone();
    backLensRing.position.set(0, 0.36, -0.27);
    const backGlass = frontGlass.clone();
    backGlass.position.set(0, 0.36, -0.26);

    const statusBar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.05), glowMat);
    statusBar.position.set(0, -0.35, 0.26);

    const baseMount = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.3, 28), silverMetal);
    baseMount.position.set(0, -1.08, 0);

    group.add(body, frontLensRing, frontGlass, backLensRing, backGlass, statusBar, baseMount);
  } else if (kind === "pavilion") {
    // Architectural Showroom / Pavilion 3D Model
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 1.8), darkMetal);
    plinth.position.y = -0.8;

    const glassWall = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.95, 1.3), glassMat);
    glassWall.position.y = -0.24;

    const roof = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.12, 1.65), silverMetal);
    roof.position.y = 0.32;

    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.04, 16, 48), glowMat);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = 0.62;

    group.add(plinth, glassWall, roof, halo);
  } else if (kind === "lens") {
    // Precision Cinema & Photogrammetry Prime Lens
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.68, 1.4, 40), darkMetal);
    barrel.rotation.x = Math.PI / 2;
    const focusRing = new THREE.Mesh(new THREE.CylinderGeometry(0.79, 0.79, 0.38, 40), silverMetal);
    focusRing.rotation.x = Math.PI / 2;
    focusRing.position.z = 0.12;
    const accentRing = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.03, 16, 48), glowMat);
    accentRing.position.z = 0.45;
    const element = new THREE.Mesh(new THREE.SphereGeometry(0.58, 32, 24), glassMat);
    element.scale.set(1, 1, 0.35);
    element.position.z = 0.65;

    group.add(barrel, focusRing, accentRing, element);
  } else if (kind === "globe") {
    // Interactive 360° Spatial Wireframe Globe + Orbital Ring
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.88, 2), glassMat);
    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.92, 2),
      new THREE.MeshBasicMaterial({ color: accentColor, wireframe: true, transparent: true, opacity: 0.45 })
    );
    const orbit1 = new THREE.Mesh(new THREE.TorusGeometry(1.32, 0.03, 16, 64), silverMetal);
    orbit1.rotation.set(Math.PI / 3, Math.PI / 6, 0);
    const orbit2 = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.025, 16, 64), glowMat);
    orbit2.rotation.set(-Math.PI / 4, Math.PI / 5, 0);

    group.add(core, wire, orbit1, orbit2);
  } else {
    // Crystal Prism Core
    const outer = new THREE.Mesh(new THREE.OctahedronGeometry(1.08, 0), glassMat);
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 0), glowMat);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.03, 16, 64), silverMetal);
    ring.rotation.x = Math.PI / 2.3;

    group.add(outer, inner, ring);
  }

  return group;
}

export function SpinViewer({
  model,
  accent = "#38bdf8",
  notes = [],
  autoSpin = true,
  className = "",
}: SpinViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activePin, setActivePin] = useState<string | null>(notes[0]?.id ?? null);
  const [pinCoords, setPinCoords] = useState<Record<string, { x: number; y: number; visible: boolean }>>({});

  const notesRef = useRef(notes);
  notesRef.current = notes;

  useEffect(() => {
    setActivePin(notes[0]?.id ?? null);
  }, [model, notes]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const canvas = renderer.domElement;
    canvas.className = "block h-full w-full cursor-grab active:cursor-grabbing touch-none";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.25, 5.2);

    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 5, 6);
    const rim = new THREE.DirectionalLight(new THREE.Color(accent), 1.4);
    rim.position.set(-4, -2, -3);
    scene.add(ambient, key, rim);

    const objectGroup = buildModelGroup(model, accent);
    scene.add(objectGroup);

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.011;
      velX = dy * 0.011;
      objectGroup.rotation.y += velY;
      objectGroup.rotation.x = Math.max(-1.1, Math.min(1.1, objectGroup.rotation.x + velX));
    };

    const onUp = (e: PointerEvent) => {
      dragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const projVec = new THREE.Vector3();
    let rafId = 0;
    let lastFrame = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;

      if (!dragging) {
        objectGroup.rotation.y += velY + (autoSpin ? 0.35 * dt : 0);
        objectGroup.rotation.x = Math.max(-1.1, Math.min(1.1, objectGroup.rotation.x + velX));
        velX *= 0.92;
        velY *= 0.94;
      }

      renderer.render(scene, camera);

      // Update 2D screen positions for pinned 3D notes
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (notesRef.current.length && w > 0 && h > 0) {
        const nextCoords: Record<string, { x: number; y: number; visible: boolean }> = {};
        for (const pin of notesRef.current) {
          projVec.set(pin.position[0], pin.position[1], pin.position[2]);
          projVec.applyMatrix4(objectGroup.matrixWorld);
          const behind = projVec.z < -0.5;
          projVec.project(camera);
          nextCoords[pin.id] = {
            x: (projVec.x * 0.5 + 0.5) * w,
            y: (-projVec.y * 0.5 + 0.5) * h,
            visible: !behind,
          };
        }
        setPinCoords(nextCoords);
      }
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      objectGroup.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
          if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
          else child.material.dispose();
        }
      });
      renderer.dispose();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, [model, accent, autoSpin]);

  const currentNote = notes.find((n) => n.id === activePin);

  return (
    <div ref={mountRef} className={`relative h-full w-full select-none ${className}`}>
      {/* Pinned 3D Notes */}
      {notes.map((pin, idx) => {
        const pos = pinCoords[pin.id];
        if (!pos) return null;
        const isSelected = activePin === pin.id;
        return (
          <button
            key={pin.id}
            type="button"
            onClick={() => setActivePin(isSelected ? null : pin.id)}
            style={{
              left: `${pos.x}px`,
              top: `${pos.y}px`,
              opacity: pos.visible ? 1 : 0.28,
            }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold transition-all cursor-pointer ${
              isSelected
                ? "bg-white text-slate-950 scale-115 shadow-[0_0_20px_rgba(255,255,255,0.8)]"
                : "bg-slate-950/75 text-white border border-white/50 hover:scale-110"
            }`}
            aria-label={pin.label}
          >
            {idx + 1}
          </button>
        );
      })}

      {/* Active Note Overlay */}
      {currentNote && (
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-20 flex justify-center">
          <div className="pointer-events-auto max-w-md rounded-2xl bg-slate-950/75 backdrop-blur-xl border border-white/20 px-4 py-3 text-left shadow-xl">
            <div className="text-xs font-semibold text-sky-300">{currentNote.label}</div>
            <p className="mt-0.5 text-xs text-slate-200 leading-relaxed">{currentNote.detail}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default SpinViewer;
