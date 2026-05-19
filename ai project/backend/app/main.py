from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from .config import ensure_directories, settings
from .document_loader import load_text, save_upload
from .quiz_generator import generate_quiz
from .rag import StudyRag
from .schemas import (
    AnswerResponse,
    QuestionRequest,
    QuizResponse,
    SummaryResponse,
    UploadResponse,
    YoutubeRequest,
)
from .summarizer import summarize_text
from .youtube_loader import load_transcript


ensure_directories()
rag = StudyRag()

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin, "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "documents": rag.document_names(), "chunks": len(rag.chunks)}


@app.post("/upload", response_model=UploadResponse)
async def upload(file: UploadFile = File(...)) -> dict:
    try:
        path = await save_upload(file)
        text = load_text(path)
        chunks_added = rag.add_document(file.filename or path.name, text)
        return {"message": "File processed successfully", "filename": file.filename, "chunks_added": chunks_added}
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Could not process file: {exc}") from exc


@app.post("/youtube", response_model=UploadResponse)
def youtube(request: YoutubeRequest) -> dict:
    try:
        video_id, text = load_transcript(request.url)
        source = f"YouTube-{video_id}"
        chunks_added = rag.add_document(source, text)
        return {"message": "Transcript processed successfully", "filename": source, "chunks_added": chunks_added}
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Could not load transcript: {exc}") from exc


@app.post("/ask", response_model=AnswerResponse)
def ask(request: QuestionRequest) -> dict:
    return rag.answer(request.question, request.top_k)


@app.get("/summary", response_model=SummaryResponse)
def summary() -> dict:
    return summarize_text(rag.all_text())


@app.get("/quiz", response_model=QuizResponse)
def quiz(count: int = 5) -> dict:
    return {"questions": generate_quiz(rag.all_text(), count=count)}


@app.get("/documents")
def documents() -> dict:
    return {"documents": rag.document_names(), "chunks": len(rag.chunks)}


@app.delete("/documents")
def clear_documents() -> dict:
    rag.clear()
    return {"message": "All indexed study material has been cleared."}
