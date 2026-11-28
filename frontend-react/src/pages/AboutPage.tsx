import { ShieldCheck, Cpu, Sparkles } from "lucide-react";

export function AboutPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
        <div>
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase mb-3">
            ABOUT
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Built to decode <span className="gradient-text">modern ATS</span>
          </h1>
          <p className="text-sm text-slate-400 mt-3 leading-relaxed">
            Resumelytics pairs structured document parsing with Gemini AI
            evaluation to show candidates exactly how Applicant Tracking Systems
            and hiring managers read their resumes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: Cpu,
              title: "ATS Simulation",
              desc: "Benchmarked against Workday, Greenhouse, Lever, and Ashby parsing pipelines.",
            },
            {
              icon: Sparkles,
              title: "Actionable Rewrites",
              desc: "Transforms vague responsibilities into measurable, impact-driven bullet points.",
            },
            {
              icon: ShieldCheck,
              title: "Privacy First",
              desc: "Your resume is never sold or used to train third-party models.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="glass-card rounded-2xl p-6">
                <Icon className="w-5 h-5 text-cyan-300 mb-4" />
                <h3 className="text-sm font-semibold text-white mb-1.5">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
