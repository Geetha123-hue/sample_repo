import { Code2 } from "lucide-react";

export default function LanguageSelector({ language, onChange }) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
        <Code2 size={16} className="text-cyan-300" />
        Language
      </label>

      <div className="grid grid-cols-2 gap-2">
        {[
          { value: "python", label: "Python", mark: "Py" },
          { value: "java", label: "Java", mark: "Ja" }
        ].map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value)}
            className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-left transition ${
              language === item.value
                ? "border-cyan-400/50 bg-cyan-400/10 text-white shadow-glow"
                : "border-slate-700/70 bg-slate-950/50 text-slate-400 hover:border-slate-600 hover:text-slate-200"
            }`}
          >
            <span className={`grid h-8 w-8 place-items-center rounded-lg text-xs font-bold ${
              language === item.value ? "bg-cyan-400 text-slate-950" : "bg-slate-800 text-slate-300"
            }`}>
              {item.mark}
            </span>
            <span>
              <span className="block text-sm font-semibold">{item.label}</span>
              <span className="text-[11px] text-slate-500">Source code</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}