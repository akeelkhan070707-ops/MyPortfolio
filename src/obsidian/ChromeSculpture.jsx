import { Component, useRef, useState, useEffect, useLayoutEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshReflectorMaterial } from "@react-three/drei";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const FRAME_COUNT = 12;
const INSTANCE_COUNT = FRAME_COUNT * 4;

class PortalBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed
      ? <div className="portal-fallback" />
      : this.props.children;
  }
}

function InstancedPortal({ reduced, paused }) {
  const beams = useRef();
  const strips = useRef();

  const positions = useRef(
    Array.from({ length: FRAME_COUNT }, (_, i) => 3 - i * 3)
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const beamGeometry = useMemo(
    () => new RoundedBoxGeometry(0.28, 5.5, 0.55, 2, 0.06),
    []
  );

  useEffect(() => {
    return () => beamGeometry.dispose();
  }, [beamGeometry]);

  function updateInstances() {
    if (!beams.current || !strips.current) return;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const z = positions.current[i];

      for (let j = 0; j < 4; j++) {
        const index = i * 4 + j;
        const horizontal = j >= 2;
        const side = j % 2 === 0 ? -1 : 1;

        dummy.position.set(
          horizontal ? 0 : side * 2.65,
          horizontal ? -side * 2.65 : 0,
          z
        );

        dummy.rotation.set(
          0,
          0,
          horizontal ? Math.PI / 2 : 0
        );

        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();

        beams.current.setMatrixAt(index, dummy.matrix);

        dummy.position.set(
          horizontal ? 0 : side * 2.47,
          horizontal ? -side * 2.47 : 0,
          z + 0.29
        );

        dummy.updateMatrix();

        strips.current.setMatrixAt(index, dummy.matrix);
      }
    }

    beams.current.instanceMatrix.needsUpdate = true;
    strips.current.instanceMatrix.needsUpdate = true;
  }

  useLayoutEffect(() => {
    beams.current.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    strips.current.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    updateInstances();
  }, []);

  useFrame((state, delta) => {
    if (reduced || paused) return;

    const dt = Math.min(delta, 0.05);

    for (let i = 0; i < FRAME_COUNT; i++) {
      positions.current[i] += dt * 0.65;

      if (positions.current[i] > 6) {
        positions.current[i] -= 36;
      }
    }

    updateInstances();

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.45,
      0.025
    );

    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      0.15 + state.pointer.y * 0.2,
      0.025
    );

    state.camera.lookAt(0, 0, -12);
  });

  return (
    <>
      <instancedMesh
        ref={beams}
        args={[beamGeometry, undefined, INSTANCE_COUNT]}
        frustumCulled={false}
      >
        <meshPhysicalMaterial
          color="#a9b7c9"
          metalness={0.95}
          roughness={0.19}
          clearcoat={1}
          envMapIntensity={1.5}
        />
      </instancedMesh>

      <instancedMesh
        ref={strips}
        args={[undefined, undefined, INSTANCE_COUNT]}
        frustumCulled={false}
      >
        <boxGeometry args={[0.025, 4.95, 0.025]} />
        <meshBasicMaterial color="#e4efff" />
      </instancedMesh>
    </>
  );
}

function PortalScene({ reduced, paused }) {
  return (
    <>
      <color attach="background" args={["#08090c"]} />
      <fog attach="fog" args={["#08090c", 12, 48]} />

      <ambientLight intensity={0.5} />

      <Environment resolution={128}>
        <Lightformer
          intensity={5}
          position={[0, 5, 0]}
          scale={[8, 2, 1]}
        />
        <Lightformer
          intensity={4}
          position={[-5, 0, 2]}
          scale={[2, 8, 1]}
        />
        <Lightformer
          intensity={3}
          color="#b7c9e5"
          position={[5, 2, -5]}
          scale={[3, 8, 1]}
        />
      </Environment>

      <InstancedPortal reduced={reduced} paused={paused} />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -2.81, -12]}
      >
        <planeGeometry args={[60, 100]} />

        <MeshReflectorMaterial
          color="#141820"
          resolution={128}
          mirror={0.7}
          mixBlur={1}
          mixStrength={0.8}
          blur={[200, 80]}
          roughness={0.35}
          metalness={0.65}
        />
      </mesh>
    </>
  );
}

export default function ChromeSculpture() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const update = () => {
      setPaused(
        document.hidden ||
        (Boolean(document.querySelector("[inert]")) && !document.querySelector(".fourth-dimension-reveal"))
      );
    };

    update();

    const observer = new MutationObserver(update);

    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["inert", "class"]
    });

    document.addEventListener("visibilitychange", update);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div className="obsidian-sculpture" aria-hidden="true">
      <PortalBoundary>
        <Canvas
          camera={{
            position: [0, 0.15, 8],
            fov: 65,
            near: 0.1,
            far: 80
          }}
          dpr={[1, 1]}
          frameloop={reduced || paused ? "demand" : "always"}
          gl={{ antialias: true }}
          fallback={<div className="portal-fallback" />}
        >
          <PortalScene reduced={reduced} paused={paused} />
        </Canvas>
      </PortalBoundary>
    </div>
  );
}

