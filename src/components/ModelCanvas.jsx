import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import Lights from "./Lights";
import Loader from "./Loader";
import IPhone from "./IPhone";

const AnimatedPhone = ({ item, size }) => {
  const groupRef = useRef(null);
  const targetScale = size === "large" ? 17.2 : 15;

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const clampedDelta = Math.min(delta, 0.05);
    const nextScale = THREE.MathUtils.damp(
      group.scale.x,
      targetScale,
      6,
      clampedDelta
    );
    group.scale.setScalar(nextScale);
  });

  return (
    <group ref={groupRef} scale={15} position={[0, 0, 0]}>
      <Suspense fallback={<Loader />}>
        <IPhone item={item} />
      </Suspense>
    </group>
  );
};

const SceneControls = ({ resetSignal, isInteractingRef }) => {
  const controlsRef = useRef(null);

  useEffect(() => {
    if (resetSignal > 0 && controlsRef.current) {
      controlsRef.current.reset();
    }
  }, [resetSignal]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableZoom={false}
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      rotateSpeed={0.55}
      autoRotate
      autoRotateSpeed={0.85}
      minPolarAngle={Math.PI * 0.25}
      maxPolarAngle={Math.PI * 0.75}
      onStart={() => {
        isInteractingRef.current = true;
      }}
      onEnd={() => {
        isInteractingRef.current = false;
      }}
    />
  );
};

const ModelCanvas = ({ item, size, isInView, resetSignal }) => {
  const isInteractingRef = useRef(false);

  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={isInView ? "always" : "never"}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      style={{
        width: "100%",
        height: "100%",
        touchAction: "pan-y",
        cursor: "grab",
      }}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 4.15]} fov={45} />
      <ambientLight intensity={0.35} />
      <Lights />
      <SceneControls
        resetSignal={resetSignal}
        isInteractingRef={isInteractingRef}
      />
      <AnimatedPhone item={item} size={size} />
    </Canvas>
  );
};

export default ModelCanvas;
