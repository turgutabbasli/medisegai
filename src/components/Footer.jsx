import React from 'react';
import { Activity, Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">

                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center space-x-2 text-white mb-4">
                            <Activity className="w-6 h-6 text-medical-500" />
                            <span className="text-xl font-bold">MediSeg AI</span>
                        </div>
                        <p className="text-sm leading-relaxed mb-6">
                            Next-generation tumor segmentation for the modern radiologist.
                            <br /><br />
                            <span className="text-white">turqutabbasli2008@gmail.com</span>
                        </p>
                        <div className="flex space-x-4">
                            {[Twitter, Linkedin, Github].map((Icon, idx) => (
                                <a key={idx} href="#" className="text-slate-500 hover:text-white transition-colors">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {[
                        { title: "Product", links: ["Features", "Pricing", "Case Studies", "API"] },
                        { title: "Company", links: ["About", "Team", "Careers", "Contact"] },
                        { title: "Legal", links: ["Privacy", "Terms", "HIPAA Compliance", "Security"] }
                    ].map((col, idx) => (
                        <div key={idx}>
                            <h4 className="text-white font-semibold mb-4">{col.title}</h4>
                            <ul className="space-y-2 text-sm">
                                {col.links.map((link, i) => (
                                    <li key={i}>
                                        <a href="#" className="hover:text-medical-400 transition-colors">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
                    <p>© 2024 MediSeg AI Inc. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span>Made with precision in San Francisco</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
