# Viva Questions and Answers

## 1. What is RAG?

RAG stands for Retrieval-Augmented Generation. It first retrieves relevant content from a knowledge base, then uses that context to generate an answer.

## 2. Why is chunking required?

Large documents are difficult to search directly. Chunking splits documents into smaller pieces so the system can retrieve the most relevant sections.

## 3. What is a vector database?

A vector database stores numerical representations of text and supports similarity search.

## 4. Why use FastAPI?

FastAPI is lightweight, fast, easy to document, and suitable for building REST APIs in Python.

## 5. Why use React?

React helps build interactive frontend interfaces with reusable components.

## 6. What file types are supported?

The system supports PDF, DOCX, TXT, and Markdown files.

## 7. How are YouTube transcripts used?

The system extracts the video ID, fetches public captions, converts them into text, chunks them, and adds them to the retrieval index.

## 8. What happens if Gemini API is not configured?

The system uses a local fallback mode that retrieves the most relevant text and returns an extractive answer.

## 9. What are the limitations?

Scanned PDFs need OCR, unavailable YouTube captions cannot be fetched, and local fallback answers are less natural than generative answers.

## 10. What is future scope?

Authentication, OCR, flashcards, voice assistant, multi-language support, and study analytics.
