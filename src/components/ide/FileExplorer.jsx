import { ChevronDown, FileCode2, FileJson, FileText, FolderOpen } from "lucide-react";
import { WORKSPACE_FILES } from "../../data/workspaceFiles";

function getFileIcon(id, accent) {
  const cls = `h-4 w-4 shrink-0 ${accent}`;
  if (id === "projects") return <FileJson className={cls} />;
  if (id === "education") return <FileText className={cls} />;
  return <FileCode2 className={cls} />;
}

export default function FileExplorer({ isOpen, activeFileId, onSelectFile }) {
  if (!isOpen) return null;

  return (
    <aside className="w-56 shrink-0 border-r border-zinc-200 bg-zinc-50/90 p-3 select-none dark:border-zinc-800 dark:bg-[#111114]">
      <div className="mb-2 px-2 font-mono text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
        Explorer
      </div>
      
      <div className="flex items-center gap-1.5 px-2 py-1 font-mono text-xs font-semibold text-zinc-700 dark:text-zinc-300">
        <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
        <FolderOpen className="h-4 w-4 text-zinc-500" />
        <span>PORTFOLIO</span>
      </div>

      <ul className="mt-1 space-y-0.5 pl-4">
        {WORKSPACE_FILES.map((file) => {
          const isActive = file.id === activeFileId;
          return (
            <li key={file.id}>
              <button
                type="button"
                onClick={() => onSelectFile(file.id)}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 font-mono text-xs transition ${
                  isActive
                    ? "bg-zinc-200/90 font-medium text-zinc-950 dark:bg-zinc-800 dark:text-white"
                    : "text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-200"
                }`}
              >
                {getFileIcon(file.id, file.accent)}
                <span className="truncate">{file.filename}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}