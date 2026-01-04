'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';

const treatments = [
    {
        title: 'Preventive Care',
        description: 'Comprehensive health screenings and wellness programs',
        details: 'Our preventive care program includes annual physical exams, health risk assessments, immunizations, and personalized wellness plans. We focus on early detection and prevention of chronic diseases through regular monitoring and lifestyle guidance.',
    },
    {
        title: 'Diagnostic Services',
        description: 'Advanced imaging and laboratory testing',
        details: 'State-of-the-art diagnostic facilities featuring MRI, CT scans, X-rays, ultrasound, and comprehensive laboratory services. Fast, accurate results with expert interpretation to guide your treatment plan.',
    },
    {
        title: 'Surgical Procedures',
        description: 'Minimally invasive and advanced surgical techniques',
        details: 'Expert surgical care using the latest minimally invasive techniques, robotic surgery, and traditional procedures. Our operating rooms are equipped with cutting-edge technology for optimal patient outcomes and faster recovery.',
    },
    {
        title: 'Chronic Disease Management',
        description: 'Long-term care for ongoing health conditions',
        details: 'Comprehensive management of chronic conditions including diabetes, hypertension, heart disease, and autoimmune disorders. Personalized treatment plans with regular monitoring and medication management.',
    },
    {
        title: 'Pain Management',
        description: 'Relief from acute and chronic pain conditions',
        details: 'Multi-disciplinary approach to pain management including medication, physical therapy, interventional procedures, and alternative therapies. Focus on improving quality of life and functional restoration.',
    },
    {
        title: 'Rehabilitation Services',
        description: 'Physical therapy and recovery programs',
        details: 'Comprehensive rehabilitation services including physical therapy, occupational therapy, and sports medicine. Customized programs to help you recover from injury or surgery and return to optimal function.',
    },
];

export default function Treatments() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="treatments" className="section-container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="heading-2 mb-4">
                    Treatments & <span className="text-medical-600">Procedures</span>
                </h2>
                <p className="body-large max-w-3xl mx-auto">
                    Advanced medical treatments delivered with precision,
                    care, and the latest technology
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {treatments.map((treatment, index) => (
                    <GlassCard key={index} delay={index * 0.05} className="h-full">
                        <div className="p-8 flex flex-col h-full">
                            <div className="mb-4">
                                <div className="w-12 h-12 rounded-2xl bg-medical-50 flex items-center justify-center text-medical-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <svg
                                        className="w-6 h-6"
                                        fill="none"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                                    {treatment.title}
                                </h3>
                                <p className="text-medical-600 font-medium text-sm mb-4">
                                    {treatment.description}
                                </p>
                            </div>

                            <div className="border-t border-white/20 pt-4 flex-grow">
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {treatment.details}
                                </p>
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </section>
    );
}
