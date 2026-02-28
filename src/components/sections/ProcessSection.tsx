'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const steps = [
    { step: '01', title: 'Walk the Property', desc: 'We start on-site. No guesswork. We listen, measure, and understand how you actually live.', img: '/content/img/about_founder.jpg' },
    { step: '02', title: 'Design with Purpose', desc: 'We draft precise blueprints that look beautiful on paper — and work even better in real life.', img: '/content/img/process_design_planning.jpg' },
    { step: '03', title: 'Build It Right', desc: 'Expert crews install with surgical precision, using premium materials and meticulous craftsmanship.', img: '/content/img/process_installation.jpg' },
    { step: '04', title: 'Living Reveal', desc: 'A rigorous walkthrough ensures every detail is exactly as designed — no rushed finishes.', img: '/content/img/about_craftsmanship.jpg' },
];

export function ProcessSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start center', 'end center'],
    });
    const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    return (
        <section ref={containerRef} id="process" className="py-20 md:py-32 px-5 md:px-16 bg-mist-mid relative z-20">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 md:gap-28">

                {/* Sticky label — desktop */}
                <div className="md:w-1/3">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="md:sticky md:top-40"
                    >
                        <span className="label-upper text-mist-bg/55 mb-4 block">Methodology</span>
                        <h2 className="heading-section-dark mb-5">Our Process</h2>
                        <p className="body-copy text-mist-bg/65 text-[15px]">
                            If an idea won't hold up long-term, we'll tell you. Every time.
                        </p>
                    </motion.div>
                </div>

                {/* Animated timeline */}
                <div className="md:w-2/3 relative pl-8 md:pl-14 border-l border-mist-bg/20">
                    <motion.div
                        className="absolute top-0 left-[-1px] w-[2px] bg-mist-bg origin-top"
                        style={{ height: lineHeight }}
                    />
                    <div className="flex flex-col gap-14 md:gap-20 py-2">
                        {steps.map((item, i) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                                className="relative"
                            >
                                <div className="absolute -left-[33px] md:-left-[58px] top-2 w-3.5 h-3.5 rounded-full bg-mist-mid border-2 border-mist-bg" />
                                <span className="label-upper text-mist-bg/45 mb-2 block">STEP {item.step}</span>
                                <h3 className="font-serif text-[clamp(20px,2.5vw,28px)] font-[600] text-mist-bg mb-3">{item.title}</h3>
                                <p className="body-copy text-mist-bg/65 text-[15px] mb-5">{item.desc}</p>
                                <div className="aspect-[16/9] max-w-sm overflow-hidden bg-mist-bg/10">
                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover opacity-85 hover:opacity-100 hover:scale-105 transition-all duration-700" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
