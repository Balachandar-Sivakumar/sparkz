import React from 'react';
import { motion } from 'framer-motion';
import { Code, User, Briefcase, GraduationCap, CheckCircle } from 'lucide-react';

const Services = () => {
    const services = [
        {
            title: "Student Portfolios",
            icon: <GraduationCap className="w-8 h-8 text-cyan-400" />,
            description: "Customized digital resumes featuring projects, skills, and achievements to help you land your dream internship.",
            features: ["Interactive Resume", "Project Gallery", "Achievement Tracking"]
        },
        {
            title: "Business Solutions",
            icon: <Briefcase className="w-8 h-8 text-indigo-400" />,
            description: "Scale your startup or SMB with professional, high-converting websites optimized for growth.",
            features: ["E-commerce Ready", "SEO Optimization", "CRM Integration"]
        },
        {
            title: "Personal Brands",
            icon: <User className="w-8 h-8 text-purple-400" />,
            description: "Tell your story with a personal site that reflects your unique identity and professional journey.",
            features: ["Blog Integration", "Custom Domain", "Social Sync"]
        },
        {
            title: "Custom Development",
            icon: <Code className="w-8 h-8 text-pink-400" />,
            description: "Tailor-made web applications and complex solutions built from the ground up for specific needs.",
            features: ["API Integration", "Secure Hosting", "Maintenance"]
        }
    ];

    return (
        <section id="services" className="py-24 bg-[#0a0a0c] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-white mb-4"
                    >
                        Our Elite Services
                    </motion.h2>
                    <div className="w-24 h-1 bg-cyan-500 mx-auto rounded-full"></div>
                    <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg">
                        Whether you are a student launching a career or a business seeking growth, Sparkz provides top-tier web solutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.08] transition-all group"
                        >
                            <div className="flex items-start justify-between mb-6">
                                <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors">
                                    {service.icon}
                                </div>
                                <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">Service // 0{index + 1}</div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                            <p className="text-gray-400 mb-8 leading-relaxed">
                                {service.description}
                            </p>
                            <ul className="space-y-3">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-gray-300 text-sm">
                                        <CheckCircle className="w-4 h-4 text-cyan-500 mr-2" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
