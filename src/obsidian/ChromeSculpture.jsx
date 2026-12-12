import { Component, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshReflectorMaterial, RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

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

function PortalScene({ reduced }) {
  const frames = useRef();

  useFrame((state, delta) => {
    if (reduced) return;

    const dt = Math.min(delta, 0.05);

    frames.current?.children.forEach((frame) => {
      frame.position.z += dt * 0.65;

      if (frame.position.z > 6) {
        frame.position.z -= 36;
      }
    });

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

      <group ref={frames}>
        {Array.from({ length: 12 }, (_, i) => (
          <group key={i} position={[0, 0, 3 - i * 3]}>

            {[
              [-2.65, 0, 0, 0.28, 5.5, 0.55],
              [2.65, 0, 0, 0.28, 5.5, 0.55],
              [0, 2.65, 0, 5.5, 0.28, 0.55],
              [0, -2.65, 0, 5.5, 0.28, 0.55]
            ].map(([x,y,z,w,h,d], j) => (
              <RoundedBox
                key={j}
                args={[w,h,d]}
                position={[x,y,z]}
                radius={0.06}
                smoothness={2}
              >
                <meshPhysicalMaterial
                  color="#a9b7c9"
                  metalness={0.95}
                  roughness={0.19}
                  clearcoat={1}
                  envMapIntensity={1.5}
                />
              </RoundedBox>
            ))}

            {[
              [-2.47, 0, 0.29, 0.025, 4.95],
              [2.47, 0, 0.29, 0.025, 4.95],
              [0, 2.47, 0.29, 4.95, 0.025],
              [0, -2.47, 0.29, 4.95, 0.025]
            ].map(([x,y,z,w,h], j) => (
              <mesh key={j} position={[x,y,z]}>
                <boxGeometry args={[w,h,0.025]} />
                <meshBasicMaterial color="#e4efff" />
              </mesh>
            ))}

          </group>
        ))}
      </group>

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
        Boolean(document.querySelector("[inert]"))
      );
    };

    update();

    const observer = new MutationObserver(update);

    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["inert"]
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
          <PortalScene reduced={reduced} />
        </Canvas>
      </PortalBoundary>
    </div>
  );
}


