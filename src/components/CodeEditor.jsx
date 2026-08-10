import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "prismjs/components/prism-python";
import "prismjs/components/prism-java";

function highlightCode(code, language) {
  const grammar = Prism.languages[language] || Prism.languages.plain;
  return Prism.highlight(code || " ", grammar, language);
}

export default function CodeEditor({ code, language, onChange, disabled }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-[#07101c] shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/70 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-xs text-slate-500">
            {language === "python" ? "main.py" : "Main.java"}
          </span>
        </div>
        <span className="rounded-md bg-slate-800/70 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          {language}
        </span>
      </div>

      <div className="flex min-h-[430px] overflow-auto">
        <div className="select-none border-r border-slate-800/80 bg-slate-950/40 px-4 py-5 text-right font-mono text-xs leading-6 text-slate-600">
          {Array.from({ length: Math.max(code.split("\n").length, 1) }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        <div className="code-editor min-w-0 flex-1 font-mono text-[13px] leading-6">
          <Editor
            value={code}
            onValueChange={onChange}
            highlight={(value) => highlightCode(value, language)}
            padding={20}
            disabled={disabled}
            textareaClassName="min-h-[390px] w-full resize-none"
            preClassName="min-h-[390px]"
            style={{
              minHeight: 430,
              background: "transparent",
              color: "#e2e8f0",
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 13,
              lineHeight: 1.5,
              tabSize: 4
            }}
          />
        </div>
      </div>
    </div>
  );
}