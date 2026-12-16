import { Environment, Lightformer } from "@react-three/drei";

const Lights = () => {
  return (
    <group name="lights">
      <Environment resolution={256} frames={1}>
        <group>
          <Lightformer
            form="rect"
            intensity={8}
            position={[-1, 0, -10]}
            scale={10}
            color="#495057"
          />
          <Lightformer
            form="rect"
            intensity={9}
            position={[-10, 2, 1]}
            scale={10}
            rotation-y={Math.PI / 2}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={9}
            position={[10, 0, 1]}
            scale={10}
            rotation-y={Math.PI / 2}
            color="#ffffff"
          />
        </group>
      </Environment>

      <spotLight
        position={[-2, 10, 5]}
        angle={0.2}
        penumbra={1}
        decay={0}
        intensity={Math.PI * 0.25}
        color="#f8f9fa"
      />
      <spotLight
        position={[0, -20, 10]}
        angle={0.2}
        penumbra={1}
        decay={0}
        intensity={Math.PI * 0.2}
        color="#f8f9fa"
      />
      <spotLight
        position={[0, 15, 5]}
        angle={0.2}
        penumbra={1}
        decay={0.1}
        intensity={Math.PI * 2.5}
      />
    </group>
  );
};

export default Lights;
