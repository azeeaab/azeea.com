import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CYAN = new THREE.Color("hsl(186, 100%, 66%)");
const scroll = { y: 0 };

function Spin({ children, speed, x, phase }: { children: React.ReactNode; speed: number; x: number; phase: number }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!g.current) return;
    const t = clock.getElapsedTime();
    g.current.rotation.y = t * speed + scroll.y * 0.004 + phase;
    g.current.rotation.x = Math.sin(t * 0.6 + phase) * 0.18;
    g.current.position.y = Math.sin(t * 0.9 + phase) * 0.12;
    g.current.position.x = x;
  });
  return <group ref={g}>{children}</group>;
}

const metal = <meshStandardMaterial color="#d9dee6" metalness={0.9} roughness={0.22} />;
const glow = <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={1.6} toneMapped={false} />;

/** Firefly: a pendant with a glowing window. */
function Firefly() {
  return (
    <group scale={0.95}>
      <mesh>{<torusGeometry args={[0.62, 0.09, 32, 96]} />}{metal}</mesh>
      <mesh scale={[1, 1, 0.45]}><sphereGeometry args={[0.52, 48, 48]} />{glow}</mesh>
      <mesh position={[0, 0.78, 0]}><torusGeometry args={[0.12, 0.035, 16, 48]} />{metal}</mesh>
    </group>
  );
}

/** Lynx: a wrist-worn screen on a band. */
function Lynx() {
  return (
    <group scale={0.9} rotation={[0.2, 0, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.78, 0.13, 24, 96]} /><meshStandardMaterial color="#2a3240" metalness={0.4} roughness={0.5} /></mesh>
      <mesh position={[0, 0, 0.82]}><boxGeometry args={[0.72, 0.56, 0.12]} />{metal}</mesh>
      <mesh position={[0, 0, 0.89]}><boxGeometry args={[0.62, 0.46, 0.02]} />{glow}</mesh>
    </group>
  );
}

/** Panthera: glasses. */
function Panthera() {
  return (
    <group scale={0.85}>
      {[-0.52, 0.52].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh><torusGeometry args={[0.38, 0.05, 20, 64]} />{metal}</mesh>
          <mesh><circleGeometry args={[0.35, 48]} /><meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.5} transparent opacity={0.35} side={THREE.DoubleSide} /></mesh>
        </group>
      ))}
      <mesh><boxGeometry args={[0.3, 0.05, 0.05]} />{metal}</mesh>
      {[-0.9, 0.9].map((x) => (
        <mesh key={x} position={[x, 0.05, -0.45]} rotation={[0, Math.PI / 2, 0]}><boxGeometry args={[0.9, 0.05, 0.05]} />{metal}</mesh>
      ))}
    </group>
  );
}

export default function AwearTeaser() {
  useEffect(() => {
    const on = () => { scroll.y = window.scrollY; };
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <section id="awear" className="genie-section border-y border-border/50">
      <div className="genie-container grid items-center gap-10 md:grid-cols-[2fr_3fr]">
        <div>
          <p className="genie-emphasis mb-4 text-xs font-medium tracking-[0.18em]">AWEAR</p>
          <h2 className="genie-heading">The family you wear.</h2>
          <p className="genie-copy mt-6">Firefly, Lynx and Panthera. Your companion, close to you.</p>
          <div className="mt-6"><span className="genie-status">Design prototypes built</span></div>
          <Button asChild size="lg" className="genie-primary-button mt-8">
            <a href="https://www.awear.com" target="_blank" rel="noopener noreferrer">Explore Awear in 3D <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
        <div className="awear-stage relative h-[340px] min-w-0 md:h-[420px]">
          <Canvas camera={{ position: [0, 0, 6], fov: 40 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[3, 4, 5]} intensity={2.2} />
            <pointLight position={[-4, -2, 3]} intensity={30} color={CYAN} />
            <Spin speed={0.6} x={-2.1} phase={0}><Firefly /></Spin>
            <Spin speed={0.45} x={0} phase={1.2}><Lynx /></Spin>
            <Spin speed={0.5} x={2.1} phase={2.4}><Panthera /></Spin>
          </Canvas>
          <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-around text-xs text-muted-foreground">
            <span>Firefly</span><span>Lynx</span><span>Panthera</span>
          </div>
        </div>
      </div>
    </section>
  );
}
