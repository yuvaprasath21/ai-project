# PPT Structure

## Slide 1: Title

AI Study Assistant  
Chatbot for PDFs, Notes, and YouTube Transcripts

## Slide 2: Problem Statement

Students spend too much time searching notes, revising long PDFs, and preparing practice questions manually.

## Slide 3: Objective

Create a web-based assistant that can understand uploaded material, answer questions, summarize content, and generate quizzes.

## Slide 4: Existing System

PDF readers, search tools, and video platforms provide basic access but do not provide personalized explanations or automatic quiz generation.

## Slide 5: Proposed System

A React and FastAPI application that uses document processing, retrieval, and optional Gemini AI to support student learning.

## Slide 6: Architecture

Frontend -> Backend -> Document Loader -> Chunking -> Vector Search -> LLM/Local Answer -> Response

## Slide 7: Modules

- Upload notes
- YouTube transcript loader
- RAG chatbot
- Summarizer
- Quiz generator

## Slide 8: Technologies Used

React, FastAPI, Python, Gemini API, pypdf, python-docx, youtube-transcript-api, vector search.

## Slide 9: Output Screens

Dashboard, chat answer, source snippets, summary view, quiz view.

## Slide 10: Advantages

Fast revision, context-aware answers, quiz practice, multi-source study workflow.

## Slide 11: Future Scope

OCR, authentication, voice assistant, flashcards, study progress tracker, multi-language support.

## Slide 12: Conclusion

The project demonstrates a complete AI-powered study workflow suitable for final year demonstration and resume presentation.
