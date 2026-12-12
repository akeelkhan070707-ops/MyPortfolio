import { Component, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

class CoreBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed
      ? <div className="core-fallback">INTELLIGENCE CORE</div>
      : this.props.children;
  }
}

function Processor({ active, reduced }) {
  const group = useRef();
  const rings = useRef();
  const layers = useRef();

  useFrame((state, delta) => {
    if (reduced) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (group.current) {
      group.current.rotation.y += dt * 0.16;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        state.pointer.y * 0.18,
        0.04
      );
    }

    rings.current?.children.forEach((ring, i) => {
      ring.rotation.z += dt * (i % 2 ? -0.16 : 0.12);
    });

    layers.current?.children.forEach((layer, i) => {
      layer.position.y = THREE.MathUtils.lerp(
        layer.position.y,
        (i - 2.5) * 0.48 +
        Math.sin(t + i * 0.6) * 0.045 +
        (active === i ? 0.13 : 0),
        0.06
      );
    });
  });

  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[5, 7, 6]}
        intensity={2}
        color="#dde7f3"
      />

      <Environment resolution={128}>
        <Lightformer
          intensity={6}
          position={[0, 5, 3]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          intensity={5}
          position={[-5, 0, 2]}
          scale={[3, 8, 1]}
        />
        <Lightformer
          intensity={3}
          position={[5, 3, -3]}
          scale={[4, 7, 1]}
        />
      </Environment>

      <group ref={group} rotation={[0, 0.45, 0]}>

        <group ref={layers}>
          {Array.from({ length: 6 }, (_, i) => (
            <group
              key={i}
              position={[0, (i - 2.5) * 0.48, 0]}
            >
              <RoundedBox
                args={[2.5, 0.12, 2.5]}
                radius={0.035}
                smoothness={2}
              >
                <meshPhysicalMaterial
                  color={active === i ? "#f5f7fa" : "#a9b7c9"}
                  metalness={0.92}
                  roughness={0.23}
                  clearcoat={0.7}
                />
              </RoundedBox>

              <RoundedBox
                position={[0, 0.1, 0]}
                args={[1.5, 0.08, 1.5]}
                radius={0.025}
                smoothness={2}
              >
                <meshStandardMaterial
                  color="#181c24"
                  metalness={0.8}
                  roughness={0.25}
                  emissive="#dde7f3"
                  emissiveIntensity={active === i ? 0.8 : 0}
                />
              </RoundedBox>

              {Array.from({ length: 8 }, (_, j) => (
                <group key={j}>
                  <mesh position={[(j - 3.5) * 0.26, 0.085, 1.04]}>
                    <boxGeometry args={[0.09, 0.025, 0.3]} />
                    <meshStandardMaterial
                      color="#dde7f3"
                      metalness={0.7}
                      roughness={0.25}
                    />
                  </mesh>

                  <mesh position={[(j - 3.5) * 0.26, 0.085, -1.04]}>
                    <boxGeometry args={[0.09, 0.025, 0.3]} />
                    <meshStandardMaterial
                      color="#dde7f3"
                      metalness={0.7}
                      roughness={0.25}
                    />
                  </mesh>
                </group>
              ))}
            </group>
          ))}
        </group>

        <group ref={rings}>
          {[0, 1, 2].map((i) => (
            <mesh
              key={i}
              rotation={[Math.PI / 2 + i * 0.45, i * 0.6, 0]}
            >
              <torusGeometry args={[2.15 + i * 0.22, 0.018, 8, 96]} />
              <meshStandardMaterial
                color="#a9b7c9"
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>

      </group>
    </>
  );
}

export default function IntelligenceCore({ active }) {
  const reduced = useReducedMotion();

  return (
    <div className="core-canvas" aria-hidden="true">
      <CoreBoundary>
        <Canvas
          camera={{ position: [4, 3, 7], fov: 43 }}
          dpr={[1, 1.25]}
          frameloop={reduced ? "demand" : "always"}
          gl={{ antialias: true, alpha: true }}
          fallback={<div className="core-fallback">INTELLIGENCE CORE</div>}
        >
          <Processor active={active} reduced={reduced} />
        </Canvas>
      </CoreBoundary>
    </div>
  );
}
