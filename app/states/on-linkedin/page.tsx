import { StateFrame } from "@/components/StateFrame";
import { getState } from "@/lib/states";

export default function OnLinkedInPage() {
  const state = getState("on-linkedin")!;

  return (
    <StateFrame state={state} dense>
      <div className="relative w-full max-w-5xl">
        {/* Mock browser chrome */}
        <div className="rounded-t-xl border border-white/10 bg-zinc-900 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="block h-3 w-3 rounded-full bg-red-400" />
            <span className="block h-3 w-3 rounded-full bg-yellow-400" />
            <span className="block h-3 w-3 rounded-full bg-green-400" />
            <div className="ml-3 flex-1 truncate rounded-md bg-zinc-800 px-3 py-1 font-mono text-xs text-zinc-400">
              https://www.linkedin.com/in/maya-rodriguez
            </div>
          </div>
        </div>

        {/* Mock LinkedIn-like profile page */}
        <div className="relative rounded-b-xl border-x border-b border-white/10 bg-[#F4F2EE] px-0 pt-0 pb-12">
          {/* Banner */}
          <div className="h-32 bg-gradient-to-r from-[#0A66C2] via-[#0A66C2] to-[#3D8DD9]" />

          {/* Profile header card */}
          <div className="relative -mt-16 mx-6 rounded-xl border border-zinc-200 bg-white px-8 pt-6 pb-5 shadow-sm">
            <div className="flex items-end justify-between">
              <div className="flex items-end gap-4">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-zinc-200 to-zinc-300 text-3xl font-semibold text-zinc-500 shadow">
                  MR
                </div>
              </div>
            </div>

            <div className="mt-3">
              <h2 className="text-2xl font-semibold text-zinc-900">
                Maya Rodriguez
              </h2>
              <p className="mt-1 text-sm text-zinc-700">
                Head of Growth at Acme · Building product-led growth motion ·
                ex-Stripe
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Brooklyn, New York · 12,409 followers · 500+ connections
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button className="inline-flex items-center gap-1.5 rounded-full bg-[#0A66C2] px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-[#004182]">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Connect
              </button>

              <button className="inline-flex items-center gap-1.5 rounded-full border border-[#0A66C2] bg-white px-4 py-1.5 text-sm font-semibold text-[#0A66C2] transition hover:bg-[#EAF1FB]">
                Message
              </button>

              <button className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-1.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50">
                More
              </button>

              {/* Injected by content script */}
              <button className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-1.5 text-sm font-semibold text-white shadow-sm ring-2 ring-indigo-300/30 transition hover:from-indigo-600 hover:to-violet-600">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2 L13.8 9 L21 11 L13.8 13 L12 22 L10.2 13 L3 11 L10.2 9 Z" />
                </svg>
                Draft with AI
              </button>
            </div>
          </div>

          {/* About card */}
          <div className="mx-6 mt-3 rounded-xl border border-zinc-200 bg-white px-8 py-5 shadow-sm">
            <h3 className="text-base font-semibold text-zinc-900">About</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700">
              Growth leader with 8 years across PLG SaaS. Currently scaling
              Acme&apos;s self-serve channel from $0 to $20M ARR. Previously at
              Stripe and a YC-backed B2B startup. Sharing what works (and what
              doesn&apos;t) — replies welcome.
            </p>
          </div>
        </div>
      </div>
    </StateFrame>
  );
}
