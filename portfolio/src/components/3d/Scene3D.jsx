import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Scene3D({ scrollProgress = 0, mousePos = { x: 0, y: 0 } }) {
  const mountRef = useRef(null);
  const scrollRef = useRef(scrollProgress);
  const mouseRef = useRef(mousePos);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    mouseRef.current = mousePos;
  }, [mousePos]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Scene with warm obsidian atmosphere
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0c10, 0.017);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // Warm studio lighting
    const ambientLight = new THREE.AmbientLight(0x2d323f, 2.0);
    scene.add(ambientLight);

    const keyWarmLight = new THREE.DirectionalLight(0xfff1e6, 2.2);
    keyWarmLight.position.set(10, 12, 10);
    scene.add(keyWarmLight);

    const softFillLight = new THREE.DirectionalLight(0xdbe4ee, 1.4);
    softFillLight.position.set(-10, -8, 8);
    scene.add(softFillLight);

    const warmAccentPoint = new THREE.PointLight(0xf59e0b, 2.0, 45);
    warmAccentPoint.position.set(0, 5, 5);
    scene.add(warmAccentPoint);

    // Ambient floating starfield
    const dustCount = 1100;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);

    const warmWhite = new THREE.Color(0xf1f5f9);
    const softWarmGold = new THREE.Color(0xfde68a);
    const softSlate = new THREE.Color(0x94a3b8);

    for (let i = 0; i < dustCount; i++) {
      const idx = i * 3;
      dustPositions[idx] = (Math.random() - 0.5) * 100;
      dustPositions[idx + 1] = (Math.random() - 0.5) * 100;
      dustPositions[idx + 2] = (Math.random() - 0.5) * 100;

      const pick = Math.random();
      const color = pick > 0.62 ? softWarmGold : pick > 0.3 ? warmWhite : softSlate;
      dustColors[idx] = color.r;
      dustColors[idx + 1] = color.g;
      dustColors[idx + 2] = color.b;
    }

    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute("color", new THREE.BufferAttribute(dustColors, 3));

    const dustMat = new THREE.PointsMaterial({
      size: 0.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
    });

    const dustField = new THREE.Points(dustGeo, dustMat);
    scene.add(dustField);

    // Architectural floating orbital rings
    const ringGeo = new THREE.TorusGeometry(13, 0.04, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      wireframe: true,
      transparent: true,
      opacity: 0.13,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 3;
    scene.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(16.5, 0.03, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    scene.add(ring2);

    // Floating sculptural icosahedron crystals
    const polyGeo = new THREE.IcosahedronGeometry(3.2, 1);
    const polyMat = new THREE.MeshStandardMaterial({
      color: 0x181a20,
      roughness: 0.4,
      metalness: 0.55,
      wireframe: true,
      emissive: 0x3b2f13,
      emissiveIntensity: 0.25,
    });
    const polyMesh = new THREE.Mesh(polyGeo, polyMat);
    polyMesh.position.set(13, -4, -10);
    scene.add(polyMesh);

    const poly2Geo = new THREE.OctahedronGeometry(2.1, 0);
    const poly2Mat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.35,
      metalness: 0.7,
      wireframe: true,
      emissive: 0x27272a,
      emissiveIntensity: 0.25,
    });
    const poly2Mesh = new THREE.Mesh(poly2Geo, poly2Mat);
    poly2Mesh.position.set(-14, 4, -12);
    scene.add(poly2Mesh);

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    let animationFrameId;
    const clock = new THREE.Clock();
    const targetCameraPos = new THREE.Vector3(0, 0, 18);
    const currentCameraPos = new THREE.Vector3(0, 0, 18);
    let smoothScroll = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      const rawScroll = Math.max(0, Math.min(1, scrollRef.current));
      const scrollVelocity = Math.abs(rawScroll - smoothScroll);
      smoothScroll += (rawScroll - smoothScroll) * 0.06;

      // Dynamic starfield rotation boosted by scroll speed
      dustField.rotation.y = elapsedTime * 0.012 + smoothScroll * 0.9;
      dustField.rotation.x = elapsedTime * 0.005 + smoothScroll * 0.3;

      ring1.rotation.z = elapsedTime * 0.03 + smoothScroll * 1.4;
      ring1.rotation.x = Math.PI / 3 + smoothScroll * 0.35;
      ring2.rotation.z = -elapsedTime * 0.025 - smoothScroll * 1.1;
      ring2.rotation.y = Math.PI / 4 + smoothScroll * 0.45;

      polyMesh.rotation.x = elapsedTime * 0.09 + smoothScroll * 1.5;
      polyMesh.rotation.y = elapsedTime * 0.12 + smoothScroll * 1.2;
      polyMesh.position.y = -4 + Math.sin(elapsedTime * 0.6) * 0.45 + smoothScroll * 6;

      poly2Mesh.rotation.x = -elapsedTime * 0.1 - smoothScroll * 1.2;
      poly2Mesh.rotation.y = elapsedTime * 0.08 + smoothScroll * 1.6;
      poly2Mesh.position.y = 4 + Math.cos(elapsedTime * 0.5) * 0.5 - smoothScroll * 9;

      // Warm accent light travels with scroll
      warmAccentPoint.position.y = 5 - smoothScroll * 14;
      warmAccentPoint.intensity = 1.8 + scrollVelocity * 18;

      const mouse = mouseRef.current;
      const mouseParallaxX = (mouse.x / (window.innerWidth || 1) - 0.5) * 2.0;
      const mouseParallaxY = -(mouse.y / (window.innerHeight || 1) - 0.5) * 2.0;

      targetCameraPos.x = Math.sin(smoothScroll * Math.PI * 2) * 2.8 + mouseParallaxX * 0.85;
      targetCameraPos.y = -smoothScroll * 6.5 + mouseParallaxY * 0.7;
      targetCameraPos.z = 18 - Math.sin(smoothScroll * Math.PI) * 3.4;

      currentCameraPos.lerp(targetCameraPos, 0.05);
      camera.position.copy(currentCameraPos);
      camera.lookAt(0, -smoothScroll * 4.5, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      polyGeo.dispose();
      polyMat.dispose();
      poly2Geo.dispose();
      poly2Mat.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ opacity: 0.92 }}
    />
  );
}
