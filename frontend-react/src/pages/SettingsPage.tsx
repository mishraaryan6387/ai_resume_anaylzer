import { useState } from "react";
import { Check } from "lucide-react";

interface SettingsPageProps {
  apiBaseUrl: string;
  onSaveApiBaseUrl: (url: string) => void;
}

export function SettingsPage({
  apiBaseUrl,
  onSaveApiBaseUrl,
}: SettingsPageProps) {
  const [urlInput, setUrlInput] = useState(apiBaseUrl);
  const [autoDelete, setAutoDelete] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSaveApiBaseUrl(urlInput.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <section className="py-14 sm:py-20">
      <div className="max-w-2xl mx-auto px-5 sm:px-8 space-y-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase mb-3">
            SETTINGS
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Workspace <span className="gradient-text">preferences</span>
          </h1>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-5">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-300">
              Backend API Base URL
            </label>
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="http://localhost:8080 (leave empty to use Vite proxy)"
              className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
            />
            <p className="text-[11px] text-slate-500">
              Requests are sent to <code>/api/resume/analyze</code>.
            </p>
          </div>

          <label className="flex items-center justify-between gap-4 pt-2 border-t border-white/[0.06] cursor-pointer">
            <div>
              <p className="text-xs font-medium text-white">
                Auto-delete uploaded files after 24h
              </p>
              <p className="text-[11px] text-slate-400">
                Keep resume data ephemeral for maximum privacy.
              </p>
            </div>
            <input
              type="checkbox"
              checked={autoDelete}
              onChange={(e) => setAutoDelete(e.target.checked)}
              className="accent-purple-500 w-4 h-4"
            />
          </label>

          <button
            type="button"
            onClick={handleSave}
            className="gradient-btn inline-flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
          >
            {saved && <Check className="w-3.5 h-3.5" />}
            {saved ? "Saved" : "Save Settings"}
          </button>
        </div>
      </div>
    </section>
  );
}
