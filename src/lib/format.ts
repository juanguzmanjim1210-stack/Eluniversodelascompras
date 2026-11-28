import type { Product, ProductVariant } from "@/lib/types";

/**
 * Marcador persistente de «precio oculto».
 *
 * El administrador escribe `00` en el panel, pero la columna `base_price` es
 * numérica y PostgreSQL la normaliza a `0.00`, así que ese doble cero se pierde.
 * Para conservar la intención sin cambiar la base en producción, se guarda un
 * centinela en `compare_price`: `-1` significa «no mostrar precio base en el catálogo».
 */
export const HIDDEN_PRICE_MARKER = "-1";

/** «$1.234.567» con separador de miles colombiano, sin decimales. */
export function formatMoney(currency: string, value: string | number): string {
  const n = typeof value === "number" ? value : parseFloat(value);
  return `${currency}${Math.round(Number.isFinite(n) ? n : 0).toLocaleString("es-CO")}`;
}

/**
 * Devuelve true cuando el precio debe ocultarse del catálogo.
 *
 * Casos válidos:
 *  - El formulario del panel trae exactamente `00`.
 *  - El producto guardado lleva `comparePrice = -1` como centinela persistente.
 */
export function isPriceHidden(
  basePrice: string | number | null | undefined,
  comparePrice?: string | number | null
): boolean {
  const base = basePrice === null || basePrice === undefined ? "" : String(basePrice).trim();
  const compare = comparePrice === null || comparePrice === undefined ? "" : String(comparePrice).trim();
  return base === "00" || compare === HIDDEN_PRICE_MARKER || compare === "-1.00";
}

/** Descuento si el precio de comparación es mayor que el precio actual. */
export function getDiscount(product: Pick<Product, "basePrice" | "comparePrice">) {
  if (isPriceHidden(product.basePrice, product.comparePrice)) return null;
  const base = parseFloat(product.basePrice);
  const compare = product.comparePrice ? parseFloat(product.comparePrice) : 0;
  if (!(compare > base)) return null;
  return { compare, pct: Math.round(((compare - base) / compare) * 100), saving: compare - base };
}

export function variantLabel(v: ProductVariant): string {
  return v.color && v.size ? `${v.color} / ${v.size}` : v.color || v.size || "Opción";
}
