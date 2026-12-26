import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { speakMessage, stopSpeaking, playSound } from "../../utils/speechVoice";
import { Volume2, VolumeX, Sparkles, MessageSquare } from "lucide-react";

export default function Avatar3D({ mousePos = { x: 0, y: 0 } }) {
  const mountRef = useRef(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechText, setSpeechText] = useState("Hi! I'm Yoonus, Full-Stack Developer.");
  const [showSpeechBubble] = useState(true);

  const mouseRef = useRef(mousePos);
  const speakingRef = useRef(isSpeaking);
  const headMeshRef = useRef(null);
  const mouthMeshRef = useRef(null);
  const avatarGroupRef = useRef(null);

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
      onStart: () => {
        setIsSpeaking(true);
      },
      onEnd: () => {
        setIsSpeaking(false);
      },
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

    let width = container.clientWidth || 340;
    let height = container.clientHeight || 380;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 5.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Warm Studio Portrait Lighting
    scene.add(new THREE.AmbientLight(0xfff7ed, 1.8));

    const keyLight = new THREE.DirectionalLight(0xffedd5, 2.4);
    keyLight.position.set(3, 4, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe2e8f0, 1.4);
    fillLight.position.set(-3, 0, 3);
    scene.add(fillLight);

    const backRimLight = new THREE.DirectionalLight(0xfde68a, 1.5);
    backRimLight.position.set(0, 3, -3);
    scene.add(backRimLight);

    const avatarGroup = new THREE.Group();
    avatarGroupRef.current = avatarGroup;
    scene.add(avatarGroup);

    // Subtle orbiting golden telemetry ring
    const orbitGeo = new THREE.TorusGeometry(1.58, 0.012, 12, 96);
    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.35,
    });
    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.x = Math.PI / 2.25;
    orbitRing.position.y = 0.35;
    scene.add(orbitRing);

    const orbitNodeGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const orbitNodeMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });
    const orbitNode = new THREE.Mesh(orbitNodeGeo, orbitNodeMat);
    orbitRing.add(orbitNode);

    // Stylized Human Materials
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xdca27e,
      roughness: 0.65,
      metalness: 0.05,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x1f1a17,
      roughness: 0.8,
      metalness: 0.05,
    });
    const jacketMat = new THREE.MeshStandardMaterial({
      color: 0x1e2430,
      roughness: 0.7,
      metalness: 0.1,
    });
    const shirtMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.6,
      metalness: 0.0,
    });
    const headphoneMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.35,
      metalness: 0.5,
    });
    const accentGlowMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.85,
    });

    // Torso & Jacket
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 1.3, 24), jacketMat);
    torso.position.y = -0.65;
    avatarGroup.add(torso);

    const shirt = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.4, 16), shirtMat);
    shirt.position.set(0, -0.15, 0.25);
    avatarGroup.add(shirt);

    const shoulderGeo = new THREE.SphereGeometry(0.36, 20, 20);
    const leftShoulder = new THREE.Mesh(shoulderGeo, jacketMat);
    leftShoulder.position.set(-0.95, -0.25, 0);
    avatarGroup.add(leftShoulder);

    const rightShoulder = new THREE.Mesh(shoulderGeo, jacketMat);
    rightShoulder.position.set(0.95, -0.25, 0);
    avatarGroup.add(rightShoulder);

    // Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, 0.35, 16), skinMat);
    neck.position.y = 0.08;
    avatarGroup.add(neck);

    // Head Group
    const headGroup = new THREE.Group();
    headGroup.position.y = 0.65;
    headMeshRef.current = headGroup;
    avatarGroup.add(headGroup);

    const headGeo = new THREE.SphereGeometry(0.62, 32, 32);
    headGeo.scale(1, 1.15, 0.95);
    headGroup.add(new THREE.Mesh(headGeo, skinMat));

    const hairGeo = new THREE.SphereGeometry(0.66, 24, 24);
    hairGeo.scale(1.02, 1.05, 0.98);
    const hair = new THREE.Mesh(hairGeo, hairMat);
    hair.position.set(0, 0.14, -0.04);
    headGroup.add(hair);

    const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.2, 0.35), hairMat);
    fringe.position.set(0, 0.52, 0.4);
    fringe.rotation.x = -0.2;
    headGroup.add(fringe);

    // Eyes with natural blinking group
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a });
    const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const leftEyeGroup = new THREE.Group();
    leftEyeGroup.position.set(-0.2, 0.08, 0.5);
    const leftEyeWhite = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), eyeWhiteMat);
    leftEyeWhite.scale.set(1, 0.8, 0.5);
    const leftPupil = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 16), eyeMat);
    leftPupil.position.z = 0.05;
    leftEyeGroup.add(leftEyeWhite, leftPupil);
    headGroup.add(leftEyeGroup);

    const rightEyeGroup = new THREE.Group();
    rightEyeGroup.position.set(0.2, 0.08, 0.5);
    const rightEyeWhite = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), eyeWhiteMat);
    rightEyeWhite.scale.set(1, 0.8, 0.5);
    const rightPupil = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 16), eyeMat);
    rightPupil.position.z = 0.05;
    rightEyeGroup.add(rightEyeWhite, rightPupil);
    headGroup.add(rightEyeGroup);

    // Eyeglasses
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.3,
      metalness: 0.55,
    });
    const leftFrame = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.02, 16, 32), frameMat);
    leftFrame.position.set(-0.2, 0.08, 0.56);
    headGroup.add(leftFrame);

    const rightFrame = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.02, 16, 32), frameMat);
    rightFrame.position.set(0.2, 0.08, 0.56);
    headGroup.add(rightFrame);

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.02), frameMat);
    bridge.position.set(0, 0.08, 0.56);
    headGroup.add(bridge);

    // Nose
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 12), skinMat);
    nose.rotation.x = -Math.PI / 4;
    nose.position.set(0, -0.04, 0.58);
    headGroup.add(nose);

    // Animated Mouth
    const mouth = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.04, 0.04),
      new THREE.MeshBasicMaterial({ color: 0x8a3b3b })
    );
    mouth.position.set(0, -0.22, 0.52);
    headGroup.add(mouth);
    mouthMeshRef.current = mouth;

    // Studio Headphones + Subtle Amber Ear-Cup LEDs
    const earPadGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.12, 24);
    const leftPad = new THREE.Mesh(earPadGeo, headphoneMat);
    leftPad.rotation.z = Math.PI / 2;
    leftPad.position.set(-0.64, 0.08, 0);
    headGroup.add(leftPad);

    const rightPad = new THREE.Mesh(earPadGeo, headphoneMat);
    rightPad.rotation.z = Math.PI / 2;
    rightPad.position.set(0.64, 0.08, 0);
    headGroup.add(rightPad);

    const ledRingGeo = new THREE.TorusGeometry(0.13, 0.012, 8, 28);
    const leftLed = new THREE.Mesh(ledRingGeo, accentGlowMat);
    leftLed.rotation.y = Math.PI / 2;
    leftLed.position.set(-0.705, 0.08, 0);
    headGroup.add(leftLed);

    const rightLed = new THREE.Mesh(ledRingGeo, accentGlowMat);
    rightLed.rotation.y = Math.PI / 2;
    rightLed.position.set(0.705, 0.08, 0);
    headGroup.add(rightLed);

    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.66, 0.04, 16, 48, Math.PI),
      headphoneMat
    );
    band.rotation.z = Math.PI;
    band.position.set(0, 0.22, 0);
    headGroup.add(band);

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 340;
      height = container.clientHeight || 380;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    let animationId;
    const clock = new THREE.Clock();
    let targetHeadRotY = 0;
    let targetHeadRotX = 0;
    let nextBlink = 2.8;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      avatarGroup.position.y = Math.sin(time * 1.45) * 0.04;

      // Orbit ring rotates and accelerates when speaking
      const speakBoost = speakingRef.current ? 1.8 : 0.45;
      orbitRing.rotation.z = time * speakBoost * 0.45;
      orbitNode.position.set(Math.cos(time * speakBoost) * 1.58, Math.sin(time * speakBoost) * 1.58, 0);
      accentGlowMat.opacity = speakingRef.current
        ? 0.55 + Math.abs(Math.sin(time * 10)) * 0.45
        : 0.4 + Math.sin(time * 2) * 0.15;

      // Blinking animation
      if (time > nextBlink) {
        const blinkElapsed = time - nextBlink;
        if (blinkElapsed < 0.14) {
          const sy = Math.max(0.08, Math.abs(blinkElapsed - 0.07) / 0.07);
          leftEyeGroup.scale.y = sy;
          rightEyeGroup.scale.y = sy;
        } else {
          leftEyeGroup.scale.y = 1;
          rightEyeGroup.scale.y = 1;
          nextBlink = time + 2.6 + Math.random() * 3.0;
        }
      }

      // Smooth pointer tracking using live ref (no teardown!)
      if (headMeshRef.current) {
        const bounds = container.getBoundingClientRect();
        const avatarCenterX = bounds.left + bounds.width / 2;
        const avatarCenterY = bounds.top + bounds.height / 2;
        const mouse = mouseRef.current;

        const deltaX = (mouse.x - avatarCenterX) / (window.innerWidth || 1);
        const deltaY = (mouse.y - avatarCenterY) / (window.innerHeight || 1);

        targetHeadRotY = Math.max(-0.48, Math.min(0.48, deltaX * 1.35));
        targetHeadRotX = Math.max(-0.32, Math.min(0.32, deltaY * 1.05));

        headMeshRef.current.rotation.y += (targetHeadRotY - headMeshRef.current.rotation.y) * 0.08;
        headMeshRef.current.rotation.x += (targetHeadRotX - headMeshRef.current.rotation.x) * 0.08;
      }

      // Mouth speech animation
      if (mouthMeshRef.current) {
        if (speakingRef.current) {
          mouthMeshRef.current.scale.y = 1.0 + Math.abs(Math.sin(time * 18)) * 3.6;
          mouthMeshRef.current.scale.x = 1.0 + Math.sin(time * 10) * 0.22;
        } else {
          mouthMeshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.2);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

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

      {/* 3D Developer Canvas */}
      <div
        className="relative w-72 sm:w-80 h-80 sm:h-96 cursor-pointer group"
        data-cursor="SPEAK"
        onClick={() => handleSpeak()}
        title="Click to hear Yoonus speak!"
      >
        <div ref={mountRef} className="w-full h-full" />

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-6 bg-amber-500/15 rounded-full blur-xl pointer-events-none" />

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-neutral-900/90 backdrop-blur-md px-4 py-2 rounded-full border border-neutral-700 shadow-lg text-xs font-medium text-neutral-300 group-hover:border-amber-400/50 group-hover:text-amber-300 transition-all duration-300 whitespace-nowrap">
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
