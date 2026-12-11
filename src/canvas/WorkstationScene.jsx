import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const CODE_LINES = [
  'const architect = "Liaqat Naveed";',
  'import { CMDB, ITSM, GRC } from "@servicenow/core";',
  'await oracleETL.migrate({ batchSize: 50000, acid: true });',
  'const ai = new OllamaRAG({ model: "llama3", vector: "pgvector" });',
  'router.post("/api/v2/pos/checkout", authGuard, processSale);',
  'SELECT ledger_id, SUM(debit - credit) FROM journals GROUP BY 1;',
  'if (secOps.alert.severity === "CRITICAL") autoRemediate();',
  'export default function EnterpriseSuite() { return <CloudPOS />; }',
  '// 17+ Years: ServiceNow • Oracle • PHP • Python • AI',
];

function useAnimatedCodeTexture() {
  const { canvas, texture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 440;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return { canvas: c, texture: t };
  }, []);

  const scrollOffset = useRef(0);

  useFrame((_, delta) => {
    scrollOffset.current = (scrollOffset.current + delta * 26) % (CODE_LINES.length * 42);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#070814';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Top IDE bar
    ctx.fillStyle = '#111226';
    ctx.fillRect(0, 0, canvas.width, 38);
    ['#ef4444', '#f59e0b', '#10b981'].forEach((col, i) => {
      ctx.beginPath();
      ctx.arc(24 + i * 22, 19, 6, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
    });
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText('enterprise-architect.tsx — Liaqat Naveed', 100, 24);

    // Scrolling code lines
    ctx.font = '500 20px "JetBrains Mono", monospace';
    const lineH = 42;
    for (let repeat = 0; repeat < 2; repeat++) {
      CODE_LINES.forEach((line, idx) => {
        const y = 78 + (idx + repeat * CODE_LINES.length) * lineH - scrollOffset.current;
        if (y > 42 && y < canvas.height + 20) {
          ctx.fillStyle = '#475569';
          ctx.fillText(String((idx % CODE_LINES.length) + 1).padStart(2, '0'), 22, y);

          if (line.startsWith('//')) {
            ctx.fillStyle = '#64748b';
          } else if (line.includes('ServiceNow') || line.includes('CMDB') || line.includes('secOps')) {
            ctx.fillStyle = '#c084fc';
          } else if (line.includes('oracleETL') || line.includes('SELECT')) {
            ctx.fillStyle = '#22d3ee';
          } else if (line.includes('OllamaRAG')) {
            ctx.fillStyle = '#34d399';
          } else {
            ctx.fillStyle = '#e2e8f0';
          }
          ctx.fillText(line, 68, y);
        }
      });
    }

    texture.needsUpdate = true;
  });

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return texture;
}

function AmbientParticles() {
  const pointsRef = useRef();
  const count = 110;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cViolet = new THREE.Color('#8b5cf6');
    const cCyan = new THREE.Color('#22d3ee');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 1] = (Math.random() - 0.3) * 5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
      const c = i % 3 === 0 ? cCyan : cViolet;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.03;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.032} vertexColors transparent opacity={0.65} sizeAttenuation />
    </points>
  );
}

