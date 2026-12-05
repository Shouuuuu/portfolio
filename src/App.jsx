import { useEffect, useState } from "react";
import { PERSONAL_DATA } from "./data/personalData";
import { WORKSPACE_FILES } from "./data/workspaceFiles";
import TitleBar from "./components/ide/TitleBar";
import FileExplorer from "./components/ide/fileExplorer";
import TabBar from "./components/ide/TabBar";
import StatusBar from "./components/ide/StatusBar";
import AboutView from "./components/views/AboutView";
import StackView from "./components/views/StackView";
import ProjectsView from "./components/views/ProjectsView";
import EducationView from "./components/views/EducationView";
import LivePreview from "./components/preview/LivePreview";
import AiDrawer from "./components/ai/AiDrawer";

export default function App() {
  const [activeFileId, setActiveFileId] = useState("about");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);


  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  if (isPreviewMode) {
    return (
      <>
        <LivePreview
          onExitPreview={() => setIsPreviewMode(false)}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          isAiOpen={isAiOpen}
          onToggleAi={() => setIsAiOpen((prev) => !prev)}
        />
        <AiDrawer isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
      </>
    );
  }

  const activeFile = WORKSPACE_FILES.find((f) => f.id === activeFileId);

  const renderActiveEditorView = () => {
    switch (activeFileId) {
      case "about":
        return <AboutView onNavigateFile={setActiveFileId} />;
      case "projects":
        return <ProjectsView />;
      case "stack":
        return <StackView />;
      case "education":
        return <EducationView />;
      default:
        return (
          <div className="mx-auto max-w-3xl rounded-xl border border-dashed border-zinc-300 p-6 font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            <p className="font-semibold text-zinc-800 dark:text-zinc-200">
              {activeFile?.filename}
            </p>
            <p className="mt-2">
              Coming soon: This file is currently under construction. Please check back later for updates!
            </p>
          </div>
        );
    }
};

  return (
    <div className="flex min-h-screen flex-col bg-zinc-200/70 p-0 sm:p-4 dark:bg-[#08080A]">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col overflow-hidden border border-zinc-200 bg-white shadow-sm sm:rounded-2xl dark:border-zinc-800 dark:bg-[#0D0D0F]">
        <TitleBar
          handle={PERSONAL_DATA.profile.handle}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          isAiOpen={isAiOpen}
          onToggleAi={() => setIsAiOpen((prev) => !prev)}
          onRunPreview={() => setIsPreviewMode((prev) => !prev)}
        />

        <div className="flex flex-1 overflow-hidden">
          <FileExplorer
            isOpen={isSidebarOpen}
            activeFileId={activeFileId}
            onSelectFile={setActiveFileId}
          />

          <div className="flex flex-1 flex-col overflow-hidden">
            <TabBar activeFileId={activeFileId} onSelectFile={setActiveFileId} />

            <main className="flex-1 overflow-y-auto p-6 sm:p-8">
              {renderActiveEditorView()}
            </main>
          </div>
        </div>

        <StatusBar activeFile={activeFile} isDark={isDark} />
      </div>

      <AiDrawer isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
    </div>
  );
}