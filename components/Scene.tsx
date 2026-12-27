"use client";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { PerspectiveCamera, Html } from "@react-three/drei";
import { useRef, useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── Floating Particles ─── */
const FloatingParticles = ({ count = 150, area = 70, color = "#74aaa7" }: { count?: number; area?: number; color?: string }) => {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * area;
      arr[i * 3 + 1] = Math.random() * 25;
      arr[i * 3 + 2] = (Math.random() - 0.5) * area;
    }
    return arr;
  }, [count, area]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.015;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.07} color={color} transparent opacity={0.22} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
};

/* ─── Subtle Wireframe Sphere ─── */
const WireframeSphere = ({ position, radius = 4, color = "#82bdb8" }: { position: [number, number, number]; radius?: number; color?: string }) => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.08;
      ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.05) * 0.05;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <icosahedronGeometry args={[radius, 2]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={0.19} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
};

/* ─── Slow Orbit Ring ─── */
const OrbitRing = ({ position, radius = 5, color = "#c5a15b", speed = 0.15 }: { position: [number, number, number]; radius?: number; color?: string; speed?: number }) => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * speed;
      ref.current.rotation.x = Math.PI / 3;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[radius, 0.03, 16, 100]} />
      <meshBasicMaterial color={color} transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
};

/* ─── Profile Card with Dynamic Positioning ─── */
const ProfileCard = () => {
  const ref = useRef<HTMLDivElement>(null);
  const meshRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  
  // Hero and Education target positions
  const heroPos = useMemo(() => new THREE.Vector3(0, 6, 2), []);
  const eduPos = useMemo(() => new THREE.Vector3(8, 6, 5), []); // Offset to the right for Education section
  
  useFrame(() => {
    if (meshRef.current) {
      // Calculate interpolation factor based on camera Z position
      // Camera Z goes from -10 (Hero) to 2 (Education)
      const t = THREE.MathUtils.smoothstep(camera.position.z, -10, 2);
      
      // Interpolate position
      meshRef.current.position.lerpVectors(heroPos, eduPos, t);
      
      // Fade slightly as we transition to keep it subtle
      if (ref.current) {
        const opacity = 1 - (t * 0.2); // Stay mostly visible
        ref.current.style.opacity = String(opacity);
      }
    }
  });

  return (
    <group ref={meshRef} position={[0, 6, 2]}>
      <Html center zIndexRange={[200, 0]}>
        <div ref={ref} className="group flex flex-col items-center bg-white/85 p-6 sm:p-8 rounded-[2.5rem] border border-stone-300/80 backdrop-blur-2xl shadow-[0_16px_50px_rgba(54,48,35,0.12)] hover:shadow-[0_20px_55px_rgba(54,48,35,0.16)] hover:border-teal-700/35 pointer-events-auto transform scale-75 sm:scale-90 lg:scale-100 origin-center transition-all duration-500">
          <div className="relative rounded-full p-[3px] bg-gradient-to-br from-teal-700 via-teal-500 to-amber-500 shadow-[0_8px_24px_rgba(22,139,140,0.18)] group-hover:shadow-[0_12px_30px_rgba(22,139,140,0.24)] transition-shadow duration-500">
            <div className="w-32 h-32 sm:w-44 sm:h-44 rounded-full overflow-hidden bg-stone-100">
              <img
                src="/avatar-3d.png"
                alt="Adarsh Pathak"
                className="w-full h-full rounded-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                onError={(event) => {
                  if (event.currentTarget.src.endsWith("/avatar-3d.png")) {
                    event.currentTarget.src = "/placeholder-user.jpg";
                  }
                }}
                onContextMenu={(event) => event.preventDefault()}
                onDragStart={(event) => event.preventDefault()}
              />
            </div>
          </div>
          <p className="text-[#14161A] mt-5 sm:mt-6 font-black text-xl sm:text-2xl tracking-wide group-hover:text-teal-800 transition-colors">Adarsh Pathak</p>
          <p className="max-w-[280px] text-center text-teal-800 text-[10px] sm:text-xs font-bold tracking-[0.15em] uppercase mt-2">IoT &amp; AI Researcher | Full-Stack Developer</p>
        </div>
      </Html>
    </group>
  );
};

