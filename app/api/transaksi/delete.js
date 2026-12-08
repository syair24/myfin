import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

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
