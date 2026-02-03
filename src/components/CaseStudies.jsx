import React from 'react';
import { Brain, Wind, Activity, ArrowUpRight } from 'lucide-react';

const CaseStudies = () => {
    const cases = [
        {
            title: "Glioblastoma Multiforme",
            metric: "97% Dice Score",
            description: "Automated segmentation reduced planning time from 45 mins to 3 mins.",
            icon: <Brain className="w-8 h-8 text-medical-500" />
        },
        {
            title: "Non-Small Cell Lung Cancer",
            metric: "2mm Precision",
            description: "AI successfully mapped tumor proximity to the pulmonary artery, alerting surgeons to a critical safety margin.",
            icon: <Wind className="w-8 h-8 text-cyan-500" />
        },
        {
            title: "Metastatic Brain Lesions",
            metric: "15% Tumor Reduction",
            description: "Volumetric tracking over 6 months clearly quantified treatment response automatically.",
            icon: <Activity className="w-8 h-8 text-purple-500" />
        }
    ];

    return (
        <section id="case-studies" className="py-24 bg-slate-50 border-t border-slate-200 scroll-mt-20">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <span className="text-medical-500 font-bold uppercase tracking-widest text-sm mb-2 block">Clinical Validation</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                            Proven in Critical Cases
                        </h2>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {cases.map((item, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 group">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-medical-50 transition-colors">
                                    {item.icon}
                                </div>
                                <ArrowUpRight className="text-slate-300 group-hover:text-medical-500 transition-colors" />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                            <div className="text-medical-600 font-mono text-sm font-bold mb-4 bg-medical-50 inline-block px-3 py-1 rounded-full">
                                {item.metric}
                            </div>
                            <p className="text-slate-600 leading-relaxed text-sm">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;
