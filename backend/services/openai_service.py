import openai
import os
from dotenv import load_dotenv

load_dotenv()

class OpenAIService:
    def __init__(self):
        self.api_key = os.getenv("OPENAI_API_KEY")
        if self.api_key:
            openai.api_key = self.api_key

    async def enhance_text(self, text: str):
        if not self.api_key:
            return text  # Fallback to raw text if no API key

        try:
            response = await openai.ChatCompletion.acreate(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are an expert editor. Clean up the following OCR-extracted text. Fix minor errors, improve formatting, and ensure logical flow while preserving the original meaning. If the text is in another language like Tamil or Hindi, keep it in that language but clean it up."},
                    {"role": "user", "content": f"OCR Text:\n{text}"}
                ],
                temperature=0.3
            )
            return response.choices[0].message.content
        except Exception as e:
            print(f"OpenAI Error: {e}")
            return text
