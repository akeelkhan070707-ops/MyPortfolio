import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";

function TechnologyCore({ reduced }) {
  const core = useRef();
  const rings = useRef();
  const outer = useRef();

  useFrame((state, delta) => {
    if (reduced) return;

    if (core.current) {
      core.current.rotation.x += delta * 0.15;
      core.current.rotation.y += delta * 0.25;
      core.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.8) * 0.12;
    }

    if (rings.current) {
      rings.current.rotation.y += delta * 0.12;
      rings.current.rotation.z += delta * 0.05;
    }

    if (outer.current) {
      outer.current.rotation.y +=
        (state.pointer.x * 0.35 - outer.current.rotation.y) * 0.04;

      outer.current.rotation.x +=
        (-state.pointer.y * 0.2 - outer.current.rotation.x) * 0.04;
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[3, 5, 5]}
        intensity={2.5}
      />

      <pointLight
        position={[-3, 2, 3]}
        intensity={35}
        color="#a855f7"
      />

      <Environment resolution={64}>
        <Lightformer
          intensity={4}
          position={[0, 4, 3]}
          scale={[4, 4, 1]}
        />
        <Lightformer
          intensity={3}
          color="#8b5cf6"
          position={[-4, 0, 2]}
        />
      </Environment>

      <group ref={outer}>

        <group ref={core} scale={1.25}>
          <mesh>
            <icosahedronGeometry args={[1.05, 0]} />

            <meshPhysicalMaterial
              color="#e9ddff"
              metalness={0.85}
              roughness={0.16}
              clearcoat={1}
              emissive="#4c1d95"
              emissiveIntensity={0.35}
            />
          </mesh>

          <mesh scale={1.12}>
            <icosahedronGeometry args={[1.05, 0]} />
            <meshBasicMaterial
              color="#e9ddff"
              wireframe
              transparent
              opacity={0.35}
            />
          </mesh>
        </group>

        <group ref={rings}>

          {[0, 1, 2].map((ring) => (
            <mesh
              key={ring}
              rotation={[
                Math.PI / 2 + ring * 0.7,
                ring * 0.6,
                ring * 0.4
              ]}
            >
              <torusGeometry
                args={[1.85 + ring * 0.16, 0.012, 8, 96]}
              />
              <meshBasicMaterial
                color="#a78bfa"
                transparent
                opacity={0.8}
              />
            </mesh>
          ))}

          {Array.from({ length: 6 }, (_, index) => {
            const angle = index * Math.PI / 3;

            return (
              <mesh
                key={index}
                position={[
                  Math.cos(angle) * 2.1,
                  Math.sin(angle * 2) * 0.55,
                  Math.sin(angle) * 2.1
                ]}
              >
                <sphereGeometry args={[0.085, 16, 16]} />
                <meshStandardMaterial
                  color="#e9d5ff"
                  emissive="#8b5cf6"
                  emissiveIntensity={2}
                />
              </mesh>
            );
          })}

        </group>

      </group>
    </>
  );
}

export default function TechnologyUniverse() {
  const reduced = useReducedMotion();

  return (
    <Canvas
      camera={{ position: [0, 1.5, 6.5], fov: 42 }}
      dpr={[1, 1.5]}
      frameloop={reduced ? "demand" : "always"}
      gl={{ antialias: true, alpha: true }}
      fallback={<div className="technology-fallback">CORE</div>}
    >
      <TechnologyCore reduced={reduced} />
    </Canvas>
  );
}

