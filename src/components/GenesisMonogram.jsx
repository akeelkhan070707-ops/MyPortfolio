import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { MeshSurfaceSampler } from "three/addons/math/MeshSurfaceSampler.js";

function GenesisCore({ reduced }) {
  const group = useRef();
  const cloud = useRef();
  const metal = useRef();
  const progress = useRef(0);

  const data = useMemo(() => {
    const shape = new THREE.Shape();

    shape.moveTo(-1.35, -1.5);
    shape.lineTo(-0.32, 1.5);
    shape.lineTo(0.32, 1.5);
    shape.lineTo(1.35, -1.5);
    shape.lineTo(0.68, -1.5);
    shape.lineTo(0.4, -0.65);
    shape.lineTo(-0.4, -0.65);
    shape.lineTo(-0.68, -1.5);
    shape.closePath();

    const hole = new THREE.Path();
    hole.moveTo(-0.23, -0.12);
    hole.lineTo(0, 0.65);
    hole.lineTo(0.23, -0.12);
    hole.closePath();

    shape.holes.push(hole);

    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.045,
      bevelSegments: 4,
      steps: 1
    });

    geometry.center();
    geometry.computeVertexNormals();

    const sampler = new MeshSurfaceSampler(
      new THREE.Mesh(geometry)
    ).build();

    const count = 2200;
    const targets = new Float32Array(count * 3);
    const starts = new Float32Array(count * 3);
    const positions = new Float32Array(count * 3);
    const point = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
      sampler.sample(point);

      targets.set([point.x, point.y, point.z], i * 3);

      const radius = 2 + Math.random() * 2;
      const angle = Math.random() * Math.PI * 2;

      starts.set([
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 5,
        Math.sin(angle) * radius
      ], i * 3);
    }

    positions.set(reduced ? targets : starts);

    const particleGeometry = new THREE.BufferGeometry();

    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    particleGeometry.computeBoundingSphere();

    return {
      geometry,
      particleGeometry,
      positions,
      starts,
      targets
    };
  }, [reduced]);

  useEffect(() => {
    progress.current = reduced ? 1 : 0;

    return () => {
      data.geometry.dispose();
      data.particleGeometry.dispose();
    };
  }, [data, reduced]);

  useFrame((state, delta) => {
    if (!group.current || !metal.current || !cloud.current) return;

    progress.current = reduced
      ? 1
      : Math.min(1, progress.current + delta * 0.45);

    const p = progress.current;
    const ease = 1 - Math.pow(1 - p, 3);

    if (p < 1 || cloud.current.material.opacity > 0.13) {
      for (let i = 0; i < data.positions.length; i++) {
        data.positions[i] =
          data.starts[i] +
          (data.targets[i] - data.starts[i]) * ease;
      }

      data.particleGeometry.attributes.position.needsUpdate = true;
    }

    metal.current.material.opacity = Math.max(0, (p - 0.4) / 0.6);
    cloud.current.material.opacity = 0.12 + (1 - p) * 0.88;

    if (!reduced) {
      const time = state.clock.elapsedTime;

      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        state.pointer.x * 0.55 + Math.sin(time * 0.5) * 0.18,
        0.045
      );

      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        -state.pointer.y * 0.2,
        0.045
      );

      group.current.position.y = Math.sin(time * 0.8) * 0.09;
    }
  });

  return (
    <group ref={group}>
      <mesh ref={metal} geometry={data.geometry}>
        <meshPhysicalMaterial
          color="#e5dcff"
          metalness={0.85}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.12}
          emissive="#4c1d95"
          emissiveIntensity={0.22}
          transparent
          opacity={reduced ? 1 : 0}
        />
      </mesh>

      <points ref={cloud} geometry={data.particleGeometry} frustumCulled={false}>
        <pointsMaterial
          color="#c084fc"
          size={0.025}
          transparent
          opacity={1}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {[0, 1, 2].map((index) => (
        <mesh
          key={index}
          rotation={[
            Math.PI / 2 + index * 0.35,
            index * 0.65,
            index * 0.5
          ]}
        >
          <torusGeometry args={[2.05 + index * 0.16, 0.006, 8, 100]} />
          <meshBasicMaterial
            color="#8b5cf6"
            transparent
            opacity={0.18}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function GenesisMonogram() {
  const reduced = useReducedMotion();

  return (
    <div className="genesis-scene" aria-hidden="true">
      <div className="genesis-halo" />

      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        fallback={<div className="genesis-fallback">A</div>}
      >
        <ambientLight intensity={0.5} />

        <directionalLight
          position={[3, 4, 5]}
          color="#ffffff"
          intensity={2}
        />

        <pointLight
          position={[-3, 1, 2]}
          color="#9333ea"
          intensity={55}
        />

        <Environment resolution={128}>
          <Lightformer
            intensity={3}
            position={[0, 4, 0]}
            scale={[6, 2, 1]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Lightformer
            color="#a855f7"
            intensity={5}
            position={[-4, 0, 2]}
            scale={[2, 6, 1]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            color="#ddd6fe"
            intensity={2}
            position={[4, 0, 1]}
            scale={[2, 5, 1]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </Environment>

        <GenesisCore reduced={reduced} />
      </Canvas>
    </div>
  );
}

