'use client';
import { motion } from 'framer-motion';

const services = [
    {
        title: 'Custom Hardscapes',
        description: 'Patios, walkways, outdoor kitchens, and fire features designed to feel permanent — not added on. Proportion, drainage, and flow are never afterthoughts.',
        img: '/content/img/services_outdoor_kitchen.jpg',
    },
    {
        title: 'Softscaping & Planting',
        description: 'Layered, structured planting plans engineered to thrive long-term — not just look good for photos.',
        img: '/content/img/process_installation.jpg',
    },
    {
        title: 'Seasonal Maintenance',
        description: 'Cheap maintenance is expensive in the long run. We maintain landscapes the way they were designed to be — properly.',
        img: '/content/img/about_craftsmanship.jpg',
    },
];

export function ServicesSection() {
    return (
        <section id="craftsmanship" className="py-20 md:py-32 px-5 md:px-16 bg-mist-bg relative z-20">
            <div className="max-w-screen-xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-16 md:mb-24"
                >
                    <span className="label-upper text-mist-light/40 mb-4 block">What We Do</span>
                    <h2 className="heading-section max-w-lg">
                        Design is easy.<br />Making it last is hard.
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.9, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                            className="group flex flex-col"
                        >
                            <div className="overflow-hidden aspect-[4/3] mb-6 md:mb-8 bg-mist-light/5">
                                <img
                                    src={service.img}
                                    alt={service.title}
                                    className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                />
                            </div>
                            <div className="border-t border-mist-light/10 pt-6">
                                <h3 className="font-serif text-[clamp(18px,2vw,24px)] font-[600] text-mist-light mb-3 group-hover:text-mist-mid transition-colors duration-300">
                                    {service.title}
                                </h3>
                                <p className="body-copy text-mist-light/55 text-[15px]">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
