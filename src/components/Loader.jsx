import { Html } from "@react-three/drei";

const Loader = () => {
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center gap-3 px-4 py-3 rounded-2xl bg-black/70 backdrop-blur-md border border-white/10">
        <div className="w-7 h-7 rounded-full border-2 border-white/20 border-t-white animate-spin" />
        <span className="text-xs font-medium tracking-wider uppercase text-white/80 whitespace-nowrap">
          Loading 3D…
        </span>
      </div>
    </Html>
  );
};

export default Loader;
