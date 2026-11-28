import { Check } from "lucide-react";

interface PricingPageProps {
  onSelectPlan: () => void;
}

const PLANS = [
  {
    name: "Starter",
    price: "\$0",
    period: "forever",
    description: "Try ATS scoring and skill gap detection on your resume.",
    features: [
      "3 resume scans per month",
      "ATS compatibility score",
      "Skill gap highlights",
      "24h auto-delete privacy",
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "\$19",
    period: "/month",
    description: "Unlimited tailoring, AI bullet rewrites, and role tracking.",
    features: [
      "Unlimited resume scans",
      "One-click AI bullet rewrites",
      "Multi-ATS simulation (Workday, Greenhouse, Lever)",
      "Polished PDF export",
    ],
    highlighted: true,
  },
  {
    name: "Team",
    price: "\$49",
    period: "/month",
    description: "For career coaches, bootcamps, and hiring teams.",
    features: [
      "Up to 10 team seats",
      "Batch candidate scoring",
      "Shared role templates",
      "Priority support",
    ],
    highlighted: false,
  },
];

export function PricingPage({ onSelectPlan }: PricingPageProps) {
  return (
    <section className="py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase mb-3">
            PRICING
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Simple pricing to{" "}
            <span className="gradient-text">land more interviews</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between ${
                plan.highlighted
                  ? "glass-card border-purple-400/50 shadow-[0_0_40px_rgba(168,85,247,0.18)]"
                  : "glass-card"
              }`}
            >
              <div>
                <h3 className="text-sm font-semibold text-white">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">
                    {plan.price}
                  </span>
                  <span className="text-xs text-slate-400">{plan.period}</span>
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs text-slate-300"
                    >
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={onSelectPlan}
                className={`mt-8 w-full py-2.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  plan.highlighted
                    ? "gradient-btn"
                    : "border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]"
                }`}
              >
                Get started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
