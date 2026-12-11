
import React, {
  useMemo,
  Suspense,
  Component,
} from "react";

import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Center,
  Html,
} from "@react-three/drei";

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.modelUrl !== this.props.modelUrl) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

function FallbackProduct({ wireframe, modelColor }) {
  return (
    <group>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.9, 1.05, 0.35, 32]} />
        <meshStandardMaterial
          color={modelColor}
          wireframe={wireframe}
          roughness={0.35}
          metalness={0.4}
        />
      </mesh>

      <mesh position={[0, 1.15, 0]}>
        <torusKnotGeometry args={[0.55, 0.18, 100, 16]} />
        <meshStandardMaterial
          color={modelColor}
          wireframe={wireframe}
          roughness={0.25}
          metalness={0.6}
        />
      </mesh>
    </group>
  );
}

function GlbModel({ url, wireframe, modelColor }) {
  const { scene } = useGLTF(url);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((child) => {
      if (!child.isMesh) return;

      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material];

      const updatedMaterials = materials.map((material) => {
        const copy = material.clone();

        copy.wireframe = wireframe;

        if (copy.color) {
          copy.color.set(modelColor);
        }

        return copy;
      });

      child.material = Array.isArray(child.material)
        ? updatedMaterials
        : updatedMaterials[0];
    });

    return clone;
  }, [scene, wireframe, modelColor]);

  return (
    <Center>
      <primitive object={clonedScene} />
    </Center>
  );
}

function ViewerLoader() {
  return (
    <Html center>
      <div className="model-loader">
        Loading 3D model...
      </div>
    </Html>
  );
}

export default function Viewer3D({
  modelUrl,
  background = "#f4f4f0",
  wireframe = false,
  modelColor = "#c0c0c0",
}) {
  const fallback = (
    <Center>
      <FallbackProduct
        wireframe={wireframe}
        modelColor={modelColor}
      />
    </Center>
  );

  return (
    <Canvas
      camera={{
        position: [0, 1.8, 4.2],
        fov: 45,
      }}
      shadows
    >
      <color attach="background" args={[background]} />

      <ambientLight intensity={1.2} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={2}
        castShadow
      />

      <directionalLight
        position={[-5, 3, -5]}
        intensity={0.8}
      />

      <ModelErrorBoundary
        key={modelUrl}
        modelUrl={modelUrl}
        fallback={fallback}
      >
        <Suspense fallback={<ViewerLoader />}>
          {modelUrl && (
            <GlbModel
              url={modelUrl}
              wireframe={wireframe}
              modelColor={modelColor}
            />
          )}
        </Suspense>
      </ModelErrorBoundary>

      <OrbitControls
        makeDefault
        enableRotate
        enableZoom
        enablePan
        enableDamping
        dampingFactor={0.05}
        minDistance={2}
        maxDistance={15}
      />
    </Canvas>
  );
}
