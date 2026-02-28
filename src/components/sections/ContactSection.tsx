'use client';
import { motion } from 'framer-motion';

export function ContactSection() {
    return (
        <section id="contact" className="relative py-28 md:py-40 px-5 md:px-16 bg-mist-bg z-20 overflow-hidden">
            {/* Deep green glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full bg-mist-dark/20 blur-[130px]" />
            </div>

            <div className="max-w-3xl mx-auto flex flex-col items-center text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className="label-upper text-mist-light/40 mb-6 md:mb-8 block">Begin</span>
                    <h2 className="heading-section mb-5 md:mb-6 mx-auto text-center">
                        Ready for a Backyard<br />You're Proud to Host In?
                    </h2>
                    <p className="body-copy text-mist-light/55 mx-auto text-center mb-12 md:mb-16">
                        We only take on a select number of projects per season to ensure uncompromising quality. Let's design something that still feels right years from now.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col sm:flex-row items-center gap-4 md:gap-5 w-full sm:w-auto"
                >
                    <button className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-10 py-4 btn-text text-mist-light bg-mist-dark border border-mist-dark/60 hover:bg-mist-deep hover:shadow-[0_0_40px_rgba(82,121,111,0.45)] hover:scale-[1.03] transition-all duration-500">
                        Get Your Custom Quote
                    </button>
                    <a
                        href="tel:+15551234567"
                        className="w-full sm:w-auto text-center nav-text text-mist-light/40 hover:text-mist-light/80 border-b border-mist-light/15 hover:border-mist-light/40 pb-1 transition-all"
                    >
                        Call (555) 123-4567
                    </a>
                </motion.div>

                <p className="font-sans text-[11px] text-mist-light/22 mt-8 tracking-[2px] uppercase">
                    Designed for homes that deserve more.
                </p>
            </div>
        </section>
    );
}
