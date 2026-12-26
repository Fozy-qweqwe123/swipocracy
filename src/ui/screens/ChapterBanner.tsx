interface ChapterBannerProps {
  order: number;
  eraLabel: string;
  name: string;
  accentHex: string;
}

export function ChapterBanner({ order, eraLabel, name, accentHex }: ChapterBannerProps) {
  return (
    <div className="pointer-events-none fixed sm:absolute inset-x-4 top-[158px] z-40 flex justify-center">
      <div
        className="chapter-banner-anim px-5 py-3 rounded-2xl bg-[#16131D] border shadow-[0_18px_50px_rgba(0,0,0,0.85)] text-center"
        style={{ borderColor: `${accentHex}AA` }}
      >
        <div
          className="font-ui text-[9.5px] font-bold tracking-[0.24em] uppercase"
          style={{ color: accentHex }}
        >
          Глава {order} · {eraLabel}
        </div>
        <div className="font-serif-title text-[20px] font-bold text-[#F6F2EA] leading-tight mt-0.5">
          {name}
        </div>
      </div>
    </div>
  );
}
