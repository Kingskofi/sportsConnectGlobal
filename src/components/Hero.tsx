import { useState } from 'react';
import { siteContent } from '../content/siteContent';

export function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative bg-[#0A1628] text-white overflow-hidden border-b border-white/15"
    >
      {/* Background visual with CSS fallback */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#0A1628] via-[#122544] to-[#07101F]"
      >
        {!imageFailed && (
          <img
            src={siteContent.hero.imageSrc}
            alt={siteContent.hero.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        )}
        {/* Measured scrim for >= 4.5:1 text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/95 via-[#0A1628]/80 to-[#0A1628]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/90 via-transparent to-[#0A1628]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#C8F930] mb-4">
            {siteContent.brand.name}
          </p>

          <h1
            className="font-display font-bold tracking-tight text-white leading-[1.05] text-balance mb-6"
            style={{ fontSize: 'clamp(2.75rem, 6vw, 5.25rem)' }}
          >
            {siteContent.hero.headline}
          </h1>

          <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl mb-10">
            {siteContent.hero.subtext}
          </p>
        </div>
      </div>
    </section>
  );
}
