import React from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">

            {/* Background Decor */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-40"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-medical-500/10 rounded-full blur-[100px] -z-10"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">

                {/* Badge */}
                <div className="inline-flex items-center space-x-2 bg-white border border-slate-200 rounded-full px-4 py-1.5 mb-8 shadow-sm animate-fade-in-up">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">FDA Cleared for Clinical Use</span>
                </div>

                {/* Content */}
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight mb-6 leading-[1.1] max-w-4xl mx-auto">
                    Precision Tumor Segmentation <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-500 to-medical-700">
                        at the Speed of AI
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Helping radiologists achieve <span className="font-semibold text-slate-900">10x faster diagnostics</span> with pixel-level AI analysis.
                    Seamlessly integrated into your PACS workflow.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a href="#contact" className="w-full sm:w-auto bg-medical-500 hover:bg-medical-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl shadow-medical-500/20 hover:shadow-medical-500/40 flex items-center justify-center gap-2 group cursor-pointer decoration-0">
                        Book a Live Demo
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <a href="#case-studies" className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-semibold text-lg transition-colors flex items-center justify-center gap-2 cursor-pointer decoration-0">
                        View Case Studies
                        <ChevronRight className="w-5 h-5 text-slate-400" />
                    </a>
                </div>

                {/* Trust Indicators */}
                <div className="mt-16 pt-8 border-t border-slate-200/60 max-w-4xl mx-auto">
                    <p className="text-sm text-slate-500 mb-6 font-medium">Trusted by leading medical institutions</p>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Simple Text Placeholders for Logos */}
                        <span className="font-bold text-xl text-slate-400">MAYO CLINIC</span>
                        <span className="font-bold text-xl text-slate-400">Cleveland Clinic</span>
                        <span className="font-bold text-xl text-slate-400">JOHNS HOPKINS</span>
                        <span className="font-bold text-xl text-slate-400">Stanford Medicine</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
