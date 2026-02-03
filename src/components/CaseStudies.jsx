import React, { useState } from 'react';
import { Brain, Wind, Activity, ArrowUpRight, TrendingDown, AlertTriangle, ShieldCheck, Check, Search, X } from 'lucide-react';

const CaseStudies = () => {
    const [selectedCase, setSelectedCase] = useState(null);

    const cases = [
        {
            id: 1,
            title: "Glioblastoma Multiforme",
            metricTitle: "Accuracy",
            metricValue: "97%",
            metricDesc: "Dice Similarity Coefficient",
            timeSaved: "93%",
            description: "Automated segmentation reduced planning time from 45 mins to 3 mins.",
            icon: <Brain className="w-8 h-8 text-medical-500" />,
            type: "progress",
            techDetails: "Utilizes a 3D U-Net architecture with pixel-wise attention mechanisms. Trained on the BRATS dataset with transfer learning for enhanced edge detection in low-contrast MRI sequences."
        },
        {
            id: 2,
            title: "Non-Small Cell Lung Cancer",
            metricTitle: "Safety Margin",
            metricValue: "2mm",
            metricDesc: "Proximity Alert",
            description: "AI successfully mapped tumor proximity to the pulmonary artery, alerting surgeons.",
            icon: <Wind className="w-8 h-8 text-cyan-500" />,
            type: "warning",
            techDetails: "Hybrid V-Net model incorporating spatial attention gates. Specifically calibrated to detect vascular structures and compute minimum Euclidean distance to tumor boundaries in real-time."
        },
        {
            id: 3,
            title: "Metastatic Brain Lesions",
            metricTitle: "Tumor Reduction",
            metricValue: "15%",
            metricDesc: "Volumetric Change (6 mos)",
            description: "Volumetric tracking over 6 months clearly quantified treatment response automatically.",
            icon: <Activity className="w-8 h-8 text-purple-500" />,
            type: "chart",
            techDetails: "Longitudinal registration algorithm using deformational vector fields. Automatically aligns follow-up scans to baseline to compute precise volumetric subtraction maps."
        }
    ];

    return (
        <section id="case-studies" className="py-24 bg-slate-50 border-t border-slate-200 scroll-mt-20 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">

                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <div className="flex items-center space-x-2 mb-3">
                            <span className="text-medical-600 font-bold uppercase tracking-widest text-sm">Clinical Validation</span>
                            <div className="bg-medical-100/50 border border-medical-200 px-3 py-1 rounded-full flex items-center gap-1.5">
                                <ShieldCheck className="w-4 h-4 text-medical-600" />
                                <span className="text-xs font-semibold text-medical-700">Peer Reviewed</span>
                            </div>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                            Proven in Critical Cases
                        </h2>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {cases.map((item) => (
                        <div key={item.id} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full relative overflow-hidden">
                            {/* Card Top Decoration */}
                            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-medical-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-medical-50 transition-colors">
                                    {item.icon}
                                </div>
                                {item.timeSaved && (
                                    <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 flex items-center gap-1">
                                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                                        Time Saved: {item.timeSaved}
                                    </div>
                                )}
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>

                            {/* Visual Data Area */}
                            <div className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="flex justify-between items-end mb-2">
                                    <span className="text-3xl font-bold text-slate-800 tracking-tight">{item.metricValue}</span>
                                    {item.type === 'warning' && <AlertTriangle className="w-6 h-6 text-amber-500 mb-1" />}
                                    {item.type === 'chart' && <TrendingDown className="w-6 h-6 text-green-500 mb-1" />}
                                </div>
                                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">{item.metricDesc}</div>

                                {item.type === 'progress' && (
                                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                        <div className="h-full bg-medical-500 rounded-full" style={{ width: '97%' }}></div>
                                    </div>
                                )}
                            </div>

                            <p className="text-slate-600 leading-relaxed text-sm mb-6 flex-grow">
                                {item.description}
                            </p>

                            <button
                                onClick={() => setSelectedCase(item)}
                                className="w-full py-3 rounded-lg border border-slate-200 hover:border-medical-300 text-slate-600 hover:text-medical-600 font-semibold text-sm transition-all flex items-center justify-center gap-2 group/btn"
                            >
                                <Search className="w-4 h-4" />
                                View Technical Details
                            </button>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-medical-900/40 via-transparent to-transparent"></div>
                    <div className="relative z-10">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Want to see our AI in action with your data?</h3>
                        <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
                            Upload an anonymized sample scan and receive a segmentation report within 24 hours.
                        </p>
                        <a href="#contact" className="inline-flex items-center gap-2 bg-medical-500 hover:bg-medical-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-medical-500/20 hover:shadow-medical-500/40 transform hover:scale-105 duration-200">
                            Request a Clinical Trial
                            <ArrowUpRight className="w-5 h-5" />
                        </a>
                    </div>
                </div>

            </div>

            {/* Technical Details Modal */}
            {selectedCase && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl max-w-lg w-full p-8 relative shadow-2xl animate-in zoom-in-95 duration-200">
                        <button
                            onClick={() => setSelectedCase(null)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors p-2 hover:bg-slate-50 rounded-full"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-medical-50 rounded-xl">
                                {selectedCase.icon}
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900">{selectedCase.title}</h4>
                                <span className="text-sm text-medical-600 font-semibold">Model Architecture Specs</span>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-6">
                            <p className="text-slate-700 leading-relaxed font-mono text-sm">
                                {selectedCase.techDetails}
                            </p>
                        </div>

                        <div className="flex justify-end">
                            <button
                                onClick={() => setSelectedCase(null)}
                                className="bg-slate-900 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-slate-800 transition-colors"
                            >
                                Close Specs
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default CaseStudies;
