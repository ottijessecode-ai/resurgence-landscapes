'use client';

import * as React from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Button } from './Button';

// Must match IDs on each section, in page order
const navLinks = [
    { label: 'Overview', href: '#overview' },
    { label: 'Services', href: '#craftsmanship' },
    { label: 'Process', href: '#process' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
];

export function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = React.useState(false);
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [activeSection, setActiveSection] = React.useState('overview');

    // Glassmorphism on scroll
    useMotionValueEvent(scrollY, 'change', (latest) => {
        setScrolled(latest > 40);
    });

    // Scroll-spy: track which section is visible
    React.useEffect(() => {
        const sectionIds = navLinks.map((l) => l.href.replace('#', ''));

        const observers: IntersectionObserver[] = [];

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setActiveSection(id);
                    }
                },
                {
                    // Trigger when the section occupies the middle 40% of the viewport
                    rootMargin: '-30% 0px -60% 0px',
                    threshold: 0,
                }
            );

            observer.observe(el);
            observers.push(observer);
        });

        return () => observers.forEach((o) => o.disconnect());
    }, []);

    return (
        <>
            <motion.header
                className="fixed top-0 inset-x-0 z-50 px-5 md:px-10 py-4"
                animate={{
                    backgroundColor: scrolled ? 'rgba(47,62,70,0.88)' : 'rgba(47,62,70,0)',
                    backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
                    boxShadow: scrolled ? '0 1px 0 rgba(202,210,197,0.06)' : 'none',
                }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
            >
                <div className="max-w-screen-xl mx-auto flex items-center justify-between gap-4">

                    {/* Logo */}
                    <a href="#overview" className="flex-shrink-0 group">
                        <span className="font-serif text-[18px] md:text-[20px] font-[700] tracking-tight text-mist-light leading-none group-hover:text-white transition-colors">
                            Resurgence
                            <span className="font-sans font-[400] text-[10px] tracking-[2px] uppercase text-mist-mid ml-2 align-middle">
                                Landscapes
                            </span>
                        </span>
                    </a>

                    {/* Pill nav — desktop */}
                    <nav className="hidden md:flex items-center rounded-full border border-mist-light/10 bg-mist-bg/30 px-2 py-1.5 gap-0.5">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href.replace('#', '');
                            return (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className={`relative px-4 py-2 rounded-full nav-text text-[13px] transition-all duration-300 ${isActive
                                        ? 'bg-mist-light text-mist-bg shadow-sm'
                                        : 'text-mist-light/55 hover:text-mist-light hover:bg-mist-light/8'
                                        }`}
                                >
                                    {link.label}
                                    {/* Active dot indicator */}
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-active-pill"
                                            className="absolute inset-0 rounded-full bg-mist-light -z-10"
                                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                        />
                                    )}
                                </a>
                            );
                        })}
                    </nav>

                    {/* Right CTA + hamburger */}
                    <div className="flex items-center gap-3">
                        <a href="#contact" className="hidden md:block">
                            <button className="px-5 py-2.5 rounded-full bg-mist-dark text-mist-light nav-text text-[12px] border border-mist-dark/40 hover:bg-mist-deep hover:shadow-[0_4px_20px_rgba(82,121,111,0.4)] hover:scale-[1.03] transition-all duration-300">
                                Get a Quote
                            </button>
                        </a>

                        {/* Hamburger */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8"
                            aria-label="Toggle menu"
                        >
                            <motion.span
                                className="block h-[2px] bg-mist-light rounded-full"
                                animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 7 : 0 }}
                                transition={{ duration: 0.2 }}
                            />
                            <motion.span
                                className="block h-[2px] bg-mist-light rounded-full"
                                animate={{ opacity: mobileOpen ? 0 : 1 }}
                                transition={{ duration: 0.15 }}
                            />
                            <motion.span
                                className="block h-[2px] bg-mist-light rounded-full"
                                animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -7 : 0 }}
                                transition={{ duration: 0.2 }}
                            />
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile dropdown menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="fixed inset-x-0 top-[68px] z-40 bg-mist-bg/95 backdrop-blur-xl border-b border-mist-light/8 px-5 py-6 flex flex-col gap-1 md:hidden"
                    >
                        {navLinks.map((link, i) => {
                            const isActive = activeSection === link.href.replace('#', '');
                            return (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center justify-between py-3.5 px-4 rounded-xl nav-text text-[15px] transition-colors ${isActive
                                        ? 'bg-mist-light/12 text-mist-light'
                                        : 'text-mist-light/55 hover:text-mist-light hover:bg-mist-light/6'
                                        }`}
                                >
                                    {link.label}
                                    {isActive && (
                                        <span className="w-1.5 h-1.5 rounded-full bg-mist-mid" />
                                    )}
                                </motion.a>
                            );
                        })}
                        <a href="#contact" className="mt-3">
                            <button className="w-full py-3.5 rounded-full bg-mist-dark text-mist-light nav-text text-[13px] hover:bg-mist-deep transition-colors border border-mist-dark/40">
                                Get a Quote
                            </button>
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
