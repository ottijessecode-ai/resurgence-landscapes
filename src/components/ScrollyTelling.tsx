'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';

const FRAME_COUNT = 120;

export function ScrollyTelling() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    // Preload all 120 frames
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            // ezgif-frame-001.jpg format
            const indexStr = i.toString().padStart(3, '0');
            img.src = `/sequence/ezgif-frame-${indexStr}.jpg`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setImages(loadedImages);
                }
            };
            loadedImages.push(img);
        }
    }, []);

    const currentFrame = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    // Render the current frame to canvas
    const renderFrame = (index: number) => {
        if (images.length === 0 || !canvasRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const img = images[index];
        if (!img) return;

        // Responsive drawing maintaining aspect ratio (cover)
        const cw = canvas.width;
        const ch = canvas.height;
        const iw = img.width;
        const ih = img.height;

        // Calculate scaling to cover canvas
        const scale = Math.max(cw / iw, ch / ih);
        const sw = iw * scale;
        const sh = ih * scale;
        // Center the image
        const dx = (cw - sw) / 2;
        const dy = (ch - sh) / 2;

        // Clear and draw
        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, dx, dy, sw, sh);
    };

    // Initial render when images load
    useEffect(() => {
        if (images.length === FRAME_COUNT && canvasRef.current) {
            // Resize canvas to internal resolution
            const canvas = canvasRef.current;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            renderFrame(0);
        }
    }, [images]);

    // Handle window resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current && images.length > 0) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                renderFrame(Math.round(currentFrame.get()));
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [images, currentFrame]);

    // Update canvas on scroll
    useMotionValueEvent(currentFrame, 'change', (latest) => {
        renderFrame(Math.round(latest));
    });

    return (
        <div ref={containerRef} className="relative h-[250vh] w-full bg-background">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="w-full h-full object-cover" />

                {/* Very subtle gradient overlay to blend edges with light theme */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none opacity-100" />
            </div>
        </div>
    );
}
