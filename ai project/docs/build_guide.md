# Step-by-Step Build Guide

## 1. Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

The backend runs at `http://localhost:8000`.

## 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

## 3. Gemini API Setup

Open `backend/.env` and add:

```text
GEMINI_API_KEY=your_key_here
```

Restart the backend after changing `.env`.

## 4. Demo Flow

1. Start backend.
2. Start frontend.
3. Upload a PDF, DOCX, TXT, or Markdown file.
4. Ask a question from the uploaded material.
5. Open the Summary tab and generate a summary.
6. Open the Quiz tab and generate MCQs.
7. Paste a YouTube URL with captions and add its transcript.

## 5. Beginner Version

Use only:

- `POST /upload`
- `POST /ask`
- Chat tab in frontend

This is enough for a mini version where students upload a PDF and ask questions.

## 6. Advanced Version

Add these modules:

- Authentication with JWT or Firebase
- Database for users and study history
- Voice input and text-to-speech
- OCR for scanned notes
- Flashcards
- Progress tracker
- Admin or teacher dashboard

## 7. Troubleshooting

- CORS error: check `FRONTEND_ORIGIN` in `backend/.env`.
- YouTube transcript error: the video may not have public captions.
- Better answers needed: add `GEMINI_API_KEY`.
- Package install issues: create a fresh virtual environment and reinstall `requirements.txt`.
