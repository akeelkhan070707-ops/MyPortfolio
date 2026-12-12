import { Component, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  OrbitControls
} from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const COUNT = 512;

function createShapes() {
  const shapes = Array.from({ length: 7 }, () => []);

  for (let i = 0; i < COUNT; i++) {
    const x = i % 8;
    const y = Math.floor(i / 8) % 8;
    const z = Math.floor(i / 64);

    // Signature cube
    const angle = y * 0.12;
    const px = (x - 3.5) * 0.53;
    const pz = (z - 3.5) * 0.53;

    shapes[0].push(new THREE.Vector3(
      px * Math.cos(angle) - pz * Math.sin(angle),
      (y - 3.5) * 0.53,
      px * Math.sin(angle) + pz * Math.cos(angle)
    ));

    // Cybersecurity: Shield
    const sy = (y - 3.5) * 0.61;
    const width = Math.min(1, (y + 1) / 4);

    shapes[1].push(new THREE.Vector3(
      (x - 3.5) * 0.58 * width,
      sy,
      (z - 3.5) * 0.19
    ));

    // Programming: Code brackets
    const side = x < 4 ? -1 : 1;
    const distance = Math.abs(y - 3.5) * 0.36;

    shapes[2].push(new THREE.Vector3(
      side * (0.55 + distance + (x % 4) * 0.25),
      (y - 3.5) * 0.63,
      (z - 3.5) * 0.22
    ));

    // IoT: Processor
    const edge = x === 0 || x === 7 ||
                 y === 0 || y === 7;

    shapes[3].push(new THREE.Vector3(
      (x - 3.5) * (edge ? 0.76 : 0.52),
      (y - 3.5) * (edge ? 0.76 : 0.52),
      (z - 3.5) * 0.20
    ));

    // Web: Layered interfaces
    shapes[4].push(new THREE.Vector3(
      (x - 3.5) * 0.55 + (z - 3.5) * 0.16,
      (y - 3.5) * 0.43 + (z - 3.5) * 0.12,
      (z - 3.5) * 0.62
    ));

    // Cloud: Volumetric clusters
    const phi = Math.acos(1 - 2 * (i + 0.5) / COUNT);
    const theta = i * Math.PI * (3 - Math.sqrt(5));
    const radius = 1.65 + 0.3 * Math.sin(theta * 3);

    shapes[5].push(new THREE.Vector3(
      Math.sin(phi) * Math.cos(theta) * radius * 1.65,
      Math.cos(phi) * radius * 0.85,
      Math.sin(phi) * Math.sin(theta) * radius
    ));

    // Database: Layered cylinder
    const ring = Math.floor(i / 64);
    const a = (i % 64) / 64 * Math.PI * 2;

    shapes[6].push(new THREE.Vector3(
      Math.cos(a) * 1.9,
      (ring - 3.5) * 0.58,
      Math.sin(a) * 1.9
    ));
  }

  return shapes;
}

class MorphBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("Titanium Morph:", error);
  }

  render() {
    return this.state.failed
      ? <div className="core-fallback">TITANIUM MORPH</div>
      : this.props.children;
  }
}

function MorphSculpture({ active, reduced }) {
  const mesh = useRef();
  const sculpture = useRef();

  const shapes = useMemo(createShapes, []);

  const positions = useMemo(
    () => shapes[0].map(point => point.clone()),
    [shapes]
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    if (!mesh.current || !sculpture.current) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const index = Math.max(0, Math.min(6, active + 1));
    const target = shapes[index];

    for (let i = 0; i < COUNT; i++) {
      const speed = reduced
        ? 1
        : 1 - Math.exp(-(2.8 + (i % 13) * 0.13) * dt);

      positions[i].lerp(target[i], speed);

      dummy.position.copy(positions[i]);

      if (!reduced) {
        dummy.position.y += Math.sin(t * 1.3 + i * 0.15) * 0.035;
      }

      dummy.rotation.set(
        index === 0 ? 0.08 * Math.sin(i) : 0,
        index === 0 ? Math.floor(i / 8) % 8 * 0.12 : 0,
        0
      );

      const size = index === 5 ? 0.24 : 0.40;

      dummy.scale.setScalar(size);
      dummy.updateMatrix();

      mesh.current.setMatrixAt(i, dummy.matrix);
    }

    mesh.current.instanceMatrix.needsUpdate = true;

    if (!reduced) {
      sculpture.current.rotation.y += dt * 0.13;

      sculpture.current.rotation.x = THREE.MathUtils.lerp(
        sculpture.current.rotation.x,
        -0.12 + state.pointer.y * 0.18,
        1 - Math.exp(-3 * dt)
      );
    }
  });

  return (
    <group ref={sculpture} rotation={[0.1, 0.4, 0]}>
      <instancedMesh
        ref={mesh}
        args={[null, null, COUNT]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />

        <meshPhysicalMaterial
          color="#a9b7c9"
          metalness={0.85}
          roughness={0.38}
          clearcoat={0.25}
          envMapIntensity={0.9}
        />
      </instancedMesh>
    </group>
  );
}

function MorphWorld({ active, reduced }) {
  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[5, 7, 8]}
        intensity={1.5}
        color="#f5f7fa"
      />

      <Environment resolution={128}>
        <Lightformer
          intensity={3.5}
          position={[0, 6, 4]}
          scale={[10, 3, 1]}
        />

        <Lightformer
          intensity={2.5}
          position={[-6, 0, 3]}
          scale={[3, 10, 1]}
        />

        <Lightformer
          intensity={2}
          position={[5, -3, 2]}
          scale={[4, 7, 1]}
        />
      </Environment>

      <MorphSculpture active={active} reduced={reduced} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping={!reduced}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI * 3 / 4}
      />
    </>
  );
}

export default function IntelligenceCore({ active = -1 }) {
  const reduced = useReducedMotion();

  return (
    <div className="core-canvas">
      <MorphBoundary>
        <Canvas
          camera={{
            position: [0, 0.6, 10],
            fov: 38
          }}
          dpr={[1, 1.25]}
          frameloop={reduced ? "demand" : "always"}
          gl={{ antialias: true, alpha: true }}
          fallback={
            <div className="core-fallback">TITANIUM MORPH</div>
          }
        >
          <MorphWorld active={active} reduced={reduced} />
        </Canvas>
      </MorphBoundary>
    </div>
  );
}

