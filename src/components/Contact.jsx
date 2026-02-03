import React, { useState } from 'react';
import { Mail, MessageSquare, ArrowRight, CheckCircle, Hospital } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        hospital: '',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setIsSubmitted(true);
            setFormData({ name: '', email: '', hospital: '', message: '' });
        }, 800);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="py-24 bg-gradient-to-b from-white to-slate-50 scroll-mt-20">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 flex flex-col md:flex-row min-h-[600px]">

                    {/* Left Panel */}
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

                                <div className="flex items-center space-x-4">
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

                    {/* Right Panel - Form Area */}
                    <div className="p-10 md:w-1/2 bg-white relative">
                        {isSubmitted ? (
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center animate-in fade-in zoom-in-95 duration-500 bg-white z-10">
                                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-green-100">
                                    <CheckCircle className="w-10 h-10 text-green-500" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Successfully Requested!</h3>
                                <p className="text-slate-600 mb-8 leading-relaxed max-w-xs mx-auto">
                                    Thank you for your interest. Our clinical team will get back to you within 24 hours to schedule your personalized demo.
                                </p>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="text-medical-600 font-semibold hover:text-medical-700 text-sm"
                                >
                                    Send another request
                                </button>
                            </div>
                        ) : (
                            <form className="space-y-5 h-full flex flex-col justify-center" onSubmit={handleSubmit}>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-200 outline-none transition-all placeholder:text-slate-400 bg-slate-50 focus:bg-white"
                                        placeholder="Dr. Sarah Connor"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Work Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-200 outline-none transition-all placeholder:text-slate-400 bg-slate-50 focus:bg-white"
                                        placeholder="sarah@hospital.org"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Clinic / Hospital Name</label>
                                    <div className="relative">
                                        <Hospital className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                                        <input
                                            type="text"
                                            name="hospital"
                                            required
                                            value={formData.hospital}
                                            onChange={handleChange}
                                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-200 outline-none transition-all placeholder:text-slate-400 bg-slate-50 focus:bg-white"
                                            placeholder="Mayo Clinic"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Message</label>
                                    <textarea
                                        name="message"
                                        rows="3"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-medical-500 focus:ring-2 focus:ring-medical-200 outline-none transition-all placeholder:text-slate-400 bg-slate-50 focus:bg-white resize-none"
                                        placeholder="I'm interested in a demo for my department..."
                                    ></textarea>
                                </div>

                                <button type="submit" className="w-full bg-medical-500 hover:bg-medical-600 text-white py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-medical-500/20 hover:shadow-medical-500/40 flex items-center justify-center gap-2 group mt-2">
                                    Request Demo
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
