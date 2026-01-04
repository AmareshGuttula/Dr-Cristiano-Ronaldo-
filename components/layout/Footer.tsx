'use client';

import { motion } from 'framer-motion';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative mt-24">
            <div className="section-container">
                <div className="glass-card p-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {/* About */}
                        <div>
                            <h3 className="text-xl font-bold text-medical-700 mb-4">
                                Dr Cristiano Ronaldo
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                World-class medical care provider with 15+ years of experience,
                                serving thousands of patients with excellence and compassion.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-4">
                                Quick Links
                            </h4>
                            <ul className="space-y-2">
                                {['About', 'Specializations', 'Treatments', 'Testimonials'].map((link) => (
                                    <li key={link}>
                                        <a
                                            href={`#${link.toLowerCase()}`}
                                            className="text-gray-600 hover:text-medical-600 transition-colors"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-4">
                                Contact
                            </h4>
                            <ul className="space-y-2 text-gray-600">
                                <li>Phone: +1 (555) 0123-456</li>
                                <li>Email: info@drronaldo.com</li>
                                <li>Address: 123 Medical District</li>
                            </ul>
                        </div>

                        {/* Social Links */}
                        <div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-4">
                                Follow Us
                            </h4>
                            <div className="flex space-x-4">
                                {['Facebook', 'Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                                    <motion.a
                                        key={social}
                                        href="#"
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center text-medical-600 hover:bg-medical-600 hover:text-white transition-all"
                                        aria-label={social}
                                    >
                                        <span className="text-sm font-semibold">
                                            {social[0]}
                                        </span>
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="mt-12 pt-8 border-t border-white/20 text-center">
                        <p className="text-gray-600">
                            © {currentYear} Dr Cristiano Ronaldo. All rights reserved.
                            <span className="mx-2">|</span>
                            <a href="#" className="hover:text-medical-600 transition-colors">
                                Privacy Policy
                            </a>
                            <span className="mx-2">|</span>
                            <a href="#" className="hover:text-medical-600 transition-colors">
                                Terms of Service
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
