from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.routes import upload
import uvicorn

app = FastAPI(
    title="Handwritten OCR AI - Full Stack",
    description="Production-ready OCR processing with OpenCV, Pytesseract, and OpenAI integration.",
    version="3.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routes
app.include_router(upload.router, prefix="/api", tags=["OCR"])

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "Handwritten OCR AI API"}

@app.get("/api/documents")
async def get_documents():
    # In a real app, this would fetch from a database. 
    # For this demo, we can return stored metadata if implemented.
    return []

if __name__ == "__main__":
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
