import React from 'react';
import './Output.css';

const Output = ({ outputText }) => {
    const handleDownload = () => {
        const element = document.createElement('a');
        const file = new Blob([outputText], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = 'recognized-text.txt';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    return (
        <div className="output-container">
            <div className="output-card">
                <h2 className="output-title">Recognized Text</h2>

                <div className="output-content">
                    <textarea
                        className="output-textarea"
                        value={outputText}
                        readOnly
                        placeholder="Processed text will appear here..."
                    />
                </div>

                <button
                    className="download-button"
                    onClick={handleDownload}
                    disabled={!outputText}
                >
                    📥 Download Text
                </button>
            </div>
        </div>
    );
};

export default Output;
