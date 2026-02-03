import React, { useState, useEffect } from 'react';
import { Menu, X, Activity } from 'lucide-react';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">

                {/* Logo */}
                <div className="flex items-center space-x-2 cursor-pointer">
                    <div className="bg-medical-500 p-1.5 rounded-lg">
                        <Activity className="text-white w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold text-slate-900 tracking-tight">
                        MediSeg <span className="text-medical-500">AI</span>
                    </span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-8">
                    {['Problem', 'Case Studies', 'Process', 'Features', 'Pricing'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(' ', '-')}`}
                            className="text-slate-600 hover:text-medical-500 font-medium transition-colors text-sm"
                        >
                            {item}
                        </a>
                    ))}
                </nav>

                {/* CTA */}
                <div className="hidden md:block">
                    <a href="#contact" className="bg-medical-500 hover:bg-medical-600 text-white px-6 py-2.5 rounded-full font-semibold text-sm transition-all shadow-lg shadow-medical-500/20 hover:shadow-medical-500/40 inline-flex items-center">
                        Book a Demo
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden">
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-700">
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 shadow-xl animate-in slide-in-from-top-4 fade-in duration-200">
                    <div className="flex flex-col space-y-4">
                        {['Problem', 'Case Studies', 'Process', 'Features', 'Pricing'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase().replace(' ', '-')}`}
                                className="text-slate-600 font-medium py-2 border-b border-slate-50"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item}
                            </a>
                        ))}
                        <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="bg-medical-500 text-white w-full py-3 rounded-lg font-semibold mt-4 text-center">
                            Book a Demo
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
