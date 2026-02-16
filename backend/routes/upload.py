from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import List
import asyncio
from backend.services.ocr_service import OCRService
from backend.services.openai_service import OpenAIService
from backend.utils.helpers import detect_language, get_file_extension
from pdf2image import convert_from_bytes
import io

router = APIRouter()
openai_service = OpenAIService()

@router.post("/upload")
async def upload_files(files: List[UploadFile] = File(...)):
    results = []
    
    # Process files in parallel
    tasks = [process_single_file(file) for file in files]
    results = await asyncio.gather(*tasks)
    
    return results

async def process_single_file(file: UploadFile):
    filename = file.filename
    ext = get_file_extension(filename)
    content = await file.read()
    
    try:
        images = []
        if ext == '.pdf':
            # Convert PDF to list of images
            images = convert_from_bytes(content)
        elif ext in ['.jpg', '.jpeg', '.png']:
            images = [io.BytesIO(content)]
        else:
            raise HTTPException(status_code=400, detail=f"Unsupported file type: {ext}")

        full_raw_text = ""
        total_confidence = 0
        total_time = 0
        
        for img_source in images:
            if isinstance(img_source, io.BytesIO):
                img_bytes = img_source.getvalue()
            else:
                # PIL Image from pdf2image
                buf = io.BytesIO()
                img_source.save(buf, format='JPEG')
                img_bytes = buf.getvalue()
            
            ocr_result = OCRService.extract_text(img_bytes)
            if ocr_result:
                full_raw_text += ocr_result['text'] + "\n"
                total_confidence += ocr_result['confidence']
                total_time += ocr_result['processing_time']

        avg_confidence = total_confidence / len(images) if images else 0
        
        # Detect language
        lang, lang_conf = detect_language(full_raw_text)
        
        # AI Enhancement
        enhanced_text = await openai_service.enhance_text(full_raw_text)
        
        return {
            "filename": filename,
            "raw_text": full_raw_text.strip(),
            "enhanced_text": enhanced_text.strip(),
            "confidence_score": round(avg_confidence, 2),
            "detected_language": lang,
            "processing_time": round(total_time, 2),
            "status": "success"
        }
    except Exception as e:
        return {
            "filename": filename,
            "status": "error",
            "message": str(e)
        }
