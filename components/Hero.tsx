'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { SectionDivider } from './ui/section-divider';
import { DottedSurface } from '@/components/ui/dotted-surface';

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden bg-transparent">

            <div className="relative z-10 text-center">
                <div className="flex flex-col items-center justify-center space-y-4">
                    {/* H1: Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[clamp(2.8rem,10vw,4.2rem)] md:text-[clamp(3.2rem,9vw,5.5rem)] lg:text-[clamp(3.8rem,8vw,6.5rem)] font-black tracking-tighter leading-none text-gradient selection:bg-accent/30 selection:text-white"
                    >
                        Arthikan
                    </motion.h1>

                    {/* H3: Personality */}
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-lg md:text-2xl font-medium tracking-wide text-muted-foreground uppercase"
                    >
                        Designer by day, developer by night
                    </motion.h3>

                    {/* H2: Value Proposition */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="text-2xl md:text-5xl font-bold tracking-tight text-gradient max-w-4xl mx-auto leading-tight pt-4"
                    >
                        Designing experiences.<br className="hidden md:block" />
                        Building scalable solutions.
                    </motion.h2>
                </div>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-12"
                >
                    <motion.a
                        href="#projects"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-white text-black font-bold rounded-2xl flex items-center gap-2 hover:bg-white/90 transition-all w-full sm:w-auto justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    >
                        View My Projects
                        <ArrowRight size={18} />
                    </motion.a>

                    <motion.a
                        href="/resume.pdf"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 glass text-white font-bold rounded-2xl flex items-center gap-2 hover:bg-white/10 transition-all w-full sm:w-auto justify-center"
                    >
                        Download CV
                        <Download size={18} />
                    </motion.a>
                </motion.div>
            </div>
            <SectionDivider />
        </section>
    );
}
