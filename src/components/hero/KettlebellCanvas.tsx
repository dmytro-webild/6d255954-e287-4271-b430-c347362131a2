"use client";

import { useRef, useEffect, useState, Component, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// --- Local Model Error Boundary ---
interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
  onError?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn("WebGL / 3D Canvas render error caught safely:", error);
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// --- Helper to check WebGL context availability ---
function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl") ||
      canvas.getContext("webgl2");
    return !!(gl && gl instanceof WebGLRenderingContext);
  } catch {
    return false;
  }
}

// --- 3D Kettlebell Mesh ---
function KettlebellMesh({ isReducedMotion }: { isReducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (!isReducedMotion) {
      // Slow ambient turn
      groupRef.current.rotation.y += delta * 0.4;
      // Gentle floating oscillation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.12;
    }

    // Cobalt light sweep across object
    if (lightRef.current) {
      const sweep = Math.sin(state.clock.elapsedTime * 0.8);
      lightRef.current.position.x = sweep * 3.5;
      lightRef.current.position.z = Math.cos(state.clock.elapsedTime * 0.8) * 2.5 + 1.5;
      lightRef.current.intensity = Math.max(8, 25 + Math.sin(state.clock.elapsedTime * 1.5) * 12);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* Dynamic Cobalt Light Sweep */}
      <pointLight
        ref={lightRef}
        color="#244BE8"
        intensity={28}
        distance={10}
        decay={2}
        position={[-2, 1, 2]}
      />
      {/* Front Specular Highlight Light */}
      <directionalLight color="#F6F3EC" intensity={1.5} position={[3, 4, 5]} />
      {/* Top Soft Key Light */}
      <directionalLight color="#ffffff" intensity={0.8} position={[-3, 5, -2]} />

      {/* Main Kettlebell Body */}
      <mesh position={[0, -0.3, 0]} castShadow receiveShadow>
        <sphereGeometry args={[1.15, 64, 64]} />
        <meshStandardMaterial
          color="#161820"
          roughness={0.52}
          metalness={0.78}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Flat Bottom Ring Base */}
      <mesh position={[0, -1.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 0.1, 32]} />
        <meshStandardMaterial color="#12141a" roughness={0.6} metalness={0.7} />
      </mesh>

      {/* Left Horn Attachment */}
      <mesh position={[-0.55, 0.75, 0]} rotation={[0, 0, 0.25]}>
        <cylinderGeometry args={[0.16, 0.22, 0.6, 32]} />
        <meshStandardMaterial color="#161820" roughness={0.5} metalness={0.8} />
      </mesh>

      {/* Right Horn Attachment */}
      <mesh position={[0.55, 0.75, 0]} rotation={[0, 0, -0.25]}>
        <cylinderGeometry args={[0.16, 0.22, 0.6, 32]} />
        <meshStandardMaterial color="#161820" roughness={0.5} metalness={0.8} />
      </mesh>

      {/* Handle Loop */}
      <mesh position={[0, 1.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.58, 0.16, 32, 64, Math.PI]} />
        <meshStandardMaterial color="#1b1e27" roughness={0.45} metalness={0.85} />
      </mesh>

      {/* Embossed Weight Stamp / Branding Plate */}
      <mesh position={[0, -0.25, 1.13]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.04, 32]} />
        <meshStandardMaterial color="#244BE8" roughness={0.3} metalness={0.9} />
      </mesh>
    </group>
  );
}

