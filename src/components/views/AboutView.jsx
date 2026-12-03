import { useState } from "react";
import { ArrowUpRight, Check, Mail, MapPin, Terminal } from "lucide-react";
import { PERSONAL_DATA } from "../../data/personalData";

export default function AboutView({ onNavigateFile }) {
  const { profile } = PERSONAL_DATA;
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
        <p>/**</p>
        <p> * @file about.tsx</p>
        <p> * @description Developer profile, current focus, and contact links</p>
        <p> */</p>
      </div>

     <div className="space-y-5">
     <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
       {profile.avatar && !imgError ? (
         <img
           src={profile.avatar}
           alt={profile.name}
           onError={() => setImgError(true)}
           className="h-20 w-20 shrink-0 rounded-2xl border border-zinc-200 object-cover dark:border-zinc-800"
         />
       ) : (
         <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-100 font-mono text-lg font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
           {profile.name
             .split(" ")
             .map((n) => n[0])
             .slice(0, 2)
             .join("")}
         </div>
       )}

       <div className="space-y-1">
         <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
           {profile.name}
         </h1>
         <p className="font-mono text-sm text-emerald-600 dark:text-emerald-400">
           {profile.role}
         </p>
       </div>
     </div>

     <p className="text-base font-medium text-zinc-800 dark:text-zinc-200">
       {profile.headline}
     </p>

     <div className="space-y-3 pt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
       {profile.bio.map((paragraph, index) => (
         <p key={index}>{paragraph}</p>
       ))}
     </div>
   </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        <button
          type="button"
          onClick={() => onNavigateFile("projects")}
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 font-mono text-xs font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          <Terminal className="h-3.5 w-3.5" />
          <span>Explore projects.json</span>
        </button>

        <a
          href={profile.socials.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 font-mono text-xs font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600"
        >
          <span>GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 font-mono text-xs font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600"
        >
          <span>LinkedIn</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 font-mono text-xs font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-emerald-600 dark:text-emerald-400">Copied {profile.socials.email}</span>
            </>
          ) : (
            <>
              <Mail className="h-3.5 w-3.5" />
              <span>{profile.socials.email}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}