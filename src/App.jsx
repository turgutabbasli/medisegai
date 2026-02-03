import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import CaseStudies from './components/CaseStudies';
import Process from './components/Process';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white">
            <Header />
            <main>
                <Hero />
                <Problem />
                <CaseStudies />
                <Process />
                <Features />
                <Pricing />
                <Team />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

export default App;
