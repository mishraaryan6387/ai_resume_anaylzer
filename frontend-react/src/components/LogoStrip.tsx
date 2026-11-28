import { TRUSTED_COMPANIES } from "../data/mockData";

export function LogoStrip() {
  return (
    <section className="border-y border-white/[0.06] bg-[#080912]/70 py-6">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <p className="text-center text-[10px] font-semibold tracking-[0.2em] text-slate-500 uppercase mb-4">
          TRUSTED BY CANDIDATES HIRED AT
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-11">
          {TRUSTED_COMPANIES.map((company) => (
            <span
              key={company}
              className="text-sm sm:text-[15px] font-medium text-slate-400/80 hover:text-slate-200 transition-colors select-none"
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
