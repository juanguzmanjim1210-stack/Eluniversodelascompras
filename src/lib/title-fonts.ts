import { Lilita_One, Baloo_2, Poppins, Playfair_Display, Bebas_Neue, Pacifico } from "next/font/google";

const lilita = Lilita_One({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap" });
const baloo = Baloo_2({ subsets: ["latin", "latin-ext"], weight: "800", display: "swap" });
const poppins = Poppins({ subsets: ["latin", "latin-ext"], weight: "800", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin", "latin-ext"], weight: "800", display: "swap" });
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap" });
const pacifico = Pacifico({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap" });

export const TITLE_FONTS = {
  lilita: { name: "Gruesa moderna", className: lilita.className },
  baloo: { name: "Redondeada", className: baloo.className },
  poppins: { name: "Limpia", className: poppins.className },
  playfair: { name: "Elegante", className: playfair.className },
  bebas: { name: "Alta", className: bebas.className },
  pacifico: { name: "Manuscrita", className: pacifico.className },
} as const;

export type TitleFont = keyof typeof TITLE_FONTS;