/* ─── Main Scene ─── */
const SceneContent = () => {
  const ref = useRef<THREE.Group>(null);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollProgress);
  }, []);

  useFrame(({ clock, pointer }, delta) => {
    if (!ref.current) return;

    const scrollOffset = scrollProgress.current - 0.5;
    ref.current.rotation.y = THREE.MathUtils.damp(
      ref.current.rotation.y,
      clock.elapsedTime * 0.006 + pointer.x * 0.03 + scrollOffset * 0.04,
      1.8,
      delta,
    );
    ref.current.rotation.x = THREE.MathUtils.damp(
      ref.current.rotation.x,
      Math.sin(clock.elapsedTime * 0.16) * 0.012 - pointer.y * 0.022,
      1.8,
      delta,
    );
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.3) * 0.08 + scrollOffset * 0.12;
  });

  return (
    <group ref={ref}>
      {/* Base Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshPhysicalMaterial color="#eae7df" metalness={0.05} roughness={0.92} transparent opacity={0.18} clearcoat={0} />
      </mesh>
      
      {/* Very Subtle Grid */}
      <gridHelper args={[100, 80, "#c4d9d4", "#e7e2d6"]} position={[0, -1.95, 0]} />

      {/* ── Zone 1: Hero ── */}
      <group position={[0, 0, -20]}>
        <WireframeSphere position={[-5, 5, -4]} radius={6} color="#7ab5b1" />
        <OrbitRing position={[-5, 5, -4]} radius={8} color="#c5a15b" speed={0.1} />
      </group>

      {/* ── Zone 2: Education ── */}
      <group position={[-5, 0, -5]}>
        <WireframeSphere position={[0, 5, 0]} radius={3.5} color="#9abdb7" />
        <OrbitRing position={[0, 5, 0]} radius={5} color="#c9b078" speed={0.12} />
      </group>

      {/* ── Zone 3: Experience ── */}
      <group position={[2, 0, 5]}>
        <WireframeSphere position={[0, 4, 0]} radius={3} color="#9ebbb7" />
        <OrbitRing position={[0, 4, 0]} radius={4.5} color="#c5a15b" speed={0.08} />
      </group>

      {/* ── Zone 4: Projects ── */}
      <group position={[15, 0, 10]}>
        <WireframeSphere position={[0, 5, 0]} radius={3} color="#86b9b3" />
        <OrbitRing position={[0, 5, 0]} radius={4.5} color="#c4a15b" speed={0.1} />
      </group>

      {/* Particles */}
      <FloatingParticles count={120} area={70} color="#69a9a4" />
    </group>
  );
};

/* ─── Camera & Lighting ─── */
const CameraAndLighting = () => {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const directionalLightRef = useRef<THREE.DirectionalLight>(null);
  const pointLightRef = useRef<THREE.PointLight>(null);
  const { scene } = useThree();

  useEffect(() => {
    const initialBgColor = new THREE.Color("#FAF9F6");
    scene.background = null;
    scene.fog = new THREE.FogExp2(initialBgColor, 0.012);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".scroll-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      },
    });

    const waypoints = [
      { x: 0, y: 8, z: -10 },
      { x: -5, y: 6, z: 2 },
      { x: 2, y: 6, z: 12 },
      { x: 15, y: 10, z: 20 },
    ];

    const colors = [
      new THREE.Color("#FAF9F6"),
      new THREE.Color("#f7f8f4"),
      new THREE.Color("#f8f7f2"),
      new THREE.Color("#f4f7f3"),
    ];

    if (pointLightRef.current) {
      pointLightRef.current.position.set(0, 8, -10);
    }

    waypoints.forEach((point, index) => {
      tl.to(cameraRef.current!.position, { x: point.x, y: point.y, z: point.z, ease: "power2.inOut" }, index * 2);
      tl.to(pointLightRef.current!.position, { x: point.x, y: point.y + 2, z: point.z, ease: "power2.inOut" }, index * 2);

      tl.to((scene.fog as THREE.FogExp2).color, { r: colors[index].r, g: colors[index].g, b: colors[index].b, ease: "none" }, index * 2);
      tl.to(ambientLightRef.current!.color, { r: colors[index].r, g: colors[index].g, b: colors[index].b, ease: "none" }, index * 2);
    });

    return () => { tl.kill(); };
  }, [scene]);

  return (
    <>
      <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 8, -10]} fov={60} />
      <ambientLight ref={ambientLightRef} intensity={1.35} color="#fffdf7" />
      <directionalLight
        ref={directionalLightRef}
        position={[10, 20, 10]}
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        color="#ffffff"
      />
      <pointLight ref={pointLightRef} intensity={2.2} distance={30} color="#b5ddd5" decay={2} />
    </>
  );
};

export default function Scene() {
  return (
    <div className="scene-background fixed top-0 left-0 w-full h-screen z-0">
      <Canvas shadows gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1 }}>
        <CameraAndLighting />
        <SceneContent />
      </Canvas>
    </div>
  );
}
