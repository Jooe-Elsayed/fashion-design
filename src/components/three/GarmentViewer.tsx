"use client";

import { Environment, Float, Lightformer, OrbitControls, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  type Group,
  type MeshPhysicalMaterial,
  Vector2,
} from "three";
import {
  GARMENT_HEIGHT,
  fabrics,
  silhouetteOptions,
  upperBody,
  type FabricId,
  type Measurements,
  type SilhouetteId,
} from "@/data/studio";
import { clamp } from "@/lib/utils";

const SEGMENTS = 96;
const RINGS = 64;
/** Height of the strapless neckline (sweetheart) in garment units. */
const NECKLINE_TOP = 2.68;

const smooth = (t: number) => t * t * (3 - 2 * t);

function sample(points: [number, number][], y: number): number {
  for (let i = 0; i < points.length - 1; i++) {
    const [y0, r0] = points[i];
    const [y1, r1] = points[i + 1];
    if (y <= y1) return r0 + (r1 - r0) * smooth(clamp((y - y0) / (y1 - y0), 0, 1));
  }
  return points[points.length - 1][1];
}

/** Radius profile sampled on a fixed grid over the full garment height. */
function profileFor(id: SilhouetteId): Float32Array {
  const lower = silhouetteOptions.find((s) => s.id === id)!.lower;
  const control = [...lower, ...upperBody.slice(1)];
  const out = new Float32Array(RINGS);
  for (let j = 0; j < RINGS; j++) out[j] = sample(control, (j / (RINGS - 1)) * GARMENT_HEIGHT);
  return out;
}

/** Linear lookup of the radius profile at an arbitrary height. */
function radiusAt(radii: Float32Array, y: number): number {
  const f = clamp(y / GARMENT_HEIGHT, 0, 1) * (RINGS - 1);
  const i = Math.floor(f);
  const t = f - i;
  return radii[i] + (radii[Math.min(i + 1, RINGS - 1)] - radii[i]) * t;
}

function writeVertices(pos: Float32Array, radii: Float32Array, fold: number) {
  for (let i = 0; i <= SEGMENTS; i++) {
    const theta = (i / SEGMENTS) * Math.PI * 2;
    const front = Math.cos(theta); // +1 = centre front, -1 = centre back
    // Sweetheart neckline: dips at the centre front, slightly higher at the back.
    const top = NECKLINE_TOP - 0.2 * Math.pow(Math.max(front, 0), 3) + 0.05 * Math.max(-front, 0);

    for (let j = 0; j < RINGS; j++) {
      const y = (j / (RINGS - 1)) * top;
      // Pleats strongest at the hem, long vertical drapes, fading toward the waist.
      const weight = 1 - smooth(clamp(y / 2, 0, 1));
      const drape = Math.sin(theta * 13 + Math.sin(y * 2.2) * 1.4) * 0.7 + Math.sin(theta * 5 - y) * 0.3;
      const r = radiusAt(radii, y) * (1 + fold * weight * drape);
      // Torso is elliptical (wider than deep); the skirt blends back to round.
      const depth = 0.7 + 0.3 * smooth(clamp((1.9 - y) / 1.0, 0, 1));
      const k = (i * RINGS + j) * 3;
      pos[k] = Math.sin(theta) * r;
      pos[k + 1] = y;
      pos[k + 2] = Math.cos(theta) * r * depth;
    }
  }
}

/** Dress-form: shoulders + neck revealed above the strapless neckline. */
function Mannequin() {
  const geometry = useMemo(() => {
    const pts = [
      [0.0, 1.7], [0.3, 1.7], [0.31, 2.0], [0.3, 2.3], [0.35, 2.55],
      [0.42, 2.74], [0.4, 2.84], [0.26, 2.93], [0.11, 3.0], [0.095, 3.2], [0.0, 3.24],
    ].map(([r, y]) => new Vector2(r, y));
    return pts;
  }, []);

  return (
    <group>
      <mesh scale={[0.95, 1, 0.66]}>
        <latheGeometry args={[geometry, 48]} />
        <meshStandardMaterial color="#2d2c2f" roughness={0.55} metalness={0.15} />
      </mesh>
      <mesh position={[0, 3.3, 0]}>
        <sphereGeometry args={[0.085, 24, 24]} />
        <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.22} />
      </mesh>
    </group>
  );
}

interface GarmentProps {
  silhouette: SilhouetteId;
  fabric: FabricId;
  color: string;
  measurements: Measurements;
}

