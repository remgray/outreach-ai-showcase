import Link from "next/link";
import type { StateMeta } from "@/lib/states";

type Props = {
  state: StateMeta;
  children: React.ReactNode;
  dense?: boolean;
};

export function StateFrame({ state, children, dense = false }: Props) {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10">
      <Link
        href="/"
        className="text-xs font-medium tracking-widest text-zinc-400 uppercase transition hover:text-indigo-400"
      >
        ← All states
      </Link>

      <header className="mt-8 mb-10">
        <p className="font-mono text-xs tracking-widest text-indigo-400/80 uppercase">
          № {state.index} · {state.surface}
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-50">
          {state.label}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
          {state.blurb}
        </p>
      </header>

      <div
        className={
          dense
            ? "flex flex-1 items-center justify-center"
            : "flex flex-1 items-center justify-center py-8"
        }
      >
        {children}
      </div>
    </main>
  );
}
