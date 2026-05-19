import { useEffect, useMemo, useState } from "react";
import { BookOpen, Brain, FileText, HelpCircle, Link, Loader2, MessageSquare, RotateCcw, Send, Sparkles, Upload } from "lucide-react";
import { api } from "./api";

const tabs = [
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "summary", label: "Summary", icon: FileText },
  { id: "quiz", label: "Quiz", icon: HelpCircle }
];

function App() {
  const [activeTab, setActiveTab] = useState("chat");
  const [status, setStatus] = useState({ documents: [], chunks: 0 });
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [summary, setSummary] = useState(null);
  const [quiz, setQuiz] = useState([]);
  const [youtubeUrl, setYoutubeUrl] = useState("");

  const hasMaterial = status.chunks > 0;

  useEffect(() => {
    refreshStatus();
  }, []);

  const documentText = useMemo(() => {
    if (!status.documents?.length) return "No study material indexed yet";
    return status.documents.join(", ");
  }, [status.documents]);

  async function refreshStatus() {
    const res = await api.get("/health");
    setStatus({ documents: res.data.documents || [], chunks: res.data.chunks || 0 });
  }

  async function uploadFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setMessage("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await api.post("/upload", formData);
      setMessage(`${res.data.filename} added with ${res.data.chunks_added} chunks.`);
      await refreshStatus();
    } catch (error) {
      setMessage(error.response?.data?.detail || "Upload failed.");
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  }

  async function addYoutube() {
    if (!youtubeUrl.trim()) return;
    setBusy(true);
    setMessage("");
    try {
      const res = await api.post("/youtube", { url: youtubeUrl });
      setMessage(`${res.data.filename} transcript added with ${res.data.chunks_added} chunks.`);
      setYoutubeUrl("");
      await refreshStatus();
    } catch (error) {
      setMessage(error.response?.data?.detail || "Could not load transcript.");
    } finally {
      setBusy(false);
    }
  }

  async function askQuestion() {
    if (!question.trim()) return;
    setBusy(true);
    setAnswer(null);
    try {
      const res = await api.post("/ask", { question, top_k: 4 });
      setAnswer(res.data);
    } catch (error) {
      setAnswer({ answer: error.response?.data?.detail || "Question failed.", sources: [] });
    } finally {
      setBusy(false);
    }
  }

  async function loadSummary() {
    setBusy(true);
    try {
      const res = await api.get("/summary");
      setSummary(res.data);
    } finally {
      setBusy(false);
    }
  }

  async function loadQuiz() {
    setBusy(true);
    try {
      const res = await api.get("/quiz?count=5");
      setQuiz(res.data.questions || []);
    } finally {
      setBusy(false);
    }
  }

  async function clearDocuments() {
    setBusy(true);
    setAnswer(null);
    setSummary(null);
    setQuiz([]);
    try {
      await api.delete("/documents");
      await refreshStatus();
      setMessage("Study material cleared.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Brain size={24} /></div>
          <div>
            <h1>AI Study Assistant</h1>
            <p>RAG notes, summaries, quizzes</p>
          </div>
        </div>

        <label className="upload-panel">
          <Upload size={20} />
          <span>Upload notes</span>
          <small>PDF, DOCX, TXT, MD</small>
          <input type="file" accept=".pdf,.docx,.txt,.md" onChange={uploadFile} />
        </label>

        <div className="youtube-panel">
          <label htmlFor="youtube">YouTube transcript</label>
          <div className="input-row">
            <Link size={18} />
            <input
              id="youtube"
              value={youtubeUrl}
              onChange={(event) => setYoutubeUrl(event.target.value)}
              placeholder="Paste video URL"
            />
          </div>
          <button className="secondary-button" onClick={addYoutube} disabled={busy || !youtubeUrl.trim()}>
            Add transcript
          </button>
        </div>

        <div className="source-list">
          <div className="section-title">
            <BookOpen size={18} />
            Indexed material
          </div>
          <p>{documentText}</p>
          <span>{status.chunks} chunks ready</span>
        </div>

        <button className="ghost-button" onClick={clearDocuments} disabled={busy || !hasMaterial}>
          <RotateCcw size={16} />
          Clear material
        </button>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Final year project dashboard</p>
            <h2>Chat with your study material</h2>
          </div>
          <div className="status-pill">
            {busy ? <Loader2 className="spin" size={16} /> : <Sparkles size={16} />}
            {busy ? "Working" : hasMaterial ? "Ready" : "Waiting for notes"}
          </div>
        </header>

        {message && <div className="notice">{message}</div>}

        <nav className="tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                className={activeTab === tab.id ? "tab active" : "tab"}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={17} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {activeTab === "chat" && (
          <section className="panel">
            <div className="question-box">
              <textarea
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask something like: Explain this chapter in simple words."
              />
              <button className="primary-button" onClick={askQuestion} disabled={busy || !question.trim()}>
                <Send size={18} />
                Ask
              </button>
            </div>
            {answer && (
              <div className="answer-area">
                <h3>Answer</h3>
                <p>{answer.answer}</p>
                {!!answer.sources?.length && (
                  <div className="sources">
                    <h4>Sources</h4>
                    {answer.sources.map((source) => (
                      <article key={`${source.source}-${source.chunk_id}`}>
                        <strong>{source.source}</strong>
                        <span>Chunk {source.chunk_id} · score {source.score.toFixed(2)}</span>
                        <p>{source.text}</p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {activeTab === "summary" && (
          <section className="panel">
            <div className="panel-action">
              <h3>Revision summary</h3>
              <button className="secondary-button" onClick={loadSummary} disabled={busy}>
                Generate summary
              </button>
            </div>
            {summary && (
              <div className="answer-area">
                <p>{summary.summary}</p>
                <div className="key-grid">
                  {summary.key_points.map((point, index) => (
                    <div key={`${point}-${index}`} className="key-point">{point}</div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {activeTab === "quiz" && (
          <section className="panel">
            <div className="panel-action">
              <h3>Quiz generator</h3>
              <button className="secondary-button" onClick={loadQuiz} disabled={busy}>
                Generate quiz
              </button>
            </div>
            <div className="quiz-list">
              {quiz.map((item, index) => (
                <article className="quiz-card" key={`${item.question}-${index}`}>
                  <span>Question {index + 1}</span>
                  <h4>{item.question}</h4>
                  <div className="options">
                    {item.options.map((option) => (
                      <p key={option}>{option}</p>
                    ))}
                  </div>
                  <strong>Answer: {item.answer}</strong>
                </article>
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

export default App;
