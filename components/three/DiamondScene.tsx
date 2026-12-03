"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/** Rotating glass diamond with an orange inner glow. Client-only; imported via next/dynamic. */
function Gem({ pointer }: { pointer: React.RefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.25;
    const p = pointer.current ?? { x: 0, y: 0 };
    g.rotation.x += (p.y * 0.35 - g.rotation.x) * 0.04;
    g.rotation.z += (-p.x * 0.25 - g.rotation.z) * 0.04;
    g.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
    if (core.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.6) * 0.06;
      core.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={group} scale={[1, 1.25, 1]}>
      <mesh>
        <octahedronGeometry args={[1.35, 0]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={1}
          thickness={1.4}
          roughness={0.08}
          ior={1.9}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.05}
          attenuationColor="#ff4f1f"
          attenuationDistance={2.2}
          flatShading
          transparent
          opacity={0.92}
        />
      </mesh>
      <mesh>
        <octahedronGeometry args={[1.36, 0]} />
        <meshBasicMaterial color="#ff4f1f" wireframe transparent opacity={0.18} />
      </mesh>
      <mesh ref={core}>
        <octahedronGeometry args={[0.38, 0]} />
        <meshBasicMaterial color="#ff4f1f" />
      </mesh>
      <pointLight color="#ff4f1f" intensity={6} distance={6} />
    </group>
  );
}

function Pauser({ active }: { active: boolean }) {
  const { setFrameloop } = useThree();
  useEffect(() => setFrameloop(active ? "always" : "never"), [active, setFrameloop]);
  return null;
}

export default function DiamondScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    const vis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", vis);
    const move = (e: PointerEvent) => {
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={wrap} className="size-full" aria-hidden>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.2], fov: 40 }} gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}>
        <Pauser active={onScreen && tabVisible} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <directionalLight position={[-4, -2, -3]} intensity={1.2} color="#ff4f1f" />
        <Gem pointer={pointer} />
      </Canvas>
    </div>
  );
}
