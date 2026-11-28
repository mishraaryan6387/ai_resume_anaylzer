import { ArrowUpRight, FileText, Trash2 } from "lucide-react";
import type { AnalysisResult } from "../types";

interface HistoryPageProps {
  history: AnalysisResult[];
  onSelect: (item: AnalysisResult) => void;
  onDelete: (id: string) => void;
}

export function HistoryPage({ history, onSelect, onDelete }: HistoryPageProps) {
  return (
    <section className="py-14 sm:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase mb-3">
            HISTORY
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Recent <span className="gradient-text">resume scans</span>
          </h1>
        </div>

        {history.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-400">
            No resume analyses yet. Upload a CV to get started.
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="glass-card-hover rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-purple-300 shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {item.roleTitle}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {item.fileName} •{" "}
                      {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/15 text-purple-200 border border-purple-500/30">
                    {item.matchScore} / 100
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelect(item)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/10 cursor-pointer"
                  >
                    Open <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    aria-label="Delete scan"
                    className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
