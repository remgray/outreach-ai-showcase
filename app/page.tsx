import Link from "next/link";
import { states } from "@/lib/states";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <header className="mb-14">
        <p className="font-mono text-xs tracking-widest text-indigo-400/80 uppercase">
          UI showcase · 05 surfaces
        </p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight text-zinc-50">
          Outreach AI.
        </h1>
        <p className="mt-2 text-3xl text-zinc-400">
          Claude-drafted LinkedIn DMs, generated where you actually write them.
        </p>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-zinc-400">
          A walkthrough of the five surfaces of an AI sales-outreach extension
          I ship to clients. Site-specific (LinkedIn-only), MV3, zero backend.
          The popup tracks recent drafts, the content script injects a single
          unobtrusive button on every profile, and a side drawer handles the
          actual generation — with tone, length, and goal selectors that
          actually change the model output.
        </p>
      </header>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {states.map((s) => (
          <Link
            key={s.slug}
            href={`/states/${s.slug}`}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-indigo-400/40 hover:bg-white/[0.06]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-widest text-indigo-400/80 uppercase">
                № {s.index} · {s.surface}
              </span>
              <span className="text-zinc-500 transition group-hover:text-indigo-400">
                →
              </span>
            </div>
            <h2 className="mt-4 text-xl font-semibold text-zinc-50">
              {s.label}
            </h2>
            <p className="mt-2 text-sm leading-snug text-zinc-400">
              {s.blurb}
            </p>
          </Link>
        ))}
      </section>

      <footer className="mt-20 border-t border-white/10 pt-8 text-sm text-zinc-500">
        <p>
          Reference UI for buyers considering my Chrome extension service.
          Sales-outreach is one of the most common AI-extension briefs I get
          on Fiverr — this preview shows what a polished version of the
          pattern looks like before we agree on scope.
        </p>
      </footer>
    </main>
  );
}
