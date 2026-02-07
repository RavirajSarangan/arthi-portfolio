'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function SectionDivider() {
    return (
        <div className="w-full flex justify-center mt-16 px-4">
            <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-[1px] w-full max-w-5xl bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
        </div>
    );
}
