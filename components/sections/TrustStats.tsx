'use client';

import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const stats = [
    {
        value: 15,
        suffix: '+',
        label: 'Years Experience',
        description: 'Delivering excellence in medical care',
    },
    {
        value: 10000,
        suffix: '+',
        label: 'Patients Treated',
        description: 'Lives touched and improved',
    },
    {
        value: 50,
        suffix: '+',
        label: 'Certifications',
        description: 'International medical credentials',
    },
    {
        value: 100,
        suffix: '%',
        label: 'Clinical Excellence',
        description: 'World-class medical standards',
    },
];

export default function TrustStats() {
    return (
        <section className="section-container">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <GlassCard key={index} hover delay={index * 0.1}>
                        <div className="p-8 text-center">
                            <div className="text-5xl font-bold text-medical-600 mb-2">
                                <AnimatedCounter
                                    end={stat.value}
                                    suffix={stat.suffix}
                                    duration={2.5}
                                />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                {stat.label}
                            </h3>
                            <p className="text-gray-600 text-sm">
                                {stat.description}
                            </p>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </section>
    );
}
