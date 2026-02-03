import React from 'react';
import { UploadCloud, Scan, FileText, ArrowRight } from 'lucide-react';

const Process = () => {
    const steps = [
        {
            icon: <UploadCloud className="w-8 h-8 text-white" />,
            title: "Upload Scan",
            desc: "Securely upload DICOM files to our HIPAA-compliant cloud."
        },
        {
            icon: <Scan className="w-8 h-8 text-white" />,
            title: "AI Segmentation",
            desc: "Our neural networks identify and contour tumors in seconds."
        },
        {
            icon: <FileText className="w-8 h-8 text-white" />,
            title: "Clinical Report",
            desc: "Receive a volumetric report ready for PACS integration."
        }
    ];

    return (
        <section id="process" className="py-24 bg-slate-900 text-white relative overflow-hidden">
            {/* Abstract Background */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-medical-900/20 blur-3xl -z-10"></div>

            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-medical-400 font-semibold tracking-wider uppercase text-sm">Workflow</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2">From Scan to Insight in 3 Steps</h2>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-700/50 -z-10"></div>

                    <div className="grid md:grid-cols-3 gap-12">
                        {steps.map((step, idx) => (
                            <div key={idx} className="relative flex flex-col items-center text-center">
                                <div className="w-24 h-24 bg-slate-800 rounded-full border-4 border-slate-900 flex items-center justify-center mb-6 shadow-2xl relative z-10">
                                    <div className="bg-medical-500 p-4 rounded-full shadow-lg shadow-medical-500/50">
                                        {step.icon}
                                    </div>
                                    {/* Step Number Badge */}
                                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-slate-900 rounded-full flex items-center justify-center font-bold text-sm border-2 border-slate-900">
                                        {idx + 1}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-slate-400 max-w-xs leading-relaxed">
                                    {step.desc}
                                </p>

                                {/* Mobile Arrow */}
                                {idx < 2 && (
                                    <ArrowRight className="md:hidden w-6 h-6 text-slate-700 mt-8 rotate-90" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
