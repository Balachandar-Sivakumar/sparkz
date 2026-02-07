import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, DollarSign, HeartHandshake } from 'lucide-react';

const WhyChooseUs = () => {
    const reasons = [
        {
            title: "Future-Ready Creativity",
            desc: "Our designs are not just modern; they are built with the next generation of web standards in mind.",
            icon: <Zap className="w-7 h-7" />,
            color: "text-yellow-400"
        },
        {
            title: "Unwavering Trust",
            desc: "We prioritize security and reliability in every line of code, ensuring your brand is always protected.",
            icon: <ShieldCheck className="w-7 h-7" />,
            color: "text-emerald-400"
        },
        {
            title: "Student-Friendly Pricing",
            desc: "We believe professional web presence should be accessible, offering elite services at affordable rates.",
            icon: <DollarSign className="w-7 h-7" />,
            color: "text-cyan-400"
        },
        {
            title: "Ongoing Support",
            desc: "We don't just build and leave; Sparkz offers continuous support as your digital needs evolve.",
            icon: <HeartHandshake className="w-7 h-7" />,
            color: "text-pink-400"
        }
    ];

    return (
        <section id="why-sparkz" className="py-24 bg-[#0a0a0c]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold text-white mb-8"
                        >
                            Why the Bold <br />
                            Choose <span className="text-cyan-400">Sparkz</span>
                        </motion.h2>
                        <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                            In a crowded digital world, mediocrity is invisible. Sparkz bridges the gap between your ambition and a world-class digital presence. We specialize in making you stand out.
                        </p>
                        <div className="bg-gradient-to-r from-cyan-500/10 to-transparent p-1 rounded-2xl">
                            <div className="bg-[#0a0a0c] p-6 rounded-2xl border border-white/5">
                                <p className="text-white font-medium italic">"Sparkz transformed my portfolio from a basic resume into a high-converting digital identity that landed me a top-tier internship."</p>
                                <p className="mt-4 text-cyan-500 font-bold">— Student at Tech University</p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {reasons.map((reason, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all pointer-events-none"
                            >
                                <div className={`mb-4 ${reason.color}`}>
                                    {reason.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{reason.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{reason.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
