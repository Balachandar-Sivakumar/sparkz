import React from 'react';
import { Sparkles, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-2 mb-6">
                            <Sparkles className="h-8 w-8 text-cyan-400" />
                            <span className="text-2xl font-bold tracking-wider text-white">SPARKZ</span>
                        </div>
                        <p className="text-gray-500 max-w-sm mb-4">
                            Empowering the next generation of builders and thinkers with elite digital identities. Your future starts with a Spark.
                        </p>
                        <div className="text-gray-400 text-sm mb-8 space-y-2">
                            <p className="flex items-center gap-2">
                                <span className="font-bold text-cyan-400">Call:</span> +91 9080039165
                            </p>
                            <p className="flex items-center gap-2">
                                <span className="font-bold text-cyan-400">Email:</span> hello@sparkz.digital
                            </p>
                        </div>
                        <div className="flex space-x-6">
                            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Linkedin size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Github size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Services</h4>
                        <ul className="space-y-4 text-gray-500">
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Portfolios</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Business Sites</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">E-commerce</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Custom Dev</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Company</h4>
                        <ul className="space-y-4 text-gray-500">
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Support</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
                    <p>© 2024 Sparkz Digital Services. All rights reserved.</p>
                    <div className="flex space-x-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
