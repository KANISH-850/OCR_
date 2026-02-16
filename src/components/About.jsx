import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-container">
            <div className="about-card">
                <h2 className="about-title">About ArchiveAI</h2>

                <div className="about-section">
                    <h3 className="section-heading">🎯 The Problem</h3>
                    <p className="section-text">
                        Millions of handwritten documents exist in libraries, hospitals, government
                        offices, and archives worldwide. These valuable records are difficult to search,
                        organize, and preserve. Manual digitization is time-consuming, expensive, and
                        prone to errors, making it nearly impossible to unlock the full potential of
                        historical and administrative data.
                    </p>
                </div>

                <div className="about-section">
                    <h3 className="section-heading">💡 Our Solution</h3>
                    <p className="section-text">
                        ArchiveAI uses advanced AI-powered Optical Character Recognition (OCR) technology
                        to automatically convert handwritten documents into searchable, editable digital
                        text. Our intelligent system can recognize various handwriting styles, languages,
                        and document formats with high accuracy, making digitization fast, affordable,
                        and accessible to everyone.
                    </p>
                </div>

                <div className="about-section">
                    <h3 className="section-heading">👥 Target Users</h3>
                    <div className="users-grid">
                        <div className="user-card">
                            <div className="user-icon">📚</div>
                            <h4>Libraries & Archives</h4>
                            <p>Digitize historical manuscripts, rare books, and archival collections</p>
                        </div>
                        <div className="user-card">
                            <div className="user-icon">🏥</div>
                            <h4>Healthcare Facilities</h4>
                            <p>Convert patient records, prescriptions, and medical histories</p>
                        </div>
                        <div className="user-card">
                            <div className="user-icon">🏛️</div>
                            <h4>Government Offices</h4>
                            <p>Modernize administrative records, forms, and legal documents</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
