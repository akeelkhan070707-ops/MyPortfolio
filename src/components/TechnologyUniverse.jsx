import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const colors = [
  "#a78bfa",
  "#60a5fa",
  "#22d3ee",
  "#c084fc",
  "#818cf8",
  "#2dd4bf"
];

function Reactor({ active, reduced }) {
  const core = useRef();
  const rings = useRef();
  const material = useRef();
  const light = useRef();
  const outer = useRef();

  const accent = colors[active] || "#a78bfa";

  const target = useMemo(
    () => new THREE.Color(accent),
    [accent]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;

    if (material.current) {
      material.current.color.lerp(target, 1 - Math.exp(-5 * dt));
      material.current.emissive.lerp(target, 1 - Math.exp(-5 * dt));
    }

    if (light.current) {
      light.current.color.lerp(target, 1 - Math.exp(-5 * dt));
    }

    if (reduced) return;

    if (core.current) {
      core.current.rotation.y += dt * 0.28;
      core.current.rotation.x += dt * 0.12;
      core.current.position.y = Math.sin(time * 0.8) * 0.1;
    }

    if (rings.current) {
      rings.current.rotation.y += dt * 0.13;
      rings.current.rotation.z += dt * 0.06;
    }

    if (outer.current) {
      outer.current.rotation.y = THREE.MathUtils.lerp(
        outer.current.rotation.y,
        state.pointer.x * 0.3,
        0.04
      );

      outer.current.rotation.x = THREE.MathUtils.lerp(
        outer.current.rotation.x,
        -state.pointer.y * 0.2,
        0.04
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[3, 5, 5]}
        intensity={3}
      />

      <pointLight
        ref={light}
        position={[-3, 2, 3]}
        intensity={40}
        color={accent}
      />

      <Environment resolution={128}>
        <Lightformer
          intensity={5}
          position={[0, 4, 3]}
          scale={[5, 3, 1]}
        />

        <Lightformer
          intensity={4}
          color="#c4b5fd"
          position={[-4, 0, 2]}
        />

        <Lightformer
          intensity={2}
          position={[4, -2, 1]}
        />
      </Environment>

      <group ref={outer}>

        <group ref={core}>

          <mesh>
            <icosahedronGeometry args={[1.15, 0]} />

            <meshPhysicalMaterial
              ref={material}
              color={accent}
              metalness={0.88}
              roughness={0.13}
              clearcoat={1}
              emissive={accent}
              emissiveIntensity={0.18}
            />
          </mesh>

          <mesh scale={1.13}>
            <icosahedronGeometry args={[1.15, 0]} />

            <meshBasicMaterial
              color={accent}
              wireframe
              transparent
              opacity={0.5}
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
                args={[1.85 + ring * 0.18, 0.018, 8, 96]}
              />

              <meshStandardMaterial
                color={accent}
                emissive={accent}
                emissiveIntensity={0.6}
                metalness={0.7}
                roughness={0.2}
              />
            </mesh>
          ))}

          {colors.map((color, index) => {
            const angle = index * Math.PI / 3;
            const selected = active === index;

            return (
              <group
                key={index}
                position={[
                  Math.cos(angle) * 2.15,
                  Math.sin(angle * 2) * 0.55,
                  Math.sin(angle) * 2.15
                ]}
              >

                <mesh scale={selected ? 1.7 : 1}>
                  <sphereGeometry args={[0.09, 16, 16]} />

                  <meshStandardMaterial
                    color={selected ? "#ffffff" : color}
                    emissive={color}
                    emissiveIntensity={selected ? 4 : 0.5}
                  />
                </mesh>

                {selected && (
                  <mesh>
                    <sphereGeometry args={[0.23, 16, 16]} />

                    <meshBasicMaterial
                      color={color}
                      transparent
                      opacity={0.15}
                      depthWrite={false}
                    />
                  </mesh>
                )}

              </group>
            );
          })}

        </group>

      </group>
    </>
  );
}

export default function TechnologyUniverse({ active = -1 }) {
  const reduced = useReducedMotion();

  return (
    <Canvas
      camera={{ position: [0, 1.5, 7.2], fov: 44 }}
      dpr={[1, 1.5]}
      frameloop={reduced ? "demand" : "always"}
      gl={{ antialias: true, alpha: true }}
      fallback={
        <div className="technology-fallback">
          TECHNOLOGY CORE
        </div>
      }
    >
      <Reactor active={active} reduced={reduced} />
    </Canvas>
  );
}
