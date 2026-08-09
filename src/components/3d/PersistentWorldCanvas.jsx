import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PersistentWorldCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // --- 1. Global Persistent Scene, Camera & WebGL Renderer ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020305, 0.032);

    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.2, 16);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // --- 2. GPU Procedural 3D Flow Field (2,800 Instanced Nodes) ---
    const particleCount = 2800;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const colorViolet = new THREE.Color('#8b5cf6');
    const colorCyan = new THREE.Color('#06b6d4');
    const colorEmerald = new THREE.Color('#10b981');
    const colorAmber = new THREE.Color('#f59e0b');
    const colorDark = new THREE.Color('#334155');

    // Particles anchored at fixed spatial coordinates across deep space
    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 60;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 60;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const r = Math.random();
      let pColor;
      if (r < 0.35) pColor = colorViolet;
      else if (r < 0.65) pColor = colorCyan;
      else if (r < 0.8) pColor = colorEmerald;
      else if (r < 0.9) pColor = colorAmber;
      else pColor = colorDark;

      colors[i * 3] = pColor.r;
      colors[i * 3 + 1] = pColor.g;
      colors[i * 3 + 2] = pColor.b;

      sizes[i] = Math.random() * 2.5 + 0.8;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });

    const particleSystem = new THREE.Points(geometry, particleMaterial);
    particleSystem.position.set(0, 0, 0);
    scene.add(particleSystem);

    // --- 3. Persistent Data Stream Tubes (Bezier Data Trails) ---
    // Candidate Profile Stream (Violet)
    const candidatePoints = [
      new THREE.Vector3(-15, 6, 8),
      new THREE.Vector3(-8, 3, 3),
      new THREE.Vector3(-3, 1, 0),
      new THREE.Vector3(0, 0, -2)
    ];
    const candidateCurve = new THREE.CatmullRomCurve3(candidatePoints);
    const candidateGeo = new THREE.TubeGeometry(candidateCurve, 64, 0.045, 8, false);
    const candidateMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const candidateStreamMesh = new THREE.Mesh(candidateGeo, candidateMat);
    candidateStreamMesh.position.set(0, 0, 0);
    scene.add(candidateStreamMesh);

    // Target Job Stream (Cyan)
    const jobPoints = [
      new THREE.Vector3(15, -6, 8),
      new THREE.Vector3(8, -3, 3),
      new THREE.Vector3(3, -1, 0),
      new THREE.Vector3(0, 0, -2)
    ];
    const jobCurve = new THREE.CatmullRomCurve3(jobPoints);
    const jobGeo = new THREE.TubeGeometry(jobCurve, 64, 0.045, 8, false);
    const jobMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const jobStreamMesh = new THREE.Mesh(jobGeo, jobMat);
    jobStreamMesh.position.set(0, 0, 0);
    scene.add(jobStreamMesh);

    // --- 4. Abstract Computational Node Hubs & Signature Centerpiece ---
    const nodeGroup = new THREE.Group();
    nodeGroup.position.set(0, 0, 0);
    scene.add(nodeGroup);

    // Signature Morphing 3D Centerpiece Glyph at fixed (0, 0, -3)
    const outerGeo = new THREE.IcosahedronGeometry(1.3, 1);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.65
    });
    const outerCenterpiece = new THREE.Mesh(outerGeo, outerMat);
    outerCenterpiece.position.set(0, 0, -3);
    nodeGroup.add(outerCenterpiece);

    const innerGeo = new THREE.OctahedronGeometry(0.75, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.85
    });
    const innerCenterpiece = new THREE.Mesh(innerGeo, innerMat);
    innerCenterpiece.position.set(0, 0, -3);
    nodeGroup.add(innerCenterpiece);

    // Fixed Wireframe Hubs
    const nodeGeometry = new THREE.IcosahedronGeometry(0.5, 1);
    
    // Candidate Hub (Fixed at -5.2, 1.6, 2)
    const candHubMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.7
    });
    const candidateHub = new THREE.Mesh(nodeGeometry, candHubMat);
    candidateHub.position.set(-5.2, 1.6, 2);
    nodeGroup.add(candidateHub);

    // Job Hub (Fixed at 5.2, -1.6, 2)
    const jobHubMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      wireframe: true,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.7
    });
    const jobHub = new THREE.Mesh(nodeGeometry, jobHubMat);
    jobHub.position.set(5.2, -1.6, 2);
    nodeGroup.add(jobHub);

    // Connecting Lines
    const lineMat1 = new THREE.LineDashedMaterial({
      color: 0x8b5cf6,
      dashSize: 0.25,
      gapSize: 0.1,
      transparent: true,
      opacity: 0.6
    });
    const lineGeo1 = new THREE.BufferGeometry().setFromPoints([candidateHub.position, outerCenterpiece.position]);
    const line1 = new THREE.Line(lineGeo1, lineMat1);
    line1.computeLineDistances();
    nodeGroup.add(line1);

    const lineMat2 = new THREE.LineDashedMaterial({
      color: 0x06b6d4,
      dashSize: 0.25,
      gapSize: 0.1,
      transparent: true,
      opacity: 0.6
    });
    const lineGeo2 = new THREE.BufferGeometry().setFromPoints([jobHub.position, outerCenterpiece.position]);
    const line2 = new THREE.Line(lineGeo2, lineMat2);
    line2.computeLineDistances();
    nodeGroup.add(line2);

    // --- 5. Atmospheric Lights ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const lightViolet = new THREE.PointLight(0x8b5cf6, 3.2, 32);
    lightViolet.position.set(-8, 8, 8);
    scene.add(lightViolet);

    const lightCyan = new THREE.PointLight(0x06b6d4, 3.2, 32);
    lightCyan.position.set(8, -8, 8);
    scene.add(lightCyan);

    // --- 6. Scroll Velocity Tracking & Mouse Physics ---
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollVelocity = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.6;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // --- 7. Autonomous 3D Rotations & Velocity Reaction ---
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Damped mouse tracking for camera tilt
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      // Scroll velocity dampening
      scrollVelocity *= 0.92;

      // Particle system rotation boosted dynamically by scroll velocity
      const velocityBoost = Math.abs(scrollVelocity) * 0.0005;
      particleSystem.rotation.y = time * (0.02 + velocityBoost) + mouseX * 0.18;
      particleSystem.rotation.x = time * (0.01 + velocityBoost) + mouseY * 0.18;

      // Autonomous centerpiece rotations
      outerCenterpiece.rotation.y = time * (0.25 + velocityBoost);
      outerCenterpiece.rotation.x = time * (0.12 + velocityBoost);
      innerCenterpiece.rotation.y = -time * (0.4 + velocityBoost);
      innerCenterpiece.rotation.z = time * (0.2 + velocityBoost);

      candidateHub.rotation.y = time * 0.35;
      candidateHub.rotation.x = time * 0.18;
      jobHub.rotation.y = -time * 0.35;
      jobHub.rotation.z = time * 0.18;

      // Dynamic stream opacity reacts to velocity
      candidateMat.opacity = 0.25 + Math.sin(time * 1.6) * 0.08 + Math.min(0.3, velocityBoost * 5);
      jobMat.opacity = 0.25 + Math.cos(time * 1.6) * 0.08 + Math.min(0.3, velocityBoost * 5);

      renderer.render(scene, camera);
    };
    animate();

    // --- 8. Pure Camera Dolly Master GSAP ScrollTrigger (World does NOT move) ---
    const st = ScrollTrigger.create({
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2,
      onUpdate: (self) => {
        const progress = self.progress;
        scrollVelocity = self.getVelocity();

        // 11-Stage Scroll Narrative Camera Dolly Traversal
        if (progress < 0.1) {
          // Hero
          const p = progress / 0.1;
          camera.position.x = gsap.utils.interpolate(0, -1.2, p) + mouseX;
          camera.position.y = gsap.utils.interpolate(1.2, 0.9, p) - mouseY;
          camera.position.z = gsap.utils.interpolate(16, 13.5, p);
        } else if (progress < 0.25) {
          // Profile Intelligence
          const p = (progress - 0.1) / 0.15;
          camera.position.x = gsap.utils.interpolate(-1.2, -3.8, p) + mouseX;
          camera.position.y = gsap.utils.interpolate(0.9, 0.5, p) - mouseY;
          camera.position.z = gsap.utils.interpolate(13.5, 9.8, p);
        } else if (progress < 0.4) {
          // Job Intelligence
          const p = (progress - 0.25) / 0.15;
          camera.position.x = gsap.utils.interpolate(-3.8, 3.8, p) + mouseX;
          camera.position.y = gsap.utils.interpolate(0.5, -0.5, p) - mouseY;
          camera.position.z = gsap.utils.interpolate(9.8, 8.4, p);
        } else if (progress < 0.48) {
          // Match Convergence
          const p = (progress - 0.4) / 0.08;
          camera.position.x = gsap.utils.interpolate(3.8, 0, p) + mouseX;
          camera.position.y = gsap.utils.interpolate(-0.5, 0, p) - mouseY;
          camera.position.z = gsap.utils.interpolate(8.4, 6.8, p);
        } else if (progress < 0.58) {
          // Skill Gap Probing
          const p = (progress - 0.48) / 0.1;
          camera.position.x = gsap.utils.interpolate(0, 1.2, p) + mouseX;
          camera.position.y = gsap.utils.interpolate(0, 0.3, p) - mouseY;
          camera.position.z = gsap.utils.interpolate(6.8, 5.4, p);
        } else if (progress < 0.68) {
          // Adaptive Mock Interview
          const p = (progress - 0.58) / 0.1;
          camera.position.x = gsap.utils.interpolate(1.2, 0, p) + mouseX;
          camera.position.y = gsap.utils.interpolate(0.3, 0, p) - mouseY;
          camera.position.z = gsap.utils.interpolate(5.4, 4.9, p);
        } else if (progress < 0.75) {
          // Explainable AI Reasoning
          const p = (progress - 0.68) / 0.07;
          camera.position.x = gsap.utils.interpolate(0, -2.2, p) + mouseX;
          camera.position.y = gsap.utils.interpolate(0, 0.4, p) - mouseY;
          camera.position.z = gsap.utils.interpolate(4.9, 7.0, p);
        } else if (progress < 0.83) {
          // Live Roadmap Traversal
          const p = (progress - 0.75) / 0.08;
          camera.position.x = gsap.utils.interpolate(-2.2, 0, p) + mouseX;
          camera.position.y = gsap.utils.interpolate(0.4, -0.2, p) - mouseY;
          camera.position.z = gsap.utils.interpolate(7.0, 7.4, p);
        } else if (progress < 0.9) {
          // Readiness Climax
          const p = (progress - 0.83) / 0.07;
          camera.position.x = gsap.utils.interpolate(0, 0, p) + mouseX;
          camera.position.y = gsap.utils.interpolate(-0.2, 0, p) - mouseY;
          camera.position.z = gsap.utils.interpolate(7.4, 6.2, p);
        } else {
          // Executive Report & Architecture Pull-Back
          const p = (progress - 0.9) / 0.1;
          camera.position.x = gsap.utils.interpolate(0, 0, p) + mouseX;
          camera.position.y = gsap.utils.interpolate(0, 0.6, p) - mouseY;
          camera.position.z = gsap.utils.interpolate(6.2, 15.0, p);
        }

        camera.lookAt(0, 0, -2);
      }
    });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      st.kill();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      particleMaterial.dispose();
      candidateGeo.dispose();
      candidateMat.dispose();
      jobGeo.dispose();
      jobMat.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      nodeGeometry.dispose();
      candHubMat.dispose();
      jobHubMat.dispose();
      lineGeo1.dispose();
      lineGeo2.dispose();
      lineMat1.dispose();
      lineMat2.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
}