// --- Isolated SVG Kettlebell Artwork Component ---
function IsolatedKettlebellArtwork({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Single isolated black cast-iron kettlebell"
    >
      <defs>
        {/* Main Body Cast-Iron Metallic Radial Gradient */}
        <radialGradient
          id="kettlebell-body-grad"
          cx="36%"
          cy="30%"
          r="68%"
          fx="32%"
          fy="28%"
        >
          <stop offset="0%" stopColor="#3d4250" />
          <stop offset="22%" stopColor="#252834" />
          <stop offset="60%" stopColor="#13151c" />
          <stop offset="100%" stopColor="#0a0b0f" />
        </radialGradient>

        {/* Handle Metallic Gradient */}
        <linearGradient
          id="kettlebell-handle-grad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#1e2029" />
          <stop offset="28%" stopColor="#414757" />
          <stop offset="52%" stopColor="#242733" />
          <stop offset="85%" stopColor="#13151b" />
          <stop offset="100%" stopColor="#0b0c10" />
        </linearGradient>

        {/* Cobalt Rim Edge Lighting Filter */}
        <filter id="cobalt-rim-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Cast Iron Grain Pattern */}
        <pattern id="cast-iron-grain" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="0.7" fill="#ffffff" opacity="0.04" />
          <circle cx="8" cy="7" r="0.6" fill="#ffffff" opacity="0.03" />
          <circle cx="5" cy="10" r="0.8" fill="#000000" opacity="0.25" />
        </pattern>
      </defs>

      {/* Outer Cobalt Rim Glow Effect */}
      <circle
        cx="250"
        cy="295"
        r="154"
        fill="none"
        stroke="#244BE8"
        strokeWidth="14"
        opacity="0.38"
        filter="url(#cobalt-rim-glow)"
      />

      {/* Handle Outer Arch Loop */}
      <path
        d="M 158 225 C 158 95, 342 95, 342 225 L 306 230 C 306 132, 194 132, 194 230 Z"
        fill="url(#kettlebell-handle-grad)"
        stroke="#12141a"
        strokeWidth="2"
      />

      {/* Cobalt Rim Lighting Accent on Handle Outer Arc */}
      <path
        d="M 160 220 C 160 102, 340 102, 340 220"
        fill="none"
        stroke="#244BE8"
        strokeWidth="4"
        opacity="0.85"
        strokeLinecap="round"
        filter="url(#cobalt-rim-glow)"
      />

      {/* Handle Inner Specular Highlight */}
      <path
        d="M 196 226 C 196 138, 304 138, 304 226"
        fill="none"
        stroke="#626b85"
        strokeWidth="2.5"
        opacity="0.45"
      />

      {/* Horn Attachments */}
      <path d="M 150 208 L 196 224 L 190 265 L 138 244 Z" fill="url(#kettlebell-handle-grad)" />
      <path d="M 350 208 L 304 224 L 310 265 L 362 244 Z" fill="url(#kettlebell-handle-grad)" />

      {/* Main Kettlebell Sphere Body */}
      <circle cx="250" cy="298" r="152" fill="url(#kettlebell-body-grad)" />

      {/* Cast Iron Surface Texture */}
      <circle cx="250" cy="298" r="152" fill="url(#cast-iron-grain)" />

      {/* Body Top Highlight */}
      <ellipse cx="225" cy="195" rx="65" ry="28" fill="#ffffff" opacity="0.1" transform="rotate(-15 225 195)" />

      {/* Cobalt Rim Edge Lighting (Left Side Arc) */}
      <path
        d="M 104 252 A 152 152 0 0 0 134 390"
        fill="none"
        stroke="#244BE8"
        strokeWidth="7"
        strokeLinecap="round"
        opacity="0.95"
        filter="url(#cobalt-rim-glow)"
      />

      {/* Cobalt Rim Edge Lighting (Right Side Accent) */}
      <path
        d="M 396 252 A 152 152 0 0 1 370 384"
        fill="none"
        stroke="#3b62ff"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Embossed Weight Stamp / CHOICE Branding Plate */}
      <circle cx="250" cy="298" r="56" fill="#151722" stroke="#222534" strokeWidth="3" />
      <circle cx="250" cy="298" r="52" fill="#0d0e14" />
      <circle cx="250" cy="298" r="50" fill="none" stroke="#244BE8" strokeWidth="1.5" opacity="0.75" />
      
      <text
        x="250"
        y="293"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#F6F3EC"
        fontSize="22"
        fontWeight="800"
        letterSpacing="2.5"
        fontFamily="sans-serif"
        opacity="0.95"
      >
        CHOICE
      </text>
      <text
        x="250"
        y="317"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#244BE8"
        fontSize="12"
        fontWeight="700"
        letterSpacing="3"
        fontFamily="sans-serif"
      >
        24 KG
      </text>

      {/* Bottom Flat Contact Rim */}
      <ellipse cx="250" cy="444" rx="76" ry="11" fill="#08090c" />
    </svg>
  );
}

