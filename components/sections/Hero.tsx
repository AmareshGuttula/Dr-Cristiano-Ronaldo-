'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import Button from '@/components/ui/Button';

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

    return (
        <section
            id="home"
            ref={ref}
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20"
        >
            <div className="section-container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ opacity }}
                        className="z-10"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="inline-block px-3 py-1.5 bg-medical-100/50 backdrop-blur-sm rounded-full mb-4"
                        >
                            <span className="text-sm text-medical-700 font-semibold">
                                Trusted by 10,000+ Patients
                            </span>
                        </motion.div>

                        <h1 className="heading-1 mb-4 text-balance">
                            World-Class Medical Care,{' '}
                            <span className="text-medical-600">Trusted by Thousands</span>
                        </h1>

                        <p className="body-large mb-6 text-balance">
                            Experience exceptional healthcare with internationally certified expertise,
                            advanced clinical facilities, and a compassionate approach to patient care.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <Button variant="primary">
                                Book Appointment
                            </Button>
                            <Button variant="secondary">
                                View Credentials
                            </Button>
                        </div>

                        {/* Trust Badges */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.6 }}
                            className="mt-8 flex flex-wrap gap-4"
                        >
                            {[
                                { icon: '✓', text: 'Board Certified' },
                                { icon: '★', text: '5-Star Rated' },
                                { icon: '🏆', text: 'Award Winning' },
                            ].map((badge, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-2 text-gray-700"
                                >
                                    <span className="text-xl">{badge.icon}</span>
                                    <span className="text-sm font-medium">{badge.text}</span>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        style={{ y }}
                        className="relative"
                    >
                        <div className="relative aspect-square lg:aspect-auto lg:h-[550px]">
                            {/* Glass Frame */}
                            <motion.div
                                animate={{ rotate: [0, 5, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute inset-0 glass-card overflow-hidden"
                            >
                                <Image
                                    src="/images/doctor.png"
                                    alt="Dr Cristiano Ronaldo"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </motion.div>

                            {/* Floating Accent */}
                            <motion.div
                                animate={{ y: [-10, 10, -10] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-4 -right-4 w-20 h-20 bg-medical-400/20 backdrop-blur-xl rounded-full"
                            />
                            <motion.div
                                animate={{ y: [10, -10, 10] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -bottom-4 -left-4 w-24 h-24 bg-medical-300/20 backdrop-blur-xl rounded-full"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Background Accents */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-medical-200/30 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-medical-300/20 rounded-full blur-3xl -z-10" />
        </section>
    );
}
