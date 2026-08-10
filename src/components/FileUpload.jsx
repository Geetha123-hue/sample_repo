import { AlertCircle, CheckCircle2, FileCode2, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { uploadCodeFile } from "../services/api";

const ACCEPTED = [".py", ".java"];

function extensionOf(name = "") {
  const index = name.lastIndexOf(".");
  return index >= 0 ? name.slice(index).toLowerCase() : "";
}

export default function FileUpload({ onCodeLoaded, onFileNameChange, onLanguageDetected, disabled }) {
  const inputRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  const reset = () => {
    setFileName("");
    setMessage("");
    if (inputRef.current) inputRef.current.value = "";
    onFileNameChange("");
  };

  const handleFile = async (file) => {
    if (!file) return;

    const ext = extensionOf(file.name);
    if (!ACCEPTED.includes(ext)) {
      setMessage("Unsupported file type. Please select a .py or .java file.");
      setFileName("");
      onFileNameChange("");
      return;
    }

    try {
      const code = await file.text();
      setFileName(file.name);
      onFileNameChange(file.name);
      onLanguageDetected(ext === ".py" ? "python" : "java");
      onCodeLoaded(code);
      setMessage("File loaded into the editor.");

      // Optional backend upload. The editor remains usable even if this endpoint
      // is not ready yet; the actual submission uses /api/code/submit.
      setUploading(true);
      try {
        await uploadCodeFile(file);
      } catch {
        // Local file reading is the source of truth for the first-phase demo.
      } finally {
        setUploading(false);
      }
    } catch {
      setMessage("Could not read this file.");
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept=".py,.java"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
        disabled={disabled}
      />

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={disabled || uploading}
          onClick={() => inputRef.current?.click()}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-dashed border-slate-600 bg-slate-950/60 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/60 hover:bg-cyan-400/5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Upload size={17} />
          {uploading ? "Uploading..." : "Upload source file"}
        </button>

        {fileName && (
          <button
            type="button"
            onClick={reset}
            className="rounded-xl border border-slate-700 bg-slate-900 p-3 text-slate-400 hover:text-white"
            title="Remove file"
          >
            <X size={17} />
          </button>
        )}
      </div>

      {fileName ? (
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-emerald-400/15 bg-emerald-400/5 px-3 py-2.5">
          <FileCode2 size={18} className="text-emerald-300" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-200">{fileName}</p>
            <p className="text-xs text-slate-500">Loaded into editor</p>
          </div>
          <CheckCircle2 size={17} className="text-emerald-300" />
        </div>
      ) : (
        <p className="mt-2 text-xs text-slate-500">Accepted formats: .py and .java</p>
      )}

      {message && !fileName && (
        <p className="mt-2 flex items-center gap-2 text-xs text-rose-300">
          <AlertCircle size={14} /> {message}
        </p>
      )}
      {message && fileName && (
        <p className="mt-2 text-xs text-emerald-300">{message}</p>
      )}
    </div>
  );
}