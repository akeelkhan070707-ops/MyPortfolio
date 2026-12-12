import { Component, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  OrbitControls
} from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

class CoreBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed
      ? <div className="core-fallback">NEURAL NEXUS</div>
      : this.props.children;
  }
}

function MechanicalRing({ index, active, reduced }) {
  const ring = useRef();
  const radius = 1.65 + index * 0.16;
  const selected = active === index;

  useFrame((state, delta) => {
    if (!ring.current || reduced) return;

    const dt = Math.min(delta, 0.05);

    ring.current.rotation.z +=
      dt * (index % 2 ? -1 : 1) *
      (selected ? 0.65 : 0.12 + index * 0.025);

    const scale = selected ? 1.12 : 1;

    ring.current.scale.lerp(
      new THREE.Vector3(scale, scale, scale),
      1 - Math.exp(-5 * dt)
    );
  });

  return (
    <group
      rotation={[
        Math.PI / 2 + index * 0.42,
        index * 0.63,
        index * 0.25
      ]}
    >
      <group
        ref={ring}
        scale={reduced && selected ? 1.12 : 1}
      >
        <mesh>
          <torusGeometry args={[radius, 0.045, 12, 128]} />
          <meshPhysicalMaterial
            color="#dde7f3"
            metalness={1}
            roughness={0.19}
            clearcoat={0.8}
          />
        </mesh>

        {Array.from({ length: 6 }, (_, j) => (
          <group
            key={j}
            rotation={[0, 0, j * Math.PI / 3]}
          >
            <mesh>
              <torusGeometry
                args={[radius, 0.11, 10, 20, 0.68]}
              />
              <meshPhysicalMaterial
                color={selected ? "#f5f7fa" : "#a9b7c9"}
                metalness={0.95}
                roughness={0.24}
                clearcoat={0.6}
              />
            </mesh>

            <mesh position={[radius, 0, 0]}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial
                color="#dde7f3"
                emissive="#dde7f3"
                emissiveIntensity={selected ? 2.5 : 0.4}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function Nexus({ active, reduced }) {
  const core = useRef();

  useFrame((state, delta) => {
    if (!core.current || reduced) return;

    core.current.rotation.y += delta * 0.18;
    core.current.rotation.x += delta * 0.08;
  });

  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[5, 7, 6]}
        intensity={3}
        color="#f5f7fa"
      />

      <Environment resolution={128}>
        <Lightformer
          intensity={7}
          position={[0, 6, 3]}
          scale={[8, 5, 1]}
        />
        <Lightformer
          intensity={5}
          position={[-5, 1, 3]}
          scale={[3, 9, 1]}
        />
        <Lightformer
          intensity={4}
          position={[5, 3, -4]}
          scale={[5, 8, 1]}
        />
      </Environment>

      <group ref={core}>
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshPhysicalMaterial
            color="#a9b7c9"
            metalness={1}
            roughness={0.13}
            clearcoat={1}
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[1.065, 1]} />
          <meshBasicMaterial
            color="#dde7f3"
            wireframe
            transparent
            opacity={0.25}
          />
        </mesh>
      </group>

      {Array.from({ length: 6 }, (_, index) => (
        <MechanicalRing
          key={index}
          index={index}
          active={active}
          reduced={reduced}
        />
      ))}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping={!reduced}
        dampingFactor={0.08}
        autoRotate={!reduced}
        autoRotateSpeed={0.35}
      />
    </>
  );
}

export default function IntelligenceCore({ active }) {
  const reduced = useReducedMotion();

  return (
    <div className="core-canvas" aria-hidden="true">
      <CoreBoundary>
        <Canvas
          camera={{ position: [0, 1, 8.8], fov: 42 }}
          dpr={[1, 1.25]}
          frameloop={reduced ? "demand" : "always"}
          gl={{ antialias: true, alpha: true }}
          fallback={<div className="core-fallback">NEURAL NEXUS</div>}
        >
          <Nexus active={active} reduced={reduced} />
        </Canvas>
      </CoreBoundary>
    </div>
  );
}
