import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { PageId } from "../types";

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenLogin: () => void;
  userEmail: string | null;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: "upload", label: "Upload" },
  { id: "dashboard", label: "Dashboard" },
  { id: "history", label: "History" },
  { id: "pricing", label: "Pricing" },
  { id: "settings", label: "Settings" },
  { id: "about", label: "About" },
];

export function BrandLogo({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 text-left group cursor-pointer"
    >
      <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-[0_0_16px_rgba(168,85,247,0.45)] group-hover:scale-105 transition-transform">
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#06070d"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="9" y1="13" x2="15" y2="13" />
          <line x1="9" y1="17" x2="13" y2="17" />
        </svg>
      </span>
      <span className="text-[15px] font-semibold tracking-tight text-white">
        Resumelytics
      </span>
    </button>
  );
}

export function Navbar({
  activePage,
  onNavigate,
  onOpenLogin,
  userEmail,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#06070d]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <BrandLogo onClick={() => handleNav("home")} />

        <nav className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenLogin}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:text-white transition-colors cursor-pointer"
          >
            {userEmail ? userEmail.split("@")[0] : "Login"}
          </button>
          <button
            type="button"
            onClick={() => handleNav("upload")}
            className="gradient-btn px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
          >
            Analyze CV
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-white/5 cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.06] bg-[#080912] px-5 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                activePage === item.id
                  ? "bg-white/10 text-white"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="flex-1 px-3 py-2 rounded-lg text-xs font-medium text-slate-200 border border-white/10 bg-white/[0.03]"
            >
              {userEmail ? userEmail.split("@")[0] : "Login"}
            </button>
            <button
              type="button"
              onClick={() => handleNav("upload")}
              className="flex-1 gradient-btn px-3 py-2 rounded-lg text-xs font-semibold"
            >
              Analyze CV
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
