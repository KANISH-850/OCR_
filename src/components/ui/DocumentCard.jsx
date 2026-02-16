import React from 'react';
import { FileText, MoreVertical, Clock, Eye, Trash2, BrainCircuit } from 'lucide-react';

const DocumentCard = ({ doc }) => {
    const getCategoryColor = (cat) => {
        switch (cat) {
            case 'Academic': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
            case 'Financial': return 'text-green-400 bg-green-500/10 border-green-500/20';
            case 'Medical': return 'text-red-400 bg-red-500/10 border-red-500/20';
            default: return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
        }
    };

    return (
        <div className="group relative bg-[#0f0f13] border border-white/10 rounded-2xl p-5 hover:border-indigo-500/50 transition-all hover:shadow-xl hover:shadow-indigo-500/10">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl border ${getCategoryColor(doc.category)}`}>
                    <FileText className="w-6 h-6" />
                </div>
                <button className="text-gray-500 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-lg">
                    <MoreVertical className="w-4 h-4" />
                </button>
            </div>

            <h3 className="font-semibold text-white text-lg mb-2 line-clamp-1 group-hover:text-indigo-400 transition-colors">
                {doc.name}
            </h3>

            <div className="flex flex-wrap gap-2 mb-4">
                <span className={`text-xs px-2 py-0.5 rounded-full border ${getCategoryColor(doc.category)}`}>
                    {doc.category}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-400">
                    {doc.language}
                </span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5 text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {doc.date}
                </div>
                <div className="flex items-center gap-1.5 font-medium text-emerald-400">
                    <BrainCircuit className="w-3.5 h-3.5" />
                    {doc.confidence}%
                </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4 bg-black/90 backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-b-2xl border-t border-white/10 flex justify-between gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-500 transition-colors">
                    <Eye className="w-3.5 h-3.5" /> View
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-white/10 text-white text-xs font-medium hover:bg-white/20 transition-colors">
                    <BrainCircuit className="w-3.5 h-3.5" /> Summarize
                </button>
                <button className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors">
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default DocumentCard;
