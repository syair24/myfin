export default function RegisterAside() {
  return (
    <aside className="hidden w-[41%] max-w-140 shrink-0 flex-col justify-between bg-[#eaf4ef] px-7 py-8 lg:flex">
      <div>
        <p className="text-[28px] font-bold leading-none tracking-tight text-[#1f8a6b]">
          myfin
        </p>
        <p className="mt-1 text-[8px] font-medium uppercase tracking-[0.18em] text-[#4b6a61]">
          Personal finance
        </p>
      </div>

      <div>
        <h1 className="text-[34px] font-bold leading-[1.2] tracking-tight text-[#16302b]">
          Keuangan lebih terarah.
          <br />
          Hidup lebih tenang.
        </h1>
        <p className="mt-6 max-w-85 text-xs leading-relaxed text-[#6b7f78]">
          Kenali arus uangmu, bangun kebiasaan baik, dan wujudkan rencana
          besarmu bersama myfin.
        </p>

        <div className="mt-10 space-y-2.5">
          <div className="rounded-xl bg-[#173f37] p-4 text-white">
            <p className="text-[10px] text-white/70">Total saldo</p>
            <p className="mt-2 text-[26px] font-bold tracking-tight">
              Rp18.450.000
            </p>
            <div className="mt-5 flex gap-12">
              <div>
                <p className="text-[9px] text-white/60">Pemasukan bulan ini</p>
                <p className="mt-1 text-xs font-semibold">Rp12.500.000</p>
              </div>
              <div>
                <p className="text-[9px] text-white/60">
                  Pengeluaran bulan ini
                </p>
                <p className="mt-1 text-xs font-semibold">Rp4.050.000</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold">Dana darurat</p>
              <p className="text-xs font-semibold text-[#1f8a6b]">75%</p>
            </div>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#eef3f1]">
              <div className="h-full w-3/4 rounded-full bg-[#1f8a6b]" />
            </div>
            <p className="mt-3 text-[10px] text-[#6b7f78]">
              Rp7.500.000 dari Rp10.000.000
            </p>
          </div>
          <p className="text-[9px] text-[#6b7f78]">
            Contoh ringkasan keuangan di myfin
          </p>
        </div>
      </div>

      <p className="text-[11px] font-medium text-[#1f8a6b]">
        Sedikit demi sedikit, jadi lebih tenang.
      </p>
    </aside>
  );
}
