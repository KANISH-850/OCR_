import React from 'react';
import './Home.css';

const Home = ({ onNavigate }) => {
    return (
        <div className="home-container">
            <div className="home-card">
                <h1 className="home-title">ArchiveAI</h1>
                <p className="home-tagline">
                    Convert handwritten documents into digital text using AI
                </p>
                <p className="home-description">
                    ArchiveAI leverages cutting-edge AI-OCR technology to transform handwritten
                    documents into searchable, editable digital text. Perfect for digitizing
                    historical records, medical files, and administrative documents with
                    unprecedented accuracy and speed.
                </p>
                <button
                    className="home-button"
                    onClick={() => onNavigate('upload')}
                >
                    Upload Document
                </button>
            </div>
        </div>
    );
};

export default Home;
