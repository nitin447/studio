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
    const nodes: THREE.Mesh[] = [];
    const nodeGroup = new THREE.Group();
    const connections = new THREE.Group();
    const nodeGeometry = new THREE.SphereGeometry(0.5, 16, 16);
    const nodeMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff, // White stars
      emissive: 0xffeeaa,
      emissiveIntensity: 0.5,
      metalness: 0.2,
      roughness: 0.8,
    });
    const connectionMaterial = new THREE.LineBasicMaterial({
      color: 0x4a4a8a, // Faint constellation lines
      transparent: true,
      opacity: 0.2,
    });
    
    const nodeInitialPositions: THREE.Vector3[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      const phi = Math.acos(-1 + (2 * i) / nodeCount);
      const theta = Math.sqrt(nodeCount * Math.PI) * phi;
      
      const x = 30 * Math.cos(theta) * Math.sin(phi);
      const y = 30 * Math.sin(theta) * Math.sin(phi);
      const z = 30 * Math.cos(phi);

      const position = new THREE.Vector3(x, y, z);
      node.position.copy(position);
      nodeInitialPositions.push(position.clone());
      nodes.push(node);
      nodeGroup.add(node);
    }
    scene.add(nodeGroup);

    const connectionLines: THREE.Line[] = [];
    nodes.forEach((node, i) => {
        nodes.forEach((otherNode, j) => {
            if (i >= j) return;
            const distance = node.position.distanceTo(otherNode.position);
            if (distance < 15) {
                const geometry = new THREE.BufferGeometry().setFromPoints([node.position, otherNode.position]);
                const line = new THREE.Line(geometry, connectionMaterial.clone());
                connections.add(line);
                connectionLines.push(line);
            }
        });
    });
    scene.add(connections);
    
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCnt = 7000;
    const posArray = new Float32Array(particlesCnt * 3);
    for (let i = 0; i < particlesCnt * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 200; // Spread particles further
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.08,
        color: 0xffffff,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    const ambientLight = new THREE.AmbientLight(0x4040ff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xff00ff, 2, 150); // Magenta nebula light
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);
    
    const pointLight2 = new THREE.PointLight(0x00ffff, 2, 150); // Cyan nebula light
    scene.add(pointLight2);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.2);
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
      
      nodeGroup.rotation.y = elapsedTime * 0.03;
      connections.rotation.y = elapsedTime * 0.03;
      
      nodes.forEach((node, i) => {
        const time = elapsedTime + i * 0.2;
        (node.material as THREE.MeshStandardMaterial).emissiveIntensity = Math.sin(time * 2) * 0.3 + 0.6;
        node.scale.setScalar(Math.sin(time * 1.5) * 0.15 + 0.9);
        
        const initialPos = nodeInitialPositions[i];
        const movementFactor = Math.sin(time * 0.5) * 2.5;
        node.position.x = initialPos.x + movementFactor * Math.cos(i);
        node.position.y = initialPos.y + movementFactor * Math.sin(i);
      });
      
      connectionLines.forEach(line => {
        const positions = (line.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;
        
        let startNode, endNode;
        for(const node of nodes) {
            if (node.position.x === positions[0] && node.position.y === positions[1] && node.position.z === positions[2]) {
                startNode = node;
            }
            if (node.position.x === positions[3] && node.position.y === positions[4] && node.position.z === positions[5]) {
                endNode = node;
            }
        }

        if (startNode && endNode) {
            const posAttr = line.geometry.attributes.position as THREE.BufferAttribute;
            posAttr.setXYZ(0, startNode.position.x, startNode.position.y, startNode.position.z);
            posAttr.setXYZ(1, endNode.position.x, endNode.position.y, endNode.position.z);
            posAttr.needsUpdate = true;
        }

        (line.material as THREE.LineBasicMaterial).opacity = 0.1 + (Math.sin(elapsedTime * 0.5 + (startNode?.id ?? 0)) + 1) / 2 * 0.25;
      });
      
      pointLight.position.x = Math.sin(elapsedTime * 0.5) * 20;
      pointLight.position.y = Math.cos(elapsedTime * 0.3) * 20;
      pointLight.position.z = Math.cos(elapsedTime * 0.4) * 20;
      
      pointLight2.position.x = Math.cos(elapsedTime * 0.2) * 25;
      pointLight2.position.y = Math.sin(elapsedTime * 0.4) * 25;
      pointLight2.position.z = Math.sin(elapsedTime * 0.3) * 25;

      target.x = (mouse.x * 0.001);
      target.y = (mouse.y * 0.001);
      
      const currentQuaternion = new THREE.Quaternion().copy(camera.quaternion);
      
      const targetPos = new THREE.Vector3();
      targetPos.x += 0.05 * (target.x - targetPos.x);
      targetPos.y += 0.05 * (target.y - targetPos.y);
      camera.position.lerp(targetPos, 0.02);
      
      const targetLookAt = new THREE.Vector3(0,0,0);
      const targetCamera = new THREE.PerspectiveCamera();
      targetCamera.position.copy(camera.position);
      targetCamera.lookAt(targetLookAt);
      
      camera.quaternion.slerp(targetCamera.quaternion, 0.03);

      particles.rotation.y = elapsedTime * 0.008;
      particles.rotation.x = elapsedTime * 0.003;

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
      connections.children.forEach(child => (child as THREE.Line).geometry.dispose());
      particlesGeometry.dispose();
      particlesMaterial.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute top-0 left-0 w-full h-full" />;
};

export default ThreeScene;
