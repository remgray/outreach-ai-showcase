import { StateFrame } from "@/components/StateFrame";
import { DrawerShell } from "@/components/DrawerShell";
import { getState } from "@/lib/states";

export default function DrawerResultPage() {
  const state = getState("drawer-result")!;

  return (
    <StateFrame state={state}>
      <DrawerShell>
        {/* Profile context */}
        <div className="border-b border-zinc-100 bg-zinc-50/60 px-5 py-4">
          <p className="text-[10px] font-semibold tracking-widest text-zinc-400 uppercase">
            Prospect
          </p>
          <div className="mt-2 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-zinc-200 to-zinc-300 text-xs font-semibold text-zinc-600">
              MR
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-900">
                Maya Rodriguez
              </p>
              <p className="text-xs text-zinc-500">
                Head of Growth at Acme · ex-Stripe
              </p>
            </div>
            <span className="ml-auto rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
              Friendly
            </span>
          </div>
        </div>

        {/* Result */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b border-zinc-100 bg-white px-5 py-2.5">
            <p className="text-[10px] font-semibold tracking-widest text-zinc-400 uppercase">
              Draft · editable
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
              <span className="block h-2 w-2 rounded-full bg-emerald-500" />
              82 tokens · 3.1s
            </div>
          </div>

          <div className="no-scrollbar flex-1 overflow-y-auto px-5 py-4">
            <textarea
              defaultValue={`Hi Maya — your post on shrinking onboarding to 4 days really stuck with me. We're running a similar experiment at our self-serve channel and hit a wall on day 2. Would love to compare notes if you're open to it. Either way, thanks for sharing the details — these write-ups are gold.`}
              className="h-full w-full resize-none rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm leading-relaxed text-zinc-800 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
              rows={8}
              readOnly
            />

            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-zinc-600">
                ✓ Personalised hook
              </span>
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-zinc-600">
                ✓ Question-led close
              </span>
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-zinc-600">
                ✓ Under 60 words
              </span>
            </div>
          </div>

          {/* Action bar */}
          <div className="grid grid-cols-3 gap-2 border-t border-zinc-100 bg-white px-3 py-3">
            <button className="inline-flex items-center justify-center gap-1.5 rounded-md border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              Regenerate
            </button>

            <button className="inline-flex items-center justify-center gap-1.5 rounded-md border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy
            </button>

            <button className="inline-flex items-center justify-center gap-1.5 rounded-md bg-indigo-500 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-600">
              Insert
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>

          <div className="border-t border-zinc-100 bg-zinc-50/60 px-5 py-2 text-[10px] text-zinc-500">
            Save as template? <span className="text-indigo-600 underline cursor-pointer">Add to library →</span>
          </div>
        </div>
      </DrawerShell>
    </StateFrame>
  );
}
