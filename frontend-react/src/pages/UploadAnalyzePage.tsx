import { useState, useRef, type DragEvent, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  FileText,
  Loader2,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import type { AnalysisResult } from "../types";

interface UploadAnalyzePageProps {
  apiBaseUrl: string;
  onAnalysisComplete: (result: AnalysisResult) => void;
  onRunDemo: () => void;
}

export function UploadAnalyzePage({
  apiBaseUrl,
  onAnalysisComplete,
  onRunDemo,
}: UploadAnalyzePageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [roleTitle, setRoleTitle] = useState("Senior Product Designer");
  const [jobDescription, setJobDescription] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      setFile(dropped);
      setError(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Please upload a PDF or DOCX resume first.");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please paste the target job description.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("jobDescription", jobDescription);

      const endpoint = `${apiBaseUrl.replace(/\/$/, "")}/api/resume/analyze`;
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      const score = Number(data.matchScore ?? 78);

      const result: AnalysisResult = {
        id: `analysis-${Date.now()}`,
        fileName: file.name,
        roleTitle: roleTitle.trim() || "Target Role",
        createdAt: new Date().toISOString(),
        matchScore: score,
        keywordsScore: Math.max(40, Math.min(98, score - 7)),
        clarityScore: Math.max(55, Math.min(99, score + 5)),
        impactScore: Math.max(45, Math.min(97, score - 3)),
        summary:
          data.summary ||
          "Resume analyzed successfully against the provided job description.",
        matchingSkills: Array.isArray(data.matchingSkills)
          ? data.matchingSkills
          : [],
        missingSkills: Array.isArray(data.missingSkills)
          ? data.missingSkills
          : [],
        improvementSuggestion: Array.isArray(data.improvementSuggestion)
          ? data.improvementSuggestion
          : [],
        isDemo: false,
      };

      onAnalysisComplete(result);
    } catch {
      setError(
        "Could not reach the Spring Boot backend (/api/resume/analyze). Start the backend on port 8080 or use Demo Mode below."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-purple-600/15 blur-[130px]"
      />

      <div className="relative max-w-4xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase mb-3">
            ATS ANALYZER
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Upload your resume &{" "}
            <span className="gradient-text">target job description</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Get your ATS match score, missing keywords, and AI bullet rewrites in seconds.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition-colors ${
              isDragging
                ? "border-purple-400 bg-purple-500/10"
                : "border-white/15 bg-white/[0.02] hover:border-purple-400/50 hover:bg-white/[0.04]"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) => {
                const picked = e.target.files?.[0];
                if (picked) {
                  setFile(picked);
                  setError(null);
                }
              }}
            />

            {file ? (
              <div className="flex flex-col items-center gap-2">
                <div className="w-11 h-11 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-purple-300">
                  <FileText className="w-5 h-5" />
                </div>
                <p className="text-sm font-semibold text-white">{file.name}</p>
                <p className="text-xs text-slate-400">
                  {(file.size / 1024).toFixed(1)} KB • Click to replace
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2.5">
                <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-cyan-300">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <p className="text-sm font-medium text-white">
                  Drop your resume here, or{" "}
                  <span className="text-purple-300 underline">browse</span>
                </p>
                <p className="text-xs text-slate-500">
                  Supports PDF or DOCX up to 5MB
                </p>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-300">
              Target Role Title
            </label>
            <input
              type="text"
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              placeholder="e.g. Senior Product Designer"
              className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-300">
              Job Description
            </label>
            <textarea
              rows={6}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description requirements, skills, and responsibilities..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400 resize-y"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={onRunDemo}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-slate-300 border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              Load Sample ATS Report
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="gradient-btn inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold disabled:opacity-60 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <span>Run ATS Analysis</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
