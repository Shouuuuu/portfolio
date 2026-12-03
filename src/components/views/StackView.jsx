import { PERSONAL_DATA } from "../../data/personalData";

export default function StackView() {
  const categories = Object.entries(PERSONAL_DATA.techStack);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
        <span className="text-purple-600 dark:text-purple-400">export default</span>{" "}
        <span className="text-sky-600 dark:text-sky-400">defineStackConfig</span>({"{"}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {categories.map(([category, items]) => (
          <div
            key={category}
            className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-5 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#141417] dark:hover:border-zinc-700"
          >
            <div className="mb-3 flex items-center justify-between font-mono text-xs">
              <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                "{category}"
              </span>
              <span className="text-zinc-400">[{items.length}]</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {items.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
        {"});"}
      </div>
    </div>
  );
}