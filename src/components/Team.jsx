import React from 'react';
import { Globe, Heart, Zap } from 'lucide-react';

const Team = () => {
    return (
        <section id="team" className="py-24 bg-slate-50 border-t border-slate-200">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-16">

                    <div className="md:w-1/2">
                        <span className="text-medical-500 font-bold uppercase tracking-widest text-sm mb-2 block">Our Vision</span>
                        <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
                            Democratizing Precision Diagnostics
                        </h2>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            We believe that every patient deserves the most accurate diagnosis possible, regardless of where they are treated.
                            By augmenting radiologists with AI, we bridge the gap between scan capability and human capacity.
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: <Globe className="w-6 h-6 text-medical-500" />, text: "Deployed in 15+ Countries" },
                                { icon: <Heart className="w-6 h-6 text-red-500" />, text: "Improving Patient Outcomes" },
                                { icon: <Zap className="w-6 h-6 text-yellow-500" />, text: "Powered by Advanced Deep Learning" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center space-x-4">
                                    <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100">
                                        {item.icon}
                                    </div>
                                    <span className="font-semibold text-slate-800">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="md:w-1/2 relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-medical-500/20 to-transparent rounded-3xl transform rotate-3 scale-105 -z-10"></div>
                        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-medical-50 rounded-full blur-3xl -z-10"></div>
                            <h3 className="text-2xl font-bold mb-4">Join Our Mission</h3>
                            <p className="text-slate-600 mb-6">
                                We are a team of radiologists, data scientists, and engineers building the future of medical imaging.
                            </p>
                            <button className="text-medical-600 font-bold hover:text-medical-700 flex items-center gap-2 group">
                                See Open Positions <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Team;
