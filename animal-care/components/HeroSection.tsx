"use client";

import { motion, Variants } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

const containerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.2,
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function Butterfly() {
  // Load butterfly model - place your butterfly.glb in /public folder
  const gltf = useGLTF("/butterfly.glb");

  // Properly type ref as THREE.Object3D or THREE.Group
  const meshRef = useRef<THREE.Object3D>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();

    // Animate flying in circular path
    const radius = 1.5;
    const speed = 0.5;
    meshRef.current.position.x = radius * Math.cos(t * speed);
    meshRef.current.position.z = radius * Math.sin(t * speed);
    meshRef.current.position.y = 1 + 0.2 * Math.sin(t * speed * 4);

    // Rotate to face movement direction
    meshRef.current.rotation.y = -t * speed + Math.PI / 2;

    // Flap wings - adjust names to match your model's wing nodes
    const wingLeft = meshRef.current.getObjectByName("wingLeft");
    const wingRight = meshRef.current.getObjectByName("wingRight");

    if (wingLeft) wingLeft.rotation.z = Math.sin(t * 15) * 0.5;
    if (wingRight) wingRight.rotation.z = -Math.sin(t * 15) * 0.5;
  });

  return <primitive ref={meshRef} object={gltf.scene} scale={0.5} />;
}

export default function HeroSection() {
  return (
    <motion.section
      className="flex flex-col md:flex-row items-center gap-10 px-6 py-16 bg-[#E8F8F5]"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="flex-1">
        <motion.h1
          variants={childVariants}
          className="text-4xl md:text-5xl font-bold text-green-800"
        >
          Caring for Pets, One Paw at a Time
        </motion.h1>

        <motion.p variants={childVariants} className="mt-4 text-gray-700 text-lg">
          Join a compassionate community dedicated to helping animals.
        </motion.p>

        <motion.button
          variants={childVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full mt-6 transition"
        >
          Find a Pet
        </motion.button>
      </div>

      <motion.div
        className="flex-1 flex justify-center relative"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
        style={{ height: 400, width: 400 }}
      >
        {/* Optional floating image */}
        

        {/* 3D butterfly canvas */}
        <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 10, 7]} intensity={1} />
          <Butterfly />
          {/* Uncomment for debug controls */}
          {/* <OrbitControls enableZoom={false} /> */}
        </Canvas>
      </motion.div>
    </motion.section>
  );
}
