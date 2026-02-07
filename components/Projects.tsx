'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Layout } from 'lucide-react';
import { SectionDivider } from './ui/section-divider';

const projects = [
    {
        title: 'E-Commerce Ecosystem',
        desc: 'A full-scale online store with integrated payments and dashboard.',
        role: 'Full Stack Developer',
        tech: ['Next.js', 'PostgreSQL', 'Stripe'],
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
        links: { github: '#', live: '#' }
    },
    {
        title: 'HealthCare Dashboard',
        desc: 'Patient management system with real-time analytics and reporting.',
        role: 'UI/UX Designer',
        tech: ['Figma', 'React', 'Tailwind'],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
        links: { github: '#', live: '#' }
    },
    {
        title: 'Portfolio Framework',
        desc: 'Modern, high-performance portfolio template for creative pros.',
        role: 'Frontend Developer',
        tech: ['TypeScript', 'Framer Motion'],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
        links: { github: '#', live: '#' }
    }
];

export function Projects() {
    return (
        <section id="projects" className="py-24 px-4 bg-transparent relative z-10">
            <div className="max-w-6xl mx-auto space-y-16">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-4">
                        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent to-accent-secondary">
                            Featured Projects
                        </h2>
                        <p className="text-muted-foreground max-w-xl text-lg">
                            A selection of my best work, spanning across UI design and system architecture.
                        </p>
                    </div>
                    <button className="text-accent font-medium flex items-center gap-2 hover:translate-x-1 transition-transform">
                        View all work <ExternalLink size={16} />
                    </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group bg-[#0B0B0F] border border-white/5 rounded-3xl overflow-hidden flex flex-col hover:border-accent/40 hover:-translate-y-2 transition-all duration-300 shadow-2xl"
                        >
                            {/* Image */}
                            <div className="h-56 overflow-hidden relative">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-4 left-4 bg-[#0B0B0F]/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border border-white/10">
                                    <Layout size={12} className="text-accent" />
                                    {project.role}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                                <div className="space-y-3">
                                    <h3 className="text-xl font-bold group-hover:text-accent transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {project.desc}
                                    </p>
                                    <div className="flex flex-wrap gap-3 pt-2">
                                        {project.tech.map((t) => (
                                            <span key={t} className="text-[10px] uppercase tracking-[0.15em] font-bold text-accent/80">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                                    <a href={project.links.github} className="p-2.5 bg-white/5 hover:bg-accent/10 hover:text-accent rounded-xl transition-all">
                                        <Github size={20} />
                                    </a>
                                    <a href={project.links.live} className="p-2.5 bg-white/5 hover:bg-accent/10 hover:text-accent rounded-xl transition-all">
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            <SectionDivider />
        </section>
    );
}
