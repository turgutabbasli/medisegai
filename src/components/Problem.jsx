import React from 'react';
import { Clock, AlertTriangle, Activity } from 'lucide-react';

const Problem = () => {
    const cards = [
        {
            icon: <Clock className="w-10 h-10 text-medical-500" />,
            title: "40 Mins Manual Work",
            description: "Radiologists spend valuable time manually tracing tumor boundaries slice-by-slice, reducing throughput."
        },
        {
            icon: <Activity className="w-10 h-10 text-orange-500" />,
            title: "Diagnostic Delays",
            description: "Complex cases create backlogs. Patient anxiety increases as reports take days to finalize."
        },
        {
            icon: <AlertTriangle className="w-10 h-10 text-red-500" />,
            title: "Human Variability",
            description: "Fatigue leads to inconsistent measurements across follow-ups, affecting treatment decisions."
        }
    ];

    return (
        <section id="problem" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">The Diagnostic Bottleneck</h2>
                    <p className="text-lg text-slate-600">
                        Manual segmentation is slow, prone to error, and unsustainable for modern radiology workflows.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {cards.map((card, idx) => (
                        <div key={idx} className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-medical-200 hover:shadow-xl hover:shadow-medical-500/10 transition-all duration-300">
                            <div className="mb-6 bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                {card.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h3>
                            <p className="text-slate-600 leading-relaxed">
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Problem;
