'use client';
import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';

export function PortfolioSection() {
    const [sliderPosition, setSliderPosition] = useState(50);
    const sliderRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleMove = (e: any) => {
        if (!isDragging || !sliderRef.current) return;
        const rect = sliderRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
        setSliderPosition(percent);
    };

    const startDrag = () => setIsDragging(true);
    const stopDrag = () => setIsDragging(false);

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mouseup', stopDrag);
            window.addEventListener('mousemove', handleMove);
            window.addEventListener('touchend', stopDrag);
            window.addEventListener('touchmove', (e) => handleMove(e.touches[0]));
        } else {
            window.removeEventListener('mouseup', stopDrag);
            window.removeEventListener('mousemove', handleMove);
            window.removeEventListener('touchend', stopDrag);
            window.removeEventListener('touchmove', handleMove);
        }
        return () => {
            window.removeEventListener('mouseup', stopDrag);
            window.removeEventListener('mousemove', handleMove);
            window.removeEventListener('touchend', stopDrag);
            window.removeEventListener('touchmove', handleMove);
        };
    }, [isDragging]);

    return (
        <section id="portfolio" className="py-24 px-6 md:px-12 bg-surface relative z-20">
            <div className="max-w-7xl mx-auto flex flex-col items-center">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 max-w-2xl"
                >
                    <h2 className="font-serif text-[clamp(32px,4vw,48px)] font-[600] leading-[1.2] text-brand-primary mb-4 tracking-tight">See the Difference</h2>
                    <p className="font-sans text-[clamp(16px,2vw,20px)] text-brand-accent-dark font-[400] leading-[1.6]">
                        This isn’t about new plants. It’s about transformation — from overlooked yard to intentional outdoor living space.
                    </p>
                </motion.div>

                {/* Interactive Before & After Slider */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full max-w-5xl rounded-[32px] overflow-hidden shadow-xl relative mb-16 border border-brand-primary/5"
                    style={{ height: '65vh', minHeight: '400px' }}
                    ref={sliderRef}
                    onMouseDown={startDrag}
                    onTouchStart={startDrag}
                >
                    {/* AFTER Image */}
                    <div className="absolute inset-0 w-full h-full select-none pointer-events-none">
                        <img src="/sequence/ezgif-frame-120.jpg" alt="After Landscape" className="w-full h-full object-cover" draggable={false} />
                        <div className="absolute top-6 right-6 bg-surface-light/90 backdrop-blur-md px-6 py-2.5 rounded-full text-brand-primary text-[13px] font-[600] uppercase tracking-[2px] shadow-sm">After</div>
                    </div>

                    {/* BEFORE Image */}
                    <div
                        className="absolute inset-0 h-full select-none pointer-events-none"
                        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                    >
                        <img src="/sequence/ezgif-frame-001.jpg" alt="Before Landscape" className="w-full h-full object-cover" draggable={false} />
                        <div className="absolute top-6 left-6 bg-brand-primary/90 backdrop-blur-md px-6 py-2.5 rounded-full text-white text-[13px] font-[600] uppercase tracking-[2px] shadow-sm">Before</div>
                    </div>

                    <div
                        className="absolute top-0 bottom-0 w-[4px] bg-white cursor-ew-resize hover:bg-brand-accent transition-colors hidden md:block"
                        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center pointer-events-none border border-brand-primary/10">
                            <span className="text-brand-primary text-sm font-[600] tracking-tighter">↔</span>
                        </div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center md:hidden pointer-events-none">
                        <div className="bg-surface-light/95 text-brand-primary backdrop-blur-md px-6 py-3 rounded-full absolute bottom-8 text-[13px] font-[600] tracking-[1px] uppercase shadow-lg">
                            ← Drag to Compare →
                        </div>
                    </div>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-6 mt-4">
                    <span className="font-sans text-[13px] tracking-[2px] uppercase text-brand-primary/50 font-[500] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent"></span> High-resolution project photos
                    </span>
                    <span className="font-sans text-[13px] tracking-[2px] uppercase text-brand-primary/50 font-[500] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent"></span> Local project authenticity
                    </span>
                </div>

            </div>
        </section>
    );
}
