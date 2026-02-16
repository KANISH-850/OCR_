import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, ScanText, FileText, Search, Shield, Zap, Globe, MessageSquare, CheckCircle, ArrowRightLeft, Sparkles, Languages, Save, Download } from 'lucide-react';

const Home = () => {
    const [showDemo, setShowDemo] = useState(false);
    const [demoState, setDemoState] = useState('idle'); // idle, processing, done

    const handleTryDemo = () => {
        setShowDemo(true);
        setDemoState('processing');
        setTimeout(() => setDemoState('done'), 3000);
    };

    return (
        <div className="space-y-24 pb-20">
            {/* Hero Section */}
            <section className="text-center py-12 md:py-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto space-y-8"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-bold uppercase tracking-wider">
                        <Sparkles className="w-4 h-4" />
                        Next-Gen Handwriting Recognition
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] leading-[1.1] tracking-tight">
                        AI-Powered Handwritten <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                            Document Recognition
                        </span>
                    </h1>
                    <p className="text-xl text-[#4b5563] max-w-2xl mx-auto font-medium leading-relaxed">
                        Upload handwritten notes and convert them into searchable digital text instantly using deep learning OCR models.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={handleTryDemo}
                            className="w-full sm:w-auto px-10 py-5 bg-[#1e3a8a] text-white rounded-2xl font-bold text-lg shadow-lg shadow-blue-100 hover:bg-blue-800 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                        >
                            Try Sample Document
                            <ArrowRight className="w-5 h-5" />
                        </button>
                        <Link to="/upload" className="w-full sm:w-auto">
                            <button className="w-full sm:w-auto px-10 py-5 bg-white text-[#1e3a8a] border-2 border-blue-50 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all">
                                Upload Yours
                            </button>
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Sample Document Demo Section */}
            <AnimatePresence>
                {showDemo && (
                    <motion.section
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-6xl mx-auto"
                    >
                        <div className="bg-white rounded-[32px] p-8 md:p-12 shadow-[0px_6px_20px_rgba(0,0,0,0.08)] border border-blue-50">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl font-bold text-[#1e3a8a] mb-2">Live OCR Demonstration</h2>
                                <p className="text-[#4b5563] font-medium">Observe how our AI processes complex handwriting in real-time.</p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                {/* Left: Source Image */}
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-bold text-gray-400 border border-gray-100 px-3 py-1 rounded-full uppercase tracking-widest">Handwritten Source</span>
                                        {demoState === 'done' && <CheckCircle className="w-6 h-6 text-green-500" />}
                                    </div>
                                    <div className="relative aspect-[4/3] bg-gray-100 rounded-[24px] overflow-hidden border border-gray-200">
                                        <img
                                            src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=1000"
                                            alt="Sample Handwriting"
                                            className="w-full h-full object-cover opacity-80"
                                        />
                                        {demoState === 'processing' && (
                                            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6">
                                                <div className="w-16 h-16 border-4 border-[#1e3a8a] border-t-transparent rounded-full animate-spin mb-6" />
                                                <motion.div
                                                    animate={{ opacity: [0.5, 1, 0.5] }}
                                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                                    className="space-y-2"
                                                >
                                                    <p className="text-xl font-bold text-[#1e3a8a]">Recognizing handwriting...</p>
                                                    <p className="text-sm font-bold text-blue-600 uppercase tracking-widest">Applying Neural Filters</p>
                                                </motion.div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Divider or Arrow */}
                                <div className="hidden lg:flex flex-col items-center absolute left-1/2 -translate-x-1/2 z-10">
                                    <div className="w-12 h-12 bg-[#1e3a8a] text-white rounded-full flex items-center justify-center shadow-xl">
                                        <ArrowRightLeft className="w-6 h-6" />
                                    </div>
                                </div>

                                {/* Right: Extracted Text */}
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-bold text-gray-400 border border-gray-100 px-3 py-1 rounded-full uppercase tracking-widest">Digital Extraction</span>
                                        {demoState === 'done' && (
                                            <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">Accuracy: 92%</span>
                                        )}
                                    </div>
                                    <div className="aspect-[4/3] bg-blue-50/30 rounded-[24px] p-8 border border-blue-100 overflow-y-auto">
                                        {demoState === 'processing' ? (
                                            <div className="space-y-4">
                                                <div className="h-4 bg-gray-200 rounded-full w-3/4 animate-pulse" />
                                                <div className="h-4 bg-gray-200 rounded-full w-full animate-pulse" />
                                                <div className="h-4 bg-gray-200 rounded-full w-5/6 animate-pulse" />
                                                <div className="h-4 bg-gray-200 rounded-full w-2/3 animate-pulse" />
                                            </div>
                                        ) : (
                                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-700">
                                                <p className="text-xl text-[#1f2937] leading-relaxed font-mono">
                                                    "Machine Learning is the study of computer algorithms that improve automatically through experience.
                                                    It is seen as a part of artificial intelligence. Convolutional Neural Networks (CNN) are widely used for OCR."
                                                </p>
                                                <div className="pt-6 border-t border-blue-100">
                                                    <p className="text-xs font-bold text-blue-500 uppercase mb-3">AI Explanation</p>
                                                    <div className="bg-white p-4 rounded-xl text-sm text-[#4b5563] font-medium border border-blue-50">
                                                        AI detected handwritten text using a deep learning OCR model trained on handwritten datasets, optimizing for slant and pressure sensitivity.
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.section>
                )}
            </AnimatePresence>

            {/* How It Works Section */}
            <section className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-[#1e3a8a] mb-4">How It Works</h2>
                    <p className="text-lg text-[#4b5563] font-medium">Simple 4-step flow to digitize your archives.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <StepCard step="01" icon={UploadCloud} title="Upload Document" desc="Upload JPG, PNG or PDF of your handwritten notes." />
                    <StepCard step="02" icon={BrainCircuit} title="AI Processing" desc="Our neural engine enhances and analyzes content." />
                    <StepCard step="03" icon={ScanText} title="Text Extraction" desc="High-precision conversion to digital text." />
                    <StepCard step="04" icon={Save} title="Save or Download" desc="Archive to dashboard or download as TXT/PDF." />
                </div>
            </section>

            {/* Features Grid */}
            <section className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-[#1e3a8a] mb-4">Powerful Features</h2>
                    <p className="text-lg text-[#4b5563] font-medium">Everything you need for perfect digitalization.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard icon={Languages} title="AI Handwriting Recognition" desc="Advanced CNN models trained on millions of handwriting samples globally." />
                    <FeatureCard icon={Zap} title="Document Enhancement" desc="Automatically removes noise, improves contrast, and flattens curved pages." />
                    <FeatureCard icon={Search} title="Smart Search" desc="Search through your entire library using keywords or description categories." />
                    <FeatureCard icon={Shield} title="Secure Storage" desc="Enterprise-grade encryption for all your private study and legal documents." />
                    <FeatureCard icon={Globe} title="Multilingual Support" desc="Recognition capability for 30+ languages including Indic and Asian scripts." />
                    <FeatureCard icon={FileText} title="Summarization" desc="Condense long pages into actionable summaries and key points instantly." />
                </div>
            </section>

            {/* CTA Footer */}
            <section className="px-4">
                <div className="max-w-5xl mx-auto bg-[#1e3a8a] rounded-[32px] p-12 md:p-20 text-center text-white space-y-8 shadow-2xl shadow-blue-200">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight">Ready to digitize your notes?</h2>
                    <p className="text-xl text-blue-100 font-medium max-w-2xl mx-auto">
                        Join thousands of students and professionals who use our AI to organize their handwritten knowledge base.
                    </p>
                    <Link to="/upload" className="inline-block">
                        <button className="px-12 py-5 bg-white text-[#1e3a8a] rounded-2xl font-black text-xl hover:bg-blue-50 transition-all shadow-xl">
                            Get Started Now
                        </button>
                    </Link>
                </div>
            </section>

            <footer className="text-center py-10 border-t border-gray-100">
                <p className="text-gray-400 font-bold text-sm tracking-widest uppercase">Handwritten OCR AI © 2026</p>
            </footer>
        </div>
    );
};

const StepCard = ({ step, icon: Icon, title, desc }) => (
    <div className="relative p-8 bg-white rounded-[24px] border border-gray-100 text-center space-y-4 hover:shadow-xl transition-all group">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#1e3a8a] text-white text-xs font-black px-3 py-1 rounded-full">{step}</div>
        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto text-[#1e3a8a] group-hover:scale-110 transition-transform">
            <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-[#1e3a8a]">{title}</h3>
        <p className="text-[#4b5563] text-sm font-medium leading-relaxed">{desc}</p>
    </div>
);

const FeatureCard = ({ icon: Icon, title, desc }) => (
    <div className="p-8 bg-white rounded-[24px] shadow-[0px_6px_20px_rgba(0,0,0,0.08)] border border-blue-50 space-y-6 hover:-translate-y-2 transition-all duration-300">
        <div className="w-14 h-14 bg-blue-100 text-[#1e3a8a] rounded-2xl flex items-center justify-center">
            <Icon className="w-7 h-7" />
        </div>
        <div>
            <h3 className="text-xl font-bold text-[#1e3a8a] mb-2">{title}</h3>
            <p className="text-[#4b5563] text-sm font-medium leading-relaxed">{desc}</p>
        </div>
    </div>
);

const UploadCloud = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M12 12v9" /><path d="m16 16-4-4-4 4" /></svg>
);

export default Home;
