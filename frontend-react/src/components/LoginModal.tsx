import { useState, type FormEvent } from "react";
import { X } from "lucide-react";

interface LoginModalProps {
  isOpen: boolean;
  userEmail: string | null;
  onClose: () => void;
  onLogin: (email: string) => void;
  onLogout: () => void;
}

export function LoginModal({
  isOpen,
  userEmail,
  onClose,
  onLogin,
  onLogout,
}: LoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onLogin(email.trim());
    setEmail("");
    setPassword("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-md glass-card rounded-2xl p-6 relative shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {userEmail ? (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Account</h3>
            <p className="text-xs text-slate-400">
              Signed in as <span className="text-white font-medium">{userEmail}</span>
            </p>
            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full py-2.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-300 text-xs font-semibold hover:bg-red-500/20 transition-colors cursor-pointer"
            >
              Sign out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white">
                Sign in to <span className="gradient-text">Resumelytics</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Save your ATS reports and track resume versions across roles.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
              />
            </div>

            <button
              type="submit"
              className="w-full gradient-btn py-2.5 rounded-lg text-xs font-semibold cursor-pointer"
            >
              Continue
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
