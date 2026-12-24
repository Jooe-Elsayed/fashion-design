"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, type ShaderMaterial, Vector2 } from "three";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec3 vPos;
  varying float vHeight;

  void main() {
    vec3 p = position;
    float w = sin(p.x * 0.9 + uTime * 0.5) * 0.45
            + sin(p.y * 1.3 - uTime * 0.4) * 0.30
            + sin((p.x + p.y) * 0.6 + uTime * 0.3) * 0.35;
    // Pointer "lifts" the silk like a hand passing beneath it
    float d = distance(p.xy, uPointer * vec2(9.0, 5.0));
    w += exp(-d * d * 0.09) * 0.9;
    p.z += w;
    vHeight = w;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vPos = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uGold;
  varying vec3 vPos;
  varying float vHeight;

  void main() {
    vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
    vec3 viewDir = normalize(-vPos);
    vec3 lightDir = normalize(vec3(0.4, 0.8, 0.6));
    float diff = max(dot(n, lightDir), 0.0);
    float fres = pow(1.0 - abs(dot(n, viewDir)), 3.0);
    float spec = pow(max(dot(reflect(-lightDir, n), viewDir), 0.0), 38.0);
    vec3 col = uBase + uGold * (diff * 0.22 + fres * 0.65 + spec * 0.9);
    col += uGold * smoothstep(0.5, 1.4, vHeight) * 0.25;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function SilkPlane({ animate }: { animate: boolean }) {
  const material = useRef<ShaderMaterial>(null);
  const pointer = useRef(new Vector2(0, 0));
  const target = useRef(new Vector2(0, 0));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new Vector2(0, 0) },
      uBase: { value: new Color("#0A0A0A") },
      uGold: { value: new Color("#D4AF37") },
    }),
    [],
  );

  useEffect(() => {
    if (!animate) return;
    const onMove = (e: PointerEvent) => {
      target.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -((e.clientY / window.innerHeight) * 2 - 1),
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [animate]);

  useFrame((_, delta) => {
    const mat = material.current;
    if (!mat || !animate) return;
    pointer.current.lerp(target.current, 1 - Math.exp(-delta * 3));
    mat.uniforms.uTime.value += delta;
    mat.uniforms.uPointer.value.copy(pointer.current);
  });

  return (
    <mesh rotation={[-0.95, 0, 0.18]} position={[0, -1.6, 0]}>
      <planeGeometry args={[30, 18, 110, 70]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}

interface FabricCanvasProps {
  reducedMotion: boolean;
  onReady?: () => void;
}

/** Interactive silk mesh. Loaded via next/dynamic (ssr:false) — see FabricBackground. */
export default function FabricCanvas({ reducedMotion, onReady }: FabricCanvasProps) {
  return (
    <Canvas
      aria-hidden
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      frameloop={reducedMotion ? "demand" : "always"}
      onCreated={onReady}
    >
      <SilkPlane animate={!reducedMotion} />
    </Canvas>
  );
}
