'use client';
import { motion } from 'framer-motion';

const reviews = [
    { name: 'Sarah Jenkins', text: 'Resurgence fundamentally transformed our property. The grading execution and precision planting created a backyard that feels like a luxury resort.', rating: 5 },
    { name: 'Michael Chen', text: 'Professional, meticulous, and visionary. They handled our hardscaping integration seamlessly alongside the irrigation system overhaul. Incredible work.', rating: 5 },
    { name: 'Amanda & Greg Ross', text: 'From the initial design consultation to the final walkthrough, the communication was stellar. Our home value undoubtedly increased.', rating: 5 }
];

export function TestimonialsSection() {
    return (
        <section id="testimonials" className="py-24 px-6 md:px-12 bg-surface relative z-20 border-t border-brand-primary/10">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-[clamp(28px,4vw,48px)] font-[600] leading-[1.2] text-brand-primary mb-4">What Our Clients Say</h2>
                    <div className="flex items-center justify-center gap-1 text-yellow-500 mb-4">
                        <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    </div>
                    <p className="font-sans text-[clamp(14px,2vw,16px)] text-brand-secondary uppercase tracking-[2px]">5.0 Average Rating on Google & Houzz</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ delay: i * 0.15, duration: 0.6 }}
                            className="bg-surface-light border border-brand-primary/10 rounded-2xl p-8 flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                        >
                            <div>
                                <div className="flex gap-1 text-yellow-500 mb-4 text-xs">
                                    {Array.from({ length: review.rating }).map((_, i) => <span key={i}>★</span>)}
                                </div>
                                <p className="font-serif text-brand-primary leading-[1.6] text-[18px] mb-8 font-normal italic opacity-90">"{review.text}"</p>
                            </div>
                            <div className="flex items-center gap-4 border-t border-brand-primary/5 pt-6">
                                <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center font-bold text-brand-primary border border-brand-primary/10">
                                    {review.name.charAt(0)}
                                </div>
                                <span className="font-serif font-[600] text-brand-primary text-[18px]">{review.name}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
