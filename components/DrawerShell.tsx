import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function DrawerShell({ children }: Props) {
  return (
    <div className="flex h-[680px] w-[460px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white text-zinc-900 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] ring-1 ring-black/5">
      {/* Drawer header — looks like a Chrome side-panel */}
      <header className="flex items-center justify-between border-b border-zinc-200 bg-white px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="block h-2 w-2 rounded-full bg-indigo-500" />
          <span className="text-sm font-semibold">Outreach AI · Compose</span>
        </div>
        <div className="flex items-center gap-2 text-zinc-400">
          <button aria-label="Pin" className="rounded p-1 hover:bg-zinc-100 hover:text-zinc-700">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="17" x2="12" y2="22" />
              <path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a1 1 0 0 0 0-2H8a1 1 0 0 0 0 2h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24z" />
            </svg>
          </button>
          <button aria-label="Close" className="rounded p-1 hover:bg-zinc-100 hover:text-zinc-700">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </header>
      {children}
    </div>
  );
}
