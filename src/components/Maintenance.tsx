"use client";
import { useState } from "react";
import { SearchIcon } from "./Icons";
import Photo from "./Photo";
import { TITLE_FONTS } from "@/lib/title-fonts";

const gear = "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M10.3 2h3.4l.5 2.6 1.7.7 2.2-1.5 2.4 2.4-1.5 2.2.7 1.7 2.6.5v3.4l-2.6.5-.7 1.7 1.5 2.2-2.4 2.4-2.2-1.5-1.7.7-.5 2.6h-3.4l-.5-2.6-1.7-.7-2.2 1.5-2.4-2.4 1.5-2.2-.7-1.7-2.6-.5v-3.4l2.6-.5.7-1.7-1.5-2.2 2.4-2.4 2.2 1.5 1.7-.7z";

function Gear({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      <path d={gear} />
    </svg>
  );
}

/** Pantalla de mantenimiento. El buscador permite al dueño abrir el panel. */
export default function Maintenance({ storeName, logoUrl, message, onSearch }: { storeName: string; logoUrl: string | null; message: string; onSearch: (value: string) => boolean }) {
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
        {logoUrl && (
          <div className="logo-float h-56 w-56 sm:h-64 sm:w-64">
            <div className="logo-ring">
              <div className="logo-disc">
                <Photo src={logoUrl} sizes="256px" widths={[384, 640]} alt={storeName} loading="eager" decoding="async" draggable={false} />
              </div>
            </div>
          </div>
        )}
        <p className={`${TITLE_FONTS.lilita.className} title-gold text-4xl uppercase leading-tight sm:text-5xl`}>{storeName}</p>
        <div className="flex items-center justify-center gap-3">
          <span aria-hidden="true" className="inline-flex text-yellow-300"><Gear className="h-9 w-9 animate-[spin_6s_linear_infinite] motion-reduce:animate-none" /></span>
          <h1 className={`${TITLE_FONTS.baloo.className} text-2xl uppercase leading-tight tracking-wide sm:text-3xl`}>¡Estamos renovando!</h1>
          <span aria-hidden="true" className="inline-flex text-yellow-300"><Gear className="h-9 w-9 animate-[spin_6s_linear_infinite_reverse] motion-reduce:animate-none" /></span>
        </div>
        <p className={`${TITLE_FONTS.baloo.className} hero-card whitespace-pre-line rounded-2xl px-5 py-4 text-lg leading-snug sm:text-xl`}>{message}</p>
        <div aria-hidden="true" className="h-3 w-64 overflow-hidden rounded-full bg-white/15 ring-1 ring-white/40">
          <div className="maintenance-bar h-full w-1/3 rounded-full" />
        </div>
      </div>
    </main>
  );
}
