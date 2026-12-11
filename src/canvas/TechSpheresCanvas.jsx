import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { TECH_SPHERES } from '../data/portfolioData';

function createSphereLabelTexture(label, accentHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Glossy dark gradient base with subtle accent tint
  const grad = ctx.createLinearGradient(0, 0, 512, 256);
  grad.addColorStop(0, '#0f1020');
  grad.addColorStop(0.5, '#191930');
  grad.addColorStop(1, accentHex + '44');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle equator band
  ctx.fillStyle = accentHex + '28';
  ctx.fillRect(0, 96, 512, 64);

  // Crisp label on both front & back hemispheres
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 34px "Space Grotesk", "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 128);
  ctx.fillText(label, 384, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function SpheresCluster() {
  const meshRefs = useRef([]);
  const { viewport, pointer } = useThree();
  const radius = 0.62;

  const bodies = useMemo(() => {
    return TECH_SPHERES.map((item, i) => {
      const angle = (i / TECH_SPHERES.length) * Math.PI * 2;
      const spread = 2.2 + (i % 3) * 0.9;
      return {
        ...item,
        pos: new THREE.Vector3(
          Math.cos(angle) * spread,
          Math.sin(angle * 1.3) * 1.4,
          (Math.random() - 0.5) * 1.8
        ),
        vel: new THREE.Vector3(0, 0, 0),
        rotSpeed: (Math.random() - 0.5) * 0.008,
      };
    });
  }, []);

  const textures = useMemo(() => {
    return TECH_SPHERES.map((item) => createSphereLabelTexture(item.label, item.color));
  }, []);

  useEffect(() => {
    return () => {
      textures.forEach((t) => t.dispose());
    };
  }, [textures]);

  const handleBurst = () => {
    bodies.forEach((b) => {
      const dir = b.pos.clone().normalize();
      if (dir.lengthSq() < 0.001) dir.set(Math.random() - 0.5, Math.random() - 0.5, 0.2).normalize();
      b.vel.addScaledVector(dir, 0.22 + Math.random() * 0.12);
    });
  };

  useFrame(() => {
    const mouseWorldX = (pointer.x * viewport.width) / 2;
    const mouseWorldY = (pointer.y * viewport.height) / 2;
    const mouseVec = new THREE.Vector3(mouseWorldX, mouseWorldY, 0);

    // 1. Magnetic center gravity + cursor push
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      // Pull gently toward center
      b.vel.addScaledVector(b.pos, -0.0042);

      // Push away from mouse cursor
      const toSphere = b.pos.clone().sub(mouseVec);
      toSphere.z = 0;
      const mDist = toSphere.length();
      if (mDist < 2.1 && mDist > 0.001) {
        const push = (1 - mDist / 2.1) * 0.036;
        b.vel.addScaledVector(toSphere.normalize(), push);
      }

      // Damping
      b.vel.multiplyScalar(0.94);
      b.pos.add(b.vel);
    }

    // 2. Sphere-to-sphere collision resolution
    const minDist = radius * 2.08;
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i];
        const b = bodies[j];
        const delta = b.pos.clone().sub(a.pos);
        const dist = delta.length();
        if (dist < minDist && dist > 0.0001) {
          const overlap = (minDist - dist) * 0.5;
          const normal = delta.divideScalar(dist);
          a.pos.addScaledVector(normal, -overlap);
          b.pos.addScaledVector(normal, overlap);

          const relVel = b.vel.clone().sub(a.vel);
          const sepVel = relVel.dot(normal);
          if (sepVel < 0) {
            const impulse = normal.multiplyScalar(sepVel * 0.65);
            a.vel.add(impulse);
            b.vel.sub(impulse);
          }
        }
      }
    }

    // 3. Apply transforms to meshes
    for (let i = 0; i < bodies.length; i++) {
      const mesh = meshRefs.current[i];
      if (!mesh) continue;
      mesh.position.copy(bodies[i].pos);
      mesh.rotation.y += bodies[i].rotSpeed;
    }
  });

  return (
    <group onClick={handleBurst}>
      {/* Invisible click plane to capture clicks anywhere in the canvas */}
      <mesh position={[0, 0, -2]}>
        <planeGeometry args={[30, 20]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {bodies.map((item, idx) => (
        <mesh
          key={item.label}
          ref={(el) => (meshRefs.current[idx] = el)}
          position={item.pos.toArray()}
        >
          <sphereGeometry args={[radius, 36, 36]} />
          <meshPhysicalMaterial
            map={textures[idx]}
            metalness={0.35}
            roughness={0.18}
            clearcoat={0.95}
            clearcoatRoughness={0.12}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function TechSpheresCanvas() {
  return (
    <div className="relative h-[440px] w-full cursor-pointer overflow-hidden rounded-2xl border border-violet-500/20 bg-[#0b0b14]/80 sm:h-[520px]">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 7.5], fov: 45 }}>
        <ambientLight intensity={0.65} />
        <pointLight position={[4, 5, 5]} intensity={3.5} color="#a855f7" />
        <pointLight position={[-5, -4, 4]} intensity={2.5} color="#22d3ee" />
        <directionalLight position={[0, 4, 6]} intensity={1.1} color="#f8fafc" />
        <SpheresCluster />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-violet-500/25 bg-[#06060b]/80 px-3.5 py-1 font-mono-code text-[11px] text-slate-300 backdrop-blur">
        Move cursor to scatter &bull; Click anywhere for radial impulse burst
      </div>
    </div>
  );
}
