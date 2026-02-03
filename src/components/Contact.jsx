import React from 'react';
import { Mail, MessageSquare, ArrowRight } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-gradient-to-b from-white to-slate-50 scroll-mt-20">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 flex flex-col md:flex-row">

                    <div className="p-10 md:w-1/2 bg-slate-900 text-white flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-medical-500 rounded-full blur-[100px] opacity-20 -mr-16 -mt-16"></div>

                        <div>
                            <h3 className="text-2xl font-bold mb-4">Get Started Today</h3>
                            <p className="text-slate-400 mb-8 leading-relaxed">
                                Ready to transform your radiology workflow? Schedule a demo with our clinical team.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-white/10 rounded-lg">
                                        <Mail className="w-6 h-6 text-medical-400" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-slate-400 mb-1">Email us directly</span>
                                        <a href="mailto:turqutabbasli2008@gmail.com" className="font-semibold hover:text-medical-400 transition-colors break-all">
                                            turqutabbasli2008@gmail.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-white/10 rounded-lg">
                                        <MessageSquare className="w-6 h-6 text-cyan-400" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-slate-400 mb-1">Live Chat</span>
                                        <span className="font-semibold">Available 9am - 5pm EST</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-slate-800">
                            <p className="text-xs text-slate-500">
                                By contacting us, you agree to our Privacy Policy and Terms of Service.
                            </p>
                        </div>
                    </div>

                    <div className="p-10 md:w-1/2 bg-white">
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-200 outline-none transition-all placeholder:text-slate-400" placeholder="Dr. Sarah Connor" />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Work Email</label>
                                <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-200 outline-none transition-all placeholder:text-slate-400" placeholder="sarah@hospital.org" />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                                <textarea rows="3" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-200 outline-none transition-all placeholder:text-slate-400 resize-none" placeholder="I'm interested in a demo for my department..."></textarea>
                            </div>

                            <button type="submit" className="w-full bg-medical-500 hover:bg-medical-600 text-white py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-medical-500/20 hover:shadow-medical-500/40 flex items-center justify-center gap-2 group">
                                Request Demo
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
