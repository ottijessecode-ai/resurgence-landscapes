'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import React, { useRef } from 'react';

const projects = [
    { title: 'Stone Patio & Lighting', tag: 'Hardscape', img: '/content/img/portfolio_after_1.jpg' },
    { title: 'Outdoor Kitchen Suite', tag: 'Feature Build', img: '/content/img/services_outdoor_kitchen.jpg' },
    { title: 'Precision Walkway', tag: 'Installation', img: '/content/img/process_installation.jpg' },
];

function Card({ project, index }: { project: any; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0), y = useMotionValue(0);
    const xS = useSpring(x, { stiffness: 120, damping: 18 });
    const yS = useSpring(y, { stiffness: 120, damping: 18 });
    const rotX = useTransform(yS, [-0.5, 0.5], ['6deg', '-6deg']);
    const rotY = useTransform(xS, [-0.5, 0.5], ['-6deg', '6deg']);

    const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={onMove}
            onMouseLeave={() => { x.set(0); y.set(0); }}
            style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d', height: 'min(460px, 55vw)', minHeight: '280px' }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 1, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="group relative w-full overflow-hidden cursor-pointer bg-mist-bg/30"
        >
            <img
                src={project.img}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700"
                style={{ transform: 'translateZ(20px)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-mist-bg/90 via-mist-bg/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8" style={{ transform: 'translateZ(50px)' }}>
                <span className="label-upper text-mist-mid mb-2 block">{project.tag}</span>
                <h3 className="font-serif text-[clamp(18px,2.5vw,26px)] font-[600] text-mist-light">{project.title}</h3>
            </div>
        </motion.div>
    );
}

export function FeaturedProjectsSection() {
    return (
        <section id="projects" className="py-20 md:py-32 px-5 md:px-16 bg-mist-deep relative z-20" style={{ perspective: '1200px' }}>
            <div className="max-w-screen-xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col md:flex-row justify-between md:items-end mb-14 md:mb-20 gap-4"
                >
                    <div>
                        <span className="label-upper text-mist-light/40 mb-4 block">Curated Series</span>
                        <h2 className="heading-section">Featured Projects</h2>
                    </div>
                    <a href="#showcase" className="nav-text text-mist-light/40 hover:text-mist-light border-b border-mist-light/20 hover:border-mist-light pb-1 transition-all self-start">
                        All Work →
                    </a>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {projects.map((p, i) => <Card key={p.title} project={p} index={i} />)}
                </div>

            </div>
        </section>
    );
}
