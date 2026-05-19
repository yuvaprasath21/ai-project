from __future__ import annotations

import json
import re
from dataclasses import asdict, dataclass
from pathlib import Path

import google.generativeai as genai
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from .config import VECTORSTORE_DIR, settings


STORE_FILE = VECTORSTORE_DIR / "documents.json"


@dataclass
class Chunk:
    chunk_id: int
    source: str
    text: str


class StudyRag:
    def __init__(self) -> None:
        self.chunks: list[Chunk] = []
        self.vectorizer: TfidfVectorizer | None = None
        self.matrix = None
        self.load()

    def load(self) -> None:
        if STORE_FILE.exists():
            raw_chunks = json.loads(STORE_FILE.read_text(encoding="utf-8"))
            self.chunks = [Chunk(**item) for item in raw_chunks]
        self._reindex()

    def save(self) -> None:
        VECTORSTORE_DIR.mkdir(parents=True, exist_ok=True)
        STORE_FILE.write_text(
            json.dumps([asdict(chunk) for chunk in self.chunks], indent=2),
            encoding="utf-8",
        )

    def clear(self) -> None:
        self.chunks = []
        self.vectorizer = None
        self.matrix = None
        if STORE_FILE.exists():
            STORE_FILE.unlink()

    def add_document(self, source: str, text: str) -> int:
        new_texts = split_text(text, settings.chunk_size, settings.chunk_overlap)
        start = len(self.chunks)
        for offset, chunk_text in enumerate(new_texts):
            self.chunks.append(Chunk(chunk_id=start + offset + 1, source=source, text=chunk_text))
        self._reindex()
        self.save()
        return len(new_texts)

    def search(self, question: str, top_k: int = 4) -> list[dict]:
        if not self.chunks or self.vectorizer is None or self.matrix is None:
            return []

        query_vector = self.vectorizer.transform([question])
        scores = cosine_similarity(query_vector, self.matrix).flatten()
        ranked = scores.argsort()[::-1][:top_k]
        results = []
        for index in ranked:
            chunk = self.chunks[int(index)]
            results.append(
                {
                    "source": chunk.source,
                    "chunk_id": chunk.chunk_id,
                    "score": float(scores[int(index)]),
                    "text": chunk.text,
                }
            )
        return results

    def answer(self, question: str, top_k: int = 4) -> dict:
        sources = self.search(question, top_k=top_k)
        if not sources:
            return {
                "answer": "Upload notes or add a YouTube transcript first, then ask your question.",
                "sources": [],
            }

        context = "\n\n".join(
            f"Source: {item['source']} | Chunk {item['chunk_id']}\n{item['text']}"
            for item in sources
        )
        if settings.gemini_api_key:
            answer = _ask_gemini(question, context)
        else:
            answer = _fallback_answer(question, sources)
        return {"answer": answer, "sources": sources}

    def all_text(self) -> str:
        return "\n\n".join(chunk.text for chunk in self.chunks)

    def document_names(self) -> list[str]:
        return sorted({chunk.source for chunk in self.chunks})

    def _reindex(self) -> None:
        if not self.chunks:
            self.vectorizer = None
            self.matrix = None
            return
        self.vectorizer = TfidfVectorizer(stop_words="english", max_features=12000)
        self.matrix = self.vectorizer.fit_transform([chunk.text for chunk in self.chunks])


def split_text(text: str, chunk_size: int, overlap: int) -> list[str]:
    cleaned = re.sub(r"\s+", " ", text).strip()
    if not cleaned:
        return []

    chunks = []
    start = 0
    while start < len(cleaned):
        end = min(start + chunk_size, len(cleaned))
        chunk = cleaned[start:end].strip()
        if chunk:
            chunks.append(chunk)
        if end == len(cleaned):
            break
        start = max(0, end - overlap)
    return chunks


def _ask_gemini(question: str, context: str) -> str:
    genai.configure(api_key=settings.gemini_api_key)
    model = genai.GenerativeModel(settings.gemini_model)
    prompt = f"""
You are an AI study assistant. Answer only from the provided study context.
If the answer is not present, say that the uploaded material does not contain enough information.

Study context:
{context}

Question:
{question}

Answer with a clear explanation and short bullet points when useful.
"""
    response = model.generate_content(prompt)
    return response.text.strip()


def _fallback_answer(question: str, sources: list[dict]) -> str:
    best = sources[0]["text"]
    sentences = re.split(r"(?<=[.!?])\s+", best)
    compact = " ".join(sentences[:5]).strip()
    return (
        "Local demo answer based on the most relevant notes:\n\n"
        f"{compact}\n\n"
        "Tip: add GEMINI_API_KEY in backend/.env for generative, more natural answers."
    )
