import React from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
    const plans = [
        {
            name: "Standard",
            price: "$500",
            period: "/mo",
            desc: "Essential AI tools for small clinics.",
            features: ["Up to 50 Scans/mo", "Basic Segmentation", "Email Support", "Standard Export"]
        },
        {
            name: "Professional",
            price: "$1,500",
            period: "/mo",
            desc: "High-volume processing for hospitals.",
            features: ["Up to 500 Scans/mo", "Advanced Volumetrics", "Priority Support", "PACS Integration", "Multi-user Access"],
            highlight: true
        },
        {
            name: "Enterprise",
            price: "Custom",
            period: "",
            desc: "Unlimited scale for health networks.",
            features: ["Unlimited Scans", "Custom AI Models", "API Access", "On-premise Deployment", "Dedicated Success Manager"]
        }
    ];

    return (
        <section id="pricing" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">Transparent Pricing</h2>
                    <p className="text-lg text-slate-600">
                        Choose a plan that scales with your patient volume.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
                    {plans.map((plan, idx) => (
                        <div
                            key={idx}
                            className={`relative p-8 md:p-10 rounded-3xl transition-all duration-300 ${plan.highlight
                                    ? 'bg-slate-900 text-white shadow-2xl scale-105 border-2 border-medical-500 z-10'
                                    : 'bg-white border border-slate-200 text-slate-900 hover:border-medical-200 hover:shadow-lg'
                                }`}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 transform -translate-y-1/2 left-1/2 -translate-x-1/2 bg-medical-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
                                    Most Popular
                                </div>
                            )}

                            <h3 className={`text-xl font-bold mb-2 ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>{plan.name}</h3>
                            <p className={`text-sm mb-6 ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}>{plan.desc}</p>

                            <div className="mb-8">
                                <span className="text-4xl font-bold">{plan.price}</span>
                                <span className={`text-sm ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}>{plan.period}</span>
                            </div>

                            <div className="space-y-4 mb-8">
                                {plan.features.map((feat, i) => (
                                    <div key={i} className="flex items-center space-x-3">
                                        <Check className={`w-5 h-5 flex-shrink-0 ${plan.highlight ? 'text-medical-400' : 'text-medical-600'}`} />
                                        <span className={`text-sm font-medium ${plan.highlight ? 'text-slate-200' : 'text-slate-600'}`}>{feat}</span>
                                    </div>
                                ))}
                            </div>

                            <button className={`w-full py-4 rounded-xl font-bold transition-colors ${plan.highlight
                                    ? 'bg-medical-500 hover:bg-medical-600 text-white'
                                    : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                                }`}>
                                {plan.highlight ? 'Get Started' : 'Contact Sales'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
