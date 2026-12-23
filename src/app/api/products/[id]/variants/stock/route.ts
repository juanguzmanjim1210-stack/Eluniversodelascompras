import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { productVariants } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { isAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Fija el stock de una variante. Solo para el administrador. */
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    const { id } = await params;
    const { variantId, setStock } = await req.json();

    if (!variantId || typeof variantId !== "string") {
      return NextResponse.json({ error: "variantId required" }, { status: 400 });
    }
    if (typeof setStock !== "number" || !Number.isFinite(setStock)) {
      return NextResponse.json({ error: "setStock inválido" }, { status: 400 });
    }

    const next = Math.max(0, Math.round(setStock));
    await db
      .update(productVariants)
      .set({ stock: next })
      .where(and(eq(productVariants.id, variantId), eq(productVariants.productId, id)));
    return NextResponse.json({ ok: true, stock: next });
  } catch (e) {
    console.error("Stock update error:", e);
    return NextResponse.json({ error: "Error" }, { status: 500 });
  }
}
