/** Banner superior en movimiento. Cada parte del texto separada por " - " se muestra como una etiqueta. */
export default function AnnouncementBar({ text, background, speed }: { text: string; background: string; speed: number }) {
  const parts = text.split(/\s+[-–—|]\s+/).map((p) => p.trim()).filter(Boolean);
  const icon = (p: string) => (/env[ií]o/i.test(p) ? "🚚" : /pago|contra ?entrega/i.test(p) ? "💵" : /garant/i.test(p) ? "🛡️" : "✨");

  return (
    <div style={{ background }} className="announce relative overflow-hidden border-b border-white/20 py-2 text-white sm:py-2.5">
      <p className="sr-only">{text}</p>
      <div aria-hidden="true" className="marquee-track inline-flex whitespace-nowrap" style={{ animationDuration: `${speed}s` }}>
        {[0, 1].map((half) => (
          <span key={half} className="inline-flex items-center">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="inline-flex items-center gap-3 px-3 sm:gap-4 sm:px-4">
                {parts.map((p) => (
                  <span key={p} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-xs font-extrabold uppercase tracking-widest ring-1 ring-white/35 sm:text-sm">
                    <span className="text-base">{icon(p)}</span>
                    {p}
                  </span>
                ))}
                <span className="text-amber-300">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