function DeveloperWorkstation({ cameraStateRef, mouseRef }) {
  const rigRef = useRef();
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const { camera, size } = useThree();
  const codeTexture = useAnimatedCodeTexture();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const isMobile = size.width < 768;

    // Smoothly interpolate camera & workstation rig from GSAP ScrollTrigger target
    const target = cameraStateRef.current;
    const mobileZBoost = isMobile ? 1.55 : 0;
    const mobileRigX = isMobile ? 0 : target.rigX;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, target.camX, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, target.camY, 0.08);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, target.camZ + mobileZBoost, 0.08);
    camera.lookAt(
      THREE.MathUtils.lerp(0, target.lookX, 0.8),
      target.lookY,
      0
    );

    if (rigRef.current) {
      rigRef.current.position.x = THREE.MathUtils.lerp(rigRef.current.position.x, mobileRigX, 0.08);
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, target.rigRotY, 0.08);
      rigRef.current.position.y = Math.sin(t * 1.2) * 0.012;
    }

    // Mouse-tracking head & eye interpolation
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, mx * 0.34, 0.08);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -my * 0.22 + 0.06, 0.08);
    }
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.position.x = THREE.MathUtils.lerp(leftEyeRef.current.position.x, -0.075 + mx * 0.016, 0.14);
      rightEyeRef.current.position.x = THREE.MathUtils.lerp(rightEyeRef.current.position.x, 0.075 + mx * 0.016, 0.14);
      leftEyeRef.current.position.y = THREE.MathUtils.lerp(leftEyeRef.current.position.y, 0.02 + my * 0.012, 0.14);
      rightEyeRef.current.position.y = THREE.MathUtils.lerp(rightEyeRef.current.position.y, 0.02 + my * 0.012, 0.14);
    }
  });

  return (
    <group ref={rigRef} position={[0, -0.55, 0]}>
      {/* Violet Halo Rim Ring Behind Character */}
      <mesh position={[0, 1.35, -0.95]}>
        <torusGeometry args={[1.05, 0.018, 16, 80]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#a855f7" emissiveIntensity={2.2} roughness={0.2} />
      </mesh>

      {/* ==================== DESK & WORKSTATION ==================== */}
      <group position={[0, 0, 0.48]}>
        {/* Desk Top */}
        <mesh position={[0, 0.72, 0]} receiveShadow>
          <boxGeometry args={[2.55, 0.06, 1.05]} />
          <meshStandardMaterial color="#12121e" roughness={0.45} metalness={0.35} />
        </mesh>
        {/* Desk Mat */}
        <mesh position={[0, 0.755, 0.1]}>
          <boxGeometry args={[1.35, 0.01, 0.56]} />
          <meshStandardMaterial color="#1b1b2e" roughness={0.85} />
        </mesh>
        {/* Desk Legs */}
        {[-1.12, 1.12].map((x, idx) => (
          <mesh key={idx} position={[x, 0.35, 0]}>
            <boxGeometry args={[0.06, 0.72, 0.82]} />
            <meshStandardMaterial color="#0b0b14" metalness={0.7} roughness={0.3} />
          </mesh>
        ))}

        {/* Ultrawide Monitor */}
        <group position={[0, 1.18, -0.26]}>
          {/* Monitor Stand */}
          <mesh position={[0, -0.26, -0.05]}>
            <boxGeometry args={[0.1, 0.36, 0.06]} />
            <meshStandardMaterial color="#1e1e2e" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, -0.42, 0.02]}>
            <boxGeometry args={[0.42, 0.02, 0.22]} />
            <meshStandardMaterial color="#1e1e2e" metalness={0.8} roughness={0.25} />
          </mesh>
          {/* Bezel */}
          <mesh>
            <boxGeometry args={[1.64, 0.7, 0.045]} />
            <meshStandardMaterial color="#0a0a12" metalness={0.6} roughness={0.35} />
          </mesh>
          {/* Animated Code Screen (facing character + visible glow) */}
          <mesh position={[0, 0, 0.025]}>
            <planeGeometry args={[1.56, 0.63]} />
            <meshBasicMaterial map={codeTexture} />
          </mesh>
        </group>

        {/* RGB Mechanical Keyboard */}
        <group position={[-0.08, 0.77, 0.14]} rotation={[0.06, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.66, 0.025, 0.22]} />
            <meshStandardMaterial color="#141424" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.015, 0]}>
            <boxGeometry args={[0.62, 0.012, 0.18]} />
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.1} />
          </mesh>
        </group>

        {/* Wireless Mouse */}
        <mesh position={[0.44, 0.77, 0.14]}>
          <boxGeometry args={[0.09, 0.032, 0.15]} />
          <meshStandardMaterial color="#1e1e2e" emissive="#22d3ee" emissiveIntensity={0.35} roughness={0.3} />
        </mesh>

        {/* Coffee Mug */}
        <group position={[0.82, 0.81, 0.08]}>
          <mesh>
            <cylinderGeometry args={[0.055, 0.048, 0.12, 24]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.055, 0]}>
            <cylinderGeometry args={[0.046, 0.046, 0.01, 20]} />
            <meshStandardMaterial color="#451a03" roughness={0.2} />
          </mesh>
          <mesh position={[0.055, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.032, 0.008, 10, 20, Math.PI]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.25} />
          </mesh>
        </group>
      </group>

      {/* ==================== ERGONOMIC CHAIR ==================== */}
      <group position={[0, 0, -0.32]}>
        {/* Base Cylinder */}
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.04, 0.05, 0.45, 16]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Seat */}
        <mesh position={[0, 0.48, 0.04]}>
          <boxGeometry args={[0.62, 0.09, 0.56]} />
          <meshStandardMaterial color="#161626" roughness={0.65} />
        </mesh>
        {/* Backrest */}
        <mesh position={[0, 0.98, -0.22]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[0.56, 0.95, 0.09]} />
          <meshStandardMaterial color="#161626" roughness={0.6} />
        </mesh>
        {/* Violet Chair Accent Trim */}
        <mesh position={[0, 1.38, -0.23]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[0.38, 0.04, 0.1]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* ==================== 3D DEVELOPER CHARACTER ==================== */}
      <group position={[0, 0.54, -0.18]}>
        {/* Hoodie Torso */}
        <mesh position={[0, 0.36, 0]}>
          <cylinderGeometry args={[0.21, 0.25, 0.58, 24]} />
          <meshStandardMaterial color="#151524" roughness={0.75} />
        </mesh>
        {/* Hoodie Collar */}
        <mesh position={[0, 0.62, -0.02]} rotation={[0.2, 0, 0]}>
          <torusGeometry args={[0.17, 0.055, 14, 28]} />
          <meshStandardMaterial color="#1e1e33" roughness={0.75} />
        </mesh>

        {/* Arms reaching toward keyboard */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.24, 0.46, 0.14]} rotation={[0.95, 0, side * -0.18]}>
            <mesh>
              <capsuleGeometry args={[0.065, 0.34, 8, 16]} />
              <meshStandardMaterial color="#151524" roughness={0.75} />
            </mesh>
            {/* Hand */}
            <mesh position={[0, -0.24, 0]}>
              <sphereGeometry args={[0.052, 16, 16]} />
              <meshStandardMaterial color="#d8a484" roughness={0.55} />
            </mesh>
          </group>
        ))}

        {/* Head Group (Mouse Tracked) */}
        <group ref={headRef} position={[0, 0.84, 0.02]}>
          {/* Head */}
          <mesh>
            <sphereGeometry args={[0.21, 28, 28]} />
            <meshStandardMaterial color="#d8a484" roughness={0.5} />
          </mesh>

          {/* Hair */}
          <mesh position={[0, 0.08, -0.02]}>
            <sphereGeometry args={[0.218, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
            <meshStandardMaterial color="#18181b" roughness={0.8} />
          </mesh>

          {/* Subtle Beard */}
          <mesh position={[0, -0.075, 0.055]}>
            <sphereGeometry args={[0.175, 22, 22, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.45]} />
            <meshStandardMaterial color="#1c1917" roughness={0.85} />
          </mesh>

          {/* Eyes */}
          <mesh ref={leftEyeRef} position={[-0.075, 0.02, 0.188]}>
            <sphereGeometry args={[0.022, 12, 12]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0.075, 0.02, 0.188]}>
            <sphereGeometry args={[0.022, 12, 12]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} />
          </mesh>

          {/* Glasses */}
          <group position={[0, 0.025, 0.205]}>
            {[-0.075, 0.075].map((gx, i) => (
              <group key={i} position={[gx, 0, 0]}>
                <mesh>
                  <torusGeometry args={[0.048, 0.007, 10, 24]} />
                  <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
                </mesh>
                <mesh position={[0, 0, -0.002]}>
                  <circleGeometry args={[0.044, 24]} />
                  <meshStandardMaterial color="#22d3ee" transparent opacity={0.18} roughness={0.1} />
                </mesh>
              </group>
            ))}
            {/* Bridge */}
            <mesh>
              <boxGeometry args={[0.055, 0.008, 0.008]} />
              <meshStandardMaterial color="#0f172a" metalness={0.8} />
            </mesh>
          </group>

          {/* Glowing Violet Studio Headphones */}
          <group>
            {/* Headband */}
            <mesh position={[0, 0.03, -0.01]}>
              <torusGeometry args={[0.235, 0.022, 12, 32, Math.PI]} />
              <meshStandardMaterial color="#1e1b4b" metalness={0.6} roughness={0.3} />
            </mesh>
            {/* Ear Cups + Emissive Rings */}
            {[-1, 1].map((side) => (
              <group key={side} position={[side * 0.225, 0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
                <mesh>
                  <cylinderGeometry args={[0.075, 0.075, 0.048, 24]} />
                  <meshStandardMaterial color="#11111d" metalness={0.5} roughness={0.35} />
                </mesh>
                <mesh position={[0, side * 0.026, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.056, 0.008, 10, 24]} />
                  <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={2.5} />
                </mesh>
              </group>
            ))}
          </group>
        </group>
      </group>
    </group>
  );
}

export default function WorkstationScene({ cameraStateRef, opacity }) {
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 transition-opacity duration-500"
      style={{ opacity, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <Canvas dpr={[1, 2]} camera={{ position: [0, 1.35, 3.8], fov: 42 }}>
        <color attach="background" args={['#06060b']} />
        <fog attach="fog" args={['#06060b', 5.5, 11]} />

        <ambientLight intensity={0.35} />
        {/* Strong Violet Rim Light Behind Character */}
        <pointLight position={[0, 2.2, -1.8]} intensity={4.5} color="#a855f7" distance={7} />
        <spotLight position={[0, 3.5, -2.5]} intensity={3.2} angle={0.6} penumbra={0.8} color="#8b5cf6" />
        {/* Soft Cyan Screen Glow on Face & Desk */}
        <pointLight position={[0, 1.05, 0.55]} intensity={2.2} color="#22d3ee" distance={3.5} />
        <directionalLight position={[2.5, 3, 2.5]} intensity={0.75} color="#e2e8f0" />

        <AmbientParticles />
        <DeveloperWorkstation cameraStateRef={cameraStateRef} mouseRef={mouseRef} />
      </Canvas>
    </div>
  );
}
