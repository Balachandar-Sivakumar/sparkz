import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { connectWhatsApp } from '../helper/watsApp';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Services', href: '#services' },
        { name: 'Why Sparkz', href: '#why-sparkz' },
        { name: 'Portfolios', href: '#portfolios' },
        { name: 'About', href: '#about' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <Sparkles className="h-8 w-8 text-cyan-400 animate-pulse" />
                        <span className="text-2xl font-bold tracking-wider text-white">SPARKZ</span>
                    </div>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href.startsWith('#') ? `/${link.href}` : link.href}
                                className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 font-medium"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <button
                            onClick={connectWhatsApp}
                            className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_15px_rgba(34,211,238,0.5)]"
                        >
                            Get Started
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Drawer */}
            <div className={`md:hidden fixed inset-0 z-40 bg-black/95 transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col items-center justify-center h-full space-y-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.href.startsWith('#') ? `/${link.href}` : link.href}
                            onClick={() => setIsOpen(false)}
                            className="text-2xl text-gray-300 hover:text-cyan-400 transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button
                        onClick={connectWhatsApp}
                        className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 px-10 rounded-full text-lg shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                    >
                        Get Started
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
