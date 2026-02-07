'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { SectionDivider } from './ui/section-divider';

export function About() {
    return (
        <section id="about" className="py-24 px-4 max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left: Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <div className="space-y-4">
                        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent to-accent-secondary">
                            About Me
                        </h2>
                        <div className="w-20 h-1.5 bg-accent rounded-full" />
                    </div>

                    <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                        <p>
                            I am a Software Engineering undergraduate with a deep-rooted passion
                            for crafting elegant digital experiences. My journey involves
                            merging the analytical world of full-stack development with the
                            empathetic nature of UI/UX design.
                        </p>
                        <p>
                            Beyond coding, I've served as the <strong>Vice Secretary</strong> of
                            the Student Council at ESOFT Jaffna, which honed my leadership
                            and strategic planning skills. I believe that great software
                            isn't just about code, it's about solving real-world problems
                            for real people.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-6 pt-4">
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-[#0B0B0F] p-6 rounded-2xl border border-white/5 hover:border-accent/40 transition-all duration-300 shadow-2xl group"
                        >
                            <h3 className="text-3xl font-bold text-accent group-hover:scale-110 transition-transform origin-left">3+</h3>
                            <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Years Learning</p>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-[#0B0B0F] p-6 rounded-2xl border border-white/5 hover:border-accent/40 transition-all duration-300 shadow-2xl group"
                        >
                            <h3 className="text-3xl font-bold text-accent group-hover:scale-110 transition-transform origin-left">10+</h3>
                            <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Projects Done</p>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Right: Single Profile Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="relative aspect-[3/4] max-w-md mx-auto rounded-2xl overflow-hidden glass border-white/10 shadow-2xl group">
                        <Image
                            src="/images/about/me.jpg"
                            alt="Portrait of Arthikan"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    {/* Decorative element */}
                    <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 blur-3xl rounded-full -z-10" />
                    <div className="absolute -top-4 -left-4 w-32 h-32 bg-accent-secondary/10 blur-3xl rounded-full -z-10" />
                </motion.div>
            </div>
            <SectionDivider />
        </section>
    );
}
