'use client';
import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';

export function BeforeAfterSection() {
    const [sliderPosition, setSliderPosition] = useState(50);
    const sliderRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleMove = (clientX: number) => {
        if (!isDragging || !sliderRef.current) return;
        const rect = sliderRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
        setSliderPosition((x / rect.width) * 100);
    };

    useEffect(() => {
        const onUp = () => setIsDragging(false);
        const onMove = (e: MouseEvent) => handleMove(e.clientX);
        const onTouch = (e: TouchEvent) => handleMove(e.touches[0].clientX);
        window.addEventListener('mouseup', onUp);
        window.addEventListener('mousemove', onMove);
        window.addEventListener('touchend', onUp);
        window.addEventListener('touchmove', onTouch, { passive: true });
        return () => {
            window.removeEventListener('mouseup', onUp);
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('touchend', onUp);
            window.removeEventListener('touchmove', onTouch);
        };
    }, [isDragging]);

    return (
        <section id="showcase" className="py-20 md:py-32 px-5 md:px-16 bg-mist-light relative z-20">
            <div className="max-w-7xl mx-auto flex flex-col items-center">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center mb-12 md:mb-16 px-2"
                >
                    <span className="label-upper text-mist-bg/50 mb-4 block">Transformation</span>
                    <h2 className="heading-section-dark mb-4">Before & After Showcase</h2>
                    <p className="body-copy text-mist-bg/65 mx-auto text-center">
                        Real local projects. Genuine transformations. Drag to reveal the difference.
                    </p>
                </motion.div>

                {/* Main Slider */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-w-5xl overflow-hidden relative shadow-2xl cursor-ew-resize"
                    style={{ height: 'min(65vh, 520px)', minHeight: '280px' }}
                    ref={sliderRef}
                    onMouseDown={() => setIsDragging(true)}
                    onTouchStart={() => setIsDragging(true)}
                >
                    {/* AFTER */}
                    <div className="absolute inset-0 select-none pointer-events-none">
                        <img src="/content/img/portfolio_after_1.jpg" alt="After" className="w-full h-full object-cover" draggable={false} />
                        <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 bg-mist-bg/85 text-mist-light backdrop-blur-sm px-4 py-1.5 md:px-6 md:py-2 btn-text text-[10px] md:text-[11px]">After</div>
                    </div>

                    {/* BEFORE */}
                    <div
                        className="absolute inset-0 select-none pointer-events-none"
                        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                    >
                        <img src="/content/img/before_frame_1.jpg" alt="Before" className="w-full h-full object-cover" draggable={false} />
                        <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 bg-mist-light/90 text-mist-bg backdrop-blur-sm px-4 py-1.5 md:px-6 md:py-2 btn-text text-[10px] md:text-[11px]">Before</div>
                    </div>

                    {/* Drag handle */}
                    <div
                        className="absolute top-0 bottom-0 w-[2px] bg-mist-dark/70"
                        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-mist-bg/80 backdrop-blur-sm border border-mist-light/20 text-mist-light flex items-center justify-center text-[13px]">
                            ↔
                        </div>
                    </div>
                </motion.div>

                {/* Thumbnail grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-6 md:mt-8 w-full max-w-5xl">
                    {[
                        '/content/img/before_frame_2.jpg',
                        '/content/img/before_frame_3.jpg',
                        '/content/img/portfolio_before_3.jpg',
                        '/content/img/portfolio_before_4.jpg',
                    ].map((src, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08, duration: 0.7 }}
                            className="aspect-[4/3] overflow-hidden group"
                        >
                            <img src={src} alt={`Project ${i + 2}`} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
