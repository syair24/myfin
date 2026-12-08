import { GET as getTransactions } from "./get.js";
import { POST as createTransaction } from "./post.js";
import { PUT as updateTransaction } from "./put.js";
import { DELETE as deleteTransaction } from "./delete.js";

// GET /api/transaksi
export async function GET(request) {
  return getTransactions(request);
}

// POST /api/transaksi
export async function POST(request) {
  return createTransaction(request);
}

// PUT /api/transaksi
export async function PUT(request) {
  return updateTransaction(request);
}

// DELETE /api/transaksi
export async function DELETE(request) {
  return deleteTransaction(request);
}
