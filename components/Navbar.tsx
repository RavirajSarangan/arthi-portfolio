'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
];

export function Navbar() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!mounted) return null;

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className={cn(
                    "w-full max-w-5xl rounded-full px-8 py-3 flex items-center justify-between transition-all duration-500 border",
                    scrolled
                        ? "bg-black/40 backdrop-blur-2xl saturate-150 border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                        : "bg-black/20 backdrop-blur-xl saturate-120 border-white/5"
                )}
            >
                <a href="#" className="text-xl font-bold tracking-tighter hover:scale-105 transition-transform flex items-center gap-1 group">
                    <span className="text-white">Arthikan</span>
                    <span className="text-accent group-hover:rotate-12 transition-transform">.</span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-white/60 hover:text-white transition-all hover:scale-110 relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all group-hover:w-full" />
                        </a>
                    ))}

                    <div className="h-6 w-px bg-white/10 mx-2" />

                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-accent hover:text-white hover:border-accent transition-all hover:rotate-12 shadow-lg"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                </div>

                {/* Mobile Toggle */}
                <div className="flex md:hidden items-center gap-4">
                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-accent hover:text-white transition-all"
                    >
                        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-accent hover:text-white transition-all active:scale-95"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        className="fixed inset-x-4 top-24 z-40 md:hidden"
                    >
                        <div className="rounded-[2.5rem] p-8 flex flex-col gap-6 shadow-2xl bg-black/60 border border-white/10 backdrop-blur-3xl saturate-150">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-xl font-semibold text-white/70 hover:text-accent transition-all py-2 border-b border-white/5 last:border-0 flex justify-between items-center group"
                                >
                                    {link.name}
                                    <X size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
