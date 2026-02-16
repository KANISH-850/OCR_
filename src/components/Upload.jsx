import React, { useState } from 'react';
import './Upload.css';

const Upload = ({ onFileUpload, onProcess, isLoading }) => {
    const [dragActive, setDragActive] = useState(false);
    const [fileName, setFileName] = useState('');

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type.startsWith('image/')) {
                handleFile(file);
            } else {
                alert('Please upload an image file');
            }
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file) => {
        setFileName(file.name);
        onFileUpload(file);
    };

    return (
        <div className="upload-container">
            <div className="upload-card">
                <h2 className="upload-title">Upload Document</h2>

                <div
                    className={`upload-dropzone ${dragActive ? 'drag-active' : ''}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <div className="upload-icon">📄</div>
                    <p className="upload-text">
                        Drag and drop your handwritten document here
                    </p>
                    <p className="upload-subtext">or</p>
                    <label htmlFor="file-upload" className="file-upload-label">
                        Browse Files
                    </label>
                    <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleChange}
                        className="file-input"
                    />
                    {fileName && (
                        <p className="file-name">Selected: {fileName}</p>
                    )}
                </div>

                <button
                    className="process-button"
                    onClick={onProcess}
                    disabled={!fileName || isLoading}
                >
                    {isLoading ? (
                        <>
                            <span className="spinner"></span>
                            Processing...
                        </>
                    ) : (
                        'Process Document'
                    )}
                </button>
            </div>
        </div>
    );
};

export default Upload;
