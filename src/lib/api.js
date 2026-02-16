export const APP_NAME = "SmartScript AI";
export const API_BASE_URL = "http://localhost:8000";

export const uploadFile = async (file) => {
    // Mock API call for now
    return new Promise((resolve) => setTimeout(() => resolve({
        text: "Extracted text example...",
        summary: "This document is about...",
        category: "Academic",
        confidence: 0.92
    }), 2000));
};
