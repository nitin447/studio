'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeScene = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // Objects
    const geometry = new THREE.TorusKnotGeometry(0.8, 0.25, 200, 16);
    const material = new THREE.MeshStandardMaterial({
      color: 0x4f46e5, // Primary color from dark theme
      metalness: 0.5,
      roughness: 0.4,
    });
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x818cf8, // A lighter shade for the wireframe
      wireframe: true,
      transparent: true,
      opacity: 0.1
    });

    const mesh = new THREE.Mesh(geometry, material);
    const wireframe = new THREE.Mesh(geometry, wireframeMaterial);
    wireframe.scale.set(1.001, 1.001, 1.001);
    mesh.add(wireframe);
    scene.add(mesh);
    
    // Secondary orbiting object
    const torusGeometry = new THREE.TorusGeometry(0.2, 0.08, 16, 100);
    const torusMaterial = new THREE.MeshStandardMaterial({
      color: 0xef4444, // Accent color
      metalness: 0.3,
      roughness: 0.5
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    scene.add(torus);


    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCnt = 7000;
    const posArray = new Float32Array(particlesCnt * 3);
    for (let i = 0; i < particlesCnt * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 15;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.006,
        color: 0xffffff,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 1.5);
    pointLight.position.set(2, 3, 4);
    scene.add(pointLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(-5, -5, -5);
    scene.add(directionalLight);


    // Handle Resize
    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    // Mouse movement
    const mouse = new THREE.Vector2();
    const target = new THREE.Vector2();
    const windowHalf = new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2);

    const handleMouseMove = (event: MouseEvent) => {
        mouse.x = (event.clientX - windowHalf.x);
        mouse.y = (event.clientY - windowHalf.y);
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Animation
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      
      mesh.rotation.x = elapsedTime * 0.1;
      mesh.rotation.y = elapsedTime * 0.15;
      mesh.rotation.z = elapsedTime * 0.05;

      // Orbiting torus animation
      torus.position.x = Math.cos(elapsedTime * 0.5) * 2;
      torus.position.y = Math.sin(elapsedTime * 0.5) * 2;
      torus.rotation.x = elapsedTime * 0.4;
      torus.rotation.y = elapsedTime * 0.3;

      target.x = (mouse.x * 0.001);
      target.y = (mouse.y * 0.001);

      camera.rotation.x += 0.05 * (target.y - camera.rotation.x);
      camera.rotation.y += 0.05 * (target.x - camera.rotation.y);

      particles.rotation.y = elapsedTime * 0.01;
      particles.rotation.x = elapsedTime * 0.005;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      wireframeMaterial.dispose();
      torusGeometry.dispose();
      torusMaterial.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute top-0 left-0 w-full h-full" />;
};

export default ThreeScene;
