'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import GlassCard from '@/components/ui/GlassCard';

const articles = [
    {
        title: 'Understanding Heart Health',
        excerpt: 'Learn about cardiovascular wellness, prevention strategies, and the importance of regular check-ups.',
        category: 'Cardiology',
        image: '/images/1.png',
    },
    {
        title: 'Managing Diabetes Effectively',
        excerpt: 'Comprehensive guide to diabetes management, lifestyle modifications, and treatment options.',
        category: 'Internal Medicine',
        image: '/images/2.png',
    },
    {
        title: 'Mental Health Matters',
        excerpt: 'Exploring the connection between physical and mental health in comprehensive patient care.',
        category: 'Wellness',
        image: '/images/3.png',
    },
    {
        title: 'Nutrition and Wellness',
        excerpt: 'Evidence-based nutritional guidance for optimal health and disease prevention.',
        category: 'Preventive Care',
        image: '/images/4.png',
    },
    {
        title: 'Exercise as Medicine',
        excerpt: 'Understanding the role of physical activity in maintaining health and preventing chronic disease.',
        category: 'Wellness',
        image: '/images/5.png',
    },
    {
        title: 'Sleep and Recovery',
        excerpt: 'The critical importance of quality sleep for healing, immune function, and overall wellbeing.',
        category: 'Health Education',
        image: '/images/6.png',
    },
];

export default function Education() {
    return (
        <section id="education" className="section-container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
            >
                <h2 className="heading-2 mb-3">
                    Medical <span className="text-medical-600">Education</span>
                </h2>
                <p className="body-large max-w-2xl mx-auto">
                    A doctor who teaches, not just treats. Empowering patients
                    through education and knowledge
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {articles.map((article, index) => (
                    <GlassCard key={index} hover delay={index * 0.1}>
                        <div className="overflow-hidden rounded-3xl h-full flex flex-col">
                            {/* Image */}
                            <div className="relative aspect-video">
                                <Image
                                    src={article.image}
                                    alt={article.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="mb-2">
                                    <span className="inline-block px-2.5 py-0.5 text-xs font-semibold text-medical-700 bg-medical-100/50 rounded-full">
                                        {article.category}
                                    </span>
                                </div>

                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    {article.title}
                                </h3>

                                <p className="text-sm text-gray-600 leading-relaxed mb-3 flex-1">
                                    {article.excerpt}
                                </p>

                                <button className="text-sm text-medical-600 font-semibold hover:text-medical-700 transition-colors flex items-center gap-2 group">
                                    Read More
                                    <svg
                                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                                        fill="none"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </section>
    );
}
