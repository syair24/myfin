import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

// =====================================================
// GET /api/transaksi
// Mengambil daftar transaksi dan statistik milik user
// yang sedang login
// =====================================================

export async function GET() {
  try {
    // =================================================
    // 1. CEK SESSION USER
    // =================================================

    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Silakan login terlebih dahulu.",
        },
        { status: 401 },
      );
    }

    // =================================================
    // 2. AMBIL DATA TRANSAKSI
    // =================================================

    const transactions = await prisma.transaction.findMany({
      where: {
        userId: user.id,
      },

      orderBy: [
        {
          date: "desc",
        },
        {
          createdAt: "desc",
        },
      ],

      select: {
        id: true,
        type: true,
        title: true,
        amount: true,
        category: true,
        date: true,
        note: true,
        createdAt: true,
      },
    });

    // =================================================
    // 3. HITUNG TOTAL PEMASUKAN
    // =================================================

    const incomeResult = await prisma.transaction.aggregate({
      where: {
        userId: user.id,
        type: "INCOME",
      },

      _sum: {
        amount: true,
      },
    });

    const totalIncome = incomeResult._sum.amount ?? 0;

    // =================================================
    // 4. HITUNG TOTAL PENGELUARAN
    // =================================================

    const expenseResult = await prisma.transaction.aggregate({
      where: {
        userId: user.id,
        type: "EXPENSE",
      },

      _sum: {
        amount: true,
      },
    });

    const totalExpense = expenseResult._sum.amount ?? 0;

    // =================================================
    // 5. HITUNG TOTAL SALDO
    // =================================================

    const balance = Number(totalIncome) - Number(totalExpense);

    // =================================================
    // 6. RESPONSE BERHASIL
    // =================================================

    return NextResponse.json(
      {
        success: true,
        message: "Data transaksi berhasil diambil.",

        data: {
          transactions: transactions.map((transaction) => ({
            ...transaction,
            amount: transaction.amount.toString(),
          })),

          summary: {
            totalIncome: totalIncome.toString(),
            totalExpense: totalExpense.toString(),
            balance: balance.toString(),
          },
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET /api/transaksi error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil transaksi.",
      },
      { status: 500 },
    );
  }
}
