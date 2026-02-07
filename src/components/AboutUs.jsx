import React from 'react';
import { motion } from 'framer-motion';

const AboutUs = () => {
    return (
        <section id="about" className="py-24 bg-[#0a0a0c]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2 relative">
                        <div className="aspect-square rounded-3xl bg-gradient-to-tr from-cyan-900 to-indigo-900 flex items-center justify-center p-12 overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-40 grayscale hover:grayscale-0 transition-all duration-700"></div>
                            <div className="relative z-10 text-center">
                                <h3 className="text-4xl font-black text-white mb-4">EST. 2024</h3>
                                <p className="text-cyan-400 font-mono tracking-widest">SPARKZ DIGITAL LABS</p>
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-500/20 backdrop-blur-xl border border-white/5 rounded-2xl flex items-center justify-center p-6 hidden lg:flex">
                            <span className="text-white text-xs font-bold leading-tight">INNOVATING FOR STUDENTS</span>
                        </div>
                    </div>

                    <div className="md:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl font-bold text-white mb-8 underline decoration-cyan-500 decoration-4 underline-offset-8">Our Mission</h2>
                            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                                Sparkz was born out of a simple observation: world-class web design shouldn't be reserved only for big corporations with massive budgets. We believe every student, startup, and personal brand deserves a digital home that is as ambitious as they are.
                            </p>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                Our team blends technical expertise with creative strategy to build websites that aren't just pretty—they're functional, scalable, and built to convert opportunities into success.
                            </p>

                            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
                                <div>
                                    <h4 className="text-3xl font-bold text-white mb-1">99%</h4>
                                    <p className="text-gray-500 text-sm">Client Satisfaction</p>
                                </div>
                                <div>
                                    <h4 className="text-3xl font-bold text-white mb-1">24/7</h4>
                                    <p className="text-gray-500 text-sm">Ongoing Support</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
