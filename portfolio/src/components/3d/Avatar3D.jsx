import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { speakMessage, stopSpeaking, playSound } from "../../utils/speechVoice";
import { Volume2, VolumeX, Sparkles, MessageSquare } from "lucide-react";
import portraitImg from "../../assets/avatar-portrait.jpg";
import depthImg from "../../assets/avatar-depth.jpg";

const PORTRAIT_ASPECT = 720 / 1100; // Matches avatar-portrait.jpg dimensions
const CARD_HEIGHT = 3.15;
const CARD_WIDTH = CARD_HEIGHT * PORTRAIT_ASPECT;
const CORNER_RADIUS = 0.22;

function createRoundedRectShape(w, h, r) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function createRoundedRectLine(w, h, r, z = 0) {
  const shape = createRoundedRectShape(w, h, r);
  const pts = shape.getPoints(96).map((p) => new THREE.Vector3(p.x, p.y, z));
  return new THREE.BufferGeometry().setFromPoints(pts);
}

const VERTEX_SHADER = `
  uniform sampler2D uDepthMap;
  uniform float uDepthScale;
  uniform float uTime;
  uniform float uSpeaking;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vWorldPos;
  varying float vEdgeMask;

  void main() {
    vUv = uv;

    float rawDepth = texture2D(uDepthMap, uv).r;

    // Pin border edges cleanly to the beveled frame with smooth ramp
    float edgeX = smoothstep(0.0, 0.08, uv.x) * smoothstep(1.0, 0.92, uv.x);
    float edgeY = smoothstep(0.0, 0.07, uv.y) * smoothstep(1.0, 0.93, uv.y);
    float edgeMask = pow(edgeX * edgeY, 0.75);
    vEdgeMask = edgeMask;

    // Slight breathing micro-relief + speaking pulse
    float breath = 1.0 + sin(uTime * 1.6) * 0.04 + uSpeaking * abs(sin(uTime * 11.0)) * 0.07;
    float displacement = rawDepth * uDepthScale * edgeMask * breath;
    vDepth = rawDepth;

    vec3 displaced = position + vec3(0.0, 0.0, displacement);
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uColorMap;
  uniform sampler2D uDepthMap;
  uniform vec2 uParallax;
  uniform vec2 uLightDir;
  uniform float uTime;
  uniform float uSpeaking;
  uniform float uCornerRadius;
  uniform vec2 uSize;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vWorldPos;
  varying float vEdgeMask;

  // Signed distance function for crisp anti-aliased rounded corners
  float roundedBoxSDF(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  void main() {
    // Rounded-rectangle clipping mask
    vec2 centered = (vUv - 0.5) * uSize;
    float dist = roundedBoxSDF(centered, uSize * 0.5, uCornerRadius);
    if (dist > 0.0) discard;
    float alpha = 1.0 - smoothstep(-0.015, 0.0, dist);

    // Depth-based parallax UV shift for rich 3D photo feel
    float depthCenter = texture2D(uDepthMap, vUv).r;
    vec2 uvOffset = uParallax * (depthCenter - 0.42) * 0.032 * vEdgeMask;
    vec2 sampleUv = clamp(vUv - uvOffset, vec2(0.002), vec2(0.998));

    vec3 baseColor = texture2D(uColorMap, sampleUv).rgb;

    // Derive crisp 3D surface normal from depth gradient
    vec2 texel = vec2(1.0 / 360.0, 1.0 / 550.0);
    float dL = texture2D(uDepthMap, clamp(sampleUv - vec2(texel.x * 2.0, 0.0), 0.0, 1.0)).r;
    float dR = texture2D(uDepthMap, clamp(sampleUv + vec2(texel.x * 2.0, 0.0), 0.0, 1.0)).r;
    float dD = texture2D(uDepthMap, clamp(sampleUv - vec2(0.0, texel.y * 2.0), 0.0, 1.0)).r;
    float dU = texture2D(uDepthMap, clamp(sampleUv + vec2(0.0, texel.y * 2.0), 0.0, 1.0)).r;

    vec3 normal = normalize(vec3((dL - dR) * 3.8, (dD - dU) * 3.8, 1.0));

    // Studio key light tracking pointer
    vec3 keyDir = normalize(vec3(uLightDir.x * 0.75 + 0.25, uLightDir.y * 0.55 + 0.35, 1.0));
    float diff = max(dot(normal, keyDir), 0.0);
    vec3 halfVec = normalize(keyDir + vec3(0.0, 0.0, 1.0));
    float spec = pow(max(dot(normal, halfVec), 0.0), 28.0);

    // Subtle warm rim lighting on raised subject silhouette
    float rimEdge = smoothstep(0.15, 0.65, length(normal.xy));
    vec3 warmRim = vec3(0.98, 0.72, 0.24) * rimEdge * (0.14 + uSpeaking * 0.16);

    // Gentle portrait lighting & clarity boost (preserves authentic likeness)
    vec3 lit = baseColor * (0.98 + diff * 0.14);
    lit += vec3(1.0, 0.94, 0.84) * spec * (0.06 + depthCenter * 0.06);
    lit += warmRim * smoothstep(0.25, 0.8, depthCenter) * 0.7;

    // Subtle sweeping glass sheen as card tilts
    float sheenPos = (vUv.x * 0.8 + vUv.y * 0.45) - (0.55 + uParallax.x * 0.35);
    float sheen = smoothstep(0.24, 0.0, abs(sheenPos)) * 0.05;
    lit += vec3(1.0, 0.95, 0.85) * sheen;

    // Soft edge vignette blending portrait smoothly into beveled dark frame
    float frameShadow = smoothstep(0.0, 0.045, -dist);
    lit *= mix(0.82, 1.0, frameShadow);

    // Inner amber rim pulse when speaking
    float borderGlow = smoothstep(0.045, 0.0, -dist);
    vec3 glowColor = mix(vec3(0.96, 0.62, 0.07), vec3(1.0, 0.85, 0.45), uSpeaking);
    float glowStrength = borderGlow * (0.2 + uSpeaking * (0.35 + abs(sin(uTime * 8.0)) * 0.25));
    lit += glowColor * glowStrength;

    gl_FragColor = vec4(lit, alpha);
  }
`;

