import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function fibonacciSpherePoints(count, radius) {
  const points = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    points.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      )
    );
  }
  return points;
}

export default function NetworkGlobe() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Master rotating globe group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const radius = 1.68;

    // 1. Subtle geodesic wireframe sphere (#cbd5e1)
    const wireGeo = new THREE.IcosahedronGeometry(radius, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#cbd5e1',
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    globeGroup.add(wireMesh);

    // 2. Dot-matrix sphere layered on surface
    const dotPts = fibonacciSpherePoints(340, radius * 1.005);
    const dotPositions = new Float32Array(dotPts.length * 3);
    dotPts.forEach((p, i) => {
      dotPositions[i * 3] = p.x;
      dotPositions[i * 3 + 1] = p.y;
      dotPositions[i * 3 + 2] = p.z;
    });
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));
    const dotMat = new THREE.PointsMaterial({
      color: '#94a3b8',
      size: 0.028,
      transparent: true,
      opacity: 0.75,
    });
    const dotField = new THREE.Points(dotGeo, dotMat);
    globeGroup.add(dotField);

    // 3. Cobalt Blue (#2563eb) and Teal (#0d9488) data nodes
    const nodeCoords = fibonacciSpherePoints(14, radius * 1.015);
    const nodeGeo = new THREE.SphereGeometry(0.048, 16, 16);
    const haloGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const blueMat = new THREE.MeshBasicMaterial({ color: '#2563eb' });
    const tealMat = new THREE.MeshBasicMaterial({ color: '#0d9488' });
    const blueHaloMat = new THREE.MeshBasicMaterial({
      color: '#2563eb',
      transparent: true,
      opacity: 0.22,
    });
    const tealHaloMat = new THREE.MeshBasicMaterial({
      color: '#0d9488',
      transparent: true,
      opacity: 0.22,
    });

    nodeCoords.forEach((pos, idx) => {
      const isTeal = idx % 2 === 1;
      const node = new THREE.Mesh(nodeGeo, isTeal ? tealMat : blueMat);
      node.position.copy(pos);
      globeGroup.add(node);

      const halo = new THREE.Mesh(haloGeo, isTeal ? tealHaloMat : blueHaloMat);
      halo.position.copy(pos);
      globeGroup.add(halo);
    });

    // 4. Curved 3D arcs (QuadraticBezierCurve3) + traveling glowing data packets
    const arcPairs = [
      [0, 3],
      [1, 6],
      [2, 9],
      [4, 11],
      [5, 12],
      [7, 13],
      [8, 1],
      [10, 4],
    ];

    const packetGeo = new THREE.SphereGeometry(0.036, 12, 12);
    const arcMeshes = [];
    const packets = [];

    arcPairs.forEach(([aIdx, bIdx], idx) => {
      const start = nodeCoords[aIdx];
      const end = nodeCoords[bIdx];
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(radius + 0.28 + dist * 0.18);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const curvePts = curve.getPoints(36);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(curvePts);
      const isTeal = idx % 2 === 1;
      const lineMat = new THREE.LineBasicMaterial({
        color: isTeal ? '#0d9488' : '#2563eb',
        transparent: true,
        opacity: 0.45,
      });
      const arcLine = new THREE.Line(lineGeo, lineMat);
      globeGroup.add(arcLine);
      arcMeshes.push({ lineGeo, lineMat });

      const packet = new THREE.Mesh(packetGeo, isTeal ? tealMat : blueMat);
      globeGroup.add(packet);
      packets.push({
        mesh: packet,
        curve,
        progress: (idx / arcPairs.length) % 1,
        speed: 0.22 + (idx % 3) * 0.06,
      });
    });

    // 5. Click-and-drag 360° rotation + gentle hover tilt
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    let hoverX = 0;
    let hoverY = 0;

    const canvasEl = renderer.domElement;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      canvasEl.style.cursor = 'grabbing';
    };

    const onPointerMove = (e) => {
      const rect = canvasEl.getBoundingClientRect();
      hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.28;
      hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.22;

      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      velY = dx * 0.008;
      velX = dy * 0.008;
      globeGroup.rotation.y += velY;
      globeGroup.rotation.x += velX;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
      canvasEl.style.cursor = 'grab';
    };

    canvasEl.style.cursor = 'grab';
    canvasEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    // 6. Responsive Resize
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // 7. IntersectionObserver to pause RAF when scrolled out of view
    let isVisible = true;
    let rafId = null;
    let lastTime = performance.now();

    const animate = (now) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isDragging) {
        globeGroup.rotation.y += 0.0028 + velY;
        globeGroup.rotation.x += velX;
        velX *= 0.92;
        velY *= 0.92;

        // Gentle hover tilt interpolation
        globeGroup.rotation.x += (hoverY - globeGroup.rotation.x) * 0.025;
        globeGroup.rotation.z += (-hoverX * 0.45 - globeGroup.rotation.z) * 0.025;
      }

      // Move glowing data packets along Bezier arcs
      for (let i = 0; i < packets.length; i++) {
        const pkt = packets[i];
        pkt.progress = (pkt.progress + delta * pkt.speed) % 1;
        pkt.curve.getPointAt(pkt.progress, pkt.mesh.position);
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry ? entry.isIntersecting : true;
        if (isVisible && rafId === null) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    rafId = requestAnimationFrame(animate);

    return () => {
      isVisible = false;
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);

      wireGeo.dispose();
      wireMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      nodeGeo.dispose();
      haloGeo.dispose();
      packetGeo.dispose();
      blueMat.dispose();
      tealMat.dispose();
      blueHaloMat.dispose();
      tealHaloMat.dispose();
      arcMeshes.forEach(({ lineGeo, lineMat }) => {
        lineGeo.dispose();
        lineMat.dispose();
      });
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div
        ref={containerRef}
        className="h-[340px] w-full max-w-[480px] sm:h-[430px]"
        aria-label="Interactive 3D Enterprise Network Globe"
      />
      <p className="font-mono-code mt-1 text-center text-[11px] text-[#64748b]">
        Drag to rotate 360&deg; &bull; Live Enterprise Topology
      </p>
    </div>
  );
}
