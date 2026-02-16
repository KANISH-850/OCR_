import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText, X, CheckCircle, AlertCircle, Loader2, Files, FileCode } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const FileUpload = ({ onFileUpload }) => {
    const [files, setFiles] = useState([]);
    const [error, setError] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const onDrop = useCallback((acceptedFiles) => {
        const validFiles = acceptedFiles.filter(file => {
            if (file.size > 20 * 1024 * 1024) { // 20MB limit
                setError(`File ${file.name} exceeds 20MB limit.`);
                return false;
            }
            return true;
        });

        if (validFiles.length > 0) {
            setFiles(prev => [...prev, ...validFiles]);
            setError(null);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/jpeg': [],
            'image/png': [],
            'application/pdf': []
        },
        multiple: true
    });

    const handleUpload = async () => {
        if (files.length === 0) return;
        setIsUploading(true);

        // Simulated progress for UI feel
        const interval = setInterval(() => {
            setUploadProgress((prev) => {
                if (prev >= 95) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + 5;
            });
        }, 100);

        // The actual API call will be handled by the parent component (UploadPage)
        // because it needs to manage the multi-file response state.
        // We pass the files array to the parent.
        setTimeout(() => {
            clearInterval(interval);
            setUploadProgress(100);
            setIsUploading(false);
            if (onFileUpload) onFileUpload(files);
        }, 1200);
    };

    const removeFile = (index) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
        if (files.length === 1) {
            setUploadProgress(0);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
                {files.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        key="dropzone"
                    >
                        <div
                            {...getRootProps()}
                            className={cn(
                                "relative cursor-pointer flex flex-col items-center justify-center w-full h-64 rounded-[24px] border-2 border-dashed transition-all duration-300",
                                isDragActive
                                    ? "border-blue-500 bg-blue-50"
                                    : "border-gray-200 bg-white hover:bg-gray-50 hover:border-blue-400"
                            )}
                        >
                            <input {...getInputProps()} />
                            <div className="p-4 rounded-full bg-blue-50 mb-4 ring-1 ring-blue-100">
                                <UploadCloud className="w-10 h-10 text-blue-600" />
                            </div>
                            <p className="text-xl font-bold text-gray-900 mb-2">
                                {isDragActive ? "Drop your files here" : "Drag & drop documents"}
                            </p>
                            <p className="text-sm text-gray-500 max-w-xs text-center font-medium">
                                Supports Multiple Images & PDFs (Max 20MB)
                            </p>
                        </div>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-4 flex items-center gap-2 text-red-500 text-sm justify-center font-bold"
                            >
                                <AlertCircle className="w-4 h-4" />
                                {error}
                            </motion.div>
                        )}
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        key="preview"
                        className="bg-white border border-gray-200 rounded-[24px] p-8 shadow-sm space-y-6"
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="text-gray-900 font-bold text-xl flex items-center gap-2">
                                <Files className="w-6 h-6 text-blue-600" />
                                Selected Files ({files.length})
                            </h3>
                            <button
                                onClick={() => setFiles([])}
                                disabled={isUploading}
                                className="text-sm font-bold text-gray-400 hover:text-red-500 transition-colors"
                            >
                                Clear All
                            </button>
                        </div>

                        <div className="max-h-60 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                            {files.map((f, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 group"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-white rounded-lg border border-gray-100 text-blue-600">
                                            {f.type.includes('pdf') ? <FileCode className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-800 truncate max-w-[200px]">{f.name}</p>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase">{(f.size / 1024 / 1024).toFixed(2)} MB</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => removeFile(i)}
                                        disabled={isUploading}
                                        className="p-1.5 opacity-0 group-hover:opacity-100 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500 transition-all disabled:opacity-0"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </motion.div>
                            ))}
                        </div>

                        {isUploading && (
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold text-gray-500 uppercase tracking-wider">
                                    <span className="flex items-center gap-2">
                                        <Loader2 className="w-3 h-3 animate-spin" /> Preparing for processing
                                    </span>
                                    <span>{uploadProgress}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-blue-600"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${uploadProgress}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="flex gap-4">
                            <button
                                onClick={() => onDrop([])}
                                disabled={isUploading}
                                className="flex-1 px-6 py-4 bg-white border border-gray-200 text-gray-500 rounded-xl font-bold hover:bg-gray-50 transition-all"
                            >
                                Add More
                            </button>
                            <button
                                onClick={handleUpload}
                                disabled={isUploading}
                                className="flex-[2] flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-100 disabled:opacity-70"
                            >
                                {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle className="w-5 h-5" />}
                                {isUploading ? "Initializing..." : `Start Process (${files.length})`}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default FileUpload;
