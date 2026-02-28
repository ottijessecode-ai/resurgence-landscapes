'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export function HeroSection() {
    const { scrollY } = useScroll();
    const yTransform = useTransform(scrollY, [0, 800], [0, 200]);
    const scaleTransform = useTransform(scrollY, [0, 800], [1, 1.05]);
    const opacityTransform = useTransform(scrollY, [0, 500], [1, 0]);

    return (
        <section className="relative w-full h-[100svh] flex flex-col items-center justify-center overflow-hidden bg-mist-bg">

            {/* Cinematic Background - real project photo */}
            <motion.div
                style={{ y: yTransform, scale: scaleTransform }}
                className="absolute inset-0 w-full h-[120vh] -top-[10vh] -z-20 origin-center"
            >
                <img
                    src="/content/img/portfolio_after_1.jpg"
                    alt="Luxury Landscaping - Completed Project"
                    className="w-full h-full object-cover"
                />
            </motion.div>

            {/* Dark gradient overlay using #2F3E46 at 60% opacity */}
            <div className="absolute inset-0 bg-[#2F3E46]/65 z-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-mist-bg via-transparent to-transparent z-0 opacity-80" />

            {/* Content */}
            <motion.div
                style={{ opacity: opacityTransform }}
                className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-center text-center mt-20"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="font-serif text-[clamp(44px,7vw,90px)] font-[400] text-mist-light uppercase tracking-[4px] md:tracking-[8px] leading-[1.1] mb-8 drop-shadow-2xl max-w-5xl"
                >
                    Transforming<br />Outdoor Spaces<br />Into Living Art
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="font-sans text-[clamp(16px,2vw,22px)] text-mist-light/90 font-[400] leading-[1.6] max-w-2xl mb-12 drop-shadow-md tracking-[1px]"
                >
                    From neglected lawns to breathtaking landscapes.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                    <a href="#contact">
                        <Button variant="primary" className="px-10 py-5 text-[14px]">
                            Book a Consultation
                        </Button>
                    </a>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
            >
                <span className="font-sans text-[10px] uppercase tracking-[3px] text-mist-light/60">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-mist-light/60 to-transparent" />
            </motion.div>
        </section>
    );
}
