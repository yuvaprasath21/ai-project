import { mkdirSync } from "fs";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pptxgen = require("pptxgenjs");

mkdirSync("deliverables", { recursive: true });

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "AI Study Assistant";
pptx.subject = "Final year project presentation";
pptx.title = "AI Study Assistant";
pptx.company = "Student Project";
pptx.lang = "en-US";
pptx.theme = {
  headFontFace: "Aptos Display",
  bodyFontFace: "Aptos",
  lang: "en-US"
};

const colors = {
  ink: "132C2E",
  green: "25665D",
  mint: "DDEDE7",
  gold: "F4C542",
  cream: "F7F4EA",
  white: "FFFFFF",
  muted: "65736F"
};

function title(slide, text, y = 0.5) {
  slide.addText(text, {
    x: 0.65,
    y,
    w: 11.9,
    h: 0.5,
    fontFace: "Aptos Display",
    fontSize: 27,
    bold: true,
    color: colors.ink,
    margin: 0
  });
}

function footer(slide, number) {
  slide.addText(`AI Study Assistant | ${number}`, {
    x: 0.65,
    y: 6.95,
    w: 3,
    h: 0.2,
    fontSize: 8,
    color: colors.muted,
    margin: 0
  });
}

function bulletSlide(number, heading, bullets) {
  const slide = pptx.addSlide();
  slide.background = { color: colors.cream };
  title(slide, heading);
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.65,
    y: 1.32,
    w: 0.95,
    h: 0.08,
    fill: { color: colors.gold },
    line: { color: colors.gold }
  });
  slide.addText(
    bullets.map((item) => ({ text: item, options: { bullet: { indent: 16 }, hanging: 4 } })),
    {
      x: 0.95,
      y: 1.75,
      w: 11.2,
      h: 4.7,
      fontSize: 20,
      color: colors.ink,
      breakLine: false,
      fit: "shrink",
      valign: "mid"
    }
  );
  footer(slide, number);
}

{
  const slide = pptx.addSlide();
  slide.background = { color: colors.ink };
  slide.addText("AI Study\nAssistant", {
    x: 0.75,
    y: 1.1,
    w: 6.2,
    h: 1.6,
    fontFace: "Aptos Display",
    fontSize: 42,
    bold: true,
    color: colors.white,
    breakLine: false,
    margin: 0
  });
  slide.addText("Chatbot for PDFs, notes, and YouTube transcripts", {
    x: 0.8,
    y: 3.05,
    w: 6.8,
    h: 0.45,
    fontSize: 18,
    color: colors.mint,
    margin: 0
  });
  slide.addShape(pptx.ShapeType.arc, {
    x: 8.25,
    y: 0.45,
    w: 3.8,
    h: 3.8,
    line: { color: colors.gold, width: 7 },
    adjustPoint: 0.55,
    rotate: 25
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 8.45,
    y: 3.05,
    w: 3.7,
    h: 1.45,
    rectRadius: 0.06,
    fill: { color: colors.green },
    line: { color: colors.green }
  });
  slide.addText("Upload -> Retrieve -> Explain -> Revise", {
    x: 8.75,
    y: 3.45,
    w: 3.1,
    h: 0.55,
    fontSize: 18,
    bold: true,
    color: colors.white,
    align: "center",
    margin: 0
  });
  slide.addText("Final Year CSE Project", {
    x: 0.8,
    y: 6.55,
    w: 3.2,
    h: 0.25,
    fontSize: 10,
    color: colors.mint,
    margin: 0
  });
}

bulletSlide(2, "Problem Statement", [
  "Students spend too much time searching notes and long PDFs.",
  "Lecture videos are useful, but revision from transcripts is manual.",
  "Quiz preparation usually happens separately from note reading."
]);

bulletSlide(3, "Objectives", [
  "Upload notes and convert them into searchable study chunks.",
  "Answer questions from the uploaded material using retrieval.",
  "Generate summaries, key points, and MCQs for revision.",
  "Support YouTube transcripts in the same study workflow."
]);

