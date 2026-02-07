import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Briefcase, GraduationCap, Star } from 'lucide-react';
import { connectWhatsApp } from '../helper/watsApp';

const StudentSection = () => {
    return (
        <section id="portfolios" className="py-24 bg-gradient-to-b from-[#0a0a0c] to-[#121218] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between mb-16">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Built for <span className="text-cyan-400">Ambition</span></h2>
                        <p className="text-gray-400 text-lg">
                            In the competitive landscape of internships and early careers, a PDF resume isn't enough. Sparkz helps college students build a personal brand that demonstrates their skills in action.
                        </p>
                    </div>
                    <div className="mt-8 md:mt-0">
                        <Link
                            to="/student-profiles"
                            className="bg-transparent hover:bg-white/5 text-white border border-white/20 font-bold py-3 px-8 rounded-full transition-all inline-block"
                        >
                            View Sample Portfolios
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: <GraduationCap />, title: "Digital Resumes", desc: "Go beyond paper. Host your story on a platform that breathes life into your achievements." },
                        { icon: <Briefcase />, title: "Project Showcases", desc: "Interactive galleries for your code, designs, or business cases." },
                        { icon: <Award />, title: "Achievement Badges", desc: "Gamify your professional growth with custom badges for certifications and honors." },
                        { icon: <Star />, title: "Interview Ready", desc: "Walk into every interview with a URL that does the talking for you." }
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/[0.05] hover:border-cyan-500/20 transition-all flex flex-col items-center text-center"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6 shadow-[0_0_20px_rgba(34,211,238,0.1)]">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-indigo-600 to-cyan-500 relative overflow-hidden flex flex-col items-center text-center">
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                    <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-6 relative z-10">Stop Applying. Start Standing Out.</h3>
                    <p className="text-white/90 text-lg max-w-2xl mb-10 relative z-10">
                        Join hundreds of students who used Sparkz to land roles at top tech firms, agencies, and Fortune 500 companies.
                    </p>
                    <button
                        onClick={connectWhatsApp}
                        className="bg-white text-indigo-600 font-black py-4 px-12 rounded-full text-lg shadow-xl hover:shadow-2xl transition-all scale-100 hover:scale-105 relative z-10"
                    >
                        Build My Portfolio Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default StudentSection;
