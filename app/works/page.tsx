'use client';

import { useState, useRef, useEffect } from 'react';
import { portfolioProjects, PostData } from '@/lib/data'; // Added PostData type
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { X } from 'lucide-react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';

// ==========================
// 🔥 WebGL Background
// ==========================
function Background() {
    const meshRef = useRef<any>(null);

    useFrame(({ clock }) => {
        meshRef.current.rotation.x = clock.elapsedTime * 0.05;
        meshRef.current.rotation.y = clock.elapsedTime * 0.08;
    });

    return (
        <mesh ref={meshRef}>
            <icosahedronGeometry args={[2, 1]} />
            <meshStandardMaterial wireframe color="#3b82f6" />
        </mesh>
    );
}

// ==========================
// 🔥 Cursor Spotlight
// ==========================
function Spotlight() {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const smoothX = useSpring(x, { damping: 20, stiffness: 100 });
    const smoothY = useSpring(y, { damping: 20, stiffness: 100 });

    useEffect(() => {
        const handleMove = (e: MouseEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
        };

        window.addEventListener('mousemove', handleMove);

        return () => {
            window.removeEventListener('mousemove', handleMove);
        };
    }, [x, y]);

    return (
        <motion.div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: 400,
                height: 400,
                borderRadius: '50%',
                pointerEvents: 'none',
                background:
                    'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)',
                translateX: smoothX,
                translateY: smoothY,
                zIndex: 40 // Ensure spotlight is visible but below modals
            }}
        />
    );
}

// ==========================
// 🔥 Magnetic Button
// ==========================
function Magnetic({ children }: any) {
    const ref = useRef<any>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    return (
        <motion.div
            ref={ref}
            onMouseMove={(e) => {
                const rect = ref.current.getBoundingClientRect();
                x.set((e.clientX - rect.left - rect.width / 2) * 0.2);
                y.set((e.clientY - rect.top - rect.height / 2) * 0.2);
            }}
            onMouseLeave={() => {
                x.set(0);
                y.set(0);
            }}
            style={{ x, y }}
            className="inline-block"
        >
            {children}
        </motion.div>
    );
}

// ==========================
// MAIN PAGE
// ==========================
export default function WorksPage() {
    const [active, setActive] = useState<PostData | null>(null);
    const [preview, setPreview] = useState<PostData | null>(null);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (active) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [active]);

    return (
        <main className="relative min-h-screen text-white overflow-hidden pt-20">

            {/* WebGL */}
            <div className="fixed inset-0 -z-20">
                <Canvas>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    <Background />
                </Canvas>
            </div>

            {/* Cursor */}
            <Spotlight />

            {/* Header */}
            <div className="max-w-7xl mx-auto px-6 py-10 relative z-10">
                <h1 className="text-5xl md:text-7xl font-black mb-16 tracking-tighter">
                    Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Works</span>
                </h1>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {portfolioProjects.map((project) => (
                        <motion.div
                            key={project.id}
                            layoutId={`card-${project.id}`}
                            onHoverStart={() => setPreview(project)}
                            onHoverEnd={() => setPreview(null)}
                            onClick={() => setActive(project)}
                            className="cursor-pointer group relative z-20"
                        >
                            <div className="relative bg-black/40 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:scale-[1.02] transition-transform duration-300 shadow-xl hover:shadow-blue-500/20">

                                <img src={project.imageSrc} className="h-64 w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt={project.id} />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                                    <span className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-2">
                                        {project.techStack.split('·')[0]}
                                    </span>
                                    <h2 className="text-2xl font-bold capitalize text-white">
                                        {project.id.replace('-', ' ')}
                                    </h2>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* ==========================
               🔥 LIVE PREVIEW FLOAT
            ========================== */}
            <AnimatePresence>
                {preview && !active && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed bottom-10 right-10 w-80 h-52 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-30 hidden lg:block pointer-events-none"
                    >
                        <img src={preview.imageSrc} className="w-full h-full object-cover opacity-60" alt="preview" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium border border-white/20">
                                Click to view case study
                            </span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ==========================
               🔥 CASE STUDY MODAL
            ========================== */}
            <AnimatePresence>
                {active && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 p-4 md:p-10 overflow-y-auto"
                    >
                        <motion.div
                            layoutId={`card-${active.id}`}
                            className="max-w-5xl mx-auto bg-gray-900/50 border border-white/10 rounded-[2rem] overflow-hidden relative shadow-2xl"
                        >
                            {/* 🔥 Image Gallery (Shows 1 to 3 images side-by-side) */}
                            <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar border-b border-white/10 bg-black">
                                {active.gallery.map((img, index) => (
                                    <img 
                                        key={index} 
                                        src={img} 
                                        className="w-full md:w-[80%] shrink-0 h-[400px] md:h-[500px] object-cover snap-center opacity-90" 
                                        alt={`${active.id} mockup ${index + 1}`} 
                                    />
                                ))}
                            </div>

                            <div className="p-8 md:p-12">
                                <div className="flex items-center gap-3 text-blue-400 text-sm font-bold tracking-widest uppercase mb-4">
                                   {active.date} • {active.techStack}
                                </div>
                                <h2 className="text-4xl md:text-5xl font-black mb-6 capitalize tracking-tight">
                                    {active.id.replace('-', ' ')}
                                </h2>

                                <p className="text-gray-300 text-lg leading-relaxed mb-10 whitespace-pre-wrap max-w-3xl">
                                    {active.content}
                                </p>

                                {/* 🔥 AI Overlay */}
                                <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 p-6 md:p-8 rounded-2xl max-w-3xl">
                                    <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
                                        <span className="text-blue-400">⚡</span> AI Insight
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed">
                                        This project demonstrates strong system design, scalable architecture,
                                        and modern UI engineering patterns. The integration of {active.techStack.split('·')[0]} showcases highly efficient state management.
                                    </p>
                                </div>

                                {/* Buttons */}
                                <div className="flex gap-4 mt-10">
                                    <Magnetic>
                                        <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md rounded-xl font-semibold transition-colors">
                                            Source Code
                                        </button>
                                    </Magnetic>

                                    <Magnetic>
                                        <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all">
                                            Live Demo
                                        </button>
                                    </Magnetic>
                                </div>

                                <button
                                    onClick={() => setActive(null)}
                                    className="absolute top-6 right-6 p-3 bg-black/50 hover:bg-black/80 backdrop-blur-md rounded-full border border-white/20 transition-all z-50 group"
                                >
                                    <X className="w-6 h-6 group-hover:scale-110 transition-transform" />
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}