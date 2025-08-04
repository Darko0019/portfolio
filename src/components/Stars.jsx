import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const STAR_COUNT = 1500;

export default function Stars() {
  const geometryRef = useRef();
  const materialRef = useRef();
  const groupRef = useRef();

  const starData = useMemo(() => {
    const data = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      const x = (Math.random() - 0.5) * 100;
      const y = (Math.random() - 0.5) * 100;
      const z = (Math.random() - 0.5) * 100;
      const size = Math.random() * 0.2 + 0.05;
      data.push({ x, y, z, size });
    }
    return data;
  }, []);

  const positions = new Float32Array(STAR_COUNT * 3);
  const sizes = new Float32Array(STAR_COUNT);

  starData.forEach((star, i) => {
    positions[i * 3] = star.x;
    positions[i * 3 + 1] = star.y;
    positions[i * 3 + 2] = star.z;
    sizes[i] = star.size;
  });

  useFrame((_, delta) => {
    const pos = geometryRef.current.attributes.position.array;
    const sizeAttr = geometryRef.current.attributes.size.array;

    for (let i = 0; i < STAR_COUNT; i++) {
      const i3 = i * 3;

      pos[i3] *= 0.995;
      pos[i3 + 1] *= 0.995;
      pos[i3 + 2] *= 0.995;

      sizeAttr[i] *= 0.995;

      if (sizeAttr[i] < 0.01) {
        pos[i3] = (Math.random() - 0.5) * 100;
        pos[i3 + 1] = (Math.random() - 0.5) * 100;
        pos[i3 + 2] = (Math.random() - 0.5) * 100;
        sizeAttr[i] = Math.random() * 0.2 + 0.05;
      }
    }

    geometryRef.current.attributes.position.needsUpdate = true;
    geometryRef.current.attributes.size.needsUpdate = true;

    // Orbit (rotate) the whole group
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry ref={geometryRef}>
          <bufferAttribute
            attach="attributes-position"
            array={positions}
            count={positions.length / 3}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            array={sizes}
            count={sizes.length}
            itemSize={1}
          />
        </bufferGeometry>
        <shaderMaterial
          ref={materialRef}
          attach="material"
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          transparent
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={{
            color: { value: new THREE.Color("white") },
          }}
        />
      </points>
    </group>
  );
}

const vertexShader = `
  attribute float size;
  varying float vSize;

  void main() {
    vSize = size;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  uniform vec3 color;
  varying float vSize;

  void main() {
    float dist = distance(gl_PointCoord, vec2(0.5));
    float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
    gl_FragColor = vec4(color, alpha * 0.9);
  }
`;