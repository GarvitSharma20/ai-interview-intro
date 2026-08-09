import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContinuousWorldCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030408, 0.04);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.5, 14);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // --- 1. Ambient Particle Environment (Data Grid) ---
    const particleCount = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const colorViolet = new THREE.Color('#8b5cf6');
    const colorCyan = new THREE.Color('#06b6d4');
    const colorEmerald = new THREE.Color('#10b981');
    const colorDark = new THREE.Color('#334155');

    for (let i = 0; i < particleCount; i++) {
      // Grid plane spread with subtle elevation sine
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 40;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Color variation based on position
      const mixRatio = Math.random();
      let pColor;
      if (mixRatio < 0.4) pColor = colorViolet;
      else if (mixRatio < 0.8) pColor = colorCyan;
      else pColor = colorDark;

      colors[i * 3] = pColor.r;
      colors[i * 3 + 1] = pColor.g;
      colors[i * 3 + 2] = pColor.b;

      sizes[i] = Math.random() * 2.5 + 1.0;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Particle Shader Material
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });

    const particleSystem = new THREE.Points(geometry, particleMaterial);
    scene.add(particleSystem);

    // --- 2. Dynamic Intelligence Streams (Parametric Curves) ---
    // Candidate Stream (Violet) and Job Stream (Cyan) flowing into a convergence zone
    const curvePointsCandidate = [
      new THREE.Vector3(-10, 4, 5),
      new THREE.Vector3(-6, 2, 2),
      new THREE.Vector3(-2, 0.5, 0),
      new THREE.Vector3(0, 0, -2)
    ];
    const curveCandidate = new THREE.CatmullRomCurve3(curvePointsCandidate);
    const candidateTubeGeo = new THREE.TubeGeometry(curveCandidate, 64, 0.04, 8, false);
    const candidateTubeMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const candidateStreamMesh = new THREE.Mesh(candidateTubeGeo, candidateTubeMat);
    scene.add(candidateStreamMesh);

    const curvePointsJob = [
      new THREE.Vector3(10, -4, 5),
      new THREE.Vector3(6, -2, 2),
      new THREE.Vector3(2, -0.5, 0),
      new THREE.Vector3(0, 0, -2)
    ];
    const curveJob = new THREE.CatmullRomCurve3(curvePointsJob);
    const jobTubeGeo = new THREE.TubeGeometry(curveJob, 64, 0.04, 8, false);
    const jobTubeMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const jobStreamMesh = new THREE.Mesh(jobTubeGeo, jobTubeMat);
    scene.add(jobStreamMesh);

    // --- 3. Neural Data Node Hubs ---
    // Candidate Node (Left), Job Node (Right), Convergence Matching Hub (Center)
    const nodeGroup = new THREE.Group();
    scene.add(nodeGroup);

    // Candidate Intelligence Node
    const nodeGeo = new THREE.IcosahedronGeometry(0.5, 2);
    const candMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.5
    });
    const candidateNode = new THREE.Mesh(nodeGeo, candMat);
    candidateNode.position.set(-4, 1.5, 2);
    nodeGroup.add(candidateNode);

    // Job Intelligence Node
    const jobMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      wireframe: true,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.5
    });
    const jobNode = new THREE.Mesh(nodeGeo, jobMat);
    jobNode.position.set(4, -1.5, 2);
    nodeGroup.add(jobNode);

    // Matching Core Node (Center - transforms into evaluation matrix)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      wireframe: true,
      emissive: 0x10b981,
      emissiveIntensity: 0.6
    });
    const coreNode = new THREE.Mesh(new THREE.OctahedronGeometry(0.7, 2), coreMat);
    coreNode.position.set(0, 0, -1);
    nodeGroup.add(coreNode);

    // --- 4. Connecting Neural Lines ---
    const lineMaterial = new THREE.LineDashedMaterial({
      color: 0x8b5cf6,
      dashSize: 0.2,
      gapSize: 0.1,
      transparent: true,
      opacity: 0.5
    });
    const lineGeo1 = new THREE.BufferGeometry().setFromPoints([
      candidateNode.position,
      coreNode.position
    ]);
    const connectionLine1 = new THREE.Line(lineGeo1, lineMaterial);
    connectionLine1.computeLineDistances();
    nodeGroup.add(connectionLine1);

    const lineGeo2 = new THREE.BufferGeometry().setFromPoints([
      jobNode.position,
      coreNode.position
    ]);
    const lineMaterial2 = new THREE.LineDashedMaterial({
      color: 0x06b6d4,
      dashSize: 0.2,
      gapSize: 0.1,
      transparent: true,
      opacity: 0.5
    });
    const connectionLine2 = new THREE.Line(lineGeo2, lineMaterial2);
    connectionLine2.computeLineDistances();
    nodeGroup.add(connectionLine2);

    // --- 5. Lights ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLightViolet = new THREE.PointLight(0x8b5cf6, 2, 20);
    pointLightViolet.position.set(-5, 5, 5);
    scene.add(pointLightViolet);

    const pointLightCyan = new THREE.PointLight(0x06b6d4, 2, 20);
    pointLightCyan.position.set(5, -5, 5);
    scene.add(pointLightCyan);

    // --- 6. Mouse Parallax (Silky Damped) ---
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.8;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.8;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // --- 7. Animation Loop ---
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      // Subtle ambient rotations
      particleSystem.rotation.y = elapsedTime * 0.02 + mouseX * 0.2;
      particleSystem.rotation.x = elapsedTime * 0.01 + mouseY * 0.2;

      candidateNode.rotation.y = elapsedTime * 0.5;
      candidateNode.rotation.x = elapsedTime * 0.3;

      jobNode.rotation.y = -elapsedTime * 0.5;
      jobNode.rotation.z = elapsedTime * 0.3;

      coreNode.rotation.y = elapsedTime * 0.8;
      coreNode.rotation.x = elapsedTime * 0.6;

      // Update tube materials opacity glow
      candidateTubeMat.opacity = 0.25 + Math.sin(elapsedTime * 2) * 0.1;
      jobTubeMat.opacity = 0.25 + Math.cos(elapsedTime * 2) * 0.1;

      // Render
      renderer.render(scene, camera);
    };
    animate();

    // --- 8. GSAP ScrollTrigger Choreography (The Director) ---
    const st = ScrollTrigger.create({
      trigger: '#story-container',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2,
      onUpdate: (self) => {
        const progress = self.progress;

        // Camera trajectory glides seamlessly through the 3D space
        // Stage 0 -> Stage 1 -> Stage 2 -> Stage 3 -> Stage 4 -> Stage 5
        if (progress < 0.2) {
          // Hero to Profile Intelligence
          const p = progress / 0.2;
          camera.position.x = gsap.utils.interpolate(0, -2.5, p);
          camera.position.y = gsap.utils.interpolate(1.5, 0.8, p);
          camera.position.z = gsap.utils.interpolate(14, 10, p);
          candidateNode.scale.setScalar(1 + p * 0.5);
        } else if (progress < 0.4) {
          // Profile Intelligence to Job Matching
          const p = (progress - 0.2) / 0.2;
          camera.position.x = gsap.utils.interpolate(-2.5, 2.5, p);
          camera.position.y = gsap.utils.interpolate(0.8, -0.5, p);
          camera.position.z = gsap.utils.interpolate(10, 8, p);
          jobNode.scale.setScalar(1 + p * 0.5);
        } else if (progress < 0.6) {
          // Job Matching to Adaptive Interview
          const p = (progress - 0.4) / 0.2;
          camera.position.x = gsap.utils.interpolate(2.5, 0, p);
          camera.position.y = gsap.utils.interpolate(-0.5, 0, p);
          camera.position.z = gsap.utils.interpolate(8, 5.5, p);
          coreNode.scale.setScalar(1 + p * 0.8);
        } else if (progress < 0.8) {
          // Adaptive Interview to Explainable AI & Timeline
          const p = (progress - 0.6) / 0.2;
          camera.position.x = gsap.utils.interpolate(0, -1.2, p);
          camera.position.y = gsap.utils.interpolate(0, 0.5, p);
          camera.position.z = gsap.utils.interpolate(5.5, 7.5, p);
        } else {
          // Executive Report & Architecture CTA
          const p = (progress - 0.8) / 0.2;
          camera.position.x = gsap.utils.interpolate(-1.2, 0, p);
          camera.position.y = gsap.utils.interpolate(0.5, 0, p);
          camera.position.z = gsap.utils.interpolate(7.5, 11, p);
        }
      }
    });

    // Resize handler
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
      candidateTubeGeo.dispose();
      candidateTubeMat.dispose();
      jobTubeGeo.dispose();
      jobTubeMat.dispose();
      nodeGeo.dispose();
      candMat.dispose();
      jobMat.dispose();
      coreMat.dispose();
      lineGeo1.dispose();
      lineGeo2.dispose();
      lineMaterial.dispose();
      lineMaterial2.dispose();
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