// --- Static Kettlebell Artwork Component (Default Artwork without WebGL) ---
function StaticKettlebellFallback() {
  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-[380px] md:min-h-[480px] lg:min-h-[540px] select-none isolate">
      {/* Oversized, Low-Contrast CHOICE Lettering Behind Kettlebell */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden -z-20">
        <span className="font-[family-name:var(--font-heading)] font-black text-[140px] sm:text-[180px] lg:text-[240px] leading-none tracking-tighter text-[#F6F3EC]/[0.038] uppercase whitespace-nowrap select-none">
          CHOICE
        </span>
      </div>

      {/* Subtle Cobalt #244BE8 Edge Lighting Glow Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="w-72 h-72 sm:w-96 sm:h-96 lg:w-[460px] lg:h-[460px] rounded-full bg-[#244BE8]/25 blur-[100px] animate-pulse" />
      </div>

      {/* Cobalt Radial Lighting Sweep Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(36,75,232,0.3)_0%,transparent_70%)] pointer-events-none -z-10" />

      {/* Single Isolated Black Cast-Iron Kettlebell with Transparent Background & Cobalt Edge Lighting */}
      <div className="relative flex flex-col items-center justify-center w-72 h-72 sm:w-96 sm:h-96 lg:w-[450px] lg:h-[450px] z-10">
        <div className="relative w-full h-full flex items-center justify-center">
          <img
            src="https://img.b2bpic.net/free-photo/fitness-gym-equipment-with-christmas-theme-decorations_23-2149564359.jpg"
            alt="Fitness and gym equipment with christmas theme and decorations"
            className="w-full h-full object-contain filter drop-shadow-[0_0_35px_rgba(36,75,232,0.55)] drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)] transition-transform duration-700 hover:scale-[1.02] hidden"
          />
          <IsolatedKettlebellArtwork className="w-full h-full object-contain filter drop-shadow-[0_0_35px_rgba(36,75,232,0.55)] drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)] transition-transform duration-700 hover:scale-[1.02]" />
        </div>
        {/* Soft Contact Shadow Underneath */}
        <div className="w-56 h-6 sm:w-72 sm:h-8 rounded-[100%] bg-black/85 blur-md -mt-6 pointer-events-none" />
      </div>
    </div>
  );
}

export default function KettlebellCanvas() {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);
  const [webglInitialized, setWebglInitialized] = useState(false);
  const [hasWebGLError, setHasWebGLError] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    // 1. Check motion preferences
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIsReducedMotion(prefersReduced);

    // 2. Check WebGL support
    const available = isWebGLAvailable();
    setCanRenderWebGL(available);
  }, []);

  // If WebGL is not available or an error occurred, render static fallback directly
  if (!canRenderWebGL || hasWebGLError) {
    return (
      <div className="relative w-full h-[360px] md:h-[480px] lg:h-[560px] flex items-center justify-center pointer-events-none isolate">
        <StaticKettlebellFallback />
      </div>
    );
  }

  return (
    <div className="relative w-full h-[360px] md:h-[480px] lg:h-[560px] flex items-center justify-center pointer-events-none isolate">
      {/* Static Kettlebell Fallback (shows by default while WebGL initializes or if 3D fails) */}
      {!webglInitialized && <StaticKettlebellFallback />}

      {/* Local Error Boundary wrapping 3D Canvas */}
      <CanvasErrorBoundary
        fallback={<StaticKettlebellFallback />}
        onError={() => setHasWebGLError(true)}
      >
        <Canvas
          camera={{ position: [0, 0, 4.2], fov: 45 }}
          className={`w-full h-full transition-opacity duration-700 ${
            webglInitialized ? "opacity-100" : "opacity-0"
          }`}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            setWebglInitialized(true);
            const domElement = gl.domElement;
            const handleContextLost = (e: Event) => {
              e.preventDefault();
              setHasWebGLError(true);
            };
            domElement.addEventListener("webglcontextlost", handleContextLost);
          }}
        >
          <ambientLight intensity={0.4} />
          <KettlebellMesh isReducedMotion={isReducedMotion} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
