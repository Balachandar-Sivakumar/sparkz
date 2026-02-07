import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Globe, Shield, UserPlus, PlusCircle } from 'lucide-react';

const ProfileDetail = () => {
    const { id } = useParams();

    // Mock data based on ID
    const profile = {
        name: id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
        description: "This represents a state-of-the-art digital presence optimized for conversion and authority.",
        features: ["Lightning Fast", "SEO Ready", "Mobile First", "Premium Assets"]
    };

    return (
        <div className="min-h-screen bg-[#0a0a0c] pt-24 pb-20 px-4">
            <div className="max-w-4xl mx-auto">
                <Link to="/profiles" className="inline-flex items-center text-gray-400 hover:text-cyan-400 mb-8 transition-colors">
                    <ArrowLeft className="mr-2" size={20} /> Back to Profiles
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 uppercase tracking-tight">
                        {profile.name}
                    </h1>
                    <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                        {profile.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        {profile.features.map(f => (
                            <div key={f} className="flex items-center space-x-3 text-gray-300">
                                <CheckCircle className="text-cyan-400" size={20} />
                                <span>{f}</span>
                            </div>
                        ))}
                    </div>

                    <hr className="border-white/10 mb-12" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Fake Profiles Section */}
                        <section>
                            <div className="flex items-center space-x-3 mb-6">
                                <Shield className="text-cyan-400" size={28} />
                                <h2 className="text-2xl font-bold text-white">Fake Profiles</h2>
                            </div>
                            <p className="text-gray-400 mb-6">
                                Protect your brand identity with our advanced profile verification and monitoring systems. We help you identify and report impersonators.
                            </p>
                            <button className="flex items-center space-x-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-6 py-3 rounded-xl hover:bg-indigo-500 hover:text-white transition-all">
                                <UserPlus size={18} />
                                <span>Report Profile</span>
                            </button>
                        </section>

                        {/* Add Websites Section */}
                        <section>
                            <div className="flex items-center space-x-3 mb-6">
                                <Globe className="text-cyan-400" size={28} />
                                <h2 className="text-2xl font-bold text-white">Add Websites</h2>
                            </div>
                            <p className="text-gray-400 mb-6">
                                Connect all your digital assets under one roof. Our platform allows you to manage multiple domains and landing pages effortlessly.
                            </p>
                            <button className="flex items-center space-x-2 bg-cyan-500 text-black px-6 py-3 rounded-xl font-bold hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                                <PlusCircle size={18} />
                                <span>Connect Site</span>
                            </button>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProfileDetail;
