"use client";

import { useEffect, useRef, useState } from "react";

// =====================================================
// NORMALISASI JENIS TRANSAKSI
// =====================================================

export const normalizeType = (value) => {
  return String(value).toUpperCase() === "INCOME" ? "INCOME" : "EXPENSE";
};

// =====================================================
// CUSTOM HOOK MENU LIST
// =====================================================

export default function useMenuList({
  item,
  openActionId,
  setOpenActionId,
  onSuccess,
}) {
  const isOpen = openActionId === item.id;

  // =====================================================
  // STATE MODAL EDIT
  // =====================================================

  const [isEditOpen, setIsEditOpen] = useState(false);

  // =====================================================
  // STATE FORM EDIT
  // =====================================================

  const [type, setType] = useState(normalizeType(item.type));
  const [amount, setAmount] = useState(String(item.amount ?? ""));
  const [category, setCategory] = useState(item.category ?? "");

  const [date, setDate] = useState(
    item.date ? new Date(item.date).toISOString().slice(0, 10) : "",
  );

  const [title, setTitle] = useState(item.title ?? "");
  const [note, setNote] = useState(item.note ?? "");

  // =====================================================
  // STATE SUBMIT EDIT
  // =====================================================

  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // =====================================================
  // STATE DELETE
  // =====================================================

  const [isDeleting, setIsDeleting] = useState(false);

  // =====================================================
  // STATE DROPDOWN
  // =====================================================

  const menuButtonRef = useRef(null);
  const menuRef = useRef(null);

  const [menuPosition, setMenuPosition] = useState({
    top: 0,
    right: 0,
    showAbove: false,
  });

  // =====================================================
  // FORMAT NOMINAL
  // =====================================================

  const formattedAmount = Number(amount || 0).toLocaleString("id-ID");
  const isExpense = type === "EXPENSE";

  // =====================================================
  // UPDATE POSISI DROPDOWN
  // =====================================================

  const updateMenuPosition = () => {
    if (!menuButtonRef.current) return;

    const rect = menuButtonRef.current.getBoundingClientRect();

    const menuHeight = 75;
    const spaceBelow = window.innerHeight - rect.bottom;
    const showAbove = spaceBelow < menuHeight + 10;

    setMenuPosition({
      top: showAbove ? rect.top - 5 : rect.bottom + 5,
      right: window.innerWidth - rect.right,
      showAbove,
    });
  };

  // =====================================================
  // BUKA / TUTUP DROPDOWN
  // =====================================================

  const handleMenuClick = () => {
    if (isOpen) {
      setOpenActionId(null);
      return;
    }

    updateMenuPosition();
    setOpenActionId(item.id);
  };

  // =====================================================
  // SCROLL, RESIZE, DAN KLIK DI LUAR DROPDOWN
  // =====================================================

  useEffect(() => {
    if (!isOpen) return;

    updateMenuPosition();

    const handleOutsideClick = (event) => {
      const clickedButton = menuButtonRef.current?.contains(event.target);

      const clickedMenu = menuRef.current?.contains(event.target);

      if (!clickedButton && !clickedMenu) {
        setOpenActionId(null);
      }
    };

    window.addEventListener("scroll", updateMenuPosition, true);
    window.addEventListener("resize", updateMenuPosition);

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      window.removeEventListener("scroll", updateMenuPosition, true);
      window.removeEventListener("resize", updateMenuPosition);

      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen, setOpenActionId]);

  // =====================================================
  // BUKA MODAL EDIT
  // =====================================================

  const handleEdit = () => {
    setType(normalizeType(item.type));
    setAmount(String(item.amount ?? ""));
    setCategory(item.category ?? "");

    setDate(item.date ? new Date(item.date).toISOString().slice(0, 10) : "");

    setTitle(item.title ?? "");
    setNote(item.note ?? "");

    setErrorMessage("");
    setOpenActionId(null);
    setIsEditOpen(true);
  };

  // =====================================================
  // GANTI JENIS TRANSAKSI
  // =====================================================

  const handleTypeChange = (value) => {
    setType(normalizeType(value));
    setCategory("");
  };

  // =====================================================
  // SUBMIT FORM EDIT TRANSAKSI
  // PUT /api/transaksi
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSaving) return;

    try {
      setIsSaving(true);
      setErrorMessage("");

      const response = await fetch("/api/transaksi", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: item.id,
          type,
          title: title.trim(),
          amount,
          category: category.trim(),
          date,
          note: note.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setErrorMessage(result.message || "Gagal memperbarui transaksi.");
        return;
      }

      // Tutup modal edit
      setIsEditOpen(false);

      // Sinkronkan daftar dan statistik tanpa reload halaman
      if (onSuccess) {
        await onSuccess();
      } else {
        window.dispatchEvent(new Event("myfin:transactions-updated"));
      }
    } catch (error) {
      console.error("PUT /api/transaksi error:", error);

      setErrorMessage("Terjadi kesalahan saat memperbarui transaksi.");
    } finally {
      setIsSaving(false);
    }
  };

  // =====================================================
  // HAPUS TRANSAKSI
  // DELETE /api/transaksi
  // =====================================================

  const handleDelete = async () => {
    if (isDeleting) return;

    const confirmed = window.confirm(
      `Apakah kamu yakin ingin menghapus transaksi "${item.title}"?`,
    );

    if (!confirmed) return;

    try {
      setIsDeleting(true);
      setOpenActionId(null);

      const response = await fetch("/api/transaksi", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: item.id,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        window.alert(result.message || "Gagal menghapus transaksi.");
        return;
      }

      // Sinkronkan daftar dan statistik tanpa reload halaman
      if (onSuccess) {
        await onSuccess();
      } else {
        window.dispatchEvent(new Event("myfin:transactions-updated"));
      }
    } catch (error) {
      console.error("DELETE /api/transaksi error:", error);

      window.alert("Terjadi kesalahan saat menghapus transaksi.");
    } finally {
      setIsDeleting(false);
    }
  };

  // =====================================================
  // RETURN DATA DAN FUNCTION KE UI
  // =====================================================

  return {
    // Dropdown
    isOpen,
    menuButtonRef,
    menuRef,
    menuPosition,
    handleMenuClick,

    // Edit modal
    isEditOpen,
    setIsEditOpen,

    // Form edit
    type,
    setType,
    amount,
    setAmount,
    category,
    setCategory,
    date,
    setDate,
    title,
    setTitle,
    note,
    setNote,

    // Format
    formattedAmount,
    isExpense,

    // Status
    isSaving,
    errorMessage,
    isDeleting,

    // Functions
    handleEdit,
    handleTypeChange,
    handleSubmit,
    handleDelete,
  };
}
