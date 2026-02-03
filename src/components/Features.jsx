import React from 'react';
import { Layers, Cuboid, Mic } from 'lucide-react';

const Features = () => {
    return (
        <section id="features" className="py-24 bg-medical-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">Beyond Simple Segmentation</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Advanced metrics that provide deeper clinical insight.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: <Layers className="w-12 h-12 text-medical-600" />,
                            title: "Automated Boundary Detection",
                            desc: "Precise delineation of tumor margins, even in low-contrast scans, with sub-pixel accuracy."
                        },
                        {
                            icon: <Cuboid className="w-12 h-12 text-blue-500" />,
                            title: "Volumetric Analysis",
                            desc: "Instant 3D volume calculation for RECIST tracking and treatment response assessment."
                        },
                        {
                            icon: <Mic className="w-12 h-12 text-cyan-500" />,
                            title: "Organ Contact Mapping",
                            desc: "Identify critical structures near the tumor to plan safer surgical interventions."
                        }
                    ].map((feature, idx) => (
                        <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-shadow text-center">
                            <div className="mb-6 inline-block p-4 bg-medical-50 rounded-2xl">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                            <p className="text-slate-600 leading-relaxed">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
