'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'glass';
    children: ReactNode;
    className?: string;
}

export default function Button({
    variant = 'primary',
    children,
    className = '',
    ...props
}: ButtonProps) {
    const baseStyles = 'px-8 py-4 rounded-2xl font-semibold transition-all duration-300 active:scale-95';

    const variants = {
        primary: 'bg-medical-600 text-white hover:bg-medical-700 shadow-medical hover:shadow-lg',
        secondary: 'bg-white/90 text-medical-700 border-2 border-medical-600 hover:bg-medical-50',
        glass: 'glass-button text-gray-900 hover:text-medical-700',
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
}
