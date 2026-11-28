import { ArrowRight } from "lucide-react";

interface CtaSectionProps {
  onAnalyzeClick: () => void;
}

export function CtaSection({ onAnalyzeClick }: CtaSectionProps) {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d18] px-6 py-14 sm:py-16 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.22)_0%,rgba(34,211,238,0.08)_40%,transparent_70%)]"
          />

          <div className="relative z-10 max-w-lg mx-auto space-y-4">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Ready to <span className="gradient-text">stop guessing?</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Drop your resume and see what recruiters actually see.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onAnalyzeClick}
                className="gradient-btn inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span>Analyze my resume for free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
