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

// --- Static Kettlebell Artwork Component (Default Artwork without WebGL) ---
function StaticKettlebellFallback() {
  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-[360px] md:min-h-[460px] lg:min-h-[520px] select-none isolate">
      {/* Oversized, Low-Contrast CHOICE Lettering Behind Kettlebell */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden -z-20">
        <span className="font-[family-name:var(--font-heading)] font-black text-[130px] sm:text-[170px] lg:text-[230px] leading-none tracking-tighter text-[#F6F3EC]/[0.038] uppercase whitespace-nowrap select-none">
          CHOICE
        </span>
      </div>

      {/* Subtle Cobalt #244BE8 Edge Lighting Glow Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] rounded-full bg-[#244BE8]/25 blur-[100px] animate-pulse" />
      </div>

      {/* Cobalt Radial Lighting Sweep Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(36,75,232,0.28)_0%,transparent_70%)] pointer-events-none -z-10" />

      {/* Single Isolated Black Cast-Iron Kettlebell with Transparent Background, Cobalt Edge Lighting & Soft Shadow */}
      <div className="relative flex flex-col items-center justify-center w-64 h-64 sm:w-80 sm:h-80 lg:w-[390px] lg:h-[390px] z-10">
        <div className="relative w-full h-full flex items-center justify-center">
          <img
            src="https://img.b2bpic.net/free-photo/kettlebell-gym-equipment-still-life_23-2151739276.jpg"
            alt="isolated black cast iron kettlebell on transparent background"
            className="w-full h-full object-contain filter drop-shadow-[0_0_35px_rgba(36,75,232,0.55)] drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)] transition-transform duration-700 hover:scale-[1.02]"
          />
        </div>
        {/* Soft Contact Shadow Underneath */}
        <div className="w-48 h-5 sm:w-64 sm:h-7 rounded-[100%] bg-black/80 blur-md -mt-5 pointer-events-none" />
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
