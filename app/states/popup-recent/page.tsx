import { StateFrame } from "@/components/StateFrame";
import { PopupShell } from "@/components/PopupShell";
import { getState } from "@/lib/states";

const drafts = [
  {
    initials: "MR",
    name: "Maya Rodriguez",
    role: "Head of Growth at Acme",
    tone: "Friendly",
    status: "Draft",
    when: "2h ago",
    accent: "bg-indigo-100 text-indigo-700",
  },
  {
    initials: "TJ",
    name: "Tomás Jimenez",
    role: "VP Engineering at Levels",
    tone: "Direct",
    status: "Sent",
    when: "Yesterday",
    accent: "bg-emerald-100 text-emerald-700",
  },
  {
    initials: "SK",
    name: "Sasha Kovac",
    role: "Founder, ChartCraft",
    tone: "Witty",
    status: "Draft",
    when: "2 days ago",
    accent: "bg-amber-100 text-amber-700",
  },
  {
    initials: "DA",
    name: "David Ahlin",
    role: "PM at Notion",
    tone: "Professional",
    status: "Sent",
    when: "Last week",
    accent: "bg-zinc-100 text-zinc-700",
  },
];

export default function PopupRecentPage() {
  const state = getState("popup-recent")!;

  return (
    <StateFrame state={state}>
      <PopupShell active="drafts">
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-2.5 text-xs font-medium">
            <span className="text-zinc-500">04 recent</span>
            <button className="inline-flex items-center gap-1 rounded-md bg-indigo-500 px-2.5 py-1 font-semibold text-white shadow-sm transition hover:bg-indigo-600">
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              New draft
            </button>
          </div>

          <ul className="no-scrollbar flex-1 overflow-y-auto p-3 space-y-2">
            {drafts.map((d) => (
              <li
                key={d.name}
                className="group cursor-pointer rounded-xl border border-zinc-200/70 bg-white p-3 transition hover:border-indigo-300 hover:shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-700">
                    {d.initials}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex items-center justify-between">
                      <p className="truncate text-sm font-medium text-zinc-900">
                        {d.name}
                      </p>
                      <span className="ml-2 shrink-0 text-[10px] text-zinc-400">
                        {d.when}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-zinc-500">
                      {d.role}
                    </p>
                    <div className="mt-2 flex items-center gap-1.5">
                      <span
                        className={
                          "rounded-full px-2 py-0.5 text-[10px] font-medium " +
                          d.accent
                        }
                      >
                        {d.tone}
                      </span>
                      <span
                        className={
                          "rounded-full px-2 py-0.5 text-[10px] font-medium " +
                          (d.status === "Sent"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-zinc-100 text-zinc-600")
                        }
                      >
                        {d.status}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <footer className="border-t border-zinc-200 bg-white/80 px-4 py-2 text-[11px] text-zinc-500">
            Open any LinkedIn profile to draft instantly · ⌘K to search drafts
          </footer>
        </div>
      </PopupShell>
    </StateFrame>
  );
}
