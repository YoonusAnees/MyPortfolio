import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { playSound } from "../../utils/speechVoice";
import { Globe, RotateCcw, Pause, Play } from "lucide-react";

const SKILLS_GLOBE_DATA = [
  { id: "react", name: "React", category: "Frontend", color: "#38bdf8", hex: 0x38bdf8, icon: "⚛️", level: "90%" },
  { id: "typescript", name: "TypeScript", category: "Frontend", color: "#60a5fa", hex: 0x60a5fa, icon: "🔷", level: "85%" },
  { id: "tailwind", name: "Tailwind CSS", category: "Design", color: "#2dd4bf", hex: 0x2dd4bf, icon: "🎨", level: "95%" },
  { id: "nodejs", name: "Node.js", category: "Backend", color: "#4ade80", hex: 0x4ade80, icon: "🟢", level: "85%" },
  { id: "laravel", name: "Laravel", category: "Backend", color: "#f87171", hex: 0xf87171, icon: "🔴", level: "85%" },
  { id: "nextjs", name: "Next.js", category: "Frontend", color: "#e2e8f0", hex: 0xe2e8f0, icon: "▲", level: "75%" },
  { id: "mongodb", name: "MongoDB", category: "Database", color: "#34d399", hex: 0x34d399, icon: "🍃", level: "80%" },
  { id: "mysql", name: "MySQL / SQL", category: "Database", color: "#38bdf8", hex: 0x38bdf8, icon: "🐬", level: "85%" },
  { id: "python", name: "Python", category: "Backend", color: "#fbbf24", hex: 0xfbbf24, icon: "🐍", level: "65%" },
  { id: "nodejs", name: "Express.js", category: "Backend", color: "#a3e635", hex: 0xa3e635, icon: "⚡", level: "85%" },
  { id: "mysql", name: "PostgreSQL", category: "Database", color: "#fbbf24", hex: 0xfbbf24, icon: "🐘", level: "80%" },
  { id: "git", name: "Git & GitHub", category: "DevOps", color: "#f97316", hex: 0xf97316, icon: "🐙", level: "90%" },
];

