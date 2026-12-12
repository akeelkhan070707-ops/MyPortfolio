import { Component, useRef, useMemo } from "react";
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

  componentDidCatch(error) {
    console.error("Spatial Intelligence:", error);
  }

  render() {
    return this.state.failed
      ? <div className="core-fallback">SPATIAL INTELLIGENCE</div>
      : this.props.children;
  }
}

function Architecture({ active, reduced }) {
  const assembly = useRef();
  const blades = useRef();
  const rings = useRef();

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();

    shape.moveTo(0.65, -0.12);
    shape.quadraticCurveTo(1.4, -0.42, 2.7, -0.22);
    shape.lineTo(2.95, 0.25);
    shape.quadraticCurveTo(1.7, 0.42, 0.85, 0.18);
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.045,
      bevelSegments: 2,
      curveSegments: 24,
      steps: 1
    });
  }, []);

  useFrame((state, delta) => {
    if (reduced) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const smooth = 1 - Math.exp(-4 * dt);

    if (assembly.current) {
      assembly.current.rotation.z += dt * 0.12;

      assembly.current.rotation.y = THREE.MathUtils.lerp(
        assembly.current.rotation.y,
        state.pointer.x * 0.22,
        smooth
      );

      assembly.current.rotation.x = THREE.MathUtils.lerp(
        assembly.current.rotation.x,
        -0.12 + state.pointer.y * 0.16,
        smooth
      );
    }

    blades.current?.children.forEach((blade, i) => {
      const selected = active === Math.floor(i / 2);

      const target =
        i * Math.PI / 6 +
        Math.sin(t * 0.85) * 0.16 +
        (selected ? 0.38 : 0);

      blade.rotation.z = THREE.MathUtils.lerp(
        blade.rotation.z,
        target,
        smooth
      );

      blade.position.z = THREE.MathUtils.lerp(
        blade.position.z,
        selected ? 1.05 : 0,
        smooth
      );
    });

    rings.current?.children.forEach((ring, i) => {
      ring.rotation.z += dt * (i % 2 ? -0.13 : 0.09);
    });
  });

  return (
    <>
      <ambientLight intensity={0.65} />

      <directionalLight
        position={[4, 6, 8]}
        intensity={2.5}
        color="#f5f7fa"
      />

      <Environment resolution={128}>
        <Lightformer
          intensity={7}
          position={[0, 6, 4]}
          scale={[10, 3, 1]}
        />

        <Lightformer
          intensity={5}
          position={[-6, 0, 3]}
          scale={[3, 9, 1]}
        />

        <Lightformer
          intensity={4}
          position={[5, -3, 2]}
          scale={[4, 7, 1]}
        />
      </Environment>

      <group ref={assembly}>

        <group ref={rings}>
          {[3.05, 3.35, 3.65].map((radius, i) => (
            <group key={i} position={[0, 0, -i * 0.85]}>

              <mesh>
                <torusGeometry args={[radius, 0.065, 12, 128]} />

                <meshPhysicalMaterial
                  color="#a9b7c9"
                  metalness={0.98}
                  roughness={0.2}
                  clearcoat={0.8}
                />
              </mesh>

              {Array.from({ length: 12 }, (_, j) => (
                <mesh
                  key={j}
                  rotation={[0, 0, j * Math.PI / 6]}
                >
                  <torusGeometry
                    args={[radius, 0.13, 8, 16, 0.3]}
                  />

                  <meshStandardMaterial
                    color="#dde7f3"
                    metalness={0.95}
                    roughness={0.28}
                  />
                </mesh>
              ))}

            </group>
          ))}
        </group>

        <group ref={blades}>
          {Array.from({ length: 12 }, (_, i) => {
            const selected = active === Math.floor(i / 2);

            return (
              <group
                key={i}
                rotation={[
                  0,
                  0,
                  i * Math.PI / 6 +
                  (reduced && selected ? 0.38 : 0)
                ]}
                position={[0, 0, reduced && selected ? 1.05 : 0]}
              >
                <mesh geometry={geometry}>
                  <meshPhysicalMaterial
                    color={selected ? "#f5f7fa" : "#a9b7c9"}
                    metalness={0.95}
                    roughness={0.19}
                    clearcoat={0.65}
                    envMapIntensity={selected ? 2 : 1.2}
                  />
                </mesh>
              </group>
            );
          })}
        </group>

        <mesh position={[0, 0, -0.5]}>
          <torusGeometry args={[0.8, 0.025, 12, 96]} />
          <meshBasicMaterial color="#dde7f3" />
        </mesh>

        <mesh position={[0, 0, -0.7]}>
          <icosahedronGeometry args={[0.52, 2]} />
          <meshPhysicalMaterial
            color="#dde7f3"
            metalness={1}
            roughness={0.12}
            clearcoat={1}
          />
        </mesh>

      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping={!reduced}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI * 2 / 3}
        minAzimuthAngle={-Math.PI / 3}
        maxAzimuthAngle={Math.PI / 3}
      />
    </>
  );
}

export default function IntelligenceCore({ active }) {
  const reduced = useReducedMotion();

  return (
    <div className="core-canvas">
      <CoreBoundary>
        <Canvas
          camera={{ position: [3.5, 2.1, 9.5], fov: 43 }}
          dpr={[1, 1.25]}
          frameloop={reduced ? "demand" : "always"}
          gl={{ antialias: true, alpha: true }}
          fallback={
            <div className="core-fallback">
              SPATIAL INTELLIGENCE
            </div>
          }
        >
          <Architecture active={active} reduced={reduced} />
        </Canvas>
      </CoreBoundary>
    </div>
  );
}


