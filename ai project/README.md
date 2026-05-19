# AI Study Assistant

An AI-powered final year project for students. Users can upload study notes, chat with PDFs/TXT/DOCX files, summarize content, generate quizzes, and load YouTube transcripts for question answering.

## Features

- Upload PDF, TXT, DOCX, and Markdown notes
- Ask questions using a Retrieval-Augmented Generation style pipeline
- Generate short summaries, key points, and quiz questions
- Import YouTube transcripts by URL
- Optional Gemini API integration
- Local fallback answer mode for offline demos
- React dashboard with chat, summary, quiz, and source panels

## Tech Stack

- Frontend: React, Vite, Axios, CSS
- Backend: FastAPI, Python
- AI/RAG: chunking, embeddings/vector search, optional Gemini
- File Processing: pypdf, python-docx, youtube-transcript-api

## Project Structure

```text
ai-study-assistant/
|-- backend/
|   |-- app/
|   |   |-- main.py
|   |   |-- config.py
|   |   |-- document_loader.py
|   |   |-- rag.py
|   |   |-- schemas.py
|   |   |-- summarizer.py
|   |   |-- quiz_generator.py
|   |   `-- youtube_loader.py
|   |-- data/
|   |   |-- uploads/
|   |   `-- vectorstore/
|   `-- requirements.txt
|-- frontend/
|   |-- src/
|   |-- package.json
|   `-- vite.config.js
|-- docs/
|   |-- build_guide.md
|   |-- project_report.md
|   |-- presentation_outline.md
|   |-- viva_questions.md
|   `-- deployment_guide.md
`-- deliverables/
    |-- AI_Study_Assistant_Project_Report.docx
    `-- AI_Study_Assistant_Presentation.pptx
```

## Run Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

Optional Gemini setup:

```text
GEMINI_API_KEY=your_api_key_here
```

Without a Gemini key, the project still runs with local extractive answers and quiz generation.

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

## API Endpoints

- `GET /health`
- `POST /upload`
- `POST /youtube`
- `POST /ask`
- `GET /summary`
- `GET /quiz`
- `GET /documents`
- `DELETE /documents`

## College Deliverables

- Build guide: `docs/build_guide.md`
- Project report draft: `docs/project_report.md`
- PPT outline: `docs/presentation_outline.md`
- Viva Q&A: `docs/viva_questions.md`
- Deployment guide: `docs/deployment_guide.md`
- Generated report: `deliverables/AI_Study_Assistant_Project_Report.docx`
- Generated PPT: `deliverables/AI_Study_Assistant_Presentation.pptx`

## Resume Description

Developed an AI-powered Study Assistant using React, FastAPI, RAG architecture, vector search, and Gemini API integration. The system allows users to upload PDFs and notes, import YouTube transcripts, ask context-aware questions, generate summaries, and create quiz questions for revision.

## Future Scope

- User authentication
- Persistent database with login-based study history
- Voice assistant
- OCR for scanned/handwritten notes
- Flashcards and spaced repetition
- Multi-language support
- Teacher dashboard
