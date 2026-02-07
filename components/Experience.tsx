'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { SectionDivider } from './ui/section-divider';

const experiences = [
    {
        role: 'Vice Secretary',
        company: 'ESOFT UNI (Jaffna)',
        period: '2023 - Present',
        description: [
            'Leadership & student engagement initiatives.',
            'Event coordination and strategic planning.',
            'Active role in decision-making processes.'
        ]
    },
    {
        role: 'WordPress Developer',
        company: 'Venom X Technology',
        period: '2022 - 2024',
        description: [
            'Built high-performance client websites.',
            'Custom theme and plugin development.',
            'SEO optimization and technical maintenance.',
            'Provided 24/7 support and updates.'
        ]
    }
];

export function Experience() {
    return (
        <section id="experience" className="py-24 px-4 max-w-5xl mx-auto">
            <div className="space-y-12">
                <h2 className="text-3xl font-bold text-center">My Professional Journey</h2>

                <div className="space-y-8 max-w-3xl mx-auto">
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative pl-8 border-l-2 border-accent/20 pb-8 last:pb-0"
                        >
                            {/* Dot */}
                            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-accent ring-4 ring-accent/10" />

                            <div className="bg-[#0B0B0F] border border-white/5 p-8 rounded-2xl space-y-4 hover:border-accent/30 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h3 className="text-xl font-bold group-hover:text-accent transition-colors">{exp.role}</h3>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                                        <Calendar size={14} />
                                        {exp.period}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-accent font-medium">
                                    <Briefcase size={16} />
                                    {exp.company}
                                </div>

                                <ul className="space-y-2">
                                    {exp.description.map((item, j) => (
                                        <li key={j} className="text-muted-foreground text-sm flex gap-2">
                                            <span className="text-accent">•</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            <SectionDivider />
        </section>
    );
}
