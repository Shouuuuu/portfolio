import { PanelLeft, Play, Sparkles, Sun, Moon } from "lucide-react";

export default function TitleBar({
  handle,
  isSidebarOpen,
  onToggleSidebar,
  isDark,
  onToggleTheme,
  isAiOpen,
  onToggleAi,
  onRunPreview
}) {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-zinc-200 bg-zinc-100/80 px-3 sm:px-4 dark:border-zinc-800 dark:bg-[#141417]">
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-500/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
        </div>

        <button
          type="button"
          onClick={onToggleSidebar}
          title="Toggle Explorer"
          className={`rounded-lg p-1.5 transition ${
            isSidebarOpen
              ? "bg-zinc-200/80 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
              : "text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-100"
          }`}
        >
          <PanelLeft className="h-4 w-4" />
        </button>

        <span className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400">
          {handle} — <span className="text-zinc-900 dark:text-zinc-100">portfolio</span>
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onRunPreview}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-1.5 font-mono text-xs font-medium text-white transition hover:bg-emerald-500"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Run</span>
        </button>

        <button
          type="button"
          onClick={onToggleAi}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium transition ${
            isAiOpen
              ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
              : "border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Ask AI</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle color theme"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 font-mono text-xs text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {isDark ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5" />}
        </button>
      </div>
    </header>
  );
}