{
  const slide = pptx.addSlide();
  slide.background = { color: colors.white };
  title(slide, "System Architecture");
  const steps = ["React Frontend", "FastAPI Backend", "Document Loader", "Chunking", "Vector Search", "Gemini / Local Answer"];
  steps.forEach((step, index) => {
    const x = 0.85 + index * 2.05;
    slide.addShape(pptx.ShapeType.rect, {
      x,
      y: 2.45,
      w: 1.55,
      h: 0.9,
      rectRadius: 0.05,
      fill: { color: index % 2 ? colors.mint : colors.green },
      line: { color: index % 2 ? colors.mint : colors.green }
    });
    slide.addText(step, {
      x: x + 0.12,
      y: 2.68,
      w: 1.31,
      h: 0.36,
      fontSize: 12,
      bold: true,
      color: index % 2 ? colors.ink : colors.white,
      align: "center",
      valign: "mid",
      margin: 0
    });
    if (index < steps.length - 1) {
      slide.addText("->", {
        x: x + 1.62,
        y: 2.7,
        w: 0.35,
        h: 0.25,
        fontSize: 18,
        bold: true,
        color: colors.gold,
        margin: 0
      });
    }
  });
  slide.addText("The backend retrieves the most relevant chunks and uses them as context for answers, summaries, and quizzes.", {
    x: 1.05,
    y: 4.25,
    w: 10.8,
    h: 0.7,
    fontSize: 20,
    color: colors.ink,
    align: "center",
    fit: "shrink"
  });
  footer(slide, 4);
}

bulletSlide(5, "Core Modules", [
  "Upload module for PDF, DOCX, TXT, and Markdown notes.",
  "YouTube transcript module for caption-based lecture import.",
  "RAG chatbot with source snippets.",
  "Summary and quiz generation modules for revision."
]);

bulletSlide(6, "Technologies Used", [
  "Frontend: React, Vite, Axios, CSS.",
  "Backend: Python and FastAPI.",
  "AI: Gemini API when configured, local fallback for demos.",
  "Processing: pypdf, python-docx, youtube-transcript-api."
]);

bulletSlide(7, "Output Screens", [
  "Dashboard shows upload controls and indexed material.",
  "Chat tab returns answers with source chunks.",
  "Summary tab creates revision notes.",
  "Quiz tab creates MCQ-style practice questions."
]);

bulletSlide(8, "Advantages", [
  "Reduces revision time and manual searching.",
  "Combines notes, PDFs, and video transcripts.",
  "Easy to explain in viva using RAG architecture.",
  "Works as a beginner demo and can scale into an advanced product."
]);

bulletSlide(9, "Future Scope", [
  "OCR for scanned and handwritten notes.",
  "Authentication and saved study sessions.",
  "Flashcards with spaced repetition.",
  "Voice assistant and multi-language support.",
  "Teacher dashboard and student progress analytics."
]);

{
  const slide = pptx.addSlide();
  slide.background = { color: colors.green };
  slide.addText("Conclusion", {
    x: 0.8,
    y: 0.8,
    w: 5.5,
    h: 0.6,
    fontFace: "Aptos Display",
    fontSize: 32,
    bold: true,
    color: colors.white,
    margin: 0
  });
  slide.addText("AI Study Assistant demonstrates full-stack development, document processing, retrieval-based AI, and generative AI integration in one practical student project.", {
    x: 0.85,
    y: 2.1,
    w: 10.9,
    h: 1.2,
    fontSize: 28,
    bold: true,
    color: colors.white,
    fit: "shrink",
    margin: 0
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.85,
    y: 4.35,
    w: 2.1,
    h: 0.12,
    fill: { color: colors.gold },
    line: { color: colors.gold }
  });
  slide.addText("Ready for demo, report, PPT, and resume discussion.", {
    x: 0.85,
    y: 4.85,
    w: 7.6,
    h: 0.4,
    fontSize: 18,
    color: colors.mint,
    margin: 0
  });
}

await pptx.writeFile({ fileName: "deliverables/AI_Study_Assistant_Presentation.pptx" });
console.log("deliverables/AI_Study_Assistant_Presentation.pptx");
