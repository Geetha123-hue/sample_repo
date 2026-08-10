import { CheckCircle2, CircleAlert, Hash, Languages, LoaderCircle, ShieldCheck } from "lucide-react";

export default function ResultCard({ result, error }) {
  if (error) {
    return (
      <div className="rounded-2xl border border-rose-400/20 bg-rose-400/5 p-5">
        <div className="flex items-start gap-3">
          <CircleAlert className="mt-0.5 text-rose-300" size={20} />
          <div>
            <h3 className="font-semibold text-rose-100">Submission failed</h3>
            <p className="mt-1 text-sm text-rose-200/70">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const analysisId = result.analysis_id || result.analysisId || result.id || "—";
  const language = result.language || "—";
  const syntax = result.syntax_validation ?? result.syntaxValidation ?? result.syntax ?? "Valid";
  const status = result.status || "Submitted";
  const message = result.message || "Code submitted successfully";

  return (
    <div className="rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/10 to-cyan-400/5 p-5 shadow-glow">
      <div className="mb-4 flex items-start gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-400/15">
          <CheckCircle2 size={20} className="text-emerald-300" />
        </div>
        <div>
          <h3 className="font-semibold text-emerald-100">{message}</h3>
          <p className="mt-1 text-xs text-slate-500">Backend response received</p>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Info icon={Hash} label="Analysis ID" value={analysisId} mono />
        <Info icon={Languages} label="Language" value={String(language).replace(/^./, (c) => c.toUpperCase())} />
        <Info icon={ShieldCheck} label="Syntax" value={String(syntax)} />
        <Info icon={CheckCircle2} label="Status" value={String(status)} />
      </div>
    </div>
  );
}

function Info({ icon: Icon, label, value, mono }) {
  return (
    <div className="rounded-xl border border-slate-700/60 bg-slate-950/45 px-3 py-3">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-slate-500">
        <Icon size={13} /> {label}
      </div>
      <p className={`mt-1 text-sm font-semibold text-slate-200 ${mono ? "font-mono" : ""}`}>{value}</p>
    </div>
  );
}