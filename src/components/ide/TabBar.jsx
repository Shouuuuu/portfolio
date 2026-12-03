import { FileCode2, FileJson, FileText } from "lucide-react";
import { WORKSPACE_FILES } from "../../data/workspaceFiles";

function getTabIcon(id, accent) {
  const cls = `h-3.5 w-3.5 shrink-0 ${accent}`;
  if (id === "projects") return <FileJson className={cls} />;
  if (id === "education") return <FileText className={cls} />;
  return <FileCode2 className={cls} />;
}

export default function TabBar({ activeFileId, onSelectFile }) {
  return (
    <div className="flex overflow-x-auto border-b border-zinc-200 bg-zinc-100/60 dark:border-zinc-800 dark:bg-[#111114]">
      {WORKSPACE_FILES.map((file) => {
        const isActive = file.id === activeFileId;
        return (
          <button
            key={file.id}
            type="button"
            onClick={() => onSelectFile(file.id)}
            className={`flex items-center gap-2 border-r border-zinc-200 px-4 py-2.5 font-mono text-xs transition dark:border-zinc-800 ${
              isActive
                ? "border-b-2 border-b-emerald-500 bg-white font-medium text-zinc-900 dark:bg-[#0D0D0F] dark:text-zinc-100"
                : "text-zinc-500 hover:bg-zinc-200/40 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800/40 dark:hover:text-zinc-200"
            }`}
          >
            {getTabIcon(file.id, file.accent)}
            <span>{file.filename}</span>
          </button>
        );
      })}
    </div>
  );
}