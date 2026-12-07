'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Plus,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from 'lucide-react';
import {
  SAVINGS_GOALS_DUMMY_DATA,
  SAVINGS_GOAL_STYLES,
  SAVINGS_SORT_LABEL,
  SAVINGS_HISTORY_DUMMY_DATA,
  SAVINGS_PLAN_DUMMY_DATA,
  SAVINGS_ENCOURAGEMENT_DUMMY_DATA,
} from './data/tabungan-dummy-data';

// =====================================================
// SECTION 2: SAVINGS GOALS & PLAN
// Target tabungan (carousel), riwayat setoran, dan rencana
// =====================================================
export default function SavingsGoals() {
  // Ref & state untuk carousel geser kiri-kanan
  const carouselRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const activeCount = SAVINGS_GOALS_DUMMY_DATA.filter(
    (item) => item.percentage < 100,
  ).length;
  const achievedCount = SAVINGS_GOALS_DUMMY_DATA.length - activeCount;

  // Cek apakah carousel masih bisa digeser ke kiri / kanan
  const updateScrollState = useCallback(() => {
    const el = carouselRef.current;

    if (!el) return;

    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);

    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  // Geser carousel sebesar satu kartu (direction: -1 kiri, 1 kanan)
  const scrollCarousel = (direction) => {
    const el = carouselRef.current;
    const card = el?.firstElementChild;

    if (!el || !card) return;

    // 20px = gap-5 antar kartu
    el.scrollBy({
      left: direction * (card.offsetWidth + 20),
      behavior: 'smooth',
    });
  };

  return (
    <section className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[2fr_1fr]">
      {/* LEFT COLUMN */}
      <div className="min-w-0 space-y-5">
        {/* SUBSECTION 2A: GOALS STATUS & CAROUSEL */}
        <div className="space-y-5">
          {/* Goals Status Bar */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-2.5">
            <div className="flex items-center gap-5">
              <span className="rounded-md bg-[#edf5f1] px-3 py-1.5 text-[11px] font-medium text-primary">
                Aktif {activeCount}
              </span>

              <span className="text-xs text-zinc-500">
                Tercapai {achievedCount}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-[11px] text-zinc-500 sm:inline">
                Urutkan: {SAVINGS_SORT_LABEL}
              </span>

              {/* Carousel Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => scrollCarousel(-1)}
                  disabled={!canScrollPrev}
                  aria-label="Target sebelumnya"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
                >
                  <ChevronLeft size={15} />
                </button>

                <button
                  onClick={() => scrollCarousel(1)}
                  disabled={!canScrollNext}
                  aria-label="Target berikutnya"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Goals Carousel (geser kiri-kanan) */}
          <div
            ref={carouselRef}
            onScroll={updateScrollState}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden"
          >
            {SAVINGS_GOALS_DUMMY_DATA.map((item) => {
              const Icon = item.icon;
              const style =
                SAVINGS_GOAL_STYLES[item.percentage >= 50 ? 'high' : 'low'];

              return (
                <div
                  key={item.id}
                  className="w-full shrink-0 snap-start rounded-2xl border border-zinc-200 bg-white p-6 sm:w-[calc(50%-10px)]"
                >
                  {/* Goal Icon & Menu */}
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.icon}`}
                    >
                      <Icon size={19} strokeWidth={1.8} />
                    </div>

                    <button
                      aria-label={`Menu target ${item.title}`}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100"
                    >
                      <MoreHorizontal size={18} />
                    </button>
                  </div>

                  {/* Goal Information */}
                  <h3 className="mt-5 text-lg font-semibold text-zinc-800">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-zinc-500">
                    {item.description}
                  </p>

                  <p className="mt-5 text-2xl font-bold tracking-tight text-zinc-800 md:text-3xl">
                    {item.saved}
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    dari {item.target}
                  </p>

                  {/* Goal Progress Bar */}
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#edf1ef]">
                    <div
                      className={`h-full rounded-full ${style.bar}`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px]">
                    <span className={`font-medium ${style.text}`}>
                      {item.percentage}% tercapai
                    </span>

                    <span className="text-zinc-500">Sisa {item.remaining}</span>
                  </div>

                  {/* Goal Actions */}
                  <div className="mt-5 flex items-center gap-3">
                    <button className="flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary text-xs font-medium text-white transition hover:bg-primary-hover">
                      <Plus size={14} />
                      <span>Tambah tabungan</span>
                    </button>

                    <button className="h-10 w-20 cursor-pointer rounded-xl border border-zinc-200 bg-white text-xs font-medium text-zinc-700 transition hover:bg-zinc-50">
                      Detail
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SUBSECTION 2B: SAVINGS HISTORY */}
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
          <div className="flex items-start justify-between gap-3 px-6 py-5">
            <div>
              <h2 className="text-lg font-semibold text-zinc-800">
                Riwayat setoran
              </h2>

              <p className="mt-1 text-xs text-zinc-500">
                Langkah kecil yang membawa kemajuan.
              </p>
            </div>

            <button className="flex cursor-pointer items-center gap-2 text-xs font-medium text-primary transition hover:text-primary-hover">
              Lihat semua
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-120">
              {/* History Table Header */}
              <div className="grid grid-cols-[2fr_1.4fr_1fr] items-center gap-x-4 bg-[#f6f8f7] px-6 py-3 text-[11px] font-medium text-zinc-500">
                <span>Target tabungan</span>
                <span>Tanggal</span>
                <span className="text-right">Jumlah setoran</span>
              </div>

              {/* History Rows */}
              <div className="px-6">
                {SAVINGS_HISTORY_DUMMY_DATA.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-[2fr_1.4fr_1fr] items-center gap-x-4 border-b border-zinc-100 py-4 last:border-0"
                  >
                    <span className="text-[13px] font-medium text-zinc-800">
                      {item.goal}
                    </span>

                    <span className="text-xs text-zinc-500">{item.date}</span>

                    <span className="text-right text-[13px] font-semibold text-primary">
                      {item.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="space-y-5">
        {/* SUBSECTION 2C: SAVINGS PLAN */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-zinc-800">
            Rencana menabung
          </h2>

          <p className="mt-1 text-xs text-zinc-500">
            Bangun kebiasaan, bukan sekadar rencana.
          </p>

          {/* Monthly Plan Highlight */}
          <div className="mt-5 rounded-xl bg-emerald-50 px-5 py-4">
            <p className="text-xs text-zinc-600">Rencana setoran bulanan</p>

            <p className="mt-2 text-3xl font-bold tracking-tight text-primary">
              {SAVINGS_PLAN_DUMMY_DATA.monthlyTotal}
            </p>

            <p className="mt-2 text-[11px] text-primary">
              {SAVINGS_PLAN_DUMMY_DATA.incomeNote}
            </p>
          </div>

          {/* Plan Items */}
          <div className="mt-5 space-y-4">
            {SAVINGS_PLAN_DUMMY_DATA.items.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-xs"
              >
                <span className="text-zinc-700">{item.name}</span>

                <span className="font-semibold text-zinc-800">
                  {item.amount}
                </span>
              </div>
            ))}
          </div>

          <div className="my-5 border-t border-zinc-100" />

          <button className="h-10 w-full cursor-pointer rounded-xl border border-zinc-200 bg-white text-xs font-medium text-primary transition hover:bg-zinc-50">
            Atur setoran rutin
          </button>
        </div>

        {/* SUBSECTION 2D: SAVINGS ENCOURAGEMENT */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-zinc-800">
            Sedikit lagi, terus lanjutkan.
          </h2>

          <p className="mt-1 text-xs text-zinc-500">
            Setiap setoran membuat tujuanmu lebih dekat.
          </p>

          {/* Highlight Message */}
          <div className="mt-5 rounded-xl bg-emerald-50 px-5 py-4">
            <p className="text-sm font-semibold text-primary">
              {SAVINGS_ENCOURAGEMENT_DUMMY_DATA.highlightTitle}
            </p>

            <p className="mt-2 text-xs leading-relaxed text-zinc-500">
              {SAVINGS_ENCOURAGEMENT_DUMMY_DATA.highlightDescription}
            </p>
          </div>

          <p className="mt-6 text-xs text-zinc-500">
            {SAVINGS_ENCOURAGEMENT_DUMMY_DATA.message}
          </p>

          <div className="my-5 border-t border-zinc-100" />

          <button className="flex cursor-pointer items-center gap-2 text-xs font-medium text-primary transition hover:text-primary-hover">
            {SAVINGS_ENCOURAGEMENT_DUMMY_DATA.footerMessage}
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
