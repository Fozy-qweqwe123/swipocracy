interface ChapterBannerProps {
  order: number;
  eraLabel: string;
  name: string;
  accentHex: string;
}

function toChapterInk(hex: string): string {
  const map: Record<string, string> = {
    '#E6B85C': '#8E631D',
    '#3EC98A': '#186E48',
    '#4BBFE0': '#1D5F8F',
    '#E5536A': '#9E2A2B',
    '#B48CE8': '#643B94',
    '#E88D5C': '#9B4A1B'
  };
  return map[hex.toUpperCase()] ?? '#9E2A2B';
}

export function ChapterBanner({ order, eraLabel, name, accentHex }: ChapterBannerProps) {
  const inkColor = toChapterInk(accentHex);

  return (
    <div className="pointer-events-none fixed sm:absolute inset-x-4 top-[146px] z-40 flex justify-center">
      <div
        className="chapter-banner-anim parchment-panel relative w-full max-w-[328px] px-5 py-3 rounded-2xl border-2 text-center shadow-[0_18px_46px_rgba(0,0,0,0.52),inset_0_0_0_2px_rgba(251,244,229,0.75),inset_0_0_0_3px_rgba(181,139,66,0.4)]"
        style={{
          background: 'linear-gradient(180deg, #FBF4E5 0%, #EFE2C6 100%)',
          borderColor: '#B58B42'
        }}
      >
        {/* Боковые латунные акценты */}
        <span
          aria-hidden="true"
          className="absolute top-1/2 -translate-y-1/2 left-2.5 w-2 h-2 rounded-full border border-[#735116]"
          style={{ background: 'radial-gradient(circle at 35% 30%, #F5DA8D, #B58B42)' }}
        />
        <span
          aria-hidden="true"
          className="absolute top-1/2 -translate-y-1/2 right-2.5 w-2 h-2 rounded-full border border-[#735116]"
          style={{ background: 'radial-gradient(circle at 35% 30%, #F5DA8D, #B58B42)' }}
        />

        <div
          className="font-ui text-[9.5px] font-bold tracking-[0.22em] uppercase truncate px-3"
          style={{ color: inkColor }}
        >
          Глава {order} · {eraLabel}
        </div>
        <div className="font-serif-title text-[20px] font-bold text-[#241911] leading-tight mt-0.5 break-words px-2">
          {name}
        </div>
      </div>
    </div>
  );
}
