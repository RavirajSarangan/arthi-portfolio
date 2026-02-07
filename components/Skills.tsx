'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionDivider } from './ui/section-divider';

const skillsData = [
    {
        category: 'Design',
        skills: ['UI/UX Design', 'Figma', 'Design Systems', 'Prototyping', 'Canva']
    },
    {
        category: 'Frontend',
        skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS']
    },
    {
        category: 'Backend / Tools',
        skills: ['WordPress', 'Git', 'Node.js', 'Basic Full-Stack', 'SEO', 'Performance']
    }
];

export function Skills() {
    return (
        <section id="skills" className="py-24 px-4">
            <div className="max-w-5xl mx-auto space-y-16">
                <div className="text-center space-y-4">
                    <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent to-accent-secondary">
                        Skills & Expertise
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto text-lg leading-relaxed">
                        A comprehensive overview of the tools and technologies I use to bring ideas to life.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {skillsData.map((group, i) => (
                        <motion.div
                            key={group.category}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="relative group p-8 rounded-2xl bg-[#0B0B0F] border border-white/5 hover:border-accent/40 hover:-translate-y-2 transition-all duration-300 shadow-2xl"
                        >
                            <h3 className="text-xl font-bold tracking-tight text-accent mb-6">
                                {group.category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {group.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-white/90 hover:bg-accent/10 hover:text-accent hover:border-accent/30 transition-all cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            {/* Subtle Glow */}
                            <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity rounded-2xl -z-10" />
                        </motion.div>
                    ))}
                </div>
            </div>
            <SectionDivider />
        </section>
    );
}
