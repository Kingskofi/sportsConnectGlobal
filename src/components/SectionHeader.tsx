interface SectionHeaderProps {
  kicker: string;
  heading: string;
  theme?: 'light' | 'dark';
  align?: 'left' | 'center';
}

export function SectionHeader({
  kicker,
  heading,
  theme = 'light',
  align = 'left',
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={
        align === 'center' ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'
      }
    >
      <p
        className={`text-xs font-semibold tracking-[0.14em] uppercase mb-3 ${
          isDark ? 'text-[#C8F930]' : 'text-slate-600'
        }`}
      >
        {kicker}
      </p>
      <h2
        className={`font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-balance ${
          isDark ? 'text-white' : 'text-[#0A1628]'
        }`}
      >
        {heading}
      </h2>
    </div>
  );
}
