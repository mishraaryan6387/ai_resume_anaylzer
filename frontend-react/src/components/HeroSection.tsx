import { ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { AtsScoreRing } from "./AtsScoreRing";

interface HeroSectionProps {
  onAnalyzeClick: () => void;
  onDemoClick: () => void;
}

export function HeroSection({ onAnalyzeClick, onDemoClick }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Ambient radial glow blobs matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-purple-600/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[-80px] w-[420px] h-[420px] rounded-full bg-cyan-500/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 w-[340px] h-[340px] rounded-full bg-indigo-600/15 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Hero Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.04] text-[11px] text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
            <span>New • Tailor to any job description</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08]">
            <span className="block text-white">Beat the ATS.</span>
            <span className="block gradient-text">Land the interview.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-lg leading-relaxed">
            Upload your resume. Get your ATS score, weaknesses, skill gaps, and
            AI rewrites in seconds all before your coffee gets cold.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={onAnalyzeClick}
              className="gradient-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <span>Analyze my CV</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onDemoClick}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-slate-200 border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              See live demo
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-1 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Files deleted in 24h
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-purple-400" />
              8s average analysis
            </span>
          </div>
        </div>

        {/* Right ATS Preview Card */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-[430px] glass-card rounded-2xl p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            <div className="flex items-start justify-between mb-5">
              <div>
                <p className="text-[11px] font-medium text-slate-400">
                  ATS Match
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Senior Product Designer
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                +12 pts
              </span>
            </div>

            <div className="flex justify-center py-3">
              <AtsScoreRing score={87} size={196} strokeWidth={11} />
            </div>

            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { value: "68%", label: "KEYWORDS" },
                { value: "92%", label: "CLARITY" },
                { value: "78%", label: "IMPACT" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.025] py-3 px-2 text-center"
                >
                  <div className="text-sm font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-medium tracking-[0.14em] text-slate-400 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
