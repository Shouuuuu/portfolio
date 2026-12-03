import { useEffect, useState } from "react";
import { GitBranch } from "lucide-react";

export default function StatusBar({ activeFile, isDark }) {
  const [timeString, setTimeString] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString("en-PH", {
          timeZone: "Asia/Manila",
          hour: "2-digit",
          minute: "2-digit"
        })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="flex h-7 shrink-0 items-center justify-between border-t border-zinc-200 bg-zinc-100 px-3 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-[#141417] dark:text-zinc-400">
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
          <GitBranch className="h-3 w-3" />
          main*
        </span>
        <span className="hidden sm:inline">UTF-8</span>
      </div>

      <div className="flex items-center gap-4">
        <span>{activeFile?.language}</span>
        <span className="hidden sm:inline">{isDark ? "Dark+" : "Light+"}</span>
        <span>{timeString ? `${timeString} PHT` : "UTC+8"}</span>
      </div>
    </footer>
  );
}