import json
import re

import google.generativeai as genai

from .config import settings


def generate_quiz(text: str, count: int = 5) -> list[dict]:
    if not text.strip():
        return []

    sample = text[:8000]
    if settings.gemini_api_key:
        quiz = _gemini_quiz(sample, count)
        if quiz:
            return quiz

    return _fallback_quiz(sample, count)


def _gemini_quiz(text: str, count: int) -> list[dict]:
    genai.configure(api_key=settings.gemini_api_key)
    model = genai.GenerativeModel(settings.gemini_model)
    prompt = f"""
Create {count} multiple-choice questions from these study notes.
Return valid JSON only in this shape:
[
  {{"question": "...", "options": ["A", "B", "C", "D"], "answer": "..."}}
]

Notes:
{text}
"""
    response = model.generate_content(prompt)
    raw = response.text.strip().strip("`")
    raw = re.sub(r"^json", "", raw, flags=re.IGNORECASE).strip()
    try:
        data = json.loads(raw)
        return [item for item in data if _valid_question(item)]
    except json.JSONDecodeError:
        return []


def _fallback_quiz(text: str, count: int) -> list[dict]:
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text) if len(s.strip()) > 50]
    questions = []
    for index, sentence in enumerate(sentences[:count], start=1):
        answer = sentence.split(" ")[:8]
        answer_text = " ".join(answer).strip(",.;:")
        questions.append(
            {
                "question": f"Which statement best matches concept {index} from the notes?",
                "options": [
                    answer_text,
                    "A database indexing technique",
                    "A network routing protocol",
                    "A compiler optimization step",
                ],
                "answer": answer_text,
            }
        )
    return questions


def _valid_question(item: dict) -> bool:
    return (
        isinstance(item, dict)
        and isinstance(item.get("question"), str)
        and isinstance(item.get("options"), list)
        and isinstance(item.get("answer"), str)
    )
