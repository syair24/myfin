"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";

import useNestedLenis from "@/components/useNestedLenis";

// =====================================================
// KATEGORI TRANSAKSI
// =====================================================

const EXPENSE_CATEGORIES = [
  "Makan & Minum",
  "Transportasi",
  "Belanja",
  "Tagihan",
  "Kesehatan",
  "Pendidikan",
  "Hiburan",
  "Lainnya",
];

const INCOME_CATEGORIES = [
  "Gaji",
  "Freelance",
  "Bisnis",
  "Investasi",
  "Hadiah",
  "Lainnya",
];

// =====================================================
// CLIENT MOUNT DETECTION
// =====================================================

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

// =====================================================
// MENDAPATKAN TANGGAL HARI INI
// =====================================================

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// =====================================================
// CUSTOM HOOK: TRANSACTION MODAL
// =====================================================

export function useTransactionModal({ onClose, onSave, onSuccess }) {
  // FORM STATES

  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [date, setDate] = useState(getTodayDate());
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");

  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // CLIENT MOUNT DETECTION

  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  // NESTED LENIS REFS

  const modalScrollRef = useRef(null);
  const modalContentRef = useRef(null);

  useNestedLenis(modalScrollRef, modalContentRef, false);

  // MODAL SCROLL LOCK

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape" && !saving) {
        onClose?.();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;

      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose, saving]);

  // TRANSACTION TYPE

  function handleTypeChange(newType) {
    setType(newType);

    setCategory(
      newType === "expense" ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0],
    );

    setErrorMessage("");
  }

  const categories =
    type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  // FORMAT NOMINAL

  const formattedAmount = amount ? Number(amount).toLocaleString("id-ID") : "0";

  // HANDLE SUBMIT

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (saving) return;

    setSaving(true);
    setErrorMessage("");

    try {
      const transactionData = {
        type: type === "expense" ? "EXPENSE" : "INCOME",
        amount: Number(amount),
        category,
        date,
        title: title.trim(),
        note: note.trim(),
      };

      // POST ke database dan tunggu sampai selesai
      await onSave(transactionData);

      // Tutup modal setelah berhasil
      onClose?.();
    } catch (error) {
      setErrorMessage(error.message || "Gagal menyimpan transaksi.");
    } finally {
      setSaving(false);
    }
  };

  return {
    mounted,

    modalScrollRef,
    modalContentRef,

    type,
    handleTypeChange,

    amount,
    setAmount,
    formattedAmount,

    category,
    setCategory,
    categories,

    date,
    setDate,

    title,
    setTitle,

    note,
    setNote,

    saving,
    errorMessage,

    handleSubmit,
  };
}
