'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import Image from 'next/image';

const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'
];

export default function Appointment() {
    const [selectedDate, setSelectedDate] = useState<number | null>(28);
    const [selectedTime, setSelectedTime] = useState<string | null>('09:00');
    const [currentMonth] = useState('July 2025');

    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <section id="appointment" className="section-container !py-8 lg:!py-12">
            <GlassCard className="p-0 overflow-hidden max-w-5xl mx-auto shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Left Column: Doctor Profile */}
                    <div className="p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between">
                        <div>
                            {/* Profile Header */}
                            <div className="flex items-center gap-3 mb-4 lg:mb-6">
                                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-medical-500 shadow-sm">
                                    <Image
                                        src="/images/doctor.png"
                                        alt="Dr Cristiano Ronaldo"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <h4 className="text-base font-bold text-gray-900 leading-tight">Dr. Cristiano Ronaldo</h4>
                                    <p className="text-xs text-medical-600 font-medium whitespace-nowrap">World-Class Medical Specialist</p>
                                </div>
                            </div>

                            {/* Main Heading */}
                            <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-900 mb-3 lg:mb-4 leading-tight">
                                Book Your <br />
                                <span className="text-medical-600">Breakthrough Session</span>
                            </h2>

                            <p className="text-gray-500 text-xs lg:text-sm mb-4 lg:mb-6 max-w-sm leading-relaxed">
                                Need brand growth? Get expert advice, tailored strategies, and market smarter with confidence.
                            </p>

                            {/* Info List */}
                            <div className="space-y-2 lg:space-y-3 mb-6">
                                <div className="flex items-center gap-2.5 text-gray-600">
                                    <div className="w-4 h-4 flex items-center justify-center text-medical-600">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <span className="text-xs font-medium">Monday-Friday <span className="text-gray-900 font-bold">9:00 - 17:00</span></span>
                                </div>
                                <div className="flex items-center gap-2.5 text-gray-600">
                                    <div className="w-4 h-4 flex items-center justify-center text-medical-600">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3m0 0a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <span className="text-xs font-medium"><span className="text-gray-900 font-bold">USA</span> New York</span>
                                </div>
                            </div>
                        </div>

                        {/* Social Icons */}
                        <div className="flex gap-3 mt-4">
                            {['facebook', 'instagram', 'youtube', 'linkedin'].map((social) => (
                                <button key={social} className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-medical-600 hover:border-medical-600 transition-all">
                                    <span className="sr-only">{social}</span>
                                    <div className="w-4 h-4 rounded-sm border-[1.5px] border-current" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Calendar Selection */}
                    <div className="p-6 lg:p-8 bg-white/20 backdrop-blur-sm">
                        <div className="mb-4 lg:mb-6">
                            <div className="flex items-center gap-2 mb-4">
                                <button className="w-6 h-6 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-900 hover:scale-110 transition-transform">
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <h3 className="text-sm lg:text-base font-bold text-gray-900">Select Date & Time</h3>
                            </div>

                            {/* Calendar Navigation */}
                            <div className="flex items-center justify-between mb-4 px-1">
                                <button className="text-gray-400 hover:text-gray-900 transition-colors">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <span className="text-sm font-bold text-gray-900">{currentMonth}</span>
                                <button className="text-gray-400 hover:text-gray-900 transition-colors">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>

                            {/* Calendar Grid */}
                            <div className="grid grid-cols-7 gap-1 mb-4">
                                {weekDays.map(day => (
                                    <div key={day} className="text-center text-[10px] font-bold text-gray-400 py-1">
                                        {day[0]}
                                    </div>
                                ))}
                                {/* Empty spots for calendar alignment if needed */}
                                {Array.from({ length: 1 }).map((_, i) => (
                                    <div key={`empty-${i}`} className="aspect-square" />
                                ))}
                                {days.map(day => (
                                    <button
                                        key={day}
                                        onClick={() => setSelectedDate(day)}
                                        className={`aspect-square flex items-center justify-center text-[11px] font-bold rounded-lg transition-all
                                            ${selectedDate === day
                                                ? 'bg-medical-600 text-white shadow-sm scale-110 z-10'
                                                : 'text-gray-600 hover:bg-white hover:text-gray-900 border border-transparent'
                                            }`}
                                    >
                                        {day}
                                    </button>
                                ))}
                            </div>

                            {/* Time Slots */}
                            <div>
                                <h4 className="text-[11px] font-bold text-gray-900 mb-3 px-1 uppercase tracking-wider">Available Times</h4>
                                <div className="grid grid-cols-4 gap-2 px-1">
                                    {timeSlots.map(time => (
                                        <button
                                            key={time}
                                            onClick={() => setSelectedTime(time)}
                                            className={`py-1.5 px-1 rounded-lg text-[10px] font-bold transition-all border
                                                ${selectedTime === time
                                                    ? 'bg-medical-600 text-white border-medical-600 shadow-sm'
                                                    : 'bg-white/40 text-gray-600 border-gray-100 hover:border-medical-200 hover:bg-white'
                                                }`}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Footer Action */}
                        <div className="px-1">
                            <Button
                                variant="primary"
                                className="w-full !py-2.5 text-sm font-bold shadow-sm relative group overflow-hidden"
                                disabled={!selectedDate || !selectedTime}
                            >
                                <span className="relative z-10">Confirm Appointment Request</span>
                                <div className="absolute inset-0 bg-medical-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </Button>
                        </div>
                    </div>
                </div>
            </GlassCard>
        </section>
    );
}
