import { Baloo_2 } from "next/font/google";

const font = Baloo_2({ subsets: ["latin", "latin-ext"], weight: "800", display: "swap" });

/** Banner superior en movimiento. Las frases separadas por " - " alternan blanco y dorado. */
export default function AnnouncementBar({ text, background, speed }: { text: string; background: string; speed: number }) {
  const parts = text.split(/\s+[-–—|]\s+/).filter(Boolean);

  return (
    <div style={{ background }} className="announce relative overflow-hidden py-2.5 text-white sm:py-3">
      <p className="sr-only">{text}</p>
      <div aria-hidden="true" className="marquee-track inline-flex whitespace-nowrap" style={{ animationDuration: `${speed}s` }}>
        {[0, 1].map((half) => (
          <span key={half} className="inline-flex">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className={`${font.className} announce-text mx-6 inline-flex items-center gap-3 text-base uppercase tracking-wide sm:mx-10 sm:text-xl md:text-2xl`}>
                <span className="announce-star">★</span>
                {parts.map((p, n) => (
                  <span key={n} className="inline-flex items-center gap-3">
                    {n > 0 && <span className="announce-star text-xs">◆</span>}
                    <span className={n % 2 ? "text-yellow-300" : "text-white"}>{p}</span>
                  </span>
                ))}
                <span className="announce-star">★</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
