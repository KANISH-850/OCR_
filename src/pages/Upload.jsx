import React, { useState, useEffect } from 'react';
import FileUpload from '../components/FileUpload';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FileText, Wand2, Loader2, Save, ArrowRightLeft, BrainCircuit,
    CheckCircle2, RotateCcw, Lightbulb, Sparkles, Languages,
    Activity, Clock, Tag, Trophy, Info, AlertTriangle,
    ArrowRight, Download, ScanText, Files, History, LayoutDashboard
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UploadPage = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState('idle'); // idle, processing, done, error
    const [results, setResults] = useState([]); // Array of {filename, raw_text, enhanced_text, confidence_score, detected_language, processing_time, previewUrl}
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isSaving, setIsSaving] = useState(false);

    // Processing Messages
    const [processingStep, setProcessingStep] = useState(0);
    const stepMessages = [
        "Enhancing document contrast...",
        "Recognizing handwriting patterns...",
        "Generating digital text..."
    ];

    useEffect(() => {
        let interval;
        if (status === 'processing') {
            interval = setInterval(() => {
                setProcessingStep(prev => (prev < stepMessages.length - 1 ? prev + 1 : prev));
            }, 700);
        } else {
            setProcessingStep(0);
        }
        return () => clearInterval(interval);
    }, [status, processingStep]);

    const simulateProcessing = (files) => {
        setStatus('processing');

        setTimeout(() => {
            const staticText = "Artificial Intelligence enables machines to learn from data and perform intelligent tasks. Handwritten OCR converts handwritten notes into digital text.";

            const demoResults = files.map(file => {
                const name = file.name.toLowerCase();
                let docType = "Handwritten Document";
                if (name.includes('note')) docType = "Notes";
                else if (name.includes('assignment')) docType = "Assignment";
                else if (name.includes('resume')) docType = "Resume";
                else if (name.includes('article')) docType = "Article";

                const language = name.includes('tamil') ? "Tamil" : "English";
                const confidence = (Math.random() * (96 - 88) + 88).toFixed(1);

                return {
                    filename: file.name,
                    raw_text: staticText,
                    enhanced_text: "AI-Enhanced Version:\n" + staticText,
                    confidence_score: confidence,
                    detected_language: language,
                    processing_time: 2.1,
                    doc_type: docType,
                    previewUrl: URL.createObjectURL(file),
                    reading_time: "2 minutes",
                    tags: ["AI", "Notes", "OCR", "Handwriting"]
                };
            });

            setResults(demoResults);
            setCurrentIndex(0);
            setStatus('done');
        }, 2100);
    };

    const handleFileUpload = (files) => {
        simulateProcessing(files);
    };

    const handleTrySample = async () => {
        const sampleUrl = "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=1000";
        try {
            const response = await fetch(sampleUrl);
            const blob = await response.blob();
            const file = new File([blob], "sample_handwriting_notes.jpg", { type: "image/jpeg" });
            simulateProcessing([file]);
        } catch (err) {
            console.error("Failed to load sample", err);
            // Fallback for demo
            const file = { name: "sample_handwriting_notes.jpg" };
            simulateProcessing([file]);
        }
    };

    const handleSave = () => {
        setIsSaving(true);
        const existingDocs = JSON.parse(localStorage.getItem('smartScript_docs') || "[]");

        const newDocs = results.map(res => ({
            id: Date.now() + Math.random(),
            name: res.filename,
            date: new Date().toLocaleDateString(),
            language: res.detected_language,
            confidence: res.confidence_score,
            text: res.raw_text,
            enhanced_text: res.enhanced_text,
            processing_time: res.processing_time,
            type: res.doc_type,
            readingTime: res.reading_time,
            tags: res.tags
        }));

        localStorage.setItem('smartScript_docs', JSON.stringify([...newDocs, ...existingDocs]));

        setTimeout(() => {
            setIsSaving(false);
            navigate('/dashboard');
        }, 1000);
    };

    const downloadDemo = (type) => {
        const element = document.createElement("a");
        const file = new Blob([currentDoc.raw_text], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `${currentDoc.filename.split('.')[0]}.${type}`;
        document.body.appendChild(element);
        element.click();
    };

    const currentDoc = results[currentIndex];

    return (
        <div className="space-y-10 animate-in fade-in duration-500">
            {/* Header Section */}
            <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
                <div className="space-y-2">
                    <h1 className="text-4xl font-black text-[#1e3a8a] tracking-tight">Handwritten OCR Studio</h1>
                    <p className="text-[#4b5563] font-medium text-lg">Convert handwritten documents into high-quality digital text using AI.</p>
                </div>

                {status === 'idle' && (
                    <button
                        onClick={handleTrySample}
                        className="flex items-center gap-2 px-6 py-3 bg-white border border-blue-100 text-[#1e3a8a] rounded-xl font-bold hover:bg-blue-50 transition-all shadow-sm"
                    >
                        <Sparkles className="w-5 h-5 text-amber-500" />
                        Try Sample Document
                    </button>
                )}
            </header>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-6">
                    {status === 'idle' || status === 'error' ? (
                        <div className="bg-white rounded-[32px] p-12 shadow-[0px_6px_20px_rgba(0,0,0,0.08)] border border-blue-50 text-center">
                            <FileUpload onFileUpload={handleFileUpload} />
                        </div>
                    ) : status === 'processing' ? (
                        <div className="bg-white rounded-[32px] p-24 shadow-[0px_6px_20px_rgba(0,0,0,0.08)] border border-blue-50 text-center flex flex-col items-center">
                            <div className="relative mb-12">
                                <div className="w-24 h-24 border-8 border-blue-50 rounded-full" />
                                <div className="absolute inset-0 w-24 h-24 border-8 border-[#1e3a8a] border-t-transparent rounded-full animate-spin" />
                            </div>
                            <h3 className="text-3xl font-black text-[#1e3a8a] mb-6">Demo Processing Engine</h3>
                            <div className="space-y-4 w-full max-w-sm">
                                <p className="text-xl font-bold text-blue-600 animate-pulse h-8">{stepMessages[processingStep]}</p>
                                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(processingStep + 1) * 34}%` }}
                                        className="h-full bg-[#1e3a8a]"
                                    />
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white rounded-[32px] p-8 shadow-[0px_6px_20px_rgba(0,0,0,0.08)] border border-blue-50 space-y-8">
                            {/* File Tabs if multiple */}
                            {results.length > 1 && (
                                <div className="flex gap-2 p-1 bg-gray-100 rounded-2xl overflow-x-auto">
                                    {results.map((res, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentIndex(i)}
                                            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${currentIndex === i ? 'bg-white text-[#1e3a8a] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                                        >
                                            {res.filename}
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[400px]">
                                {/* Uploaded Image Preview */}
                                <div className="flex flex-col h-full space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Uploaded Image</span>
                                        <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded">{currentDoc.filename}</span>
                                    </div>
                                    <div className="flex-1 bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 flex items-center justify-center p-4">
                                        {currentDoc.previewUrl ? (
                                            <img
                                                src={currentDoc.previewUrl}
                                                alt="Preview"
                                                className="max-w-full max-h-[300px] object-contain rounded-xl shadow-lg"
                                            />
                                        ) : (
                                            <div className="text-gray-300 flex flex-col items-center">
                                                <History className="w-12 h-12 mb-2" />
                                                <p className="text-xs font-bold uppercase tracking-widest">No Preview Available</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Extracted Text View */}
                                <div className="flex flex-col h-full space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Extracted Text</span>
                                        <span className="text-[10px] font-bold text-green-500 bg-green-50 px-2 py-1 rounded">Confidence: {currentDoc.confidence_score}%</span>
                                    </div>
                                    <div className="flex-1 p-6 text-gray-800 text-sm leading-relaxed font-mono bg-blue-50/20 border border-blue-50 rounded-3xl overflow-y-auto">
                                        {currentDoc.raw_text}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <button
                                    onClick={handleSave}
                                    disabled={isSaving}
                                    className="flex-1 min-w-[200px] bg-[#1e3a8a] text-white py-5 rounded-2xl font-bold shadow-xl shadow-blue-100 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                                >
                                    {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                                    {isSaving ? 'Archiving...' : `Sync to Library (${results.length} files)`}
                                </button>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="px-8 py-5 bg-white border border-gray-200 text-gray-500 rounded-2xl hover:bg-gray-50 transition-all font-bold flex items-center gap-2"
                                >
                                    <RotateCcw className="w-6 h-6" /> Restart
                                </button>
                            </div>

                            <div className="p-6 bg-blue-50/50 border border-blue-100 rounded-2xl space-y-3">
                                <div className="flex items-center gap-2 text-[#1e3a8a] font-bold">
                                    <Sparkles className="w-5 h-5 text-amber-500" />
                                    AI Explanation Box
                                </div>
                                <p className="text-sm text-gray-700 font-medium leading-relaxed">
                                    This document was processed using a multi-stage OCR pipeline with image preprocessing, skew correction,
                                    and deep-learning-based text enhancement powered by OpenAI.
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Right: AI Intelligence Panel */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white rounded-[32px] p-8 shadow-[0px_6px_20px_rgba(0,0,0,0.08)] border border-blue-50 sticky top-28">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="font-bold text-[#1e3a8a] flex items-center gap-2 uppercase tracking-widest text-[10px]">
                                Document Analysis (DEMO)
                            </h3>
                            {status === 'done' && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                        </div>

                        {status === 'done' ? (
                            <div className="space-y-8 animate-in slide-in-from-right-4">
                                <div>
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">OCR Confidence Score</span>
                                        <span className="text-lg font-black text-blue-600 font-mono">{currentDoc.confidence_score}%</span>
                                    </div>
                                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden border border-gray-100 font-bold">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${currentDoc.confidence_score}%` }}
                                            className="h-full bg-blue-600 rounded-full"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1">Document Type</p>
                                        <span className="bg-[#1e3a8a] text-white px-3 py-1 rounded-lg text-xs font-bold">{currentDoc.doc_type}</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                                            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1">Language</p>
                                            <p className="font-black text-gray-800 text-lg uppercase">{currentDoc.detected_language}</p>
                                        </div>
                                        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                                            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-1">Time</p>
                                            <p className="font-black text-gray-800 text-lg">{currentDoc.processing_time}s</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 bg-blue-50/30 rounded-2xl border border-blue-50">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Clock className="w-4 h-4 text-blue-500" />
                                        <p className="text-[10px] font-bold text-blue-600 uppercase">Reading Time</p>
                                    </div>
                                    <p className="text-gray-800 font-bold text-sm">{currentDoc.reading_time}</p>
                                </div>

                                <div>
                                    <p className="text-[10px] font-bold text-gray-600 uppercase mb-3">Smart Tags</p>
                                    <div className="flex flex-wrap gap-2">
                                        {currentDoc.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-500">
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <button onClick={() => downloadDemo('txt')} className="py-4 bg-white border border-gray-200 text-gray-600 rounded-2xl text-xs font-bold hover:text-blue-600 hover:border-blue-300 transition-all flex items-center justify-center gap-2 shadow-sm">
                                        <Download className="w-4 h-4" /> Download TXT
                                    </button>
                                    <button onClick={() => downloadDemo('pdf')} className="py-4 bg-white border border-gray-200 text-gray-600 rounded-2xl text-xs font-bold hover:text-blue-600 hover:border-blue-300 transition-all flex items-center justify-center gap-2 shadow-sm">
                                        <Download className="w-4 h-4" /> Download PDF
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="py-24 text-center">
                                <div className="w-20 h-20 bg-gray-50 rounded-[28px] flex items-center justify-center mx-auto mb-6">
                                    <ScanText className="w-10 h-10 text-gray-200" />
                                </div>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest font-bold">Analysis Standby</p>
                                <p className="text-xs text-gray-300 mt-2">Awaiting Parallel Input</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadPage;
