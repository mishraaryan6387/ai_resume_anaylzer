import { CheckCircle2, AlertTriangle, Sparkles, Upload } from "lucide-react";
import { AtsScoreRing } from "../components/AtsScoreRing";
import type { AnalysisResult } from "../types";

interface DashboardPageProps {
  analysis: AnalysisResult;
  onNewAnalysis: () => void;
}

export function DashboardPage({ analysis, onNewAnalysis }: DashboardPageProps) {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-300">
                ATS Analysis Report
              </span>
              {analysis.isDemo && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
                  Demo Sample
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              {analysis.roleTitle}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              File: {analysis.fileName}
            </p>
          </div>

          <button
            type="button"
            onClick={onNewAnalysis}
            className="gradient-btn inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold self-start cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            Analyze Another CV
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Score Card */}
          <div className="lg:col-span-4 glass-card rounded-2xl p-6 flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between mb-4">
              <span className="text-xs font-medium text-slate-400">
                Overall Match
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                {analysis.matchScore >= 80 ? "Strong Fit" : "Needs Polish"}
              </span>
            </div>

            <AtsScoreRing score={analysis.matchScore} size={186} strokeWidth={11} />

            <div className="grid grid-cols-3 gap-2.5 w-full mt-6">
              {[
                { value: `${analysis.keywordsScore}%`, label: "KEYWORDS" },
                { value: `${analysis.clarityScore}%`, label: "CLARITY" },
                { value: `${analysis.impactScore}%`, label: "IMPACT" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.025] py-2.5 px-2 text-center"
                >
                  <div className="text-sm font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-[9px] font-medium tracking-[0.14em] text-slate-400 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary & Skill Gap Map */}
          <div className="lg:col-span-8 space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-white mb-2">
                Executive Summary
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {analysis.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                    Matching Skills ({analysis.matchingSkills.length})
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysis.matchingSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                    Skill Gaps ({analysis.missingSkills.length})
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysis.missingSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs bg-amber-500/10 text-amber-300 border border-amber-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <h2 className="text-sm font-semibold text-white">
                  AI Rewrites & Improvement Suggestions
                </h2>
              </div>
              <ul className="space-y-3">
                {analysis.improvementSuggestion.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-xs text-slate-300 leading-relaxed"
                  >
                    <span className="text-purple-400 font-bold shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
