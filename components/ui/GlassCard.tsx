'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    delay?: number;
}

export default function GlassCard({
    children,
    className = '',
    hover = false,
    delay = 0
}: GlassCardProps) {
    const cardClass = hover ? 'glass-card-hover' : 'glass-card';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay }}
            className={`${cardClass} ${className}`}
        >
            {children}
        </motion.div>
    );
}
