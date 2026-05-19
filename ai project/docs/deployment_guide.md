# Deployment Guide

## Frontend Deployment

Recommended platforms:

- Vercel
- Netlify

Build command:

```bash
npm run build
```

Set environment variable:

```text
VITE_API_URL=https://your-backend-url
```

## Backend Deployment

Recommended platforms:

- Render
- Railway

Start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Environment variables:

```text
FRONTEND_ORIGIN=https://your-frontend-url
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-1.5-flash
```

## GitHub Repository Setup

```bash
git init
git add .
git commit -m "Initial AI Study Assistant project"
```

## Demo Script

1. Open the dashboard.
2. Upload a sample PDF.
3. Ask: "Summarize this topic in simple words."
4. Show source snippets.
5. Generate summary.
6. Generate quiz.
7. Paste a YouTube URL and show transcript-based Q&A.
