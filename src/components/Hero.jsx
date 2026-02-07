import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Rocket, Target, Zap } from 'lucide-react';
import { connectWhatsApp } from '../helper/watsApp';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0c] pt-20">
            {/* Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-sm font-semibold mb-6 tracking-wide">
                        WELCOME TO THE FUTURE OF DIGITAL IDENTITY
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-8 tracking-tighter leading-tight">
                        Ignite Your Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Presence</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
                        At Sparkz, we create elite personal, business, and portfolio websites that help you stand out and scale fast. Built for the bold, designed for the future.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                        <button
                            onClick={connectWhatsApp}
                            className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-[0_0_30px_rgba(34,211,238,0.4)]"
                        >
                            Launch Your Site
                        </button>
                        <Link
                            to="/profiles"
                            className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 backdrop-blur-sm text-center"
                        >
                            Explore Our Work
                        </Link>
                    </div>
                </motion.div>

                {/* Feature Highlights */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl mx-auto"
                >
                    {[
                        { icon: <Zap className="w-6 h-6" />, title: "Ultra Fast", desc: "Optimized for speed and lightning-fast loading." },
                        { icon: <Target className="w-6 h-6" />, title: "Student-Led", desc: "Tailored specifically for student ambitions." },
                        { icon: <Rocket className="w-6 h-6" />, title: "Scalable", desc: "Future-ready tech that grows with your brand." }
                    ].map((item, idx) => (
                        <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all group">
                            <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Decorative Grid */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>
        </section>
    );
};

export default Hero;
