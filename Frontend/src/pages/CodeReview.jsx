import { useState } from "react";
import {
  ArrowRight,
  Check,
  CircleAlert,
  Code2,
  FileCode2,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  TerminalSquare
} from "lucide-react";
import CodeEditor from "../components/CodeEditor";
import FileUpload from "../components/FileUpload";
import LanguageSelector from "../components/LanguageSelector";
import ResultCard from "../components/ResultCard";
import { submitCode } from "../services/api";

const SAMPLE_CODES = {
  python_vulnerable: {
    label: "Vulnerable Python (SQLi & Eval)",
    lang: "python",
    code: `import os
import hashlib

# Hardcoded secret credential
DB_PASSWORD = "SuperSecretPassword123"

def query_user(user_id):
    # SQL Injection risk via string formatting
    query = "SELECT * FROM users WHERE id = '%s'" % user_id
    print("Executing query:", query)

def execute_dynamic(user_input):
    # Unsafe dynamic execution
    eval(user_input)

query_user("admin' OR '1'='1")
`
  },
  python_clean: {
    label: "Clean Python Code",
    lang: "python",
    code: `def calculate_average(numbers: list[float]) -> float:
    """Calculates the arithmetic mean of a list of numbers."""
    if not numbers:
        return 0.0
    return sum(numbers) / len(numbers)

result = calculate_average([10.5, 20.0, 30.5])
print(f"Average: {result}")
`
  },
  java_sample: {
    label: "Java Code Sample",
    lang: "java",
    code: `public class UserManager {
    private String secretKey = "MySuperSecretKey";

    public void processUser(String userInput) {
        try {
            // Command injection risk
            Runtime.getRuntime().exec("ping " + userInput);
        } catch (Exception e) {
            // Broad exception handler
            System.err.println("An error occurred");
        }
    }
}
`
  }
};

