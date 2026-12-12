import { Component, useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer,

  OrbitControls
} from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const COUNT = 480;

class OriginBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("Titanium Origin:", error);
  }

  render() {
    if (this.state.failed) {
      return <OriginFallback />;
    }

    return this.props.children;
  }
}

function OriginFallback() {
  return (
    <div className="origin-fallback">
      <div className="origin-fallback-planet" />
      <span>TITANIUM ORIGIN</span>
    </div>
  );
}

function TitaniumPlanet({ expanded, reduced }) {
  const mesh = useRef();
  const group = useRef();
  const elapsed = useRef(0);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const fragments = useMemo(() => {
    return Array.from({ length: COUNT }, (_, i) => {
      const phi = Math.acos(1 - 2 * (i + 0.5) / COUNT);
      const theta = i * Math.PI * (3 - Math.sqrt(5));

      const normal = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(theta)
      );

      const radius =
        2.05 + Math.sin(i * 2.73) * 0.065;

      const target = normal.clone().multiplyScalar(radius);

      const scattered = normal.clone().multiplyScalar(
        3.2 + Math.sin(i * 1.71) * 0.7
      );

      scattered.y += Math.sin(i * 3.2) * 0.45;

      const rotation = new THREE.Quaternion()
        .setFromUnitVectors(
          new THREE.Vector3(0, 0, 1),
          normal
        );

      return {
        target,
        scattered,
        rotation,
        normal,
        position: reduced
          ? target.clone()
          : scattered.clone(),
        delay: (i % 31) * 0.025,
        width: 0.25 + (i % 7) * 0.014,
        height: 0.24 + (i % 5) * 0.018
      };
    });
  }, [reduced]);

  useFrame((state, delta) => {
    if (!mesh.current || !group.current) return;

    const dt = Math.min(delta, 0.05);

    elapsed.current += dt;

    fragments.forEach((fragment, i) => {
      const ready =
        elapsed.current > fragment.delay;

      const target = expanded
        ? fragment.scattered
        : fragment.target;

      const speed = reduced
        ? 1
        : ready
          ? 1 - Math.exp(-dt * 2.8)
          : 0;

      fragment.position.lerp(target, speed);

      dummy.position.copy(fragment.position);

      dummy.quaternion.copy(fragment.rotation);

      dummy.scale.set(
        fragment.width,
        fragment.height,
        0.15
      );

      dummy.updateMatrix();

      mesh.current.setMatrixAt(i, dummy.matrix);
    });

    mesh.current.instanceMatrix.needsUpdate = true;

    if (!reduced) {
      group.current.rotation.y += dt * 0.12;

      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        state.pointer.y * 0.2,
        0.035
      );

      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        -0.15 + state.pointer.x * 0.12,
        0.035
      );

      group.current.position.y =
        0.1 + Math.sin(state.clock.elapsedTime * 0.7) * 0.12;
    }
  });

  return (
    <group ref={group} rotation={[0.1, 0.3, -0.15]}>

      <mesh>
        <sphereGeometry args={[1.91, 48, 32]} />
        <meshStandardMaterial
          color="#101217"
          metalness={0.65}
          roughness={0.4}
        />
      </mesh>

      <instancedMesh
        ref={mesh}
        args={[null, null, COUNT]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />

        <meshPhysicalMaterial
          color="#a9b7c9"
          metalness={0.88}
          roughness={0.34}
          clearcoat={0.25}
          envMapIntensity={1.1}
        />
      </instancedMesh>

    </group>
  );
}

function OrbitalArchitecture({ reduced }) {
  const rings = useRef();

  useFrame((state, delta) => {
    if (!rings.current || reduced) return;

    rings.current.rotation.y +=
      Math.min(delta, 0.05) * 0.08;

    rings.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.25) * 0.15;
  });

  return (
    <group ref={rings}>

      {[0, 1, 2].map((ring) => (
        <group
          key={ring}
          rotation={[
            0.6 + ring * 0.8,
            ring * 0.7,
            0.3
          ]}
        >

          <mesh>
            <torusGeometry
              args={[
                2.55 + ring * 0.28,
                ring === 0 ? 0.045 : 0.022,
                12,
                128
              ]}
            />

            <meshStandardMaterial
              color="#a9b7c9"
              metalness={0.85}
              roughness={0.32}
              envMapIntensity={1.1}
            />
          </mesh>

          <mesh
            position={[
              2.55 + ring * 0.28,
              0,
              0
            ]}
          >
            <sphereGeometry args={[0.075, 16, 12]} />
            <meshBasicMaterial color="#dde7f3" />
          </mesh>

        </group>
      ))}

    </group>
  );
}

function OriginWorld({ expanded, reduced }) {
  return (
    <>

      

      <fog attach="fog" args={["#08090c", 14, 35]} />

      <ambientLight intensity={0.7} />

      <directionalLight
        position={[4, 6, 5]}
        intensity={1.8}
        color="#e5edf8"
      />

      <Environment resolution={128}>

        <Lightformer
          intensity={3.5}
          position={[0, 5, 2]}
          scale={[7, 2, 1]}
        />

        <Lightformer
          intensity={2.5}
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[3, 6, 1]}
        />

        <Lightformer
          intensity={2}
          position={[5, 2, -3]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[4, 6, 1]}
          color="#b7c9e5"
        />

      </Environment>

      <TitaniumPlanet
        expanded={expanded}
        reduced={reduced}
      />

      <OrbitalArchitecture reduced={reduced} />

      

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping={!reduced}
        rotateSpeed={0.4}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI * 0.65}
      />

    </>
  );
}

export default function ContactGlobe() {
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="origin-container">

      <OriginBoundary>

        <Canvas
          camera={{
            position: [0, 1.3, 9.8],
            fov: 45,
            near: 0.1,
            far: 60
          }}
          dpr={[1, 1.25]}
          gl={{
            antialias: true, alpha: true,
            powerPreference: "default"
          }}
          fallback={<OriginFallback />}
        >

          <OriginWorld
            expanded={expanded}
            reduced={reduced}
          />

        </Canvas>

      </OriginBoundary>

      <div className="origin-interface">

        <div>
          <span className="origin-indicator" />
          {expanded ? "EXPANDED STATE" : "ORIGIN SYSTEM"}
        </div>

        <button
          type="button"
          aria-pressed={expanded}
          onClick={() => setExpanded(value => !value)}
        >
          {expanded ? "Reassemble" : "Explore structure"}
          <span>{expanded ? "-" : "+"}</span>
        </button>

      </div>

    </div>
  );
}