function Garment({ silhouette, fabric, color, measurements }: GarmentProps) {
  const group = useRef<Group>(null);
  const material = useRef<MeshPhysicalMaterial>(null);
  const current = useRef(profileFor(silhouette));
  const fold = useRef(fabrics.find((f) => f.id === fabric)!.fold);
  const targetColor = useMemo(() => new Color(color), [color]);
  const fab = fabrics.find((f) => f.id === fabric)!;

  const geometry = useMemo(() => {
    const g = new BufferGeometry();
    const pos = new Float32Array((SEGMENTS + 1) * RINGS * 3);
    // Seed from the initial props (matches what the refs start with).
    writeVertices(pos, profileFor(silhouette), fab.fold);
    const index: number[] = [];
    for (let i = 0; i < SEGMENTS; i++) {
      for (let j = 0; j < RINGS - 1; j++) {
        const a = i * RINGS + j;
        const b = (i + 1) * RINGS + j;
        index.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    g.setAttribute("position", new BufferAttribute(pos, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount-only; useFrame morphs the mesh afterwards
  }, []);

  useFrame((_, delta) => {
    const k = 1 - Math.exp(-delta * 5);
    const target = profileFor(silhouette);
    let diff = 0;
    for (let j = 0; j < RINGS; j++) {
      const d = target[j] - current.current[j];
      current.current[j] += d * k;
      diff = Math.max(diff, Math.abs(d));
    }
    const foldDiff = fab.fold - fold.current;
    fold.current += foldDiff * k;

    if (diff > 1e-4 || Math.abs(foldDiff) > 1e-4) {
      const attr = geometry.getAttribute("position") as BufferAttribute;
      writeVertices(attr.array as Float32Array, current.current, fold.current);
      attr.needsUpdate = true;
      geometry.computeVertexNormals();
    }

    material.current?.color.lerp(targetColor, k);

    // Live measurements → proportional fit
    const fit = clamp((measurements.bust + measurements.waist + measurements.hips) / 3 / 86, 0.85, 1.25);
    const tall = clamp(measurements.height / 170, 0.9, 1.15);
    if (group.current) {
      group.current.scale.x += (fit - group.current.scale.x) * k;
      group.current.scale.z += (fit - group.current.scale.z) * k;
      group.current.scale.y += (tall - group.current.scale.y) * k;
    }
  });

  const m = fab.material;
  return (
    <group ref={group} position={[0, -1.7, 0]}>
      <Mannequin />
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          ref={material}
          color={color}
          side={DoubleSide}
          roughness={m.roughness}
          metalness={m.metalness}
          sheen={m.sheen}
          sheenColor="#ffffff"
          sheenRoughness={0.35}
          clearcoat={m.clearcoat}
          transparent={m.opacity < 1}
          opacity={m.opacity}
          envMapIntensity={1.4}
        />
      </mesh>
    </group>
  );
}

interface GarmentViewerProps extends GarmentProps {
  active: boolean;
}

/** Loaded via next/dynamic (ssr:false) from BespokeStudio. */
export default function GarmentViewer({ active, ...props }: GarmentViewerProps) {
  return (
    <Canvas
      aria-label="Interactive 3D garment preview. Drag to rotate."
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.3, 9], fov: 36 }}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="rect" intensity={5} position={[0, 5, -9]} scale={[12, 12, 1]} />
          <Lightformer form="circle" intensity={4} color="#D4AF37" position={[-6, 1, -1]} scale={3} />
          <Lightformer form="ring" intensity={3} color="#ffffff" position={[6, 2, 2]} scale={4} />
          <Lightformer form="rect" intensity={3} color="#fff3d6" position={[0, 1, 8]} scale={[10, 6, 1]} />
        </group>
      </Environment>
      <ambientLight intensity={0.35} />
      <spotLight position={[3, 6, 5]} angle={0.5} penumbra={1} intensity={90} color="#fff3d6" />
      {/* Gold + cool rim lights so dark fabrics keep their silhouette */}
      <spotLight position={[-5, 3, -4]} angle={0.6} penumbra={1} intensity={120} color="#D4AF37" />
      <spotLight position={[5, 2, -4]} angle={0.6} penumbra={1} intensity={80} color="#9db4ff" />

      <Float speed={1.6} rotationIntensity={0.06} floatIntensity={0.5} floatingRange={[-0.06, 0.1]}>
        <Garment {...props} />
      </Float>

      {/* Levitation halo */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2.1, 0]}>
        <torusGeometry args={[1.7, 0.008, 12, 120]} />
        <meshBasicMaterial color="#D4AF37" />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2.1, 0]}>
        <circleGeometry args={[1.7, 64]} />
        <meshBasicMaterial color="#D4AF37" transparent opacity={0.07} />
      </mesh>
      <Sparkles count={50} scale={[6, 6, 6]} size={2.2} speed={0.3} color="#D4AF37" />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={1.1}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.8}
      />
    </Canvas>
  );
}