export default function CodeReview() {
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState(SAMPLE_CODES.python_vulnerable.code);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const changeLanguage = (value) => {
    setLanguage(value);
    setError("");
  };

  const clearAll = () => {
    setCode("");
    setLanguage("");
    setFileName("");
    setResult(null);
    setError("");
  };

  const loadSample = (sampleKey) => {
    const sample = SAMPLE_CODES[sampleKey];
    if (sample) {
      setLanguage(sample.lang);
      setCode(sample.code);
      setFileName("");
      setResult(null);
      setError("");
    }
  };

  const validate = () => {
    if (!language) return "Please select a programming language.";
    if (!code.trim()) return "Code content cannot be empty. Paste code or upload a source file.";
    return "";
  };

  const handleSubmit = async () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await submitCode({ language, code });
      setResult(data);
    } catch (err) {
      setError(err.message || "Unable to connect to backend server. Make sure the FastAPI backend is running on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid-bg text-slate-100 pb-12">
      {/* Top Navigation Header */}
      <header className="border-b border-slate-800/70 bg-[#050b14]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 shadow-glow">
              <TerminalSquare size={21} />
            </div>
            <div>
              <p className="text-base font-extrabold tracking-tight text-white flex items-center gap-2">
                CodeGuard AI
                <span className="rounded-md bg-cyan-400/10 px-2 py-0.5 text-[10px] font-bold text-cyan-300 border border-cyan-400/20">
                  Full Stack Connected
                </span>
              </p>
              <p className="text-[11px] text-slate-400">Smart Code Inspection & Vulnerability Detection Platform</p>
            </div>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3.5 py-1.5 text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              FastAPI Server: Connected (port 8000)
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-10">
        {/* Intro Section */}
        <section className="mb-8 max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3.5 py-1.5 text-xs font-semibold text-indigo-300">
            <Sparkles size={14} />
            Automated Code Inspection & Security RAG Analysis
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            Automated AI Code Review & Security Analysis
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Submit source code by pasting directly into the syntax-highlighted editor or uploading a file.
            The backend engine parses syntax correctness, detects security vulnerabilities and code smells, and returns RAG remediation guidance.
          </p>
        </section>

        {/* Workspace Layout */}
        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          {/* Left Sidebar Controls */}
          <aside className="glass h-fit rounded-2xl p-5 space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-cyan-400/10 text-cyan-300">
                <FileCode2 size={17} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Submission Setup</h2>
                <p className="text-xs text-slate-500">Configure language & source</p>
              </div>
            </div>

            {/* Language Selection */}
            <LanguageSelector language={language} onChange={changeLanguage} />

            <div className="h-px bg-slate-800" />

            {/* File Upload */}
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">File Upload</p>
              <FileUpload
                disabled={loading}
                onCodeLoaded={(loadedCode) => {
                  setCode(loadedCode);
                  setResult(null);
                  setError("");
                }}
                onFileNameChange={setFileName}
                onLanguageDetected={changeLanguage}
                onAnalysisResult={(backendResult) => {
                  setResult(backendResult);
                  setError("");
                }}
              />
            </div>

            <div className="h-px bg-slate-800" />

            {/* Quick Test Samples */}
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Quick Test Templates</p>
              <div className="space-y-1.5">
                {Object.entries(SAMPLE_CODES).map(([key, sample]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => loadSample(key)}
                    disabled={loading}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-950/40 px-3 py-2 text-left text-xs text-slate-300 transition hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-white disabled:opacity-50"
                  >
                    <span>{sample.label}</span>
                    <Play size={12} className="text-cyan-400" />
                  </button>
                ))}
              </div>
            </div>

            {/* Active Source indicator */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Input Source</p>
              <p className="mt-1 truncate text-xs font-mono text-cyan-300">
                {fileName || (code ? "Pasted Source Code" : "No Source Selected")}
              </p>
            </div>
          </aside>

          {/* Right Main Editor & Results Panel */}
          <section className="min-w-0 space-y-6">
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-bold text-white flex items-center gap-2">
                    <Code2 size={16} className="text-cyan-400" />
                    Source Code Editor
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Write, paste, or load source code to initiate security and quality inspection.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={clearAll}
                  disabled={loading}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-400 transition hover:bg-slate-800 hover:text-white disabled:opacity-40"
                >
                  <RotateCcw size={14} /> Clear Editor
                </button>
              </div>

              {/* Code Editor */}
              <CodeEditor
                code={code}
                language={language || "python"}
                onChange={(value) => {
                  setCode(value);
                  setResult(null);
                  setError("");
                }}
                disabled={loading}
              />

              {/* Action Bar */}
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  {error ? (
                    <CircleAlert size={16} className="text-rose-400 shrink-0" />
                  ) : (
                    <Check size={16} className="text-emerald-400 shrink-0" />
                  )}
                  <span>{error || "Ready for security and syntax inspection."}</span>
                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading || !code.trim()}
                  className="group flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 px-6 py-3 text-sm font-bold text-slate-950 shadow-glow transition hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(34,211,238,.3)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950" />
                      Analyzing with Backend...
                    </>
                  ) : (
                    <>
                      Run AI Code Inspection <Send size={16} className="transition group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Inspection Results Card */}
            <div className="mt-6">
              <ResultCard result={result} error={error} />
            </div>

            {/* Instruction Steps when empty */}
            {!result && !error && (
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  ["01", "Select Language", "Choose Python, Java, JS, TS, C++, Go, or HTML"],
                  ["02", "Provide Code", "Paste snippet directly or upload source file"],
                  ["03", "AI Inspection", "FastAPI backend validates syntax and scans for vulnerabilities"]
                ].map(([number, title, desc]) => (
                  <div
                    key={number}
                    className="rounded-2xl border border-slate-800/80 bg-slate-950/40 p-4 transition hover:border-slate-700"
                  >
                    <span className="font-mono text-xs font-bold text-cyan-400">{number}</span>
                    <p className="mt-2 text-sm font-semibold text-slate-200">{title}</p>
                    <p className="mt-1 text-xs text-slate-400">{desc}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-12 border-t border-slate-800/70 pt-6 text-center text-xs text-slate-500">
          Smart Code Inspection Platform — Full Stack Integration (React Frontend + FastAPI Backend)
        </footer>
      </main>
    </div>
  );
}