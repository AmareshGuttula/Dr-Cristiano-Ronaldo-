'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';

const testimonials = [
    {
        name: 'Sarah Johnson',
        role: 'Entrepreneur',
        text: 'Dr Ronaldo changed my life. His expertise and genuine care made all the difference in my recovery journey. Truly world-class medical care.',
        image: '/images/1.png',
    },
    {
        name: 'Michael Chen',
        role: 'Business Owner',
        text: 'After years of chronic pain, Dr Ronaldo finally provided the relief I needed. His holistic approach and attention to detail are exceptional.',
        image: '/images/2.png',
    },
    {
        name: 'Emily Rodriguez',
        role: 'Tech Executive',
        text: "The level of care and professionalism is outstanding. Dr Ronaldo takes time to listen and explain everything clearly. I couldn't ask for a better doctor.",
        image: '/images/3.png',
    },
    {
        name: 'David Williams',
        role: 'Strategic Partner',
        text: 'From diagnosis to treatment, Dr Ronaldo was with me every step of the way. His expertise saved my life, and I am forever grateful.',
        image: '/images/4.png',
    },
];

export default function Testimonials() {
    // Start at index of first real item in the middle set
    const [index, setIndex] = useState(testimonials.length);
    const [isInstant, setIsInstant] = useState(false);
    const [itemsPerView, setItemsPerView] = useState(1);

    useEffect(() => {
        const updateItemsPerView = () => {
            setItemsPerView(window.innerWidth >= 768 ? 3 : 1);
        };
        updateItemsPerView();
        window.addEventListener('resize', updateItemsPerView);
        return () => window.removeEventListener('resize', updateItemsPerView);
    }, []);

    // Triple the array for seamless looping
    const displayTestimonials = [...testimonials, ...testimonials, ...testimonials];

    const next = () => {
        setIsInstant(false);
        setIndex((prev) => prev + 1);
    };

    const prev = () => {
        setIsInstant(false);
        setIndex((prev) => prev - 1);
    };

    const handleAnimationComplete = () => {
        if (index >= testimonials.length * 2) {
            setIsInstant(true);
            setIndex(index - testimonials.length);
        } else if (index < testimonials.length) {
            setIsInstant(true);
            setIndex(index + testimonials.length);
        }
    };

    const activeDotIndex = index % testimonials.length;
    const translationStep = 100 / itemsPerView;
    const offset = itemsPerView === 3 ? translationStep : 0;

    return (
        <section id="testimonials" className="section-container !py-16 !px-0 overflow-hidden relative">
            <div className="max-w-6xl mx-auto px-4 mb-12 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="heading-2 mb-4">
                        Patient <span className="text-medical-600">Testimonials</span>
                    </h2>
                    <p className="body-large max-w-2xl mx-auto text-gray-500 text-base">
                        Trusted by thousands. Read what our patients say about their experience and outcomes.
                    </p>
                </motion.div>
            </div>

            <div className="relative w-full max-w-7xl mx-auto px-4 md:px-0">
                <button
                    onClick={prev}
                    className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-gray-200 bg-white/70 backdrop-blur-md flex items-center justify-center text-gray-400 hover:text-medical-600 hover:border-medical-600 transition-all hover:scale-110 shadow-sm"
                >
                    <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <div className="overflow-hidden py-12 px-4">
                    <motion.div
                        animate={{ x: `calc(-${index * translationStep}% - ${index * 2}rem + ${offset}% + ${offset > 0 ? '2rem' : '0rem'})` }}
                        onAnimationComplete={handleAnimationComplete}
                        transition={isInstant ? { duration: 0 } : {
                            type: "spring",
                            stiffness: 260,
                            damping: 32,
                            mass: 0.8
                        }}
                        className="flex gap-8"
                    >
                        {displayTestimonials.map((testimonial, i) => (
                            <div
                                key={i}
                                className="w-full md:w-[calc(33.333%-1.33rem)] flex-shrink-0"
                            >
                                <TestimonialCard
                                    testimonial={testimonial}
                                    isCenter={index === i}
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>

                <button
                    onClick={next}
                    className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-gray-200 bg-white/70 backdrop-blur-md flex items-center justify-center text-gray-400 hover:text-medical-600 hover:border-medical-600 transition-all hover:scale-110 shadow-sm"
                >
                    <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            <div className="flex justify-center gap-2 mt-2">
                {testimonials.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => {
                            setIsInstant(false);
                            setIndex(i + testimonials.length);
                        }}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${activeDotIndex === i ? 'bg-medical-600 w-6 shadow-medical' : 'bg-gray-200 hover:bg-medical-300'}`}
                    />
                ))}
            </div>
        </section>
    );
}

function TestimonialCard({ testimonial, isCenter = false }: { testimonial: any, isCenter?: boolean }) {
    return (
        <GlassCard className={`h-full border-white/40 overflow-hidden shadow-sm ${isCenter ? 'bg-white/30 backdrop-blur-2xl ring-1 ring-white/50' : 'bg-white/10 backdrop-blur-sm'}`}>
            <div className={`p-8 lg:p-10 flex flex-col items-center text-center h-full justify-center transition-all duration-500`}>
                <div className="mb-6">
                    <h4 className="text-lg lg:text-xl font-bold text-gray-900 leading-tight">{testimonial.name}</h4>
                    <p className="text-xs lg:text-sm text-medical-600 font-medium">{testimonial.role}</p>
                </div>

                <p className="text-gray-600 text-sm lg:text-base leading-relaxed italic max-w-sm">
                    "{testimonial.text}"
                </p>

                <div className="mt-6 flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                        <svg key={s} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                    ))}
                </div>
            </div>
        </GlassCard>
    );
}
