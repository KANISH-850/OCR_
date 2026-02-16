import pytesseract
from PIL import Image
import io
import time
from backend.services.image_processing import ImagePreprocessor

class OCRService:
    @staticmethod
    def extract_text(image_bytes: bytes, lang: str = 'eng+tam+hin'):
        start_time = time.time()
        
        # Preprocess
        processed_img = ImagePreprocessor.process(image_bytes)
        if processed_img is None:
            return None
        
        # Convert back to PIL for Tesseract
        pil_img = Image.fromarray(processed_img)
        
        # OCR with Confidence
        # PSM 3: Fully automatic page segmentation, but no OSD. (Default)
        # OEM 3: Default, based on what is available.
        data = pytesseract.image_to_data(pil_img, lang=lang, output_type=pytesseract.Output.DICT)
        
        # Filter out low confidence and empty strings
        text_blocks = []
        confidences = []
        
        for i in range(len(data['text'])):
            if int(data['conf'][i]) > 0:
                text_blocks.append(data['text'][i])
                confidences.append(int(data['conf'][i]))
        
        extracted_text = " ".join(text_blocks)
        avg_confidence = sum(confidences) / len(confidences) if confidences else 0
        processing_time = round(time.time() - start_time, 2)
        
        return {
            "text": extracted_text,
            "confidence": avg_confidence,
            "processing_time": processing_time
        }
