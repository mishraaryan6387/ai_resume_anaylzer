import { TESTIMONIALS } from "../data/mockData";

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase mb-4">
            LOVED BY CANDIDATES
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Helping people build{" "}
            <span className="gradient-text">resumes that get noticed</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className="glass-card-hover rounded-2xl p-6 flex flex-col justify-between gap-6"
            >
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-300">
                {item.quote}
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full bg-gradient-to-br ${item.avatarColor} flex items-center justify-center text-xs font-bold text-white shrink-0`}
                >
                  {item.initial}
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-slate-400">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
