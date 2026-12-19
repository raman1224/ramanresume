

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function ParticleWorld({ dark }) {
  const particles = useRef(null);

  const count = 650;

  // Create initial particle positions
  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      seeds.push({
        x: Math.random() * 2 - 1,
        y: Math.random() * 2 - 1,
        z: Math.random() * 2 - 1,
        speed: 0.3 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
      });
    }

    return { positions, seeds };
  }, []);

  // Store initial positions separately
  const original = useMemo(
    () => positions.slice(),
    [positions]
  );

  const target = useRef(0);
  const current = useRef(0);
  const time = useRef(0);

  useFrame(({ pointer }, delta) => {
    if (!particles.current) return;

    time.current += delta;

    const maxScroll =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const scroll = maxScroll > 0
      ? window.scrollY / maxScroll
      : 0;

    target.current = scroll;

    // Smooth scroll transition
    current.current +=
      (target.current - current.current) *
      Math.min(delta * 2, 1);

    const array =
      particles.current.geometry.attributes.position.array;

    for (let i = 0; i < count; i++) {
      const index = i * 3;
      const seed = seeds[i];

      const shift = current.current * Math.PI * 4;

      const wave = Math.sin(
        time.current * seed.speed + seed.phase
      );

      // Particles dynamically change their positions
      const targetX =
        original[index] +
        Math.sin(shift + seed.phase) * seed.x * 1.4;

      const targetY =
        original[index + 1] +
        Math.cos(shift * 0.7 + seed.phase) * seed.y * 1.2;

      const targetZ =
        original[index + 2] +
        Math.sin(shift * 0.5 + seed.phase) * seed.z * 1.5;

      // Smooth particle movement
      array[index] +=
        (targetX + wave * 0.08 - array[index]) *
        Math.min(delta * 2, 1);

      array[index + 1] +=
        (targetY - array[index + 1]) *
        Math.min(delta * 2, 1);

      array[index + 2] +=
        (targetZ - array[index + 2]) *
        Math.min(delta * 2, 1);
    }

    particles.current.geometry.attributes.position.needsUpdate = true;

    // Gentle mouse-based movement
    particles.current.rotation.y +=
      (pointer.x * 0.035 - particles.current.rotation.y) *
      Math.min(delta, 1);

    particles.current.rotation.x +=
      (-pointer.y * 0.025 - particles.current.rotation.x) *
      Math.min(delta, 1);
  });

  return (
    <Points
      ref={particles}
      positions={positions}
      stride={3}
    >
      <PointMaterial
        transparent
        color={dark ? "#c2c9df" : "#536384"}
        size={0.035}
        sizeAttenuation
        opacity={dark ? 0.48 : 0.38}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </Points>
  );
}

export default function Scene({ dark }) {
  return (
    <div id="scene" aria-hidden="true">
      <Canvas
        camera={{
          position: [0, 0, 9],
          fov: 55,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
        }}
      >
        <ParticleWorld dark={dark} />
      </Canvas>
    </div>
  );
}
