import os
from langdetect import detect, DetectorFactory

# Set seed for reproducibility in language detection
DetectorFactory.seed = 0

def detect_language(text: str):
    try:
        if not text.strip():
            return "unknown", 0.0
        lang = detect(text)
        return lang, 1.0  # langdetect doesn't provide easy confidence, so we default to 1.0
    except:
        return "unknown", 0.0

def get_file_extension(filename: str):
    return os.path.splitext(filename)[1].lower()
