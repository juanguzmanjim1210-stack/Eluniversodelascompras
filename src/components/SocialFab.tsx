"use client";
import { useEffect, useState, type RefObject } from "react";
import type { StoreSettings } from "@/lib/types";
import { CloseIcon, FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "./Icons";

/** Botón flotante de redes: aparece cuando la portada queda fuera de la pantalla. */
export default function SocialFab({ store, anchorRef }: { store: StoreSettings; anchorRef: RefObject<HTMLDivElement | null> }) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = anchorRef.current;
      if (!el) return;
      // 80 px: alto aproximado del encabezado fijo.
      const past = el.getBoundingClientRect().top < 80;
      setVisible(past);
      if (!past) setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [anchorRef]);

  const links = [
    { url: store.facebook, label: "Facebook", Icon: FacebookIcon, color: "#1877f2" },
    { url: store.whatsapp, label: "WhatsApp", Icon: WhatsAppIcon, color: "#12b350" },
    { url: store.instagram, label: "Instagram", Icon: InstagramIcon, color: "#e1306c" },
    { url: store.tiktok, label: "TikTok", Icon: TikTokIcon, color: "#0f172a" },
  ].filter((l) => l.url);

  if (!visible || links.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 z-30 flex flex-col-reverse items-center gap-3 sm:bottom-6 sm:left-6">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Cerrar redes sociales" : "Ver redes sociales"}
        className="grid h-14 w-14 place-items-center rounded-full bg-brand text-2xl text-white shadow-xl"
      >
        {open ? <CloseIcon className="h-6 w-6" /> : <span aria-hidden="true">💬</span>}
      </button>
      {open &&
        links.map(({ url, label, Icon, color }) => (
          <a
            key={label}
            href={url!}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            onClick={() => setOpen(false)}
            style={{ backgroundColor: color }}
            className="grid h-12 w-12 place-items-center rounded-full text-white shadow-lg"
          >
            <Icon className="h-5 w-5" />
          </a>
        ))}
    </div>
  );
}
