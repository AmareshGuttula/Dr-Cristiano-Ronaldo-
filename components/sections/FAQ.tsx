'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';

const faqs = [
    {
        question: 'What are your consultation hours?',
        answer: 'We are open Monday through Friday from 9:00 AM to 6:00 PM, and Saturdays from 10:00 AM to 2:00 PM. Emergency consultations are available 24/7 for existing patients.',
    },
    {
        question: 'Do you accept insurance?',
        answer: 'Yes, we accept most major insurance plans. Please contact our office with your insurance information, and we will verify your coverage before your appointment.',
    },
    {
        question: 'How do I prepare for my first appointment?',
        answer: 'Please bring a valid ID, insurance card, list of current medications, and any relevant medical records. Arrive 15 minutes early to complete necessary paperwork.',
    },
    {
        question: 'What should I expect during my consultation?',
        answer: 'Your initial consultation includes a comprehensive health assessment, review of medical history, physical examination, and discussion of treatment options tailored to your needs.',
    },
    {
        question: 'How long does a typical appointment last?',
        answer: 'Initial consultations typically last 45-60 minutes, while follow-up appointments are usually 20-30 minutes. Complex cases may require additional time.',
    },
    {
        question: 'Can I get my test results online?',
        answer: 'Yes, we provide secure online access to your medical records and test results through our patient portal. You will receive login credentials after your first visit.',
    },
    {
        question: 'What if I need to cancel or reschedule?',
        answer: 'Please provide at least 24 hours notice for cancellations or rescheduling. You can contact our office by phone or through the patient portal.',
    },
    {
        question: 'Do you offer telemedicine appointments?',
        answer: 'Yes, we offer virtual consultations for follow-up appointments and certain medical conditions. Please inquire when booking your appointment.',
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="contact" className="section-container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="heading-2 mb-4">
                    Frequently Asked <span className="text-medical-600">Questions</span>
                </h2>
                <p className="body-large max-w-3xl mx-auto">
                    Find answers to common questions about our services,
                    appointments, and patient care
                </p>
            </motion.div>

            <div className="max-w-4xl mx-auto space-y-4">
                {faqs.map((faq, index) => (
                    <GlassCard key={index} delay={index * 0.05}>
                        <motion.div
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            className="cursor-pointer"
                        >
                            <div className="p-6 flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                                    {faq.question}
                                </h3>

                                <motion.div
                                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex-shrink-0"
                                >
                                    <svg
                                        className="w-6 h-6 text-medical-600"
                                        fill="none"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path d="M19 9l-7 7-7-7" />
                                    </svg>
                                </motion.div>
                            </div>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-6">
                                            <div className="border-t border-white/20 pt-4">
                                                <p className="text-gray-700 leading-relaxed">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </GlassCard>
                ))}
            </div>
        </section>
    );
}
