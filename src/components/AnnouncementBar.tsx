/** Banner superior en movimiento. */
export default function AnnouncementBar({ text, background, speed }: { text: string; background: string; speed: number }) {
  return (
    <div style={{ background }} className="announce relative overflow-hidden py-2.5 text-white sm:py-3">
      <p className="sr-only">{text}</p>
      <div aria-hidden="true" className="marquee-track inline-flex whitespace-nowrap" style={{ animationDuration: `${speed}s` }}>
        {[0, 1].map((half) => (
          <span key={half} className="inline-flex">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="mx-6 inline-flex items-center gap-3 text-sm font-extrabold uppercase tracking-wider [text-shadow:0_2px_4px_rgb(0_0_0/0.35)] sm:mx-10 sm:text-lg md:text-xl">
                <span className="announce-star">★</span>
                {text}
                <span className="announce-star">★</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
