import { StateFrame } from "@/components/StateFrame";
import { DrawerShell } from "@/components/DrawerShell";
import { getState } from "@/lib/states";

const tones = ["Friendly", "Direct", "Witty", "Professional"] as const;

export default function DrawerGeneratingPage() {
  const state = getState("drawer-generating")!;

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
          </div>
        </div>

        {/* Configuration */}
        <div className="space-y-4 border-b border-zinc-100 px-5 py-4">
          <div>
            <label className="block text-[10px] font-semibold tracking-widest text-zinc-400 uppercase">
              Tone
            </label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {tones.map((t, i) => (
                <span
                  key={t}
                  className={
                    "rounded-full px-3 py-1 text-xs font-medium " +
                    (i === 0
                      ? "bg-indigo-500 text-white shadow-sm"
                      : "border border-zinc-200 bg-white text-zinc-700")
                  }
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-semibold tracking-widest text-zinc-400 uppercase">
                Goal
              </label>
              <div className="mt-2 inline-flex w-full items-center justify-between rounded-md border border-zinc-200 bg-white px-3 py-2 text-xs">
                <span>Connection request</span>
                <span className="text-zinc-400">▾</span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-semibold tracking-widest text-zinc-400 uppercase">
                Length
              </label>
              <div className="mt-2 inline-flex w-full items-center justify-between rounded-md border border-zinc-200 bg-white px-3 py-2 text-xs">
                <span>Short (≈40 words)</span>
                <span className="text-zinc-400">▾</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-semibold tracking-widest text-zinc-400 uppercase">
              Hook (optional)
            </label>
            <textarea
              readOnly
              rows={2}
              className="mt-2 w-full resize-none rounded-md border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700"
              defaultValue="Saw your post about cutting onboarding from 14 to 4 days — would love to compare notes."
            />
          </div>
        </div>

        {/* Streaming output */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b border-zinc-100 bg-white px-5 py-2.5">
            <p className="text-[10px] font-semibold tracking-widest text-zinc-400 uppercase">
              Generating
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
              </span>
              28 / ~80 tokens
            </div>
          </div>
          <div className="no-scrollbar flex-1 overflow-y-auto px-5 py-4">
            <p className="text-sm leading-relaxed text-zinc-800">
              Hi Maya — your post on shrinking onboarding to 4 days really
              stuck with me. We&rsquo;re running a similar experiment at our
              <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-indigo-500 align-text-bottom" />
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-zinc-100 bg-white px-5 py-3">
            <button className="inline-flex items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="6" width="12" height="12" rx="1.5" />
              </svg>
              Stop
            </button>
            <span className="text-[11px] text-zinc-400">
              Streaming via background SW
            </span>
          </div>
        </div>
      </DrawerShell>
    </StateFrame>
  );
}
