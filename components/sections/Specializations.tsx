'use client';

import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';

const specializations = [
    {
        icon: '❤️',
        title: 'Cardiology',
        description: 'Comprehensive heart care and cardiovascular health management',
    },
    {
        icon: '🧠',
        title: 'Neurology',
        description: 'Advanced treatment for neurological conditions and disorders',
    },
    {
        icon: '🦴',
        title: 'Orthopedics',
        description: 'Expert care for bones, joints, and musculoskeletal system',
    },
    {
        icon: '👁️',
        title: 'Ophthalmology',
        description: 'Comprehensive eye care and vision correction services',
    },
    {
        icon: '🫁',
        title: 'Pulmonology',
        description: 'Respiratory health and lung disease treatment',
    },
    {
        icon: '💉',
        title: 'Internal Medicine',
        description: 'General health management and preventive care',
    },
];

export default function Specializations() {
    return (
        <section id="specializations" className="section-container bg-white/30 backdrop-blur-sm rounded-5xl py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="heading-2 mb-4">
                        Areas of <span className="text-medical-600">Specialization</span>
                    </h2>
                    <p className="body-large max-w-3xl mx-auto">
                        Comprehensive medical expertise across multiple specialties,
                        delivering world-class care tailored to your unique needs
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {specializations.map((spec, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="group"
                        >
                            <GlassCard hover className="h-full">
                                <div className="p-8">
                                    <motion.div
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                        className="text-6xl mb-4"
                                    >
                                        {spec.icon}
                                    </motion.div>

                                    <h3 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-medical-600 transition-colors">
                                        {spec.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed">
                                        {spec.description}
                                    </p>

                                    {/* Glow border effect on hover */}
                                    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                        <div className="absolute inset-0 rounded-3xl ring-2 ring-medical-400 ring-opacity-50" />
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
