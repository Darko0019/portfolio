import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Planet from "./Planet";

export default function PlanetCanvas({
  texture,
  className,
  size = 1,
  enableControls = false,
}) {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Planet texture={texture} size={size} />
        {enableControls && (
          <OrbitControls enableZoom={false} enablePan={false} />
        )}
      </Canvas>
    </div>
  );
}
