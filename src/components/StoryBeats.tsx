'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function StoryBeats() {
    const { scrollYProgress } = useScroll();

    // Beat 1 (Hero Section)
    const beat1Opacity = useTransform(scrollYProgress, [0, 0.4, 0.6], [1, 1, 0]);
    const beat1BlurStr = useTransform(scrollYProgress, [0, 0.2], [4, 0]); // Blur to sharp
    const beat1Y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

    // Use a motion template to apply the blur filter
    const beat1Filter = useTransform(() => `blur(${beat1BlurStr.get()}px)`);

    return (
        <div className="absolute inset-0 pointer-events-none z-10">

            {/* Beat 1 (Hero Section) */}
            <motion.div
                className="fixed inset-0 flex flex-col items-center justify-center text-center px-6"
                style={{ opacity: beat1Opacity, y: beat1Y, filter: beat1Filter }}
            >
                <div className="absolute inset-0 bg-black/40 -z-10" /> {/* Soft dark gradient overlay for text readability */}

                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-serif text-[clamp(40px,7vw,80px)] font-[700] mb-6 drop-shadow-2xl text-white max-w-5xl leading-[1.1] tracking-[-0.5px]">
                    Transforming Your Backyard <br className="hidden md:block" /> Into a Private Oasis
                </motion.h1>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="font-sans text-[clamp(16px,2vw,18px)] font-[400] text-white/90 mb-10 drop-shadow-md max-w-2xl leading-[1.6]">
                    Premium landscape architecture and custom outdoor living spaces designed for homeowners who demand excellence.
                </motion.p>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 pointer-events-auto">
                    <button className="font-sans font-[600] rounded-full px-8 py-4 text-[clamp(14px,1.5vw,16px)] tracking-[0.5px] bg-brand-primary text-white hover:bg-brand-secondary hover:-translate-y-1 transition-all duration-300">
                        Request a Free Quote
                    </button>
                    <a href="tel:+15551234567" className="font-sans font-[600] rounded-full px-8 py-4 text-[clamp(14px,1.5vw,16px)] tracking-[0.5px] bg-transparent text-white border-2 border-white/50 hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center">
                        Call Now
                    </a>
                </motion.div>
            </motion.div>

        </div>
    );
}
