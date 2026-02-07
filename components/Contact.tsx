'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send } from 'lucide-react';

export function Contact() {
    return (
        <section id="contact" className="py-24 px-4 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-start">
                <div className="space-y-8">
                    <div className="space-y-4">
                        <h2 className="text-4xl font-bold tracking-tight">Let's build something <br /><span className="text-gradient">exceptional.</span></h2>
                        <p className="text-muted-foreground leading-relaxed text-lg">
                            Have a project in mind? Or just want to say hi?
                            I'm always open to discussing new opportunities and design challenges.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <a href="mailto:arthikanv@gmail.com" className="flex items-center gap-4 text-xl font-medium hover:text-accent transition-colors group">
                            <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all">
                                <Mail size={24} />
                            </div>
                            arthikanv@gmail.com
                        </a>

                        <div className="flex items-center gap-4 pt-4">
                            <a href="#" className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-accent hover:text-white hover:border-accent transition-all">
                                <Linkedin size={24} />
                            </a>
                            <a href="#" className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-accent hover:text-white hover:border-accent transition-all">
                                <Github size={24} />
                            </a>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-[#0B0B0F] border border-white/5 p-10 rounded-3xl shadow-2xl"
                >
                    <form className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold ml-1">Full Name</label>
                            <input
                                type="text"
                                placeholder="John Doe"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-accent/50 transition-all text-white placeholder:text-white/20"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold ml-1">Email Address</label>
                            <input
                                type="email"
                                placeholder="john@example.com"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-accent/50 transition-all text-white placeholder:text-white/20"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold ml-1">Message</label>
                            <textarea
                                rows={4}
                                placeholder="Tell me about your project..."
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-accent/50 transition-all resize-none text-white placeholder:text-white/20"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-4 bg-white text-black font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-white/90 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                        >
                            Send Message
                            <Send size={18} />
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
