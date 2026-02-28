'use client';
import { motion } from 'framer-motion';

export function AboutSection() {
    return (
        <section id="about" className="py-20 md:py-32 px-5 md:px-16 bg-mist-bg relative z-20">
            <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                {/* Left — Portrait */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="relative order-2 lg:order-1"
                >
                    <div className="aspect-[3/4] overflow-hidden bg-mist-light/5 max-h-[560px]">
                        <img
                            src="/content/img/about_founder.jpg"
                            alt="Our Founder"
                            className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-700"
                        />
                    </div>
                    {/* Quote overlay */}
                    <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8">
                        <div className="bg-mist-bg/75 backdrop-blur-sm border border-mist-light/10 px-5 py-4 md:px-7 md:py-5">
                            <p className="font-serif italic text-mist-light/85 text-[16px] md:text-[18px] font-[400] leading-[1.6]">
                                "A backyard should feel like it belongs to your home — not like a separate project."
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Right — Copy */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="order-1 lg:order-2"
                >
                    <span className="label-upper text-mist-light/40 mb-5 block">Our Story</span>
                    <h2 className="heading-section mb-6 md:mb-8">
                        Smaller means<br className="hidden md:block" /> we obsess.
                    </h2>
                    <p className="body-copy text-mist-light/60 mb-10 md:mb-12">
                        We're not the biggest landscaping company in town. That's intentional. Smaller means we notice details others rush past. We take on fewer projects so we can obsess over each one.
                    </p>
                    <div className="space-y-4 md:space-y-5">
                        {['Licensed & insured', 'Locally rooted team', 'Hands-on project oversight'].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 border-b border-mist-light/8 pb-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-mist-mid flex-shrink-0" />
                                <span className="font-sans text-[15px] md:text-[16px] text-mist-light/60 tracking-[0.3px]">{item}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
