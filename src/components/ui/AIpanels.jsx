import React, { useState } from 'react';
import { Sparkles, BrainCircuit, GraduationCap, RefreshCw, Copy, Check } from 'lucide-react';

export const SummaryPanel = ({ summary, onGenerate }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (!summary) return;
        navigator.clipboard.writeText(summary);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-2xl p-6 h-full flex flex-col">
            <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                    <BrainCircuit className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-white">AI Summary</h3>
            </div>

            <div className="flex-1">
                {summary ? (
                    <p className="text-gray-300 text-sm leading-relaxed mb-4 animate-in fade-in">
                        {summary}
                    </p>
                ) : (
                    <div className="text-center py-8 text-gray-500 text-sm">
                        <p className="mb-4">No summary generated yet.</p>
                        <button
                            onClick={onGenerate}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-2 mx-auto"
                        >
                            <Sparkles className="w-3.5 h-3.5" /> Generate Summary
                        </button>
                    </div>
                )}
            </div>

            {summary && (
                <div className="flex gap-2 mt-auto">
                    <button
                        onClick={onGenerate}
                        className="text-xs px-3 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 transition-colors flex items-center gap-1.5"
                    >
                        <RefreshCw className="w-3 h-3" /> Regenerate
                    </button>
                    <button
                        onClick={handleCopy}
                        className="text-xs px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 border border-white/10 transition-colors flex items-center gap-1.5"
                    >
                        {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                        {copied ? 'Copied' : 'Copy'}
                    </button>
                </div>
            )}
        </div>
    );
};

export const StudyPanel = ({ quizData, flashcardsData, onGenerateQuiz, onGenerateFlashcards }) => (
    <div className="bg-gradient-to-br from-emerald-900/20 to-teal-900/20 border border-emerald-500/20 rounded-2xl p-6 h-full flex flex-col">
        <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-white">Study Mode</h3>
        </div>

        <div className="space-y-3 flex-1 overflow-y-auto pr-1 custom-scrollbar">
            {/* Flashcards Section */}
            <div>
                <button
                    onClick={onGenerateFlashcards}
                    className="w-full text-left px-4 py-3 rounded-xl bg-black/20 hover:bg-black/40 border border-white/5 hover:border-emerald-500/30 transition-all group mb-2"
                >
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-300 group-hover:text-emerald-300">
                            {flashcardsData ? 'Regenerate Flashcards' : 'Generate Flashcards'}
                        </span>
                        <span className="text-xs text-gray-500">3 cards</span>
                    </div>
                </button>

                {flashcardsData && (
                    <div className="grid grid-cols-1 gap-2 mb-4 pl-2 animate-in slide-in-from-left-2">
                        {flashcardsData.map((card, i) => (
                            <div key={i} className="bg-emerald-900/10 border border-emerald-500/10 p-2 rounded-lg">
                                <p className="text-xs font-semibold text-emerald-400 mb-1">Q: {card.front}</p>
                                <p className="text-xs text-gray-400">A: {card.back}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Quiz Section */}
            <div>
                <button
                    onClick={onGenerateQuiz}
                    className="w-full text-left px-4 py-3 rounded-xl bg-black/20 hover:bg-black/40 border border-white/5 hover:border-emerald-500/30 transition-all group mb-2"
                >
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-300 group-hover:text-emerald-300">
                            {quizData ? 'Regenerate Quiz' : 'Generate Quiz'}
                        </span>
                        <span className="text-xs text-gray-500">3 questions</span>
                    </div>
                </button>

                {quizData && (
                    <div className="space-y-2 pl-2 animate-in slide-in-from-left-2">
                        {quizData.map((q, i) => (
                            <div key={i} className="bg-emerald-900/10 border border-emerald-500/10 p-2 rounded-lg">
                                <p className="text-xs text-emerald-300 mb-1">{i + 1}. {q}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    </div>
);
