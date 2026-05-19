# AI Study Assistant Project Report

## Abstract

AI Study Assistant is a web-based learning tool that helps students interact with study material. The system accepts PDFs, DOCX files, text notes, Markdown notes, and YouTube transcripts. It converts the material into searchable chunks, retrieves relevant context for user questions, and generates answers, summaries, and quizzes.

## 1. Introduction

Students often have large volumes of notes, lecture PDFs, and online video content. Searching through this material manually is time-consuming. AI Study Assistant solves this problem by allowing students to upload learning resources and ask natural-language questions.

## 2. Problem Statement

Traditional note reading requires manual scanning, repeated revision, and separate quiz preparation. Students need a single system that can understand their notes, answer questions from uploaded material, summarize topics, and generate practice questions.

## 3. Objectives

- Build a full-stack AI study web application.
- Support PDF, DOCX, TXT, Markdown, and YouTube transcript input.
- Use retrieval-based question answering.
- Generate concise summaries and key points.
- Generate multiple-choice questions for revision.
- Provide a clean and easy-to-use student dashboard.

## 4. Existing System

Existing tools such as PDF readers and video platforms provide search, but they do not provide contextual explanation, quiz generation, or a unified study workflow. Some AI tools support PDF chat, but they may not be customized for a college project or local deployment.

## 5. Proposed System

The proposed system uses a React frontend and FastAPI backend. Uploaded documents are processed into text, split into chunks, indexed for semantic-style retrieval, and used to answer questions. Gemini API can be enabled for generative answers. Without an API key, the system still supports local demo responses.

## 6. System Architecture

```text
React Frontend
      |
FastAPI Backend
      |
Document and YouTube Loaders
      |
Text Chunking
      |
Vector Search / Retrieval
      |
Gemini or Local Answer Generator
      |
Answer, Summary, Quiz
```

## 7. Modules

### Upload Module

Accepts PDF, DOCX, TXT, and Markdown files. The backend extracts text and stores it as chunks.

### YouTube Transcript Module

Accepts a YouTube URL, extracts the video ID, fetches captions, and adds transcript text to the study index.

### RAG Chat Module

Receives a student question, searches relevant chunks, and returns an answer with source snippets.

### Summary Module

Creates a revision-friendly summary and important points from indexed content.

### Quiz Module

Generates MCQ-style questions from the study material.

## 8. Technologies Used

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS, Axios |
| Backend | Python, FastAPI |
| AI | Gemini API optional |
| Retrieval | TF-IDF vector search demo pipeline |
| File Processing | pypdf, python-docx |
| Video Transcript | youtube-transcript-api |

## 9. Implementation

The backend exposes REST APIs for file upload, YouTube transcript loading, question answering, summary generation, and quiz generation. The frontend provides a dashboard with upload controls, a chat interface, a summary tab, and a quiz tab.

## 10. Results

The completed system allows a user to upload notes, ask questions, view source snippets, generate summaries, create MCQs, and include YouTube transcript content in the same study workflow.

## 11. Advantages

- Saves revision time.
- Supports multiple content sources.
- Helps students practice with quizzes.
- Easy to demonstrate and explain in viva.
- Can run with or without a cloud AI key.

## 12. Limitations

- YouTube transcripts depend on public captions.
- Scanned PDFs need OCR, which is future scope.
- Local fallback answers are extractive and less natural than Gemini answers.

## 13. Future Scope

- OCR for handwritten notes.
- Authentication and saved study sessions.
- Flashcards and spaced repetition.
- Voice assistant.
- Multi-language support.
- Teacher dashboard.

## 14. Conclusion

AI Study Assistant is a practical final year project that combines full-stack development, document processing, retrieval-based AI, and generative AI integration. It is useful for students and demonstrates modern AI application development concepts.
