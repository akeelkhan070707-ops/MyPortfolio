import { useRef, Component } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  RoundedBox,
  MeshReflectorMaterial
} from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Staircase({ position, rotation, active }) {
  const steps = useRef();
  const progress = useRef(0);
  const speed = useRef(1.4);
  const direction = useRef(1);
  const hovered = useRef(false);
  const reduced = useReducedMotion();

  useFrame((state, delta) => {
    if (!steps.current || reduced) return;

    const dt = Math.min(delta, 0.05);

    speed.current = THREE.MathUtils.lerp(
      speed.current,
      hovered.current || active ? 4.5 : 1.4,
      1 - Math.exp(-3 * dt)
    );

    progress.current += dt * speed.current * direction.current;

    steps.current.children.forEach((step, i) => {
      const p = ((i + progress.current) % 14 + 14) % 14;

      step.position.y = p * 0.24;
      step.position.z = -p * 0.42;

      const fade = Math.min(1, p / 0.7, (14 - p) / 0.7);

      step.scale.setScalar(Math.max(0.001, fade));
    });
  });

  return (
    <group
      position={position}
      rotation={rotation}
      onPointerOver={(e) => {
        e.stopPropagation();
        hovered.current = true;
      }}
      onPointerOut={() => {
        hovered.current = false;
      }}
      onClick={(e) => {
        e.stopPropagation();
        direction.current *= -1;
      }}
    >
      <group ref={steps}>
        {Array.from({ length: 14 }, (_, i) => (
          <group
            key={i}
            position={[0, i * 0.24, -i * 0.42]}
          >
            <RoundedBox
              args={[3.5, 0.20, 0.40]}
              radius={0.018}
              smoothness={2}
            >
              <meshPhysicalMaterial
                color="#c4ceda"
                metalness={0.85}
                roughness={0.32}
                clearcoat={0.35}
                envMapIntensity={1.4}
              />
            </RoundedBox>

            <mesh position={[0, 0.07, 0.205]}>
              <boxGeometry args={[3.35, 0.018, 0.012]} />
              <meshStandardMaterial
                color={active ? "#ffffff" : "#8996a8"}
                emissive={active ? "#dde7f3" : "#000000"}
                emissiveIntensity={active ? 1.5 : 0}
                metalness={0.5}
                roughness={0.35}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function World({ reduced, active }) {
  const architecture = useRef();

  useFrame((state, delta) => {
    if (reduced) return;

    const t = state.clock.elapsedTime;
    const speed = Math.min(delta * 1.5, 1);

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      8 + state.pointer.x * 1.2,
      speed
    );

    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      5 + state.pointer.y * 0.6,
      speed
    );

    state.camera.lookAt(0, 2.8, -2);

    if (architecture.current) {
      architecture.current.position.y =
        Math.sin(t * 0.45) * 0.12;
    }
  });

  return (
    <>
      <color attach="background" args={["#08090c"]} />
      <fog attach="fog" args={["#08090c", 25, 80]} />

      <ambientLight intensity={1.1} />
     <directionalLight position={[5, 10, 8]} intensity={2.5} color="#e4efff" />
     <directionalLight position={[-6, 4, -5]} intensity={2} color="#b7c9e5" />

      <Environment resolution={128}>
        <Lightformer
          intensity={7}
          position={[0, 10, 4]}
          scale={[12, 6, 1]}
        />
        <Lightformer
          intensity={5}
          position={[-8, 3, 0]}
          scale={[3, 12, 1]}
        />
        <Lightformer
          intensity={4}
          color="#b7c9e5"
          position={[8, 5, -8]}
          scale={[5, 10, 1]}
        />
      </Environment>

      <group ref={architecture}>
        {Array.from({ length: 4 }, (_, i) => (
          <group
            key={i}
            rotation={[0, i * Math.PI / 2, 0]}
          >
            <Staircase
              position={[3, i * 1.2, 2]}
              rotation={[0, 0, 0]}
              active={active === i}
            />
          </group>
        ))}

        {[-1, 1].map((side) => (
          <group key={side}>
            <RoundedBox
              position={[side * 5.5, 4, -5]}
              args={[0.4, 9, 0.4]}
              radius={0.03}
              smoothness={2}
            >
              <meshStandardMaterial
                color="#7c899a"
                metalness={0.95}
                roughness={0.25}
              />
            </RoundedBox>

            <mesh position={[side * 5.5, 4, -4.78]}>
              <boxGeometry args={[0.025, 8.8, 0.02]} />
              <meshBasicMaterial color="#dde7f3" />
            </mesh>
          </group>
        ))}

        <RoundedBox
          position={[0, 8.5, -5]}
          args={[11.4, 0.4, 0.4]}
          radius={0.04}
          smoothness={2}
        >
          <meshStandardMaterial
            color="#dce5f0"
            metalness={0.95}
            roughness={0.2}
          />
        </RoundedBox>
      </group>

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.4, 0]}
      >
        <planeGeometry args={[100, 100]} />
        <MeshReflectorMaterial
          resolution={256}
          color="#141820"
          mirror={0.65}
          mixBlur={1}
          mixStrength={0.8}
          blur={[200, 80]}
          roughness={0.35}
          metalness={0.6}
        />
      </mesh>
    </>
  );
}

export default function IdentityArchitecture({ active }) {
  const reduced = useReducedMotion();

  return (
    <div className="dimension-world" aria-hidden="true">
      <SceneBoundary>
        <Canvas
          camera={{ position: [8, 5, 17], fov: 48 }}
          onCreated={({ camera }) => camera.lookAt(0, 2.8, -2)}
          dpr={[1, 1.25]}
          frameloop={reduced ? "demand" : "always"}
          gl={{ antialias: true }}
          fallback={null}
        >
          <World reduced={reduced} active={active} />
        </Canvas>
      </SceneBoundary>
    </div>
  );
}



