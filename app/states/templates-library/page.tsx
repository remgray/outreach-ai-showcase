import { StateFrame } from "@/components/StateFrame";
import { PopupShell } from "@/components/PopupShell";
import { getState } from "@/lib/states";

const templates = [
  {
    title: "PLG founder · cold open",
    preview:
      "Saw your write-up on [topic] — we hit the same wall on day 2. Open to comparing notes?",
    tone: "Friendly",
    used: 12,
    pinned: true,
  },
  {
    title: "Hiring manager · referral angle",
    preview:
      "[Mutual] mentioned you're hiring for [role]. I worked on a similar problem at…",
    tone: "Professional",
    used: 8,
    pinned: true,
  },
  {
    title: "Re-engage · 30-day silence",
    preview:
      "Last we spoke, [topic] was on the roadmap. Curious how it landed — happy to share what I've learned since.",
    tone: "Direct",
    used: 5,
    pinned: false,
  },
  {
    title: "Founder → founder · short",
    preview:
      "Reading your post about [subject]. We're building in the same lane — would 15 min next week be useful?",
    tone: "Witty",
    used: 3,
    pinned: false,
  },
];

const toneAccent: Record<string, string> = {
  Friendly: "bg-indigo-100 text-indigo-700",
  Direct: "bg-emerald-100 text-emerald-700",
  Witty: "bg-amber-100 text-amber-700",
  Professional: "bg-zinc-100 text-zinc-700",
};

export default function TemplatesLibraryPage() {
  const state = getState("templates-library")!;

  return (
    <StateFrame state={state}>
      <PopupShell active="templates">
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex items-center gap-2 border-b border-zinc-200 bg-white px-3 py-2">
            <div className="relative flex-1">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="absolute top-1/2 left-2 -translate-y-1/2 text-zinc-400"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                readOnly
                placeholder="Search templates"
                className="w-full rounded-md border border-zinc-200 bg-white py-1.5 pr-2 pl-7 text-xs text-zinc-700 placeholder:text-zinc-400 focus:outline-none"
              />
            </div>
            <button className="inline-flex items-center gap-1 rounded-md bg-indigo-500 px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-indigo-600">
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              New
            </button>
          </div>

          <div className="flex items-center gap-1.5 border-b border-zinc-200 bg-white px-3 py-2 text-[11px]">
            <span className="rounded-full bg-zinc-900 px-2 py-0.5 font-medium text-white">
              All
            </span>
            <span className="rounded-full border border-zinc-200 px-2 py-0.5 font-medium text-zinc-600">
              Friendly
            </span>
            <span className="rounded-full border border-zinc-200 px-2 py-0.5 font-medium text-zinc-600">
              Direct
            </span>
            <span className="rounded-full border border-zinc-200 px-2 py-0.5 font-medium text-zinc-600">
              Witty
            </span>
            <span className="rounded-full border border-zinc-200 px-2 py-0.5 font-medium text-zinc-600">
              Professional
            </span>
          </div>

          <ul className="no-scrollbar flex-1 overflow-y-auto p-3 space-y-2">
            {templates.map((t) => (
              <li
                key={t.title}
                className="group cursor-pointer rounded-xl border border-zinc-200/70 bg-white p-3 transition hover:border-indigo-300 hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[13px] font-semibold text-zinc-900">
                    {t.title}
                  </p>
                  <button
                    aria-label={t.pinned ? "Unpin" : "Pin"}
                    className={
                      t.pinned
                        ? "shrink-0 text-amber-500"
                        : "shrink-0 text-zinc-300 hover:text-amber-500"
                    }
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill={t.pinned ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polygon points="12 2 15 8.5 22 9.3 17 14 18.2 21 12 17.8 5.8 21 7 14 2 9.3 9 8.5" />
                    </svg>
                  </button>
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-snug text-zinc-600">
                  {t.preview}
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  <span
                    className={
                      "rounded-full px-2 py-0.5 text-[10px] font-medium " +
                      toneAccent[t.tone]
                    }
                  >
                    {t.tone}
                  </span>
                  <span className="text-[10px] text-zinc-400">
                    Used {t.used}×
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <footer className="border-t border-zinc-200 bg-white/80 px-4 py-2 text-[11px] text-zinc-500">
            Synced via chrome.storage.sync · 12 templates · 4 pinned
          </footer>
        </div>
      </PopupShell>
    </StateFrame>
  );
}
