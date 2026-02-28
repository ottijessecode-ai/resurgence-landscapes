'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';

const FRAME_COUNT = 120;

const BEATS = [
    {
        range: [0, 0.15] as [number, number],
        align: 'center' as const,
        label: 'The Problem',
        headline: 'The space had potential.',
        sub: 'But potential isn\'t design.',
        body: 'Uneven ground. Patchy growth. No structure.',
    },
    {
        range: [0.15, 0.40] as [number, number],
        align: 'left' as const,
        label: 'The Process',
        headline: 'Precision starts\nbelow the surface.',
        sub: null,
        body: 'Measured grading.\nEngineered drainage.\nFoundation before finish.',
    },
    {
        range: [0.40, 0.65] as [number, number],
        align: 'right' as const,
        label: 'Craftsmanship',
        headline: 'Every line\nintentional.',
        sub: null,
        body: 'Hand-laid edging.\nBalanced proportions.\nDesigned for longevity.',
    },
    {
        range: [0.65, 0.85] as [number, number],
        align: 'center' as const,
        label: 'The Vision',
        headline: 'Nature,\nrefined.',
        sub: null,
        body: 'Structured elegance.\nEffortless maintenance.\nDesigned to elevate property value.',
    },
    {
        range: [0.85, 1.0] as [number, number],
        align: 'center' as const,
        label: 'Full Reveal',
        headline: 'Transform the ground.\nTransform the home.',
        sub: 'Luxury landscaping, engineered to last.',
        body: null,
    },
];

function StoryBeat({ beat, progress }: { beat: typeof BEATS[0]; progress: number }) {
    const [range0, range1] = beat.range;
    const fadeWindow = 0.04;
    let opacity = 0;
    if (progress >= range0 && progress <= range1) {
        const enterFade = Math.min(1, (progress - range0) / fadeWindow);
        const exitFade = Math.min(1, (range1 - progress) / fadeWindow);
        opacity = Math.min(enterFade, exitFade);
    }
    const isLast = range1 >= 1.0;

    const alignClass =
        beat.align === 'left'
            ? 'items-start text-left pl-10 md:pl-24'
            : beat.align === 'right'
                ? 'items-end text-right pr-10 md:pr-24'
                : 'items-center text-center';

    return (
        <div
            className={`absolute inset-0 flex flex-col justify-center pointer-events-none z-20 px-6 ${alignClass}`}
            style={{ opacity, transition: 'opacity 0.08s linear' }}
        >
            <span className="font-sans text-[11px] font-[500] uppercase tracking-[4px] text-mist-light/40 mb-5 block">
                {beat.label}
            </span>

            <h2
                className="font-serif text-[clamp(38px,6vw,80px)] font-[700] leading-[1.05] tracking-[-1px] text-mist-light uppercase whitespace-pre-line max-w-3xl mb-5"
                style={{ textShadow: '0 2px 40px rgba(0,0,0,0.6)' }}
            >
                {beat.headline}
            </h2>

            {beat.sub && (
                <p className="font-sans text-[clamp(17px,2vw,24px)] font-[400] text-mist-light/70 mb-4 max-w-lg">
                    {beat.sub}
                </p>
            )}

            {beat.body && (
                <p className="font-sans text-[clamp(14px,1.4vw,17px)] font-[400] text-mist-light/55 leading-[1.9] whitespace-pre-line max-w-sm">
                    {beat.body}
                </p>
            )}

            {isLast && (
                <div className="flex flex-col sm:flex-row items-center gap-5 mt-10 pointer-events-auto">
                    <a href="#contact">
                        <button className="inline-flex items-center justify-center rounded-full px-10 py-4 font-sans font-[500] tracking-[1.5px] uppercase text-[12px] text-mist-light bg-mist-dark border border-mist-dark/60 hover:bg-mist-deep hover:shadow-[0_0_30px_rgba(82,121,111,0.45)] hover:scale-[1.03] transition-all duration-500">
                            Book a Consultation
                        </button>
                    </a>
                    <a href="#projects">
                        <button className="inline-flex items-center justify-center rounded-full px-8 py-4 font-sans font-[500] tracking-[1.5px] uppercase text-[12px] text-mist-light/70 bg-transparent border border-mist-light/25 hover:border-mist-light/60 hover:text-mist-light hover:scale-[1.02] transition-all duration-400">
                            View Our Projects
                        </button>
                    </a>
                </div>
            )}
        </div>
    );
}

export function ScrollyTellingHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    useMotionValueEvent(scrollYProgress, 'change', (v) => setScrollProgress(v));

    const currentFrame = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    useEffect(() => {
        const images: HTMLImageElement[] = [];
        let loadedCount = 0;
        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            img.src = `/sequence/ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
            img.onload = () => { loadedCount++; if (loadedCount === FRAME_COUNT) setLoaded(true); };
            images.push(img);
        }
        imagesRef.current = images;
    }, []);

    const renderFrame = (index: number) => {
        if (!canvasRef.current || imagesRef.current.length === 0) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const img = imagesRef.current[Math.round(index)];
        if (!img || !img.complete) return;
        const cw = canvas.width, ch = canvas.height;
        const scale = Math.max(cw / img.width, ch / img.height);
        const sw = img.width * scale, sh = img.height * scale;
        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh);
    };

    useEffect(() => {
        if (loaded && canvasRef.current) {
            canvasRef.current.width = window.innerWidth;
            canvasRef.current.height = window.innerHeight;
            renderFrame(0);
        }
    }, [loaded]);

    useEffect(() => {
        const onResize = () => {
            if (canvasRef.current && loaded) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                renderFrame(currentFrame.get());
            }
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, [loaded, currentFrame]);

    useMotionValueEvent(currentFrame, 'change', (v) => renderFrame(v));

    const lineWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    return (
        <div ref={containerRef} className="relative h-[500vh] w-full bg-mist-bg" id="overview">
            <div className="sticky top-0 h-screen w-full overflow-hidden">

                {/* Canvas image sequence */}
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />

                {/* Forest Mist overlay using #2F3E46 at 60% */}
                <div className="absolute inset-0 bg-[#2F3E46]/60 z-10 pointer-events-none" />

                {/* Radial vignette for cinematic depth */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_25%,_rgba(47,62,70,0.7)_100%)] z-10 pointer-events-none" />

                {/* Bottom gradient blending into next section */}
                <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-mist-bg to-transparent z-10 pointer-events-none" />

                {/* Top gradient */}
                <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-mist-bg/60 to-transparent z-10 pointer-events-none" />

                {/* Story beats */}
                {BEATS.map((beat, i) => (
                    <StoryBeat key={i} beat={beat} progress={scrollProgress} />
                ))}

                {/* Scroll progress line */}
                <div className="absolute bottom-0 left-0 w-full h-[2px] z-30 pointer-events-none">
                    <motion.div
                        className="h-full bg-gradient-to-r from-mist-dark to-mist-mid"
                        style={{ width: lineWidth }}
                    />
                </div>

                {/* Loading */}
                {!loaded && (
                    <div className="absolute inset-0 flex items-center justify-center z-50 bg-mist-bg">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-12 h-[1px] bg-mist-light/30 animate-pulse" />
                            <span className="font-sans text-[11px] tracking-[4px] uppercase text-mist-light/30">Loading</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
