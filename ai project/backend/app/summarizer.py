import re

import google.generativeai as genai

from .config import settings


def summarize_text(text: str) -> dict:
    if not text.strip():
        return {"summary": "No study material has been uploaded yet.", "key_points": []}

    sample = text[:8000]
    if settings.gemini_api_key:
        return _gemini_summary(sample)

    sentences = re.split(r"(?<=[.!?])\s+", sample)
    key_points = [sentence.strip() for sentence in sentences[:6] if sentence.strip()]
    summary = " ".join(key_points[:3])
    return {"summary": summary or "Summary is not available.", "key_points": key_points}


def _gemini_summary(text: str) -> dict:
    genai.configure(api_key=settings.gemini_api_key)
    model = genai.GenerativeModel(settings.gemini_model)
    prompt = f"""
Summarize these study notes for exam revision.
Return:
1. A 4-5 sentence summary.
2. Six key points.

Notes:
{text}
"""
    response = model.generate_content(prompt)
    output = response.text.strip()
    points = [line.strip("-* 1234567890. ") for line in output.splitlines() if line.strip()]
    return {"summary": output, "key_points": points[:6]}
