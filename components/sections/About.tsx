'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import GlassCard from '@/components/ui/GlassCard';

export default function About() {
    const credentials = [
        {
            title: 'Education',
            items: [
                'MD - Harvard Medical School',
                'Fellowship - Johns Hopkins Hospital',
                'Specialized Training - Mayo Clinic',
            ],
        },
        {
            title: 'Global Experience',
            items: [
                'Chief Physician - International Medical Center',
                'Consultant - World Health Organization',
                'Medical Director - Global Healthcare Initiative',
            ],
        },
        {
            title: 'Philosophy of Care',
            items: [
                'Patient-centered approach',
                'Evidence-based medicine',
                'Compassionate & holistic treatment',
            ],
        },
    ];

    return (
        <section id="about" className="section-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative perspective-1000 cursor-pointer"
                >
                    <motion.div
                        whileHover={{ rotateY: 180 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="relative w-full aspect-[4/5] preserve-3d"
                    >
                        {/* Front Side */}
                        <div className="absolute inset-0 backface-hidden">
                            <GlassCard className="overflow-hidden h-full">
                                <div className="relative h-full">
                                    <Image
                                        src="/images/body.png"
                                        alt="Dr Cristiano Ronaldo"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </GlassCard>
                        </div>

                        {/* Back Side */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180">
                            <GlassCard className="overflow-hidden h-full">
                                <div className="relative h-full">
                                    <Image
                                        src="/images/body2.png"
                                        alt="Dr Cristiano Ronaldo - Anatomy"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </GlassCard>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="heading-2 mb-6">
                        Meet <span className="text-medical-600">Dr Cristiano Ronaldo</span>
                    </h2>

                    <p className="body-text mb-12">
                        Dr Ronaldo believes in a holistic approach to medicine, where advanced
                        clinical expertise meets compassionate care. His practice is built on the foundation
                        of trust, integrity, and a genuine desire to make a positive impact on every
                        patient's journey to wellness.
                    </p>

                    {/* Credentials */}
                    <div className="space-y-6">
                        {credentials.map((section, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                            >
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                    {section.title}
                                </h3>
                                <ul className="space-y-2">
                                    {section.items.map((item, itemIndex) => (
                                        <li key={itemIndex} className="flex items-start gap-3">
                                            <svg
                                                className="w-6 h-6 text-medical-600 flex-shrink-0 mt-0.5"
                                                fill="none"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className="text-gray-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
