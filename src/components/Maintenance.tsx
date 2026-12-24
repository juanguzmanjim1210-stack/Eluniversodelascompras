"use client";
import { useState } from "react";
import { SearchIcon } from "./Icons";

const gear = "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M10.3 2h3.4l.5 2.6 1.7.7 2.2-1.5 2.4 2.4-1.5 2.2.7 1.7 2.6.5v3.4l-2.6.5-.7 1.7 1.5 2.2-2.4 2.4-2.2-1.5-1.7.7-.5 2.6h-3.4l-.5-2.6-1.7-.7-2.2 1.5-2.4-2.4 1.5-2.2-.7-1.7-2.6-.5v-3.4l2.6-.5.7-1.7-1.5-2.2 2.4-2.4 2.2 1.5 1.7-.7z";

function Gear({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      <path d={gear} />
    </svg>
  );
}

/** Pantalla de mantenimiento. El buscador permite al dueño abrir el panel. */
export default function Maintenance({ storeName, message, onSearch }: { storeName: string; message: string; onSearch: (value: string) => boolean }) {
  const [value, setValue] = useState("");
  return (
    <main className="hero-bg relative isolate flex min-h-screen flex-col items-center px-4 py-5 text-center text-white">
      <div className="relative z-10 w-full max-w-md">
        <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          inputMode="search"
          aria-label="Buscar"
          autoComplete="off"
          placeholder="Buscar…"
          value={value}
          onChange={(e) => setValue(onSearch(e.target.value) ? "" : e.target.value)}
          className="h-11 w-full rounded-2xl bg-white/95 pl-12 pr-4 text-base text-slate-900 placeholder:text-slate-400"
        />
      </div>
      <div className="relative z-10 my-auto flex w-full max-w-lg flex-col items-center gap-6 py-10">
        <div aria-hidden="true" className="relative h-44 w-44">
          <Gear className="absolute left-0 top-0 h-32 w-32 animate-[spin_8s_linear_infinite] text-white motion-reduce:animate-none" />
          <Gear className="absolute bottom-0 right-0 h-24 w-24 animate-[spin_5s_linear_infinite_reverse] text-yellow-300 motion-reduce:animate-none" />
        </div>
        <p className="text-sm font-bold uppercase tracking-widest text-white/70">{storeName}</p>
        <h1 className="title-gold text-3xl font-extrabold uppercase sm:text-4xl">Estamos en mantenimiento</h1>
        <p className="whitespace-pre-line text-base font-medium text-white/90 sm:text-lg">{message}</p>
        <div aria-hidden="true" className="h-3 w-64 overflow-hidden rounded-full bg-white/15 ring-1 ring-white/40">
          <div className="maintenance-bar h-full w-1/3 rounded-full" />
        </div>
      </div>
    </main>
  );
}
