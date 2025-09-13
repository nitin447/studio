'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeScene = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const nodeCount = 50;
    const nodes = new THREE.Group();
    const connections = new THREE.Group();
    const nodeGeometry = new THREE.SphereGeometry(0.5, 16, 16);
    const nodeMaterial = new THREE.MeshStandardMaterial({
      color: 0x4f46e5, // Primary color
      metalness: 0.6,
      roughness: 0.2,
    });
    const connectionMaterial = new THREE.LineBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.3,
    });
    
    const nodePositions: THREE.Vector3[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      const phi = Math.acos(-1 + (2 * i) / nodeCount);
      const theta = Math.sqrt(nodeCount * Math.PI) * phi;
      
      const x = 30 * Math.cos(theta) * Math.sin(phi);
      const y = 30 * Math.sin(theta) * Math.sin(phi);
      const z = 30 * Math.cos(phi);

      node.position.set(x, y, z);
      nodes.add(node);
      nodePositions.push(node.position);
    }
    scene.add(nodes);

    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        const distance = nodePositions[i].distanceTo(nodePositions[j]);
        if (distance < 15) {
          const geometry = new THREE.BufferGeometry().setFromPoints([nodePositions[i], nodePositions[j]]);
          const line = new THREE.Line(geometry, connectionMaterial);
          connections.add(line);
        }
      }
    }
    scene.add(connections);
    
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCnt = 7000;
    const posArray = new Float32Array(particlesCnt * 3);
    for (let i = 0; i < particlesCnt * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 100;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.05,
        color: 0xffffff,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x4f46e5, 3, 100);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    const mouse = new THREE.Vector2();
    const target = new THREE.Vector2();
    const windowHalf = new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2);

    const handleMouseMove = (event: MouseEvent) => {
        mouse.x = (event.clientX - windowHalf.x);
        mouse.y = (event.clientY - windowHalf.y);
    };
    window.addEventListener('mousemove', handleMouseMove);

    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      
      nodes.rotation.y = elapsedTime * 0.05;
      connections.rotation.y = elapsedTime * 0.05;
      
      nodes.children.forEach((node, i) => {
        const time = elapsedTime + i * 0.2;
        node.scale.setScalar(Math.sin(time) * 0.2 + 0.8);
      });
      
      pointLight.position.x = Math.sin(elapsedTime * 0.5) * 10;
      pointLight.position.y = Math.cos(elapsedTime * 0.3) * 10;
      pointLight.position.z = Math.cos(elapsedTime * 0.4) * 10;

      target.x = (mouse.x * 0.0005);
      target.y = (mouse.y * 0.0005);

      camera.position.x += 0.05 * (target.x - camera.position.x);
      camera.position.y += 0.05 * (target.y - camera.position.y);
      camera.lookAt(scene.position);

      particles.rotation.y = elapsedTime * 0.01;
      particles.rotation.x = elapsedTime * 0.005;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      connectionMaterial.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute top-0 left-0 w-full h-full" />;
};

export default ThreeScene;