export default function SkillsGlobe3D({ onSelectSkillId }) {
  const mountRef = useRef(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  const autoRotateRef = useRef(autoRotate);
  const onSelectRef = useRef(onSelectSkillId);
  const resetRotationRef = useRef(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    onSelectRef.current = onSelectSkillId;
  }, [onSelectSkillId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const createBadgeTexture = (skill) => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 140;
      const ctx = canvas.getContext("2d");

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const x = 16;
      const y = 14;
      const w = 480;
      const h = 112;
      const r = 56;

      ctx.save();
      ctx.shadowColor = skill.color;
      ctx.shadowBlur = 22;

      const bgGrad = ctx.createLinearGradient(x, y, x + w, y + h);
      bgGrad.addColorStop(0, "rgba(18, 20, 26, 0.94)");
      bgGrad.addColorStop(1, "rgba(11, 12, 16, 0.96)");

      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fillStyle = bgGrad;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.strokeStyle = skill.color;
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.restore();

      ctx.font = "44px sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(skill.icon, x + 28, y + h / 2 + 2);

      ctx.font = "bold 36px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText(skill.name, x + 94, y + h / 2 - 2);

      const badgeW = 92;
      const badgeH = 44;
      const badgeX = x + w - badgeW - 22;
      const badgeY = y + (h - badgeH) / 2;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 22);
      ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
      ctx.fill();
      ctx.strokeStyle = skill.color;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = "bold 23px 'JetBrains Mono', monospace";
      ctx.fillStyle = skill.color;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(skill.level, badgeX + badgeW / 2, badgeY + badgeH / 2 + 1);
      ctx.restore();

      const texture = new THREE.CanvasTexture(canvas);
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      return texture;
    };

    let width = container.clientWidth || 600;
    let height = container.clientHeight || 450;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 9.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.25));
    const keyLight = new THREE.DirectionalLight(0xfef3c7, 2.6);
    keyLight.position.set(6, 6, 8);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x94a3b8, 1.6);
    fillLight.position.set(-6, -4, 6);
    scene.add(fillLight);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const GLOBE_RADIUS = 2.6;

    const coreSphere = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS, 48, 48),
      new THREE.MeshStandardMaterial({
        color: 0x0b0d14,
        roughness: 0.25,
        metalness: 0.72,
        transparent: true,
        opacity: 0.9,
      })
    );
    globeGroup.add(coreSphere);

    const wireMesh = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS + 0.02, 24, 18),
      new THREE.MeshBasicMaterial({
        color: 0x94a3b8,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      })
    );
    globeGroup.add(wireMesh);

    const equatorRing = new THREE.Mesh(
      new THREE.TorusGeometry(GLOBE_RADIUS + 0.06, 0.013, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.45 })
    );
    equatorRing.rotation.x = Math.PI / 2;
    globeGroup.add(equatorRing);

    const tropicalRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(GLOBE_RADIUS * Math.cos(Math.PI / 6) + 0.03, 0.008, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.2 })
    );
    tropicalRing1.rotation.x = Math.PI / 2;
    tropicalRing1.position.y = GLOBE_RADIUS * Math.sin(Math.PI / 6);
    globeGroup.add(tropicalRing1);

    const tropicalRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(GLOBE_RADIUS * Math.cos(Math.PI / 6) + 0.03, 0.008, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.2 })
    );
    tropicalRing2.rotation.x = Math.PI / 2;
    tropicalRing2.position.y = -GLOBE_RADIUS * Math.sin(Math.PI / 6);
    globeGroup.add(tropicalRing2);

    // Fibonacci dot matrix
    const DOT_COUNT = 850;
    const dotPositions = new Float32Array(DOT_COUNT * 3);
    const dotColors = new Float32Array(DOT_COUNT * 3);

    for (let i = 0; i < DOT_COUNT; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / DOT_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
      const r = GLOBE_RADIUS + 0.03;

      dotPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dotPositions[i * 3 + 1] = r * Math.cos(phi);
      dotPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const isAmber = i % 6 === 0;
      dotColors[i * 3] = isAmber ? 0.98 : 0.75;
      dotColors[i * 3 + 1] = isAmber ? 0.74 : 0.8;
      dotColors[i * 3 + 2] = isAmber ? 0.2 : 0.86;
    }

    const dotGeometry = new THREE.BufferGeometry();
    dotGeometry.setAttribute("position", new THREE.BufferAttribute(dotPositions, 3));
    dotGeometry.setAttribute("color", new THREE.BufferAttribute(dotColors, 3));
    globeGroup.add(
      new THREE.Points(
        dotGeometry,
        new THREE.PointsMaterial({
          size: 0.045,
          vertexColors: true,
          transparent: true,
          opacity: 0.65,
        })
      )
    );

    const auraSphere = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS * 1.16, 32, 32),
      new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.04,
        side: THREE.BackSide,
      })
    );
    scene.add(auraSphere);

    const skillNodes = [];
    const interactiveSprites = [];
    const numSkills = SKILLS_GLOBE_DATA.length;

    SKILLS_GLOBE_DATA.forEach((skill, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numSkills);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);

      const x = GLOBE_RADIUS * Math.sin(phi) * Math.cos(theta);
      const y = GLOBE_RADIUS * Math.cos(phi);
      const z = GLOBE_RADIUS * Math.sin(phi) * Math.sin(theta);
      const normal = new THREE.Vector3(x, y, z).normalize();

      const pinMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 16, 16),
        new THREE.MeshStandardMaterial({
          color: skill.hex,
          emissive: skill.hex,
          emissiveIntensity: 0.9,
        })
      );
      pinMesh.position.set(x, y, z);
      globeGroup.add(pinMesh);

      const badgePos = normal.clone().multiplyScalar(GLOBE_RADIUS + 0.58);
      const stalk = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, y, z), badgePos]),
        new THREE.LineBasicMaterial({ color: skill.hex, transparent: true, opacity: 0.45 })
      );
      globeGroup.add(stalk);

      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createBadgeTexture(skill),
          transparent: true,
          opacity: 0.95,
          depthWrite: false,
        })
      );
      sprite.position.copy(badgePos);
      sprite.scale.set(1.4, 0.38, 1);
      globeGroup.add(sprite);

      sprite.userData = { skill, pinMesh, stalk, badgePos };
      interactiveSprites.push(sprite);
      skillNodes.push({ skill, pinMesh, stalk, sprite });
    });

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-1000, -1000);
    let lastHoveredName = null;

    let isUserDragging = false;
    let movedDistance = 0;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let velocityX = 0;
    let velocityY = 0;
    const DAMPING = 0.94;
    const DRAG_SENSITIVITY = 0.005;

    const onPointerDown = (e) => {
      isUserDragging = true;
      movedDistance = 0;
      setIsDragging(true);
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
      velocityX = 0;
      velocityY = 0;
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / height) * 2 + 1;

      if (isUserDragging) {
        const deltaX = e.clientX - prevMouseX;
        const deltaY = e.clientY - prevMouseY;
        movedDistance += Math.abs(deltaX) + Math.abs(deltaY);

        velocityX = deltaX * DRAG_SENSITIVITY;
        velocityY = deltaY * DRAG_SENSITIVITY;

        globeGroup.rotation.y += velocityX;
        globeGroup.rotation.x += velocityY;

        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
      }
    };

    const onPointerUp = () => {
      if (isUserDragging && movedDistance < 6) {
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(interactiveSprites);
        if (hits.length > 0) {
          const hitSkill = hits[0].object.userData?.skill;
          if (hitSkill?.id && onSelectRef.current) {
            playSound("click");
            onSelectRef.current(hitSkill.id);
          }
        }
      }
      isUserDragging = false;
      setIsDragging(false);
    };

    const onPointerLeave = () => {
      mouse.set(-1000, -1000);
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    resetRotationRef.current = () => {
      globeGroup.rotation.set(0.15, 0, 0);
      velocityX = 0;
      velocityY = 0;
      playSound("click");
    };

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 600;
      height = container.clientHeight || 450;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    let animationId;
    const clock = new THREE.Clock();
    const worldPos = new THREE.Vector3();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      auraSphere.scale.setScalar(1 + Math.sin(elapsed * 1.4) * 0.02);

      if (!isUserDragging) {
        if (Math.abs(velocityX) > 0.0001 || Math.abs(velocityY) > 0.0001) {
          globeGroup.rotation.y += velocityX;
          globeGroup.rotation.x += velocityY;
          velocityX *= DAMPING;
          velocityY *= DAMPING;
        } else if (autoRotateRef.current) {
          globeGroup.rotation.y += delta * 0.25;
          globeGroup.rotation.x = 0.22 + Math.sin(elapsed * 0.35) * 0.08;
        }
      }

      skillNodes.forEach(({ sprite }) => {
        sprite.getWorldPosition(worldPos);
        const isFacing = worldPos.z > -0.4;
        const targetOpacity = isFacing ? 0.96 : 0.16;
        const targetScale = isFacing ? 1.42 : 0.92;

        sprite.material.opacity += (targetOpacity - sprite.material.opacity) * 0.1;
        const newScale = sprite.scale.x + (targetScale - sprite.scale.x) * 0.1;
        sprite.scale.set(newScale, newScale * 0.27, 1);
      });

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactiveSprites);

      if (intersects.length > 0 && !isUserDragging) {
        const hitSprite = intersects[0].object;
        const skill = hitSprite.userData?.skill;
        if (skill && lastHoveredName !== skill.name) {
          lastHoveredName = skill.name;
          setHoveredSkill(skill);
          playSound("hover");
          skillNodes.forEach(({ pinMesh }) => pinMesh.scale.set(1, 1, 1));
          if (hitSprite.userData.pinMesh) {
            hitSprite.userData.pinMesh.scale.set(1.6, 1.6, 1.6);
          }
        }
      } else if (intersects.length === 0 && !isUserDragging && lastHoveredName) {
        lastHoveredName = null;
        setHoveredSkill(null);
        skillNodes.forEach(({ pinMesh }) => pinMesh.scale.set(1, 1, 1));
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      cancelAnimationFrame(animationId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      data-cursor={hoveredSkill ? "INSPECT" : "DRAG"}
      className="relative w-full h-[410px] sm:h-[470px] lg:h-[520px] rounded-3xl overflow-hidden select-none bg-[#090a0f]/90 border border-neutral-800/80 shadow-2xl flex items-center justify-center"
    >
      <div
        ref={mountRef}
        className={`relative z-0 w-full h-full touch-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        title="Drag to roll the 3D skills globe, click any badge to inspect"
      />

      {/* Top Left Minimal Status */}
      <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-20 pointer-events-none flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 backdrop-blur-md">
          <Globe className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-[11px] font-mono text-neutral-200 tracking-wide">
            3D Stack Globe
          </span>
        </div>
      </div>

      {/* Top Right Controls */}
      <div className="absolute top-4 right-4 sm:top-5 sm:right-5 flex items-center gap-2 z-30 pointer-events-auto">
        <button
          type="button"
          onClick={() => {
            playSound("click");
            setAutoRotate((prev) => !prev);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono bg-neutral-900/90 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700/70 backdrop-blur-md transition-all cursor-pointer"
          title={autoRotate ? "Pause auto rotation" : "Resume auto rotation"}
        >
          {autoRotate ? <Pause className="w-3 h-3 text-amber-400" /> : <Play className="w-3 h-3 text-amber-400" />}
          <span className="hidden sm:inline">{autoRotate ? "Orbiting" : "Paused"}</span>
        </button>

        <button
          type="button"
          onClick={() => resetRotationRef.current?.()}
          className="p-2 rounded-full bg-neutral-900/90 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-700/70 backdrop-blur-md transition-all cursor-pointer"
          title="Reset globe rotation angle"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bottom Left Active Node Readout */}
      <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 z-10 pointer-events-none">
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-neutral-900/90 backdrop-blur-xl border border-neutral-800 shadow-xl transition-all duration-300">
          <div className="text-xl w-8 h-8 flex items-center justify-center rounded-xl bg-neutral-800/80 border border-neutral-700/60">
            {hoveredSkill ? hoveredSkill.icon : "🌐"}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white">
                {hoveredSkill ? hoveredSkill.name : "Drag to Spin • Click a Node"}
              </span>
              {hoveredSkill && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  {hoveredSkill.level}
                </span>
              )}
            </div>
            <div className="text-[10px] font-mono text-neutral-400">
              {hoveredSkill
                ? `${hoveredSkill.category} • Click to inspect projects`
                : "12 interactive technologies in 3D orbit"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
