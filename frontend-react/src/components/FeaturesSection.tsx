import { BarChart3, FileSearch, FileText, Sparkles } from "lucide-react";

const FEATURES = [
  {
    icon: FileText,
    title: "ATS Score",
    description:
      "Modeled on Workday, Greenhouse, Lever, Ashby and more.",
  },
  {
    icon: FileSearch,
    title: "Weakness Detection",
    description:
      "Surfaces vague bullets, passive voice, and missing metrics.",
  },
  {
    icon: BarChart3,
    title: "Skill Gap Map",
    description:
      "Compare your skills against any target role in real time.",
  },
  {
    icon: Sparkles,
    title: "AI Rewrites",
    description:
      "One-click bullet rewrites tuned to your tone and seniority.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase mb-4">
            FEATURES
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Everything you need to{" "}
            <span className="gradient-text">ship a stronger resume</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="glass-card-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center text-cyan-300 mb-6">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
