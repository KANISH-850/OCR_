import React, { useState, useEffect } from 'react';
import {
    Search, Filter, FileText, BarChart3, Trash2, Eye, BrainCircuit,
    Mic, Sparkles, GraduationCap, MessagesSquare, Activity, Zap,
    Layers, ChevronRight, Clock, Trophy, ExternalLink, Download,
    Languages, Tag, Users, ScanText, FileCode, CheckCircle2, Timer, BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DashboardPage = () => {
    const [documents, setDocuments] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [viewDoc, setViewDoc] = useState(null);

    useEffect(() => {
        const storedDocs = JSON.parse(localStorage.getItem('smartScript_docs') || "[]");
        setDocuments(storedDocs);
    }, []);

    const handleDelete = (id) => {
        const updatedDocs = documents.filter(doc => doc.id !== id);
        setDocuments(updatedDocs);
        localStorage.setItem('smartScript_docs', JSON.stringify(updatedDocs));
    };

    const filteredDocs = documents.filter(doc =>
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.text?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const avgAccuracy = documents.length > 0
        ? (documents.reduce((acc, doc) => acc + parseFloat(doc.confidence || 0), 0) / documents.length).toFixed(1)
        : "0.0";

    const avgTime = documents.length > 0
        ? (documents.reduce((acc, doc) => acc + (doc.processing_time || 0), 0) / documents.length).toFixed(2)
        : "0.00";

    return (
        <div className="space-y-10 animate-in fade-in duration-700">
            {/* Header Section */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-4xl font-black text-[#1e3a8a] mb-2 tracking-tight">AI Archive Manager</h1>
                    <p className="text-gray-600 font-medium">Monitoring vectorized OCR assets and AI-enhanced intelligence library.</p>
                </div>

                <div className="relative w-full md:w-80 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#1e3a8a] transition-colors" />
                    <input
                        type="text"
                        placeholder="Search archives..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-12 pr-4 py-4 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-blue-50 w-full bg-white shadow-sm font-medium transition-all"
                    />
                </div>
            </header>

            {/* Performance Metrics Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    label="Docs Processed" value={documents.length} icon={FileText}
                    sub="Total Assets" color="text-blue-600" bg="bg-blue-50"
                />
                <StatsCard
                    label="Avg Accuracy" value={`${avgAccuracy}%`} icon={CheckCircle2}
                    sub="OCR Verification" color="text-green-600" bg="bg-green-50"
                />
                <StatsCard
                    label="Processing Time" value={`${avgTime}s`} icon={Timer}
                    sub="Average / Document" color="text-indigo-600" bg="bg-indigo-50"
                />
                <StatsCard
                    label="Active Sessions" value="1" icon={Users}
                    sub="Real-time Connection" color="text-purple-600" bg="bg-purple-50"
                />
            </div>

            {/* Main Library Grid */}
            <div className="space-y-8">
                <h2 className="text-2xl font-black text-[#1e3a8a] flex items-center gap-2">
                    <Layers className="w-6 h-6" /> Intelligent Assets
                </h2>

                {filteredDocs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredDocs.map(doc => (
                            <DocCard
                                key={doc.id}
                                doc={doc}
                                onView={() => setViewDoc(doc)}
                                onDelete={() => handleDelete(doc.id)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-[40px] border-2 border-dashed border-gray-100 py-32 text-center">
                        <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Zap className="w-12 h-12 text-gray-200" />
                        </div>
                        <h3 className="text-2xl font-bold text-[#1e3a8a] mb-2">No documents indexed</h3>
                        <p className="text-gray-600 mb-10 font-medium max-w-sm mx-auto">Upload your first handwritten document to begin the AI processing journey.</p>
                        <button
                            onClick={() => window.location.href = '/upload'}
                            className="bg-[#1e3a8a] text-white px-12 py-5 rounded-2xl font-bold hover:bg-blue-800 transition-all shadow-xl shadow-blue-50"
                        >
                            Upload Files Now
                        </button>
                    </div>
                )}
            </div>

            {/* Asset Preview Modal */}
            <AnimatePresence>
                {viewDoc && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#1e3a8a]/30 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, y: 50, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 50, scale: 0.95 }}
                            className="bg-white rounded-[40px] w-full max-w-5xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-white"
                        >
                            <div className="px-10 py-8 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                                <div className="flex items-center gap-5">
                                    <div className="p-4 bg-[#1e3a8a] text-white rounded-2xl shadow-lg shadow-blue-100">
                                        <ScanText className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-black text-[#1e3a8a] tracking-tight">{viewDoc.name}</h2>
                                        <div className="flex items-center gap-3 mt-1">
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{viewDoc.language} Document</span>
                                            <div className="w-1 h-1 bg-gray-300 rounded-full" />
                                            <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-lg">{viewDoc.confidence}% Accuracy</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button className="p-4 bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-2xl transition-all">
                                        <Download className="w-6 h-6" />
                                    </button>
                                    <button onClick={() => setViewDoc(null)} className="p-4 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-2xl transition-all">
                                        <Trash2 className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                    {/* Raw Section */}
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Extracted Content</h4>
                                            <span className="text-[10px] font-bold text-gray-400">{viewDoc.type || "Handwritten"}</span>
                                        </div>
                                        <div className="p-8 bg-gray-50 rounded-[32px] border border-gray-100 text-sm font-mono leading-relaxed text-gray-800 min-h-[400px]">
                                            {viewDoc.text}
                                        </div>
                                    </div>

                                    {/* AI Enhanced Section */}
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-xs font-black text-[#1e3a8a] uppercase tracking-widest flex items-center gap-2">
                                                <BrainCircuit className="w-4 h-4" /> AI Enhanced Preview
                                            </h4>
                                            {viewDoc.readingTime && (
                                                <div className="flex items-center gap-1 text-[10px] font-bold text-blue-500">
                                                    <Clock className="w-3 h-3" /> {viewDoc.readingTime}
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-8 bg-blue-50/50 rounded-[32px] border border-blue-100 text-sm leading-relaxed text-gray-800 min-h-[400px] shadow-inner">
                                            {viewDoc.enhanced_text || viewDoc.text}
                                        </div>
                                    </div>
                                </div>

                                {viewDoc.tags && (
                                    <div className="mt-8 flex gap-2">
                                        {viewDoc.tags.map(tag => (
                                            <span key={tag} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-400">
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="p-10 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center">
                                <div className="flex gap-4">
                                    <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-100">
                                        <Clock className="w-4 h-4 text-gray-400" />
                                        <span className="text-xs font-bold text-gray-500 uppercase">{viewDoc.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-100">
                                        <Timer className="w-4 h-4 text-gray-400" />
                                        <span className="text-xs font-bold text-gray-500 uppercase">{viewDoc.processing_time}s</span>
                                    </div>
                                </div>
                                <button onClick={() => setViewDoc(null)} className="px-12 py-4 bg-[#1e3a8a] text-white rounded-2xl font-black shadow-xl shadow-blue-100 hover:bg-blue-800 transition-all">Close Viewer</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

const StatsCard = ({ label, value, icon: Icon, sub, color, bg }) => (
    <div className="bg-white p-8 rounded-[32px] shadow-[0px_6px_20px_rgba(0,0,0,0.08)] border border-blue-50 flex items-start justify-between group hover:-translate-y-1 transition-all duration-300">
        <div className="space-y-2">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</p>
            <h4 className={`text-4xl font-black text-[#1e3a8a]`}>{value}</h4>
            <div className="flex items-center gap-1.5 mt-1">
                <div className="w-1 h-1 bg-green-500 rounded-full" />
                <p className="text-[10px] font-bold text-gray-300 uppercase tracking-tighter">{sub}</p>
            </div>
        </div>
        <div className={`p-5 rounded-2xl ${bg} ${color} group-hover:scale-110 transition-transform`}>
            <Icon className="w-8 h-8" />
        </div>
    </div>
);

const DocCard = ({ doc, onView, onDelete }) => {
    const isPdf = doc.name.toLowerCase().endsWith('.pdf');

    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-[0px_6px_20px_rgba(0,0,0,0.06)] hover:shadow-[0px_15px_40px_rgba(0,0,0,0.12)] transition-all duration-300 group cursor-pointer"
            onClick={onView}
        >
            <div className="flex justify-between items-start mb-10">
                <div className="p-5 bg-blue-50 text-[#1e3a8a] rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                    {isPdf ? <FileCode className="w-8 h-8" /> : <ScanText className="w-8 h-8" />}
                </div>
                <div className="flex flex-col items-end gap-1">
                    <div className="px-3 py-1 bg-green-50 text-green-600 rounded-lg text-[10px] font-black uppercase border border-green-100">
                        {doc.confidence}% Accuracy
                    </div>
                    {doc.type && <span className="text-[10px] font-bold text-blue-500 uppercase tracking-tight">{doc.type}</span>}
                </div>
            </div>

            <div className="space-y-1 mb-6">
                <h3 className="font-black text-[#1e3a8a] text-2xl truncate">{doc.name}</h3>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Languages className="w-3 h-3 text-blue-400" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{doc.language}</span>
                    </div>
                    {doc.readingTime && (
                        <div className="flex items-center gap-1 text-[10px] font-bold text-gray-300">
                            <BookOpen className="w-3 h-3" /> {doc.readingTime}
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-gray-50/50 p-6 rounded-2xl mb-8 border border-gray-50 shadow-inner h-20 overflow-hidden relative">
                <p className="text-sm text-gray-700 leading-relaxed italic line-clamp-2">
                    "{doc.enhanced_text || doc.text}"
                </p>
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-gray-50/50 to-transparent" />
            </div>

            <div className="flex gap-4">
                <button
                    onClick={(e) => { e.stopPropagation(); onView(); }}
                    className="flex-1 py-4 bg-[#1e3a8a] text-white rounded-2xl text-xs font-black shadow-lg shadow-blue-50 hover:bg-blue-800 transition-all flex items-center justify-center gap-2"
                >
                    View Transcription
                </button>
                <button
                    onClick={(e) => { e.stopPropagation(); onDelete(); }}
                    className="p-4 bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-500 rounded-2xl transition-all"
                >
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>
        </motion.div>
    );
};

export default DashboardPage;
