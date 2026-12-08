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

// =====================================================
// POST /api/transaksi
// Menyimpan transaksi baru milik user yang login
// =====================================================

export async function POST(request) {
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
    // 2. AMBIL DATA REQUEST
    // =================================================

    const body = await request.json();

    const { type, title, amount, category, date, note } = body;

    // =================================================
    // 3. VALIDASI JENIS TRANSAKSI
    // =================================================

    if (type !== "INCOME" && type !== "EXPENSE") {
      return NextResponse.json(
        {
          success: false,
          message: "Jenis transaksi tidak valid.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 4. VALIDASI JUDUL TRANSAKSI
    // =================================================

    if (
      typeof title !== "string" ||
      !title.trim() ||
      title.trim().length > 100
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Judul transaksi wajib diisi dan maksimal 100 karakter.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 5. VALIDASI NOMINAL
    // =================================================

    const amountString = String(amount ?? "");

    const validAmount = /^\d{1,12}(\.\d{1,2})?$/.test(amountString);

    if (
      !validAmount ||
      !Number.isFinite(Number(amountString)) ||
      Number(amountString) <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Nominal transaksi tidak valid.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 6. VALIDASI KATEGORI
    // =================================================

    if (
      typeof category !== "string" ||
      !category.trim() ||
      category.trim().length > 100
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Kategori transaksi wajib diisi.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 7. VALIDASI TANGGAL
    // =================================================

    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json(
        {
          success: false,
          message: "Format tanggal tidak valid.",
        },
        { status: 400 },
      );
    }

    const transactionDate = new Date(`${date}T00:00:00.000Z`);

    if (
      Number.isNaN(transactionDate.getTime()) ||
      transactionDate.toISOString().slice(0, 10) !== date
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Tanggal transaksi tidak valid.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 8. VALIDASI CATATAN
    // =================================================

    if (
      note !== undefined &&
      note !== null &&
      (typeof note !== "string" || note.length > 500)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Catatan maksimal 500 karakter.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 9. SIMPAN TRANSAKSI BARU KE DATABASE
    // =================================================

    const transaction = await prisma.transaction.create({
      data: {
        userId: user.id,
        type,
        title: title.trim(),
        amount: amountString,
        category: category.trim(),
        date: transactionDate,
        note: note?.trim() || null,
      },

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
    // 10. RESPONSE BERHASIL
    // =================================================

    return NextResponse.json(
      {
        success: true,
        message: "Transaksi berhasil disimpan.",

        data: {
          ...transaction,
          amount: transaction.amount.toString(),
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/transaksi error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat menyimpan transaksi.",
      },
      { status: 500 },
    );
  }
}

// =====================================================
// PUT /api/transaksi
// Mengedit atau memperbarui transaksi milik user
// yang sedang login berdasarkan ID transaksi
// =====================================================

export async function PUT(request) {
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
    // 2. AMBIL DATA REQUEST
    // =================================================

    const body = await request.json();

    const { id, type, title, amount, category, date, note } = body;

    // =================================================
    // 3. VALIDASI ID TRANSAKSI
    // =================================================

    if (typeof id !== "string" || !id.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "ID transaksi wajib diisi.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 4. CEK KEPEMILIKAN TRANSAKSI
    // =================================================

    const existingTransaction = await prisma.transaction.findFirst({
      where: {
        id,
        userId: user.id,
      },

      select: {
        id: true,
      },
    });

    if (!existingTransaction) {
      return NextResponse.json(
        {
          success: false,
          message: "Transaksi tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    // =================================================
    // 5. VALIDASI JENIS TRANSAKSI
    // =================================================

    if (type !== "INCOME" && type !== "EXPENSE") {
      return NextResponse.json(
        {
          success: false,
          message: "Jenis transaksi tidak valid.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 6. VALIDASI JUDUL TRANSAKSI
    // =================================================

    if (
      typeof title !== "string" ||
      !title.trim() ||
      title.trim().length > 100
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Judul transaksi wajib diisi dan maksimal 100 karakter.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 7. VALIDASI NOMINAL
    // =================================================

    const amountString = String(amount ?? "");

    const validAmount = /^\d{1,12}(\.\d{1,2})?$/.test(amountString);

    if (
      !validAmount ||
      !Number.isFinite(Number(amountString)) ||
      Number(amountString) <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Nominal transaksi tidak valid.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 8. VALIDASI KATEGORI
    // =================================================

    if (
      typeof category !== "string" ||
      !category.trim() ||
      category.trim().length > 100
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Kategori transaksi wajib diisi.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 9. VALIDASI TANGGAL
    // =================================================

    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json(
        {
          success: false,
          message: "Format tanggal tidak valid.",
        },
        { status: 400 },
      );
    }

    const transactionDate = new Date(`${date}T00:00:00.000Z`);

    if (
      Number.isNaN(transactionDate.getTime()) ||
      transactionDate.toISOString().slice(0, 10) !== date
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Tanggal transaksi tidak valid.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 10. VALIDASI CATATAN
    // =================================================

    if (
      note !== undefined &&
      note !== null &&
      (typeof note !== "string" || note.length > 500)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Catatan maksimal 500 karakter.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 11. UPDATE TRANSAKSI DI DATABASE
    // =================================================

    const transaction = await prisma.transaction.update({
      where: {
        id,
      },

      data: {
        type,
        title: title.trim(),
        amount: amountString,
        category: category.trim(),
        date: transactionDate,
        note: note?.trim() || null,
      },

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
    // 12. RESPONSE BERHASIL
    // =================================================

    return NextResponse.json(
      {
        success: true,
        message: "Transaksi berhasil diperbarui.",

        data: {
          ...transaction,
          amount: transaction.amount.toString(),
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("PUT /api/transaksi error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat memperbarui transaksi.",
      },
      { status: 500 },
    );
  }
}

// =====================================================
// DELETE /api/transaksi
// Menghapus transaksi milik user yang sedang login
// berdasarkan ID transaksi
// =====================================================

export async function DELETE(request) {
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
    // 2. AMBIL ID TRANSAKSI DARI REQUEST
    // =================================================

    const body = await request.json();

    const { id } = body;

    // =================================================
    // 3. VALIDASI ID TRANSAKSI
    // =================================================

    if (typeof id !== "string" || !id.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "ID transaksi wajib diisi.",
        },
        { status: 400 },
      );
    }

    // =================================================
    // 4. HAPUS TRANSAKSI DARI DATABASE
    // Hanya menghapus transaksi milik user yang login
    // =================================================

    const deletedTransaction = await prisma.transaction.deleteMany({
      where: {
        id,
        userId: user.id,
      },
    });

    // =================================================
    // 5. CEK HASIL PENGHAPUSAN
    // =================================================

    if (deletedTransaction.count === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Transaksi tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    // =================================================
    // 6. RESPONSE BERHASIL
    // =================================================

    return NextResponse.json(
      {
        success: true,
        message: "Transaksi berhasil dihapus.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("DELETE /api/transaksi error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat menghapus transaksi.",
      },
      { status: 500 },
    );
  }
}
