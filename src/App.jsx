import { PERRSONAL_DATA } from './data/personalData';

export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="rounded-xl border border-zinc-200 bg-white px-5 py-4 font-mono text-sm dark:border-zinc-800 dark:bg-zinc-900">
        <span className="text-emerald-500">●</span> Loaded data for {PORTFOLIO_DATA.profile.name} ({PORTFOLIO_DATA.projects.length} projects)
      </div>
    </div>
  );
}

