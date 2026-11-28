const STEPS = [
  {
    num: "01",
    title: "Upload your resume",
    description: "PDF or DOCX even multi-column layouts.",
  },
  {
    num: "02",
    title: "We analyze it",
    description: "ATS, keywords, and impact in 10 seconds.",
  },
  {
    num: "03",
    title: "You ship a winner",
    description: "Apply rewrites and export polished PDF.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase mb-4">
            HOW IT WORKS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            A simple 3 step process{" "}
            <span className="gradient-text">for a job winning resume</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="glass-card-hover rounded-2xl p-6 sm:p-7"
            >
              <div className="text-2xl font-bold gradient-text mb-6">
                {step.num}
              </div>
              <h3 className="text-sm font-semibold text-white mb-1.5">
                {step.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
