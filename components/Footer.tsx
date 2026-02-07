'use client';

import React from 'react';

export function Footer() {
    return (
        <footer className="py-12 px-4 border-t border-white/5">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
                <p>© {new Date().getFullYear()} Arthikan Vettivel. All rights reserved.</p>

                <div className="flex items-center gap-6">
                    <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
                    <a href="#" className="hover:text-accent transition-colors">GitHub</a>
                    <a href="#" className="hover:text-accent transition-colors">Twitter</a>
                </div>

                <p>Built with Next.js & Framer Motion</p>
            </div>
        </footer>
    );
}
