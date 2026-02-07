import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, User, Code, Layout } from 'lucide-react';
import SEO from '../components/SEO';

const profiles = [
    {
        id: 'premium-portfolio',
        name: 'Alex Rivera',
        role: 'Creative Director',
        category: 'Personal Portfolio',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=60',
        tags: ['React', 'Framer Motion', 'Tailwind']
    },
    {
        id: 'startup-landing',
        name: 'Nexus Tech',
        role: 'SaaS Startup',
        category: 'Business Website',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60',
        tags: ['Next.js', 'PostgreSQL', 'UI/UX']
    },
    {
        id: 'e-commerce-elite',
        name: 'Vogue Essentials',
        role: 'Fashion Brand',
        category: 'E-commerce',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=60',
        tags: ['Shopify', 'Custom CSS', 'Analytics']
    },
    {
        id: 'artist-gallery',
        name: 'Elena Chen',
        role: 'Digital Artist',
        category: 'Artist Gallery',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=60',
        tags: ['Minimalist', 'High-Res', 'Gsap']
    }
];

const Profiles = () => {
    return (
        <div className="min-h-screen bg-[#0a0a0c] pt-24 pb-20 px-4">
            <SEO
                title="Elite Works"
                description="Explore our curated selection of high-performance digital identities crafted for industry leaders."
                url="/profiles"
            />
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
                        Elite <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Works</span>
                    </h1>
                    <p className="text-gray-400 text-xl max-w-2xl mx-auto">
                        Explore our curated selection of high-performance digital identities crafted for industry leaders.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {profiles.map((profile, idx) => (
                        <motion.div
                            key={profile.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            className="group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-all"
                        >
                            <div className="aspect-video overflow-hidden">
                                <img
                                    src={profile.image}
                                    alt={profile.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-100"
                                />
                            </div>
                            <div className="p-8">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <span className="text-cyan-400 text-sm font-semibold uppercase tracking-wider mb-2 block">
                                            {profile.category}
                                        </span>
                                        <h3 className="text-2xl font-bold text-white mb-1">{profile.name}</h3>
                                        <p className="text-gray-400">{profile.role}</p>
                                    </div>
                                    <Link
                                        to={`/profiles/${profile.id}`}
                                        className="p-3 rounded-full bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-black transition-all"
                                    >
                                        <ExternalLink size={20} />
                                    </Link>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-6">
                                    {profile.tags.map(tag => (
                                        <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-gray-400 text-xs border border-white/10">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Profiles;
