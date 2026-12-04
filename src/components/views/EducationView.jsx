import { Award, GraduationCap } from "lucide-react";
import { PERSONAL_DATA } from "../../data/personalData";

export default function EducationView() {
  const education = PERSONAL_DATA.education || [];
  const certifications = PERSONAL_DATA.certifications || [];

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <h1 className="font-mono text-xl font-bold text-zinc-900 dark:text-zinc-50">
          # Education &amp; Academic Background
        </h1>
        <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          Academic timeline from primary education through BSIT specialization.
        </p>
      </div>

      <div className="relative space-y-6 border-l border-zinc-200 pl-6 dark:border-zinc-800">
        {education.map((item, index) => (
          <div key={index} className="relative">
            <span
              className={`absolute -left-7.25 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#0D0D0F] ${
                index === 0
                  ? "bg-emerald-500"
                  : "bg-zinc-400 dark:bg-zinc-600"
              }`}
            />

            <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#141417] dark:hover:border-zinc-700">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>{item.level}</span>
                </span>

                <div className="flex items-center gap-2">
                  {item.status && (
                    <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                      {item.status}
                    </span>
                  )}
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {item.period}
                  </span>
                </div>
              </div>

              <h2 className="mt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {item.school}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.program}
              </p>
            </div>
          </div>
        ))}
      </div>

      {certifications.length > 0 && (
        <div className="space-y-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <h2 className="font-mono text-base font-bold text-zinc-900 dark:text-zinc-100">
            ## Certifications &amp; Coursework
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-[#141417]"
              >
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <div>
                  <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {cert.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {cert.issuer} • {cert.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}