export default function Avatar3D({ mousePos = { x: 0, y: 0 } }) {
  const mountRef = useRef(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechText, setSpeechText] = useState("Hi! I'm Yoonus, Full-Stack Developer.");
  const [showSpeechBubble] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const mouseRef = useRef(mousePos);
  const speakingRef = useRef(isSpeaking);
  const dragJustHappenedRef = useRef(false);

  useEffect(() => {
    mouseRef.current = mousePos;
  }, [mousePos]);

  useEffect(() => {
    speakingRef.current = isSpeaking;
  }, [isSpeaking]);

  const handleSpeak = (customText) => {
    const textToSpeak =
      customText ||
      "Hi, I am Yoonus, Full-Stack Developer. Welcome to my portfolio! I build clean, high-performance web applications with React, Node.js, and modern cloud technologies.";
    playSound("click");
    setIsSpeaking(true);
    setSpeechText(textToSpeak);

    speakMessage(textToSpeak, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  const handleToggleMute = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      playSound("click");
    } else {
      handleSpeak();
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 320;
    let height = container.clientHeight || 384;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // Studio Lighting for the beveled metallic 3D frame
    scene.add(new THREE.AmbientLight(0xfff7ed, 1.4));

    const keyLight = new THREE.DirectionalLight(0xffe7c2, 2.8);
    keyLight.position.set(3.5, 4, 5);
    scene.add(keyLight);

    const coolRimLight = new THREE.DirectionalLight(0xcbd5e1, 1.8);
    coolRimLight.position.set(-4, 1, 3);
    scene.add(coolRimLight);

    const amberBackLight = new THREE.PointLight(0xf59e0b, 3.2, 16);
    amberBackLight.position.set(0, 0, -2.5);
    scene.add(amberBackLight);

    // Master 3D Model Group
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    // 1. Solid Beveled Obsidian Metallic 3D Slab (recessed cleanly behind portrait to prevent Z-fighting)
    const slabThickness = 0.22;
    const slabW = CARD_WIDTH + 0.18;
    const slabH = CARD_HEIGHT + 0.18;
    const slabShape = createRoundedRectShape(slabW, slabH, CORNER_RADIUS + 0.08);
    const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
      depth: slabThickness,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 5,
      curveSegments: 24,
    });
    slabGeo.center();

    const slabMat = new THREE.MeshStandardMaterial({
      color: 0x13161f,
      roughness: 0.32,
      metalness: 0.78,
    });
    const slabMesh = new THREE.Mesh(slabGeo, slabMat);
    slabMesh.position.z = -0.22;
    modelGroup.add(slabMesh);

    // 2. Crisp Metallic Amber Perimeter Trim (Front & Back)
    const trimGeo = createRoundedRectLine(
      CARD_WIDTH + 0.06,
      CARD_HEIGHT + 0.06,
      CORNER_RADIUS + 0.03,
      0.015
    );
    const trimMat = new THREE.LineBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.65,
    });
    const trimLine = new THREE.LineLoop(trimGeo, trimMat);
    modelGroup.add(trimLine);

    const backTrimGeo = createRoundedRectLine(
      CARD_WIDTH + 0.08,
      CARD_HEIGHT + 0.08,
      CORNER_RADIUS + 0.03,
      -0.39
    );
    const backTrimLine = new THREE.LineLoop(
      backTrimGeo,
      new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.35 })
    );
    modelGroup.add(backTrimLine);

    // 3. Textures & Depth-Displaced 3D Portrait Mesh
    const loader = new THREE.TextureLoader();
    const colorTex = loader.load(portraitImg);
    colorTex.colorSpace = THREE.SRGBColorSpace;
    colorTex.minFilter = THREE.LinearFilter;
    colorTex.magFilter = THREE.LinearFilter;
    colorTex.generateMipmaps = false;

    const depthTex = loader.load(depthImg);
    depthTex.minFilter = THREE.LinearFilter;
    depthTex.magFilter = THREE.LinearFilter;
    depthTex.generateMipmaps = false;

    const portraitGeo = new THREE.PlaneGeometry(CARD_WIDTH, CARD_HEIGHT, 128, 192);
    const portraitUniforms = {
      uColorMap: { value: colorTex },
      uDepthMap: { value: depthTex },
      uDepthScale: { value: 0.28 },
      uParallax: { value: new THREE.Vector2(0, 0) },
      uLightDir: { value: new THREE.Vector2(0, 0) },
      uTime: { value: 0 },
      uSpeaking: { value: 0 },
      uCornerRadius: { value: CORNER_RADIUS },
      uSize: { value: new THREE.Vector2(CARD_WIDTH, CARD_HEIGHT) },
    };

    const portraitMat = new THREE.ShaderMaterial({
      uniforms: portraitUniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
    });

    const portraitMesh = new THREE.Mesh(portraitGeo, portraitMat);
    portraitMesh.position.z = 0.015;
    modelGroup.add(portraitMesh);

    // 4. Back Plate Emblem Glow
    const backGlowGeo = new THREE.CircleGeometry(0.55, 48);
    const backGlowMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
    });
    const backGlow = new THREE.Mesh(backGlowGeo, backGlowMat);
    backGlow.position.z = -0.4;
    modelGroup.add(backGlow);

    // 5. Golden Halo Telemetry Ring orbiting behind the portrait (keeps face unobstructed)
    const orbitGroup = new THREE.Group();
    orbitGroup.position.z = -0.68;
    scene.add(orbitGroup);

    const orbitRingGeo = new THREE.TorusGeometry(2.08, 0.016, 16, 128);
    const orbitRingMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.36,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = 0.28;
    orbitRing.rotation.y = -0.22;
    orbitGroup.add(orbitRing);

    const orbitNode = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xfde68a })
    );
    orbitRing.add(orbitNode);

    // 6. Floating 3D Micro-Particles around the sculpture
    const particleCount = 48;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 1.65 + Math.random() * 0.85;
      pPositions[i * 3] = Math.cos(angle) * radius;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 3.4;
      pPositions[i * 3 + 2] = -0.65 - Math.random() * 0.8;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xfcd34d,
      size: 0.045,
      transparent: true,
      opacity: 0.52,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interactive Drag-to-Orbit state
    let pointerDown = false;
    let movedDist = 0;
    let lastX = 0;
    let lastY = 0;
    let dragRotX = 0;
    let dragRotY = 0;

    const onPointerDown = (e) => {
      pointerDown = true;
      movedDist = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      setIsDragging(true);
    };

    const onPointerMove = (e) => {
      if (!pointerDown) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      movedDist += Math.abs(dx) + Math.abs(dy);
      dragRotY = Math.max(-0.52, Math.min(0.52, dragRotY + dx * 0.007));
      dragRotX = Math.max(-0.34, Math.min(0.34, dragRotX + dy * 0.005));
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = () => {
      if (pointerDown && movedDist > 8) {
        dragJustHappenedRef.current = true;
      }
      pointerDown = false;
      setIsDragging(false);
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 320;
      height = container.clientHeight || 384;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animationId;
    const clock = new THREE.Clock();
    let smoothSpeak = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      const targetSpeak = speakingRef.current ? 1.0 : 0.0;
      smoothSpeak += (targetSpeak - smoothSpeak) * 0.08;

      // Normalized mouse offset relative to portrait center
      const bounds = container.getBoundingClientRect();
      const cx = bounds.left + bounds.width / 2;
      const cy = bounds.top + bounds.height / 2;
      const mouse = mouseRef.current;
      const rawX = Math.max(-1, Math.min(1, (mouse.x - cx) / ((window.innerWidth || 1) * 0.45)));
      const rawY = Math.max(-1, Math.min(1, (mouse.y - cy) / ((window.innerHeight || 1) * 0.45)));

      smoothMouseX += (rawX - smoothMouseX) * 0.07;
      smoothMouseY += (rawY - smoothMouseY) * 0.07;

      // Spring drag rotation smoothly back when released
      if (!pointerDown) {
        dragRotX *= 0.93;
        dragRotY *= 0.93;
      }

      // Gentle floating levitation + pointer/drag 3D rotation
      modelGroup.position.y = Math.sin(time * 1.35) * 0.055;
      const targetRotY = smoothMouseX * 0.28 + dragRotY;
      const targetRotX = smoothMouseY * 0.16 + dragRotX;
      modelGroup.rotation.y += (targetRotY - modelGroup.rotation.y) * 0.1;
      modelGroup.rotation.x += (targetRotX - modelGroup.rotation.x) * 0.1;

      // Update shader uniforms
      portraitUniforms.uTime.value = time;
      portraitUniforms.uSpeaking.value = smoothSpeak;
      portraitUniforms.uParallax.value.set(
        smoothMouseX + dragRotY * 0.8,
        -smoothMouseY - dragRotX * 0.8
      );
      portraitUniforms.uLightDir.value.set(smoothMouseX, -smoothMouseY);

      trimMat.opacity = 0.48 + smoothSpeak * 0.45 + Math.sin(time * 2.2) * 0.08;
      amberBackLight.intensity = 2.8 + smoothSpeak * 2.2 + Math.sin(time * 2.5) * 0.4;

      // Orbit ring & particles
      const orbitSpeed = 0.5 + smoothSpeak * 1.1;
      orbitNode.position.set(
        Math.cos(time * orbitSpeed) * 2.05,
        Math.sin(time * orbitSpeed) * 2.05,
        0
      );
      orbitRing.rotation.z = time * 0.18;
      orbitGroup.rotation.y = smoothMouseX * 0.16;
      particles.rotation.y = time * 0.06;
      particles.position.y = Math.sin(time * 0.7) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      cancelAnimationFrame(animationId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      colorTex.dispose();
      depthTex.dispose();
      portraitGeo.dispose();
      portraitMat.dispose();
      slabGeo.dispose();
      slabMat.dispose();
      trimGeo.dispose();
      trimMat.dispose();
      backTrimGeo.dispose();
      backGlowGeo.dispose();
      backGlowMat.dispose();
      orbitRingGeo.dispose();
      orbitRingMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  const handleCanvasClick = () => {
    if (dragJustHappenedRef.current) {
      dragJustHappenedRef.current = false;
      return;
    }
    handleSpeak();
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Speech Bubble */}
      {showSpeechBubble && (
        <div
          className={`relative max-w-sm mb-2 px-5 py-3.5 rounded-2xl bg-neutral-900/90 backdrop-blur-xl border shadow-2xl transition-all duration-300 ${
            isSpeaking
              ? "scale-[1.03] border-amber-500/60 ring-1 ring-amber-500/30"
              : "border-neutral-700/70"
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 mt-0.5 shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-semibold text-neutral-200 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Yoonus Anees
                </span>
                {isSpeaking && (
                  <div className="flex items-end gap-0.5 h-3" aria-hidden="true">
                    {[0, 1, 2, 3].map((bar) => (
                      <span
                        key={bar}
                        className="w-0.5 bg-amber-400 rounded-full animate-pulse"
                        style={{
                          height: `${45 + ((bar * 37) % 55)}%`,
                          animationDelay: `${bar * 120}ms`,
                          animationDuration: "550ms",
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
              <p className="text-xs sm:text-sm text-neutral-200 leading-snug font-normal">
                &ldquo;{speechText}&rdquo;
              </p>
            </div>
          </div>

          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-neutral-900 border-b border-r border-neutral-700/70 rotate-45" />
        </div>
      )}

      {/* Interactive 3D Depth-Sculpted Portrait Canvas */}
      <div
        className={`relative w-72 sm:w-80 h-80 sm:h-96 group touch-none ${
          isDragging ? "cursor-grabbing" : "cursor-pointer"
        }`}
        data-cursor={isDragging ? "DRAG" : "SPEAK"}
        onClick={handleCanvasClick}
        title="Move cursor or drag to rotate in 3D • Click to hear Yoonus speak!"
      >
        <div ref={mountRef} className="w-full h-full" />

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-6 bg-amber-500/15 rounded-full blur-xl pointer-events-none" />

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-neutral-900/90 backdrop-blur-md px-4 py-2 rounded-full border border-neutral-700 shadow-lg text-xs font-medium text-neutral-300 group-hover:border-amber-400/50 group-hover:text-amber-300 transition-all duration-300 whitespace-nowrap pointer-events-none">
          {isSpeaking ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
              <span>Speaking intro...</span>
            </>
          ) : (
            <>
              <MessageSquare className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
              <span>Click to hear voice</span>
            </>
          )}
        </div>
      </div>

      {/* Voice Controls */}
      <div className="flex items-center gap-2.5 mt-2">
        <button
          type="button"
          onClick={handleToggleMute}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer ${
            isSpeaking
              ? "bg-rose-950/40 border border-rose-500/40 text-rose-300 hover:bg-rose-900/50"
              : "bg-neutral-800/80 border border-neutral-700 text-neutral-200 hover:bg-neutral-700/80 hover:text-white"
          }`}
        >
          {isSpeaking ? (
            <>
              <VolumeX className="w-3.5 h-3.5" />
              <span>Stop Voice</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Play Intro</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            handleSpeak(
              "I specialize in crafting full-stack web applications with React, Node.js, Laravel, Next.js, and modern databases. Let's discuss your next project!"
            );
          }}
          className="px-3.5 py-2 rounded-xl bg-neutral-800/80 border border-neutral-700 text-neutral-300 hover:bg-neutral-700/80 hover:text-white text-xs font-medium transition-all duration-300 cursor-pointer"
        >
          Quick Pitch
        </button>
      </div>
    </div>
  );
}
