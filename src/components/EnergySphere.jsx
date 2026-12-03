
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

function Sphere() {
  const outer = useRef();
  const inner = useRef();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (outer.current) {
      outer.current.rotation.y += dt * 0.15;
      outer.current.rotation.x += dt * 0.08;
    }

    if (inner.current) {
      inner.current.rotation.y -= dt * 0.2;
    }
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.3}
      floatIntensity={0.6}
    >
      <mesh ref={outer}>
        <icosahedronGeometry args={[2, 3]} />

        <meshBasicMaterial
          color="#ff1744"
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>

      <mesh ref={inner}>
        <icosahedronGeometry args={[1.45, 1]} />

        <meshStandardMaterial
          color="#140006"
          emissive="#ff003c"
          emissiveIntensity={0.2}
          metalness={0.8}
          roughness={0.3}
          flatShading
        />
      </mesh>

      {[0, 1, 2].map((ring) => (
        <mesh
          key={ring}
          rotation={[ring * 0.8, ring * 0.5, 0]}
        >
          <torusGeometry
            args={[2.4 + ring * 0.25, 0.012, 6, 64]}
          />

          <meshBasicMaterial
            color="#ff1744"
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}
    </Float>
  );
}

export default function EnergySphere() {
  return (
    <div className="relative w-full min-w-0 max-w-[350px] h-[320px] mx-auto md:max-w-none md:h-[550px] overflow-hidden">

      <Canvas
        camera={{
          position: [0, 0, 8],
          fov: 45,
        }}
        dpr={[1, 1.25]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
        }}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
        }}
      >

        <ambientLight intensity={0.5} />

        <pointLight
          position={[4, 4, 4]}
          color="#ff003c"
          intensity={35}
        />

        <pointLight
          position={[-4, -2, 2]}
          color="#ffffff"
          intensity={12}
        />

        <Sphere />

        <OrbitControls
          target={[0, 0, 0]}
          enableZoom={false}
          enablePan={false}
          enableDamping
          rotateSpeed={0.5}
        />

      </Canvas>

    </div>
  );
}
