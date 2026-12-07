import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { sameOrigin } from "@/lib/security";

const unauthorized = () =>
  NextResponse.json({ message: "Belum login." }, { status: 401 });

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return unauthorized();

  const data = await prisma.transaction.findMany({
    where: { userId: user.id },
    orderBy: { date: "desc" },
    take: 200,
  });
  return NextResponse.json(data);
}

export async function POST(req) {
  if (!sameOrigin(req)) {
    return NextResponse.json(
      { message: "Permintaan tidak valid." },
      { status: 403 },
    );
  }
  const user = await getCurrentUser();
  if (!user) return unauthorized();

  const body = await req.json().catch(() => null);
  const type = body?.type;
  const amount = Number(body?.amount);
  const category =
    typeof body?.category === "string" ? body.category.trim() : "";
  const note =
    typeof body?.note === "string" ? body.note.trim().slice(0, 500) : null;

  if (
    !["income", "expense"].includes(type) ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    amount > 1e12 ||
    !category ||
    category.length > 50
  ) {
    return NextResponse.json({ message: "Data tidak valid." }, { status: 400 });
  }

  const created = await prisma.transaction.create({
    data: { userId: user.id, type, amount, category, note },
  });
  return NextResponse.json(created, { status: 201 });
}
